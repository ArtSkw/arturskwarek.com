# Handover — state of the work (2026-12-03)

For the next session. Read with `CLAUDE.md`, `docs/BRIEF.md`, `docs/DECISIONS.md` (the ZEN.COM Cash
sections 2026-11-28 → 2026-12-03 and the "Open" list at the top), `docs/VISUALS-PLAYBOOK.md`
(§9 holds the ZEN.COM lessons) and `docs/MOTION.md`. Update or delete this file when its items are
done.

## Where the work lives

- Worktree `~/.paradev/worktrees/personal_website/zen-cash`, branch `zen-cash` (not pushed).
  Dev server on :4321. Commits: `93a4df2` (WIP snapshot) and the commit after it (Cash slot 03 done
  for desktop, site-wide review).
- ZENimator content runs in a separate workspace on branch `zenimator`, created from `93a4df2`,
  dev server on :4340. Merge it back when its copy is picked.
- Git-ignored working material: `archive/zen-cash/` (Figma exports, directions, reviews with
  evidence), `archive/site-review/` (the site-wide review).

## ZEN.COM Cash — status

| Piece | Status |
|---|---|
| Slot 01 `CashHub.astro` (hub, Ria, locator) | Approved |
| Slot 02 `CashEuronet.astro` (Euronet ATM, ZenDS drawn kiosk) | Approved: review P1/P2 + bold A/B/C baked |
| Slot 03 `CashCard.astro` (card spread → shop → checkout → app top-up → distributor portal → confetti) | Desktop (16:9, 3:2) done: review 1 P1/P2 applied, bold A + C, reaction grammar, faster return (16:9 loop 32.35 s) |
| Slot 03 on phones (4:5) | To do after the author approves desktop: same acts, camera framed closer (Payments pattern); loop is 47 s now |
| Cash home cover | Not started |
| Copy (`src/content/projects/cash.md`, `draft: true`) | Rewrite to the new chapter order after the visuals; the author reviews copy last |

## Open items

1. The site-wide review (`archive/site-review/site-review-1.md`): the author picks which findings to apply.
2. ZEN polish pass after every project (DECISIONS "Open"): green ribbons in Cash 01–03, Zenek, halo discs.
3. Lighthouse home on mobile scores 82–93 (TBT 140–206 ms, LCP 2.8–4.3 s, noisy); the home page has no
   Cash changes, so this predates the branch — look at the covers' load work. `/projects/cash`:
   mobile 96, desktop 99, accessibility 100; SEO 63 only because the draft is `noindex`.
4. Type checking: `astro check` needs `@astrojs/check` + `typescript` (not installed; ask before adding).
5. Before main: widths 320/390/768/1024/1440 × light/dark reviewed by a fresh reviewer, a headed
   browser and Safari, the `.htaccess` DEFLATE rule verified on OVH.

## Tools

- Dev server: `npx astro dev --background` (port 4321); production check: `npm run build` then
  `npx astro preview` (a preview may already run on :4398).
- QA toolkit `scripts/qa/` (README). Seek with playback frozen; `kfhash.mjs` now hashes in the page
  (big visuals used to stall it). Headless Chrome:
  `~/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell --remote-debugging-port=<port> --user-data-dir=<scratch>/chrome-prof about:blank`
  — one port per agent, killed when done.
- Lighthouse from the npx cache: `~/.npm/_npx/0f94ee7615faf582/node_modules/.bin/lighthouse` with
  `CHROME_PATH` set to the headless shell above.
