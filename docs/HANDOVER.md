# Handover — state of the work (2026-12-10, after launch)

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

## After launch (2026-12-10, same day; details in `DECISIONS.md`)

- **Real-iPhone fixes:** every image and film is fetched during the intro (`src/scripts/fetch-ahead.ts`;
  home card images decoded ahead, then painted synchronously); keyframes go through `lean()` (Safari
  frame time); card hovers hit-test the link only; the case-nav pill is centred by layout.
- **Memory (Brave on iPhone reloaded the home page):** iOS killed the page for memory. Home covers'
  fully transparent scenes are hidden while clear (`src/scripts/clear-hide.ts`, gate
  `scripts/qa/clear-hide-check.mjs`): WebKit peak 1.7–2.1 → 1.0–1.1 GB. The author confirmed on the
  phone: no more reloads. Lesson in `VISUALS-PLAYBOOK.md` §6.
- **Intro:** the stage arrives as a parting curtain, then a 3:2 frame (284 × 189 desktop, 189 × 126
  phones); the contact sentence is a second hero message on every screen; the footer is one centred line.

## Motion polish (2026-12-10, afternoon; details in `DECISIONS.md`)

- Card hover "Tray" (glass blur always set, plate `visibility: hidden` at rest), presses on every
  button (0.96) and card (inner `.press` wrapper; a work card holds its press into the Plate
  transition), theme toggle "Weather" beats + "In character" hover, Home "In + hop", footer "Two
  currents" (paused off screen). Tokens `--ease-snap`, `--ease-drawer` (`DESIGN.md`).
- Measured against `origin/main` in headless Chrome: scroll and hover frame times equal (home 390,
  Cash 1440, all nine cards hovered), Lighthouse mobile home 64 = 64 (python static server, no
  compression), +1.4 KB gzip per page, bundles unchanged. Not yet felt in real Safari or on an
  iPhone: the Tray hover's 20 px blur over a live cover is the one to watch (12 px is the next step).

## Smoothness pass (2026-12-11; details in `DECISIONS.md`)

- Home intro: covers start building (Base.astro's held observers) and `clear-hide` starts ticking
  only on `intro-done`, sent ~200 ms after the last bubble pops; `clear-hide` skips paused elements
  whose times haven't moved and ticks every 250 ms. Bubble window at 390 px, 4x CPU: frames over
  34 ms 16 → 2, script in long frames 434 → 0 ms; 768 and 1440: none over 50 ms.
- Case-study pill: the morph is compositor-only (two plates crossfading with scale, sides
  translating, slot scaling); rest and afloat pixel-identical to before. Cash 390 at 4x, 500 ms of
  the scroll: paint 244 → 115 ms, layering 210 → 89 ms (a scroll with no morph at all: 81 / 61).
  Rule: anything that animates over a case study animates transform or opacity only.
- Universal (same day): the pill follows the scroll event, not an observer; every
  IntersectionObserver callback site-wide runs after the next frame in its own task (Base.astro).
  Checked on all six case studies at 390 and 1440, plus home intro, clear-hide gate, mid-page
  reload, home ↔ case navigation (animation counts equal to production). Still there: a visual's
  first start is one main-thread task (up to ~200 ms at 4x CPU); compositor motion runs through it.
- Measure with Long Animation Frames (`long-animation-frame` entries name the script) and a
  `devtools.timeline` trace bucketed by Paint / Layerize / TimerFire; LoAF found both causes.

## Theme toggle beats (2026-12-12; details in `DECISIONS.md`)

- Four compositor-only beats, alternating per theme; measured on home, Cash and Twisto at 390 px,
  4x CPU, scrolling: equal to no beat. Rule: on pages with visuals, animate whole elements by
  transform/opacity; SVG-internal motion, moving masks, dash offsets and individual `rotate`/`scale`
  repaint and re-layer the whole page.
- Pre-existing, not fixed: duplicate SVG ids from Figma-exported phone status bars in the visuals
  (`Vector`, `Battery`, …), on every page with them.

## Open items

1. **Lighthouse mobile, home: performance 74–83** (gate 95; 77–81 after fetch-ahead). Not the CSS: inlining all stylesheets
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
   and Safari. Not yet seen on a real device: the 3:2 intro frame, the card hover smoothness in Safari.
6. If the home page ever reloads on a phone again: DpPay is still the heaviest cover (~820 MB alone in
   WebKit before clear-hide; design-size raster for its camera); next levers are smaller cover images
   for 3× screens, then a card-size DpPay layout. Case studies don't run clear-hide (Cash: ~10 % saved,
   frames lost).

## Tools

- Dev server: `npx astro dev --background` (port 4321); production check: `npm run build` then
  `npx astro preview`.
- QA toolkit `scripts/qa/` (README). Headless Chrome:
  `~/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell --remote-debugging-port=<port> --user-data-dir=<scratch>/chrome-prof about:blank`
  — one port per agent, killed when done.
- Lighthouse from the npx cache: `~/.npm/_npx/0f94ee7615faf582/node_modules/.bin/lighthouse`. Use
  Chrome for Testing (`~/Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for
  Testing.app/Contents/MacOS/Google Chrome for Testing`) as `CHROME_PATH`: the headless shell reports
  NO_LCP on the home page.
- Memory in Safari's engine: Playwright WebKit (`webkit-2388` in `~/Library/Caches/ms-playwright`,
  driven by the playwright-core in the npx cache) with the iPhone 15 device, then
  `footprint -p <pid>` of its `com.apple.WebKit.WebContent` and `.GPU` processes while scrolling
  (match the `ms-playwright` path: Safari's own processes have the same name). RSS and Chrome's
  layer tree mislead.
- Pages check before DNS: `curl -H 'Host: arturskwarek.com' http://185.199.108.153/` serves the site.
