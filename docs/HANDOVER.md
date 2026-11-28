# Handover — state of the work (2026-11-27)

For the next session (ZEN.COM case studies onward). Read with `CLAUDE.md`, `docs/BRIEF.md`,
`docs/DECISIONS.md`, `docs/VISUALS-PLAYBOOK.md` (§8 has the newest lessons) and `docs/MOTION.md`.
Update or delete this file when its items are done.

## Where the work lives

- Worktree: `~/.paradev/worktrees/personal_website/zapoznaj-sie-z-kontekstem-81e1e9fb`, branch
  `poznanie-kontekstu-projek-81e1e9fb`. Last commit: `85d7071` (Schneider cover fix).
- Committed in `a6f044f` (checkpoint) and the "Payments home cover" commit after it. The copy work runs in a
  separate workspace on branch `case-study-copy` (from `a6f044f`); merge it back when done.
- What these commits contain:
  - Docplanner Payments: `src/components/DpPayArea.astro` (slot 01), `DpPayWallet.astro` (02),
    `DpPayLoop.astro` (03), `DpPayCover.astro` (home cover), `src/assets/projects/docplanner-payments/`,
    plus wiring in `src/data/visuals.ts`, `src/pages/projects/[slug].astro`, `ProjectGrid.astro`,
    `src/styles/global.css` (`--pay-plate`), `scripts/check-cover-fragments.mjs` (cover entry).
  - Schneider: second poster's icons smaller and left-aligned (variant B) —
    `campaign/flyer-configurator.png` / `-hd.webp`, `SchneiderCover.astro`.
  - Docs: `DECISIONS.md`, `VISUALS-PLAYBOOK.md`, this file.

## Docplanner Payments — status

| Piece | Status |
|---|---|
| 01 Payments Area, 16:9 | Approved |
| 01 narrow (4:5) | Approved: desktop-only, camera-led (50.5 s), toasts centred |
| 02 Wallet (one phone + medallion avatars) | Approved: centred avatars, doctor's sparkles, exit B, desktop avatars +5% |
| 03 Call and response, 16:9 | Approved |
| 03 narrow (4:5) | Approved: camera-led, list → "See details" → frame 0 (19.7 s), Created column out of frame |
| Glitch audit of 01–03 | Done (7 fixes, see DECISIONS / playbook §8) |
| Home cover `DpPayCover` | Approved and committed ("Payments home cover" commit): author's scenario, Carry, Burst, 33 s desktop / 36 s phone card |

Still to do for Payments, after the cover is approved:
1. Decide whether the dev Jump panels/chips stay (dev-only) or go.
2. Full gates: `npm run build`, `npm run check:urls`, Lighthouse ≥ 95 (home + the case study;
   mobile TBT — two 70–80 ms load tasks at 4× CPU in 01–03 may cost ~50 ms), screenshots at
   390 / 768 / 1440 in light and dark reviewed by a fresh reviewer, a headed browser and Safari.
3. Commit when the author asks.

Known open nits: 02 patient medallion in the case study still has a ✓ badge (the author asked to
replace it on the cover; ask whether 02 should follow). The cover adds ~177 KB of inline SVG to the
home page.

## Next: ZEN.COM

BRIEF §4 lists two new case studies first in the order: **ZEN.COM — Cash** and **ZEN.COM —
ZENimator** (home grid order: ZENimator, Cash, Payments, Websites, Twisto, Schneider). Figma files
for ZEN.COM aren't linked yet (DECISIONS: "the author sends the links later") — ask for them.
Start with the playbook's checklist (§7): real assets inventory → the author picks per slot →
directions behind a dev switcher → Fable plans, Opus builds, Fable reviews; Fable takes over
only at the author's word (playbook §1 step 4).

## Tools

- Dev server: `npx astro dev --background` (port 4321); production check: `npm run build` then
  `npx astro preview`.
- Headless Chrome over CDP on :9333:
  `~/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell --remote-debugging-port=9333 --user-data-dir=<scratch>/chrome-prof about:blank`
  (open your own tabs via `/json/new`, close them after).
- QA toolkit: `scripts/qa/` (README has one example per tool and the playbook gate each serves):
  `capture.mjs`, `sheet.py`, `speed.mjs` + `speed.py`, `kfhash.mjs`, `overflow.mjs`, `seam.mjs`,
  `live.mjs`, `nojs.mjs`, `load.mjs`, `imgdiff.py`, shared `cdp.mjs`. Python tools need Pillow
  (run plain `python3`, not `-I`). No generic tool yet for sharpness at the largest zoom or caption
  contrast under the hover glass.
- To check when picking Payments up again (found by the toolkit's smoke test, not investigated):
  `nojs.mjs` reports 20–49 elements on the case-study page whose t=0 pose differs from the resting
  CSS (may be off-plate pieces hidden at frame 0, or a real "resting CSS = frame 0" gap);
  `load.mjs` at Fast 3G + 4× CPU flagged `illu-doctor.svg` visible before it had loaded (~8.5 s);
  `speed.py` flagged one multi-peak cover camera move at ~21.4 s (the cover is being rebuilt).
