# Framer exit plan

Goal: the new site is live on `arturskwarek.com` from the author's GitHub repo
and hosting, with nothing lost, before the Framer subscription is cancelled.

## Facts (checked 2026-11-16)

- Domain DNS: OVH (`dns20.ovh.net`, `ns20.ovh.net`). The domain is not held by
  Framer, so leaving Framer only needs DNS record changes at OVH.
- Current A records point to Framer: `31.43.161.6`, `31.43.160.6`;
  `www` is a CNAME to `sites.framer.app`.
- **Mail is on OVH** (MX `mx1/mx2/mx3.mail.ovh.net`, SPF
  `include:mx.ovh.com`). Change only the A/CNAME web records at cutover;
  leave MX and TXT untouched.
- Framer serves the site from `eu-central-1`; last publish 2026-08-13.
- Media lives on `framerusercontent.com` and disappears with the site —
  archive it first.

## Steps

1. **Archive** — run `scripts/archive-framer.sh` (44 files → `archive/framer/`).
   Also export anything only in the Framer editor (original source files,
   fonts, the hero video in full quality) — the CDN copies may be compressed.
2. **Build** the new site in this repo; keep the URLs listed in `CLAUDE.md`
   or add 301 redirects for them.
3. **Preview** on the host's temporary URL (or a subdomain such as
   `new.arturskwarek.com`) and pass the gates in `CLAUDE.md` → Verify.
4. **Cutover** — lower DNS TTL at OVH a day ahead, then point the apex and
   `www` to the new host; enable HTTPS on the host; check both `http` and
   `www` redirect to `https://arturskwarek.com`.
5. **Verify live** — every old URL returns 200 or 301, OG preview works
   (LinkedIn Post Inspector), sitemap submitted in Google Search Console.
6. **Cancel Framer** only after a few days live without issues. Remove the
   custom domain in Framer first so it doesn't keep claiming it.

## Deploy setup (OVH, one time)

The workflow `.github/workflows/deploy.yml` builds on every push and PR. The
deploy job stays off until these are set in GitHub → repo Settings →
Secrets and variables → Actions (the author enters credentials, never an agent):

| Kind | Name | Value |
|---|---|---|
| Secret | `OVH_HOST` | FTP/SFTP host from the OVH panel (e.g. `ftp.clusterXXX.hosting.ovh.net`) |
| Secret | `OVH_USER` | FTP login |
| Secret | `OVH_PASSWORD` | FTP password |
| Variable | `OVH_PROTOCOL` | `sftp` (Pro plan and up) or `ftp` (Perso; uses FTPS) — default `sftp` |
| Variable | `OVH_REMOTE_DIR` | Site root folder — default `www` |
| Variable | `DEPLOY_ENABLED` | `true` to turn deploys on |

The upload adds and overwrites files but never deletes on the server, so
nothing else in the hosting is touched. Clean old files by hand if needed.

Before cutover, check the domain is attached to the OVH hosting (Multisite)
with SSL (Let's Encrypt) enabled, and that its A/AAAA records in the zone are
the ones the OVH panel gives for that hosting.
