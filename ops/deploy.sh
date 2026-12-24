#!/usr/bin/env bash
#
# deploy.sh: puts a commit of this repository online. Runs on the server as
# `with-pablo`, from /srv/with-pablo/deploy.sh. That is a copy: a merged change
# here reaches it only when ops/install.sh is run again (docs/server.md).
#
#   sudo -u with-pablo /srv/with-pablo/deploy.sh          # origin/main
#   sudo -u with-pablo /srv/with-pablo/deploy.sh <sha>    # roll back
#
# Every build goes to a folder of its own in releases/, and `current`, which
# Caddy serves, is a link to one of them. The site changes only when that link
# does, so a build that fails leaves it as it was.
set -euo pipefail
umask 022 # Caddy reads the files as another user

export HOME=/srv/with-pablo
export ASTRO_TELEMETRY_DISABLED=1
BUN=$HOME/.bun/bin/bun
CURRENT=$HOME/current
REF="${1:-origin/main}"

# One deploy at a time on this server, whichever app it is for: builds share
# its memory. Every app's deploy.sh takes this same lock, which is let go when
# the script ends, however it ends.
LOCK=/srv/deploy.lock
exec 9<"$LOCK"
if ! flock --nonblock 9; then
  echo "==> Waiting for another deploy on this server"
  flock --wait 300 9 || {
    echo "!!! Another deploy still holds $LOCK after 5 minutes. Nothing was changed"
    exit 1
  }
fi

cd "$HOME/app"

echo "==> Fetching"
git fetch --prune origin
git reset --hard "$REF"
SHA=$(git rev-parse --short HEAD)

# The Bun that package.json names, the same as in CI
WANTED=$(sed -nE 's/.*"packageManager": "bun@([0-9.]+)".*/\1/p' package.json)
[[ -n "$WANTED" ]] || {
  echo "!!! package.json names no Bun version"
  exit 1
}
if [[ "$("$BUN" --version 2>/dev/null || true)" != "$WANTED" ]]; then
  echo "==> Installing Bun $WANTED"
  curl -fsSL https://bun.sh/install | bash -s "bun-v$WANTED"
fi

echo "==> Installing"
"$BUN" install --frozen-lockfile

echo "==> Building"
rm -rf ./dist
PATH="$HOME/.bun/bin:$PATH" "$BUN" run build
[[ -s dist/index.html ]] || {
  echo "!!! The build made no index.html. The site was not changed"
  exit 1
}

# In one step: there is no moment without a site
point_current_at() {
  ln -sfn "$1" "$CURRENT.new"
  mv -T "$CURRENT.new" "$CURRENT"
}

# Asks Caddy for pages by the name only this server uses (with-pablo.caddy),
# so that it works whatever DNS says, and compares them with the new files
healthy() {
  local page file
  for page in / /about /projects; do
    file=$1$page.html
    [[ "$page" != / ]] || file=$1/index.html
    if ! curl -fsS --max-time 10 -H 'Host: with-pablo.localhost' "http://127.0.0.1$page" |
      cmp -s - "$file"; then
      echo "!!! $page is not the page that was just built"
      return 1
    fi
  done
}

echo "==> Switching"
PREVIOUS=$(readlink "$CURRENT" || true)
RELEASE=$HOME/releases/$(date -u +%Y%m%d%H%M%S)-$SHA
mkdir -p "$HOME/releases"
mv dist "$RELEASE"
point_current_at "$RELEASE"

echo "==> Health check"
if ! healthy "$RELEASE"; then
  if [[ -n "$PREVIOUS" ]]; then
    point_current_at "$PREVIOUS"
    echo "!!! Put the previous version back: $(basename "$PREVIOUS")"
  fi
  exit 1
fi

# The one before stays, to go back to
for old in /srv/with-pablo/releases/*; do
  [[ "$old" == "$RELEASE" || "$old" == "$PREVIOUS" ]] ||
    rm -rf "/srv/with-pablo/releases/$(basename "${old:?}")"
done
echo "==> Deployed $SHA"
