# Decisions

Dated log of what the author approved, plus open questions. Newest first.

## Open

- **OVH hosting plan.** Which plan (Perso / Pro / Performance) decides SFTP vs
  FTP for deploys and whether SSH is available. Needed before the first deploy.
- **Site language.** English only (as today) or EN + PL.
- **"Request full case study".** Keep gated by email, or publish full case
  studies (with NDA-safe material).

## 2026-11-16

- **Stack: Astro** (static output). Zero JS by default, case studies as
  Markdown/MDX content collections, interactive islands (GSAP, three.js,
  React) only where a section needs them; output is plain files.
- **Hosting: the author's OVH web hosting**, deployed from GitHub Actions
  (`lftp` mirror of `dist/` over SFTP/FTP). Apache `.htaccess` handles https,
  www→apex and the 404 page.
- **Repo: `ArtSkw/personal-website`, private** until launch; can go public as a
  showcase afterwards.
- **Framer media archived** to `archive/framer/` (44 files, 19 MB), git-ignored.
- Leave Framer completely: code in the author's GitHub, site self-hosted,
  Framer subscription cancelled after cutover.
- Full refresh of layout and structure — the current site is a content source,
  not a design to port.
- The domain `arturskwarek.com` stays; its DNS and mail are at OVH.
