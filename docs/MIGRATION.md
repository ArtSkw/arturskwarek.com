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

## Hosting: GitHub Pages (2026-12-10)

The OVH hosting couldn't be ordered (payment issue), so the author chose GitHub Pages: the repo went
public, `.github/workflows/deploy.yml` deploys `dist/` from `main`, and the custom domain
`arturskwarek.com` is set in the repo's Pages settings. No `.htaccess` (Pages ignores it): Pages does
https and www→apex itself, serves `404.html` with a 404 status, and `/projects` is an Astro redirect
page to `/`.

DNS at OVH (zone `arturskwarek.com`), web records only; MX, SPF and other TXT stay as they are:

| Record | Before (Framer) | After (GitHub Pages) |
|---|---|---|
| `@` A | `31.43.160.6`, `31.43.161.6` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `@` AAAA | none | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| `www` CNAME | `sites.framer.app.` | `artskw.github.io.` |

After the switch: GitHub issues the certificate (minutes to an hour), then "Enforce HTTPS" is on.
Then remove the custom domain in Framer, and cancel Framer after a few days live.
