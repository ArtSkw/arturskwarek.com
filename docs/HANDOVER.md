# Handover — state of the work (2026-12-10, launch)

For the next session. Read with `CLAUDE.md`, `docs/BRIEF.md`, `docs/DECISIONS.md` (newest first) and
`docs/VISUALS-PLAYBOOK.md`. Update or delete this file when its items are done.

## Where the work lives

- Everything is on `main` (github.com/ArtSkw/arturskwarek.com). The launch branch
  `portfolio-layout-variants-dd92c7d5` merged `origin/main` and was fast-forwarded into it.
- A push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`); the repo is
  public (Pages on a free plan). Custom domain `arturskwarek.com` is set in the repo's Pages settings;
  DNS and mail stay at OVH (`docs/MIGRATION.md`). Framer is removed from the domain after the switch.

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
- **Security:** GitHub Pages can't send custom headers, so the `.htaccess` security headers and
  caching rules (tested on a local Apache, in git history) went with the move; Pages serves HTTPS
  (enforced) and caches for 10 minutes. `npm audit`: 0 vulnerabilities. No secrets tracked; `.paradev/interviews/` now ignored.

## Open items

1. **Lighthouse mobile, home: performance 74–76** (gate 95). Not the CSS: inlining all stylesheets
   measured no gain (LCP 6.0 → 5.9 s simulated; FCP 1.8 s). Observed LCP is ~1 s: the hero bubble
   appears when the intro reveals it, and Lighthouse's simulation charges everything requested
   before then (~2.4 MB: cover images and posters, nine webfonts incl. the covers' Nunito, Roboto,
   Lexend Deca and Work Sans, the intro video) to LCP. A fix means deferring cover images/fonts until
   after the intro, which changes how the covers arrive: an author call.
2. Small, low-risk follow-ups not done: preload only the `latin` subsets of Geist and Rethink Sans
   (`<Font preload={[{ subset: 'latin' }]}>`; latin-ext is preloaded today, ~34 KB).
3. Verify `arturskwarek.com` in GitHub account settings (Pages → verified domains, a TXT record at
   OVH) so no other account can claim it. `CHECK_URLS=true` is set, so CI runs the legacy-URL gate.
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
- Pages check before DNS: `curl -H 'Host: arturskwarek.com' http://185.199.108.153/` serves the site.
