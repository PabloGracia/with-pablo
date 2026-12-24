# Running the site on its own server

The site is a folder of static files. On the server, [Caddy](https://caddyserver.com)
serves that folder and gets the HTTPS certificates; no process of this site
keeps running. The server is shared with other apps.

**Status (2026-12-24):** prepared, not in use. The public site is still served
by Vercel.

| On the server                            | What it is                                                                                                                      |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `/srv/with-pablo/app`                    | A clone of this repository, where the site is built                                                                             |
| `/srv/with-pablo/releases/`              | The version online and the one before it                                                                                        |
| `/srv/with-pablo/current`                | A link to the version online: what Caddy serves                                                                                 |
| `/srv/with-pablo/deploy.sh`              | A copy of [`ops/deploy.sh`](../ops/deploy.sh)                                                                                   |
| `/srv/deploy.lock`                       | Shared by every app: held during a deploy, so that only one runs at a time                                                      |
| `/etc/caddy/sites/with-pablo.caddy`      | A copy of [`ops/with-pablo.caddy`](../ops/with-pablo.caddy): how the site is served                                             |
| `/etc/caddy/sites/with-pablo.live.caddy` | A copy of [`ops/with-pablo.live.caddy`](../ops/with-pablo.live.caddy): the public addresses. There only once the site is public |
| `/usr/local/sbin/with-pablo-admin`       | A copy of [`ops/with-pablo-admin`](../ops/with-pablo-admin): the coding agent's one root command here, which can only deploy    |

The site has no secrets and no settings of its own.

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

To go back, point the `A` record at Vercel again. Keep the Vercel project until
the server has proved itself.

## Day to day

```bash
sudo -u with-pablo /srv/with-pablo/deploy.sh          # what is on main
sudo -u with-pablo /srv/with-pablo/deploy.sh <sha>    # an earlier commit
```

Merging does not deploy to the server yet. A build that fails leaves the site as
it was, and a version that Caddy does not serve correctly is swapped back for
the one before.

A change under `ops/` reaches the server only when it is deployed and then
installed. Read what changed first, since it runs as root:

```bash
sudo bash /srv/with-pablo/app/ops/install.sh
```

To take the coding agent's access to this site away:

```bash
sudo rm /etc/sudoers.d/claude-with-pablo /usr/local/sbin/with-pablo-admin
```
