#!/bin/bash
#
# install.sh: puts everything this site needs from root on the server: its
# deploy script, its Caddy site and the coding agent's admin command. Run it as
# root from the deployed checkout (docs/server.md):
#
#   sudo bash /srv/with-pablo/app/ops/install.sh          # not public yet
#   sudo bash /srv/with-pablo/app/ops/install.sh --live   # once DNS points here
#
# Running it again is safe, and is how a change under ops/ reaches the server:
# read what changed first. A site that is live stays live without --live.
set -euo pipefail
PATH=/usr/sbin:/usr/bin:/sbin:/bin
export PATH

CADDYFILE=/etc/caddy/Caddyfile
SITE=/etc/caddy/sites/with-pablo.caddy
LIVE=/etc/caddy/sites/with-pablo.live.caddy
ADMIN=/usr/local/sbin/with-pablo-admin
SUDOERS=/etc/sudoers.d/claude-with-pablo
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)

die() {
  echo "install.sh: $*" >&2
  exit 1
}

[[ $EUID -eq 0 ]] || die "run it as root: sudo bash $0"
[[ $# -eq 0 || ($# -eq 1 && "$1" == "--live") ]] || die "usage: sudo bash $0 [--live]"
id with-pablo >/dev/null 2>&1 || die "there is no with-pablo user: see docs/server.md"
[[ -f "$CADDYFILE" ]] || die "there is no $CADDYFILE"

scratch=$(mktemp -d)
trap 'rm -rf "${scratch:?}"' EXIT

# 1. The deploy script, and the lock every app on the server shares. Caddy
# must be able to reach the site's files; nothing in here is secret.
chmod 755 /srv/with-pablo
[[ -e /srv/deploy.lock ]] || install -m 644 -o root -g root /dev/null /srv/deploy.lock
install -m 755 -o root -g root "$HERE/deploy.sh" /srv/with-pablo/deploy.sh

# 2. The Caddy site, in files of its own: the shared Caddyfile only gets the
# line that includes them. Everything goes back as it was if Caddy refuses.
cp -p "$CADDYFILE" "$scratch/Caddyfile"
[[ ! -f "$SITE" ]] || cp -p "$SITE" "$scratch/site"
[[ ! -f "$LIVE" ]] || cp -p "$LIVE" "$scratch/live"
undo_site() {
  cat "$scratch/Caddyfile" >"$CADDYFILE"
  rm -f /etc/caddy/sites/with-pablo.caddy /etc/caddy/sites/with-pablo.live.caddy
  [[ ! -f "$scratch/site" ]] || cp -p "$scratch/site" "$SITE"
  [[ ! -f "$scratch/live" ]] || cp -p "$scratch/live" "$LIVE"
}
install -d -m 755 -o root -g root /etc/caddy/sites
install -m 644 -o root -g root "$HERE/with-pablo.caddy" "$SITE"
if [[ "${1:-}" == "--live" || -f "$LIVE" ]]; then
  install -m 644 -o root -g root "$HERE/with-pablo.live.caddy" "$LIVE"
fi
grep -qxF 'import sites/*.caddy' "$CADDYFILE" ||
  printf '\n# Apps that keep their site in a file of their own\nimport sites/*.caddy\n' >>"$CADDYFILE"
if ! caddy validate --config "$CADDYFILE" --adapter caddyfile >"$scratch/log" 2>&1; then
  cat "$scratch/log" >&2
  undo_site
  die "Caddy refused the new configuration, so it is back as it was"
fi
if ! systemctl reload caddy; then
  undo_site
  die "Caddy did not reload, so its files are back as they were and it kept what it was running"
fi

# 3. The coding agent's admin command. Its account belongs to the server, and
# is made by the installer of the first app on it.
if id claude >/dev/null 2>&1; then
  cat >"$scratch/sudoers" <<RULE
# Installed by with-pablo's ops/install.sh: the claude account's way to root
# for this site, a script that checks its own arguments.
claude ALL=(root) NOPASSWD: $ADMIN
RULE
  visudo -cqf "$scratch/sudoers" || die "the sudo rule did not parse, so it was not installed"
  install -m 755 -o root -g root "$HERE/with-pablo-admin" "$ADMIN"
  install -m 440 -o root -g root "$scratch/sudoers" "$SUDOERS"
  if ! visudo -cq; then
    rm -f /etc/sudoers.d/claude-with-pablo
    die "sudo's configuration did not parse with $SUDOERS in it, so it was taken out again"
  fi
  echo "What claude may run as root:"
  sudo -l -U claude
else
  echo "There is no claude account here, so with-pablo-admin was not installed"
fi

echo
if [[ -f "$LIVE" ]]; then
  echo "Done. The site is public: https://www.with-pablo.com"
else
  echo "Done. The site is not public yet: only this server can see it, as with-pablo.localhost"
fi
