# Running the site on its own server

The site is a folder of static files. On the server, [Caddy](https://caddyserver.com)
serves that folder and gets the HTTPS certificates; no process of this site
keeps running. The server is shared with other apps.

**Status (2026-12-24):** in use. Merging to `main` deploys. The Vercel project
is kept for now, to go back to.

| On the server                            | What it is                                                                                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `/srv/with-pablo/app`                    | A clone of this repository, where the site is built                                                                             |
| `/srv/with-pablo/releases/`              | The version online and the one before it                                                                                        |
| `/srv/with-pablo/current`                | A link to the version online: what Caddy serves                                                                                 |
| `/srv/with-pablo/deploy.sh`              | A copy of [`ops/deploy.sh`](../ops/deploy.sh)                                                                                   |
| `/srv/with-pablo/.ssh/authorized_keys`   | The key GitHub Actions deploys with, limited to `deploy.sh`                                                                     |
| `/srv/deploy.lock`                       | Shared by every app: held during a deploy, so that only one runs at a time                                                      |
| `/etc/caddy/sites/with-pablo.caddy`      | A copy of [`ops/with-pablo.caddy`](../ops/with-pablo.caddy): how the site is served                                             |
| `/etc/caddy/sites/with-pablo.live.caddy` | A copy of [`ops/with-pablo.live.caddy`](../ops/with-pablo.live.caddy): the public addresses. There only once the site is public |
| `/usr/local/sbin/with-pablo-admin`       | A copy of [`ops/with-pablo-admin`](../ops/with-pablo-admin): the coding agent's one root command here, which can only deploy    |

The site has no secrets and no settings of its own on the server.

## Setting it up

The server needs Caddy, `git`, `curl` and `unzip`. Bun installs itself on the
first deploy, at the version in `package.json`.

1. Create the site's user and get the code:

   ```bash
   sudo adduser --system --group --home /srv/with-pablo --shell /bin/bash with-pablo
   sudo -u with-pablo git clone https://github.com/PabloGracia/with-pablo.git /srv/with-pablo/app
   ```

2. Install the deploy script and the Caddy site, then deploy:

   ```bash
   sudo bash /srv/with-pablo/app/ops/install.sh
   sudo -u with-pablo /srv/with-pablo/deploy.sh
   ```

   It should end in `Deployed <commit>`. The site now works on the server, but
   only the server can see it:

   ```bash
   curl -sI -H 'Host: with-pablo.localhost' http://127.0.0.1/about
   ```

## Making it public

1. In the DNS of `with-pablo.com`, point the `A` record of the bare domain at
   the server. `www` follows it. **Leave the `MX` and `TXT` records alone**:
   they are for email.
2. When `dig +short www.with-pablo.com` shows the server's address, turn on the
   public addresses. Caddy gets their certificates within a minute or so:

   ```bash
   sudo bash /srv/with-pablo/app/ops/install.sh --live
   ```

To go back, point the `A` record at Vercel (`76.76.21.21`) again, for as long as
its project exists.

## Deploying on merge

The `deploy` job in [`ci.yml`](../.github/workflows/ci.yml) runs on `main` after
the tests pass. It logs in as `with-pablo` with a key that can do one thing: run
`deploy.sh` for what is on `main`. A leaked key could deploy again and nothing
else, and rolling back stays a command for a person or the coding agent.

To set it up, or to replace the key:

1. On your computer, make the key and give GitHub its private half and the
   server's fingerprint:

   ```bash
   ssh-keygen -t ed25519 -N "" -C "with-pablo github-actions" -f ~/.ssh/with-pablo-ci
   gh secret set DEPLOY_SSH_KEY -R PabloGracia/with-pablo < ~/.ssh/with-pablo-ci
   ssh-keyscan -t ecdsa www.with-pablo.com 2>/dev/null | ssh-keygen -lf - | awk '{print $2}' | gh secret set DEPLOY_SSH_FINGERPRINT -R PabloGracia/with-pablo
   cat ~/.ssh/with-pablo-ci.pub
   ```

   The fingerprint has to be the ECDSA one: it is the key the action asks for.

2. On the server, allow the public half, the line that the last command showed:

   ```bash
   sudo install -d -m 700 -o with-pablo -g with-pablo /srv/with-pablo/.ssh
   sudo install -m 600 -o with-pablo -g with-pablo /dev/null /srv/with-pablo/.ssh/authorized_keys
   echo 'restrict,command="/srv/with-pablo/deploy.sh" <public key>' | sudo tee /srv/with-pablo/.ssh/authorized_keys
   ```

3. Delete the private key from your computer: `rm ~/.ssh/with-pablo-ci`.

## Day to day

```bash
sudo -u with-pablo /srv/with-pablo/deploy.sh          # what is on main
sudo -u with-pablo /srv/with-pablo/deploy.sh <sha>    # an earlier commit
```

Merging to `main` does the first of these by itself. A build that fails leaves
the site as it was, and a version that Caddy does not serve correctly is swapped
back for the one before.

A change under `ops/` reaches the server only when it is deployed and then
installed. Read what changed first, since it runs as root:

```bash
sudo bash /srv/with-pablo/app/ops/install.sh
```

To take the coding agent's access to this site away:

```bash
sudo rm /etc/sudoers.d/claude-with-pablo /usr/local/sbin/with-pablo-admin
```
