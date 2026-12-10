# Handover — state of the work (2026-12-10, launch)

For the next session. Read with `CLAUDE.md`, `docs/BRIEF.md`, `docs/DECISIONS.md` (newest first) and
`docs/VISUALS-PLAYBOOK.md`. Update or delete this file when its items are done.

## Where the work lives

- Everything is on `main` (github.com/ArtSkw/arturskwarek.com). The launch branch
  `portfolio-layout-variants-dd92c7d5` merged `origin/main` and was fast-forwarded into it.
- A push to `main` builds and, while the repo variable `DEPLOY_ENABLED=true` and the OVH secrets are
  set, uploads `dist/` to OVH (`.github/workflows/deploy.yml`). The domain still points to Framer;
  the author does DNS and the Framer exit (`docs/MIGRATION.md`).

## What shipped

- Home: intro (greeting into the face), settle entrance, messenger hero on phones, three-up side
  projects with 960×720 trailers (ZEN Design Team removed).
- Six case studies incl. ZEN.COM Cash and ZENimator; page transitions (Plate).
- 404 "You sent a link" (no nav or footer, stacked dashed replies).
- Favicon ("as" in Rethink Sans), touch icon, OG image. Headings Rethink Sans 600 (500 on the two
  home section headings); body Geist.

## Launch pass (2026-12-10)

- **Cleanup:** `src/dev/` (copy switcher; restore from git for a new copy round, see
  `COPY-PLAYBOOK.md`), avatar `intro-mobile.*`, five unused Schneider flyer PNGs, unused icons
  (email, github, linkedin, resume, x, Cash arrow-right, five wallet icons), CSS tokens `--fs-7`,
  `--tracking-tight`, `--line` and the `.laysw` rule. Built HTML unchanged apart from hashes.
  Tracked files 91.2 → 88.3 MB; `dist` about 78 MB (almost all video; nothing removed was shipped).
- **Security:** `.htaccess` sends nosniff, Referrer-Policy, X-Frame-Options SAMEORIGIN + CSP
  `frame-ancestors 'self'`, Permissions-Policy. Immutable caching only under `/_astro/`
  (`public/_astro/.htaccess`); favicons and `og.jpg` cache for a day. Tested on a local Apache 2.4.
  `npm audit`: 0 vulnerabilities. No secrets tracked; `.paradev/interviews/` now ignored.

## Open items

1. **Lighthouse mobile, home: performance 74–76** (gate 95). Not the CSS: inlining all stylesheets
   measured no gain (LCP 6.0 → 5.9 s simulated; FCP 1.8 s). Observed LCP is ~1 s: the hero bubble
   appears when the intro reveals it, and Lighthouse's simulation charges everything requested
   before then (~2.4 MB: cover images and posters, nine webfonts incl. the covers' Nunito, Roboto,
   Lexend Deca and Work Sans, the intro video) to LCP. A fix means deferring cover images/fonts until
   after the intro, which changes how the covers arrive: an author call.
2. Small, low-risk follow-ups not done: preload only the `latin` subsets of Geist and Rethink Sans
   (`<Font preload={[{ subset: 'latin' }]}>`; latin-ext is preloaded today, ~34 KB); HSTS once HTTPS
   on OVH is confirmed after cutover.
3. After cutover: verify the `.htaccess` headers, DEFLATE and the 404 on OVH (`curl -I`), then set
   `CHECK_URLS=true` so CI enforces the legacy-URL gate.
4. Type checking: `astro check` needs `@astrojs/check` + `typescript` (not installed; ask first).
5. Before announcing: widths 320/390/768/1024/1440 × light/dark by a fresh reviewer, a headed browser
   and Safari.

## Tools

- Dev server: `npx astro dev --background` (port 4321); production check: `npm run build` then
  `npx astro preview`.
- QA toolkit `scripts/qa/` (README). Headless Chrome:
  `~/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell --remote-debugging-port=<port> --user-data-dir=<scratch>/chrome-prof about:blank`
  — one port per agent, killed when done.
- Lighthouse from the npx cache: `~/.npm/_npx/0f94ee7615faf582/node_modules/.bin/lighthouse`. Use
  Chrome for Testing (`~/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for
  Testing.app/Contents/MacOS/Google Chrome for Testing`) as `CHROME_PATH`: the headless shell reports
  NO_LCP on the home page.
- Local Apache for `.htaccess` checks: macOS `/usr/sbin/httpd -f <conf>` with `DocumentRoot dist`,
  `AllowOverride FileInfo`, mod_headers/rewrite/deflate loaded.
