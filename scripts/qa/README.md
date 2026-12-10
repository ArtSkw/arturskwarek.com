# QA toolkit for case-study visuals and home covers

Small, dependency-free scripts that drive a headless Chrome over the DevTools protocol and measure
a looping visual instead of eyeballing it. They serve the author's gates in
[`docs/VISUALS-PLAYBOOK.md`](../../docs/VISUALS-PLAYBOOK.md): sec. 1 step 8 (the motion review loop),
sec. 6 (technical lessons) and sec. 8 (the glitch gate). Each script's header comment is its usage
(`node <script> --help`).

## Requirements

- Node >= 22 (global `fetch` and `WebSocket`; no npm packages).
- Python 3 with **Pillow** and **numpy** for the `.py` tools and the pixel diffs inside `seam`, `nojs`, `load`.
  Run them as plain `python3` (not `-I`: Pillow lives in the user site-packages).
- The dev server on `http://localhost:4321` (override: `BASE=...`), and a headless Chrome with remote debugging on :9333
  (override: `CDP_PORT=...`):

  ```sh
  ~/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell \
    --remote-debugging-port=9333 --user-data-dir=<tmp>/chrome-prof about:blank
  ```

Every script opens its **own** tab and closes it at the end; leftover tabs skew frame-time numbers, so do not
run capture-heavy work in parallel with `live.mjs` / `load.mjs`. Judge sharpness at DPR 1 (headless draws blurred glass at DPR >= 2 after seeking).

## Common conventions

- `--url` is a path (`/projects/<slug>`, `/` for the home page) or a full URL. `--root` is the selector of the visual
  (the element whose `getAnimations({subtree:true})` are the loop); `--clip` is what to screenshot (default: the root).
  A home cover card: `--root '[data-x-cover]' --clip '.preview:has([data-x-cover])'`.
- Widths below 500 get touch emulation (mobile metrics, `hover: none`, `pointer: coarse`).
- Output goes where you point `--out` (use the scratchpad, not the repo).

## Tools

| Tool | What it does | Example |
|---|---|---|
| `cdp.mjs` | Shared library, not run directly: CDP client, `openPage()` (own tab, device, theme, reduced motion, touch, no-JS, Fast 3G, CPU throttle, console + CLS + long-task capture), `seek`/`shot` helpers. | |
| `capture.mjs` | Freeze the visual's animations at times and screenshot a clip, at several widths, light/dark, no-JS/reduced still. Slots and covers. Gate: dense freezing around every transition (sec. 1.8.2). | `node capture.mjs --url /projects/x --root '[data-hero]' --out $T/f --widths 1440,768,390 --step 150` |
| `sheet.py` | Contact sheet with labels from frames. | `python3 sheet.py $T/sheet.png 4 360 $T/f/390l-*.png` |
| `speed.mjs` + `speed.py` | Sample element boxes at 60 fps through the loop, then a per-move speed table (travel, peak px/frame and H/s, where the peak sits, peak count, re-accelerations); flags MULTI-PEAK, WOBBLE, JERK, and shows hard cuts as one-frame jumps. Gate: "bell-shaped speed curve, no wobble" (1.8.3) and `docs/MOTION.md` speed bands. | `node speed.mjs --url /projects/x --root '[data-hero]' --track world='[data-k=world]' --track cur='[data-k=cur]' --camera world --out $T/s.json && python3 speed.py $T/s.json` |
| `kfhash.mjs` | Hash every animation's timing + keyframes (+ DOM and t=0 computed styles with `--dom`); `--compare` two runs to prove "unchanged" after a refactor. | `node kfhash.mjs --url /projects/x --root '[data-hero]' --out $T/a.json --dom` then `node kfhash.mjs --compare $T/a.json $T/b.json` |
| `overflow.mjs` | `scrollWidth` vs `innerWidth` at widths x themes after scrolling the page through; lists offenders; exit 1 on overflow. Gate: dev panels never move the page (sec. 8). | `node overflow.mjs --url /projects/x --widths 360,393,768,1280` |
| `seam.mjs` | Loop seam: per-frame pixel change D-600..D+600 ms, frame 0 of N cycles pixel-identical, computed pose at t=0 vs t=D-0.5 (last keyframe == first). Gate: "frame 0 of each cycle identical", "last keyframe on every track" (sec. 8). | `node seam.mjs --url /projects/x --root '[data-hero]' --out $T/seam --width 390` |
| `live.mjs` | One-tab runtime glitch checks: frame times + long tasks, loop holds off-screen, theme toggle and reduced-motion toggle mid-loop, resize across 16:9 <-> 4:5, 3 cycles at x10 with heap before/after, freeze/resume, console; `FLAG:` lines, exit 1. Gate: sec. 8 "pause/resume, resize, theme, frame times, flat memory". | `node live.mjs --url /projects/x --root '[data-hero]' --out $T/live --width 1440 --resize 500` |
| `nojs.mjs` | Stills with JS off vs reduced motion vs JS at t=0 (pixel diffs), CLS per load, and "resting CSS == frame 0" (pose with animations cancelled vs t=0). Gate: no-JS / reduced motion, no CLS, resting CSS is frame 0 (sec. 8, CLAUDE.md "must not break"). | `node nojs.mjs --url /projects/x --root '[data-hero]' --out $T/nojs --widths 390,1440` |
| `load.mjs` | Throttled load (`--net --cpu 4`): screencasts every painted frame with the visual scrolled on screen, logs its state over time, flags lazy images visible but not decoded, lists frames that change (blink, blank frame, pop-in) and writes `sheet.png`. Gate: "no CLS; lazy images loaded before they're seen (Fast 3G + 4x CPU)" (sec. 8). | `node load.mjs --url /projects/x --root '[data-hero]' --out $T/load --width 390 --net --cpu 4` |
| `lean-check.mjs` | Self-check for `src/scripts/lean-keyframes.ts`: a lean track stays within tolerance of the dense one (0.3 px, 0.05°, scale 0.0004), keeps cuts, shape changes and each run's units, and leaves tracks it can't read untouched. Exit 1 on a failure. | `node scripts/qa/lean-check.mjs` |
| `clear-hide-check.mjs` | Gate for `src/scripts/clear-hide.ts`: every frame while scrolling, an element it hid that renders above opacity 0 is a miss; exit 1 on a miss or console error. | `node scripts/qa/clear-hide-check.mjs --width 390` |
| `imgdiff.py` | `pair` (mean/% changed/bbox, heat map), `series` (change per consecutive frame), `shift` (sub-pixel translation by phase correlation: hand-over layers <= 0.5 px, sec. 1.8.3), `film` (used by `load.mjs`). | `python3 imgdiff.py shift a.png b.png 0 0 300 200` |

`$T` = any scratch directory.

## Not here on purpose

- The cover-fragments gate (a layer of another shot showing as a strip at a card's edge) is
  [`scripts/check-cover-fragments.mjs`](../check-cover-fragments.mjs); run it as documented in its header.
- Lighthouse (>= 95), the production build and `check:urls` stay with `npm run build` / `npm run check:urls`.
- Image sharpness at the largest zoom (playbook sec. 6) and caption contrast under hover glass have no generic tool yet.
