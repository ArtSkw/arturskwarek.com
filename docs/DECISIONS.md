# Decisions

Dated log of what the author approved, plus open questions. Newest first.

## Open

- **OVH hosting plan.** Which plan (Perso / Pro / Performance) decides SFTP vs
  FTP for deploys and whether SSH is available. Needed before the first deploy.
- **"Request full case study".** NDA is cleared (see below); decide whether the
  email gate goes away and case studies are fully public.
- **Figma files.** The author sends the links later. ZEN.COM is not among the
  Figma account's plans (Docplanner is a view-only guest seat).

- **ZEN.COM polish pass, after every project is done (author, 2026-12-01).**
  - Green ribbons: ZEN's thick green brush ribbon carrying money, for Cash slots 01, 02 and 03,
    added once all content, flows and screens are right. Source vectors and variants: Figma
    Onboarding 2.0 `Mdm0dh3nFW1IzyS28YGWJ0`, node `2202:148976`; rebuild them faithfully and
    animate them fluidly.
  - Zenek (the ZenDS mascot) in slot 02's Drawn style: only with animation at the level of
    ZENimator or the real app (bouncy, fluid).
  - Halo discs behind devices (ZenDS ground): reconsider.
  - Ribbon look reference (author, 2026-12-02): the CashCard landing's green brush strokes — thick
    strokes fading from ZEN green to pale green, round ends, a detached "drip" dot at the start —
    used as rings around the cards and as icon line work (screenshots in
    `archive/zen-cash/research/cashcard-landing/`). The author sees a green, helpful, living
    ribbon across all ZEN.COM visuals as a strong later direction.

## 2026-12-14 (Lighthouse & Apple.com-style performance pass — zero visual loss)

- **Goal:** push Lighthouse Performance ≥ 95 across home and every case study (desktop and mobile)
  with Apple.com-grade loading speed and fluidity while keeping every animation, living visual, hover
  glass effect, view transition and accessibility feature intact.
- **Per-route CSS splitting + inlining:** replaced `src/pages/projects/[slug].astro` with shared
  `src/components/CaseStudyPage.astro` and six static project routes (`src/pages/projects/*.astro`),
  each importing only its own three visual components (eliminating the shared 41 KB gzipped
  `_slug_.css` bundle), and enabled `build.inlineStylesheets: 'always'` in `astro.config.mjs` to
  eliminate all render-blocking stylesheet round-trips.
- **Accessibility 96 → 100 on home desktop:** added explicit `aria-label` to `a.preview` in
  `ProjectGrid.astro` and `SideProjects.astro` so links keep an accessible name even while the
  Tray hover caption is `visibility: hidden` at rest on fine pointers.
- **Externalized static CashCard SVGs:** added `xmlns` to the 7 non-animated CashCard SVGs
  (`card{20,30,100,200,300,400,600}.svg`) and rendered them via `?url` + `<img loading="lazy">` in
  `CashCover.astro` and `CashCard.astro` (keeping animated `card50.svg` inline), cutting 121 KB raw
  from home HTML and 211 KB raw from `/projects/cash/`.
- **Critical-path & media discipline:**
  - `Base.astro`: preloaded only `latin` subsets of Geist and Rethink Sans (`-33 KB`), plus a
    `<slot name="head" />` used on home to preload `face-poster.webp` with `fetchpriority="high"`.
  - `Hero.astro` / `index.astro`: held the 5 cover-only webfonts (Nunito, Roboto, Work Sans, Lexend
    Deca — 173 KB) and `video.loop` (`face-loop.mp4`, 88 KB) off the initial critical path until
    `1.2–1.4 s` into the intro (well before covers reveal or the loop hands over; untouched on
    repeat visits / no-JS).
  - `TwistoCover.astro` & `HeroVideo.astro`: `preload="none"` + lazy `data-poster` hydration in
    `TwistoCover` (eliminating 436 KB of hidden eager video/poster fetches).
  - `fetch-ahead.ts`: moved home prefetch start from `intro-start` to `intro-landed` in
    `requestIdleCallback`, and switched video prefetching to an `IntersectionObserver` with
    `rootMargin: '800px 0px'` (Apple.com-style 1-viewport runway instead of dumping 4 MB of chapter
    videos at `t = 40 ms`).
  - Converted video posters in `ZenimatorCover.astro`, `TwistoCover.astro`, `ScreenVideo.astro` and
    `VideoPair.astro` to WebP via `getImage`, and tightened responsive `widths`/`sizes` + `loading="lazy"`
    on `SchneiderCover.astro`, `TwistoCover.astro`, `DpWebCover.astro`, `SideProjects.astro` and
    `CashHub.astro` (`-639 to -868 KiB` wasted image bytes on home).
  - `intro-fx.ts`: capped Living Dither redraws to ~24 fps and stopped loop draws once the GPU fade
    completes.
- **Zero-visual-change LCP pre-rasterization:** changed `opacity: 0` → `opacity: 0.01` on
  `@keyframes settle` (`global.css`) and `opacity: 0` → `opacity: 0.001` (+ `pointer-events: none`)
  on `:global(html.intro:not(.i-said)) .bubble` (`Hero.astro`, matching Split covers in
  `index.astro`), keeping entrance motion identical while preventing Chromium from delaying LCP by
  630 ms–4.9 s.
- **Measured (gzipped `dist/`, Lighthouse CLI + Chrome for Testing):**
  - Home mobile: **70 → 98** / 100 / 100 / 100 (LCP `5.7 s → 1.9 s`, TBT `340 → 50 ms`, CLS `0`, `2,755 → 1,778 KB`).
  - Home desktop: **90 → 99** / **96 → 100** / 100 / 100 (FCP `0.5 → 0.3 s`, LCP `2.0 → 1.0 s`, TBT `0 ms`, `2,575 → 1,601 KB`).
  - Case studies (mobile): Cash **81 → 100** (LCP `4.8 → 1.4 s`), Docplanner Payments **99**,
    Docplanner Web **100**, Twisto **100**, Schneider Electric **100**, ZENimator **100** (`draft`
    `noindex` intentional). Verified visually across Desktop & Mobile, Light & Dark, 0 broken images
    and 0 console errors.

## 2026-12-13 (home covers: Schneider flyers, the Websites blog)

- **Schneider Electric, the two Edge Computing flyers (approved):** they touched the card's top and
  bottom. They now stand whole in the card: at most 94% of its height and the row at most 92% of
  its width, drifting right 0.10 W (less on a phone card, keeping 0.03 W clear of the sides).
- **Docplanner Websites, the clinics blog (approved):** its articles aren't the draw and further
  down its right column runs empty, so it is a glimpse now: no still on its top, its scroll eases in
  as it lands, 0.3 of the view into the first row of articles, and on to the builder while still
  moving (2.6 s lead instead of 3.9 s; the loop is ~20.9 s).

## 2026-12-13 (intro arrival: circular opening + Living Dither, centering fix)

- **Circular opening + Living Dither** (author, replacing the parting curtain; explored alongside
  stepped pixel lock-in, tile mosaic and RPG pixel art — bespoke animated RPG pixel art deferred to
  a later pass): the intro now emerges from a zero-radius circle centred on the face into the 3:2
  rounded frame (`820 ms`, `cubic-bezier(0.45, 0, 0.15, 1)`), mirroring the circular close into the
  avatar. The clip plays continuously from `t = 0` (no 400 ms pause/resume). During the friendly
  salute (`0 -> 0.90 s`), `src/scripts/intro-fx.ts` renders a 5-tone ordered 4×4 Bayer dither in
  theme-matched ink/surface tones (`189×126` desktop / `126×84` phones — uniform ~1.5 CSS px dots,
  zero moiré, ~86 KB / ~42 KB WebKit GPU backing) with local clarity and contrast boosted on the
  face and beard. From `0.90 -> 1.60 s`, warm real colour blooms outward from the face through the
  dither, and from `1.28 s` a pure GPU-composited `opacity: 1 -> 0` fade (`720 ms`, backdated if a
  frame slips) melts it seamlessly into live waving video; the canvas tears down (`width = height = 0`,
  removed) only on `fade.finished`, cleanly before the close at `2.18 s`. Zero extra network assets;
  readbacks skip duplicate frames on 120 Hz displays; skipped immediately on input or reduced motion.
- **Intro vertical centering fix** (author: the intro frame occasionally sat ~90 px too low): in
  Split layout, `.hello` fell back to `--foot-h: 7rem` (112 px, left over from the taller pre-launch
  footer) until `index.astro`'s `ResizeObserver` updated it to the real single-line footer (~21 px);
  when `begin()` measured `.face` before that tick, `.reel` shifted down by ~91 px. Now
  `--foot-h` defaults to `1.5rem` and is set synchronously before `ResizeObserver`, and `Hero.astro`
  keeps `.reel` pinned to the viewport centre via `placeStage()` across `hero`/`footer` resizes and
  `document.fonts.ready`, snapshotting the live `.face` rect when `close()` starts.

## 2026-12-12 (intro close: the circle never turns back into a rectangle)

- **Author:** on the way from the centre to the avatar the circle sometimes flashed a square or
  rectangle and back. Reproduced in Safari's engine (WebKit) by holding the main thread 400 ms
  mid-close: the movement kept going on the compositor while the mask stayed behind, so the full frame
  travelled to the corner and a 74 × 50 rectangle sat on the avatar for ~0.4 s before snapping to the
  circle. Chrome kept the one animation together; WebKit split it.
- **Fix:** the close sets movement and mask together each frame from one progress (same curves,
  timing and shapes as before). In every engine a busy frame now makes the whole close wait, never
  come apart. Verified in WebKit and Chrome at 390 and 1440, with and without the held thread.

## 2026-12-12 (theme toggle: second beats, compositor-only)

- **Two beats per theme, alternating** (author; ideas and timing by Fable 5.2): by day the cloud and
  "Stretch" (2 s: the rays gather, unfurl a quarter turn as the disc swells, hold, settle; first cut
  at 900 ms was too quick to notice), at night the comet and "Star" (a filled four-point star pops in
  the moon's hollow, twinkles, spins out; the crescent glances at it). Cloud enlarged 1.25x and moved
  so every ray it meets is hidden whole or left whole (the old one left a sliver: "a smudge").
- **Cadence**: first at 2.5 s, then every 6.5 ± 1.5 s, at most 10 per theme; also in the floating
  pill and while scrolling (author). Held only by hover under a real pointer, focus, or a click, tap
  or key in the last 0.6 s. After a switch the new icon gets 3 s of calm, then its own beats (phones
  keep :hover after a tap, which had held them for good).
- **Compositor-only**: every moving part is its own layer moved by `transform`/`opacity` (no moving
  mask, no dash offset, no individual `rotate`/`scale`, which measured off the compositor). A beat
  played over scrolling Cash at 4x CPU went from ~300 ms of page re-layering per second to noise.

## 2026-12-11 (smoothness: intro bubbles, case-study pill)

- **Intro bubbles get the main thread** (author: the bubbles after the avatar lands sometimes
  stuttered, mostly on phones). Measured: the covers' build (held observers released on
  `intro-landed`) and `clear-hide`'s ticks (~400 animations judged every 150 ms) ran inside the
  bubble sequence. Now both wait for `intro-done`, sent when the message is written; `clear-hide`
  reuses its verdict for paused elements and ticks every 250 ms (gate `clear-hide-check.mjs`: 0
  missed at 390 and 1440).
- **The pill morphs on the compositor** (author: the top nav turning into the floating pill
  lagged on Cash and Payments). Animating padding, radius, slot width, background, shadow or blur
  repainted the pill, and with live visuals on the page every repaint re-layers the whole page.
  Now the pill's layout is fixed and only transform and opacity move: the tile and the glass are
  two plates that crossfade, each scaled toward the other's size; the button sides part; the
  progress slot scales open. Same look at rest and afloat (pixel-identical). Lesson: on pages
  with visuals, UI motion animates transform and opacity only.
- **Fixes are universal** (author, after the pill still lagged on Websites: a fix works on every
  page and every transition, not only the pages named). The lag's cause was shared: every visual
  starts or builds in an IntersectionObserver callback, the browser runs all of them in one task,
  and the pill waited in that task behind whichever visual entered as the user scrolled (Websites:
  the editor, 200 ms at 4x CPU). Now (1) the pill reads the scroll position in the scroll event,
  so it changes in the frame the page crosses its edge, and (2) Base.astro delivers every
  observer callback on every page as its own task after the next frame is drawn, so no start-up
  blocks a frame that UI is answering in. Measured on all six case studies at 390 and 1440: the
  pill switches 1–8 ms after the crossing frame; during a 206 ms start-up the compositor still
  drew 12 frames of the morph.

## 2026-12-10 (after launch: motion polish)

- **Card hover "Tray"** (author's pick over Rise and One piece; three directions by Fable 5.2): on
  fine pointers the plate slides up from below the card's edge (240 ms in, 160 ms out,
  `--ease-drawer`), never fading; its text rides with it. Work and side-project cards alike. The glass
  blur is always set on the plate and the plate is `visibility: hidden` at rest, so the blur is ready
  before the first frame (Safari built it on frame one when it was switched on with the hover, the
  likely cause of the "sloppy" feel) and costs no scrolled frame. Focus shows it at once; reduced
  motion fades it in place.
- **Press everywhere**: buttons and icon buttons `scale: 0.96`, down in 100 ms, back in 180 ms
  (`--ease-snap`); the visuals' play/pause toggles move from 0.92 to 0.96. Cards: their content (an
  inner `.press` wrapper, not the link) and lift sink 1.5% (side projects 2%); a click on a work card
  holds the press until the page swaps, so the Plate transition grows from what is on screen. iOS:
  a document touch listener makes `:active` work; no tap highlight on these controls.
- **Theme toggle "Weather"** (author's pick over Breath and Eclipse): now and then a cloud drifts past
  the sun, or a comet crosses the moon; first beat 3 s after load, then every 10 ± 2 s, at most 6 per
  page view (author: more often than the first 18 s), only when idle, in view and not in the floating
  pill; none after a click or with reduced motion. The click is a sunset (old icon sinks, new one
  rises from above, clipped by the button's circle).
- **Theme toggle hover "In character"** (author's pick over Hop and Somersault; replaces the plain
  −20° turn): the sun's disc or the moon fills solid; the sun beams while hovered (rays turn 45° and
  grow 12%, the disc swells 10%, both ease back on leaving); the moon rocks once like a cradle (640 ms).
- **Footer wave "Two currents"** (author's pick over Swell and Boat): the two lines flow at their own
  pace, half a wavelength apart, the pair bobs; hovering the line speeds the water up. Paused while
  the footer is off screen.
- **Home icon hover "In + hop"** (author's pick over Lift, Hop and Someone's in): the door fills solid
  and the house hops once (squash, jump, land, the roof lagging like a lid; 440 ms, one-shot on
  pointer entry). Every door-opening version (narrowing, a leaf, a gap) read as dirt at 18 px:
  at this size, move or fill what is there, never add thin strokes.

## 2026-12-08

- **Home "Stages" settled to one form** (author): Focus hand-over (scenes recede to 25% as they
  leave or approach, linked to scroll), no pill, the card hover "bar". The dev switcher keeps only
  Current vs Stages; Flow, the pill, the hover variants and the covers "Still" toggle are removed.
- **Card hover = "bar"** (author's pick from Fable's bar / Apple-style capsule / Linear-style
  caption below): an opaque plate 6 px inside the card's foot, the same space above and below its
  text; title over the plain `descriptor` on the left, years on the right (side projects: title
  over the description, GitHub on the right). Transform and opacity only.
- **Card descriptors on the home grid**: the six `descriptor` lines the author approved on
  2026-12-03 (branch `zenimator-case-study`) are copied verbatim into the front matter here; the
  sector is no longer shown on the cards.
- **Home section headings: 22 px** (`--fs-section`, one level below 28 px), Lato 700, until the
  whole type scale is remapped into one minimal scale.

- **Hover bar spacing fixed**: the caption's inner wrapper was named `.label` and picked up the
  global `.label { margin-bottom: 1rem }` (16 px of extra space under the text). Renamed to `.txt`;
  padding 14/10 px so the cap top and the baseline sit ~16.5 px from the plate's edges (measured).
- **Gradient edge on cover cards and case-study visual frames** (author, after linear.app): a 1 px
  hairline that catches light at the top and fades down (`--edge-hi` → `--edge-lo`, global
  `.edge` / chapter plates and stages). Replaces the solid `--line` ring on the cards and the
  Docplanner plates' 6% inset rings. Dev switcher compares Top light / Corner / Solid. Static,
  no measurable scroll cost (work grid trace: 2.5–3.7 ms main thread per frame either way).
- **Lato headings one weight lower** (author): 400 (Google's Lato has no 600; 700 → 400 is the
  next step). The dev switcher keeps 700 for comparison.
- **"See my work" reply in Stages (in review)**: instead of the lone scroll arrow, a second reply
  on `--surface` next to "Let's talk" (Beside) or under it (Below); its ↓ dips twice when the page
  settles and drops through on hover (spec by Fable 5.2); click glides to the work scene. The old
  arrow stays as a third option until the pick.

- **Headings: Ubuntu replaces Lato** (author): Ubuntu Sans 600 by default (Google's classic Ubuntu
  has no 600); classic Ubuntu 500 and 700 stay on the dev switcher until the pick. Same sizes.
- **Edge picked: Corner**, toned down to about a `--line` border's strength (light 10% → 5.5% black,
  dark 11% → 5% white). Top light and Solid removed.
- **"See my work" placement picked**: beside "Let's talk" on wider screens, under it on phones
  (≤ 40rem). The old scroll arrow is removed. Both answers share the same shape (author's question:
  two answer options); switcher compares both tailed (default) vs plain pills.
- **"Let's talk" icon (in review)**: Hugeicons free (stroke 1.5) candidates on the switcher: video
  (default; the link books a call), calendar, chat, chatting, and the old arrow. SVGs copied into
  `src/assets/icons/talk-*.svg` (no package added).
- **Hover bar always dark** (author): `--plate` #1c1c1e in both themes, its own hairline lit from
  the top (the cards' edge is lit from the corner). "Dark glass" (80% plate, saturate 180% + blur
  20 px, apple.com nav style) on the switcher: the blur exists only while a card is hovered or
  focused, fine pointers only. Measured at DPR 2: hover sweeps 0/480 frames over 20 ms (glass) vs
  1/481 (solid); wheel scroll with the pointer over the cards identical (2/60 both).

- **Picks (author)**: replies both tailed; "Let's talk" icon = Hugeicons "Chatting"
  (`src/assets/icons/talk.svg`); hover bar = dark glass on fine pointers (opaque on touch);
  headings Ubuntu Sans 600. Losing variants and classic Ubuntu removed; the switcher keeps only
  Current / Stages (+ the transition under review).
- **Stages, paged (in review)**: on windows ≥ 64rem wide and ≥ 37.5rem tall, one wheel notch or
  trackpad gesture moves exactly one stage (hello → work → after hours → footer). Each scene is one
  screen and its cards are sized to fit it: work 3 × 2 and after hours 2 × 2, all 4:3, width from
  the height left (`--st-avail`), so nothing scrolls inside a scene. CSS mandatory snap alone was
  not enough: when a trackpad gesture ends it settles on the *nearest* scene, so short flicks
  sprang back (the "sticking" the author felt); a small wheel handler moves one stop per gesture
  and absorbs trackpad momentum. Keyboard paging is native (mandatory snap); keyboard focus brings
  its scene in. Transitions (spec by Fable 5.2), switcher: **Depth** (content pinned to the screen,
  the leaving scene passes the camera to 1.06 and fades, the next arrives from 0.94, slight
  overlap) vs **Page** (scenes slide, fades only). Native smooth scroll, ~470 ms per stage.
  Phones, portrait tablets and short windows keep the flow (proximity snap, full-size cards).

- **Stages transition: Page** (author's pick over Depth, which is removed): scenes slide by and
  their content fades in over its entry and out over its exit (named-range keyframes, so it holds
  for a scene of any height).
- **Work keeps its full-width bento** (author: it needn't fit one screen; the cards' container
  wider than the text was the part he liked). The work scene is taller than a screen: inside it
  the page scrolls freely, and the paging acts only at its ends: a gesture that runs into the
  top or the end stops there, the next one moves to the neighbouring stage (and from after hours
  back up to the end of the work grid). After hours keeps its bento, held to one screen.
- **Home section headings: 17 px** (`--fs-6`, one level below 22 px); the temporary
  `--fs-section` token is gone.

- **After hours as wide as work** (author): its bento at the full grid width; like work it may be
  taller than a screen and scrolls freely inside, paging only at its ends.
- **Smooth inside the grids** (author: "nothing may jump"): a wheel or trackpad step that would
  run past a tall scene's top or end is landed exactly on it (before, the snap pulled the page
  back 25–30 px: a visible bounce; now 0 backward moves, measured per frame); while the page
  scrolls, the cards take no pointer, so hover bars don't flicker as cards pass under a resting
  cursor. Remaining: 3–7 single missed frames per pass while the Schneider cover scrolls into
  view (0 when idle, same in the Current layout); it's that cover's own raster cost, to fix in
  the cover.

- **Stages shelved** (author): off the switcher for now; its code stays (a stored "stages" choice
  falls back to Current).
- **New variant in review: "Split"** (author's brief, after vicentecr.uz; replaces the first Split
  proposal, a drawer panel beside the bento in Scroll and Fit versions, which is deleted): on
  desktop-sized windows (≥ 64rem × 40rem) a narrow fixed left column with no background (the face
  and the message in its middle, the footer at its foot) and, on the right, the covers as in Current:
  the work bento at full size, then after hours as four small 4:3 cards in one row (title only on
  the plate), so side projects don't compete with work. Load: only the message is written, in the
  column's bottom-left corner; once said it glides (900 ms, FLIP) to the column's middle while the
  covers arrive card by card and the footer fades in. Phones and tablets keep Current. Compared
  with Current; not picked yet.
- **Split, round 2** (author's brief; motion spec by Fable 5.2): the footer's contact sentence
  becomes a second message from him under the first (grouped like a chat: the first loses its tail;
  second typing dots; FLIP pushes), then "Let's talk"; the footer keeps only its last row. Case
  studies in Split: the text in the same left column, one panel at a time (overview with title,
  intro and facts as a plain list; then chapters 1–3), switching as the visuals on the right pass
  mid-screen (screen-tall stops; chapter 1's visual holds while the overview hands over), direction-
  aware crossfade, three index dots; the pill nav unchanged; the footer minimal. If a panel doesn't
  fit the column, the page stays stacked. Below 64rem × 44rem: the stacked case study.
- **Split, round 3** (author): the text panel is centred on the visual's centre (mid-screen); the
  chapter text matches the intro's size (--fs-5). The top pill gives way on desktop Split to
  controls in the left column (CaseControls.astro): the face (home), a capsule with reading progress
  that turns into "back to top" on hover, previous / next, theme; Apple-like grey round buttons.
  Three placements were compared (spec by Fable 5.2); the author picked **a — a row at the
  column's top, one bar** (the others deleted). The capsule opens only once the page scrolls.
- **Split, round 4** (author): the text switches when the next visual has reached the middle of the
  screen, at the same place in both directions (each stop takes over within 20% of a screen of
  its visual's centred position; overview ↔ chapter 1 share a still visual: halfway).
- **Page transitions home ↔ case study** (author: "premium, not dry"; not the first-visit intro;
  spec by Fable 5.2): two to compare (dev switcher "Transition"): **plate** (default) — the clicked
  card's cover grows into the case study's first visual, and back; **fade** — no shared element,
  the new page rises 12 px. In Split the left column's content leaves and arrives on its own and
  "Made with love" stays put. Not picked yet.
- **A third layout, "Column"** (author's brief, after davidhuynh.se and whepworth.co; spec by Fable
  5.2): Current's hero, then the work as big 4:3 covers one after another in a centred 52rem
  column, each with its caption always visible under it (company mark, title, years; the
  descriptor); hover: the cover's content leans in 1.5% inside a still frame and an arrow joins
  the title; each card rises in once. After hours in two versions to compare (dev switcher):
  one column of 16:9 cards, or a two-column bento with titles only. Case studies: as Current.
  Compared with Current and Split; not picked yet.
  Round 2 (author): the column is wider (64rem, was 52rem); side cards in every version keep the
  work covers' corners and edge and their line under them; a third side version, "three in a
  row", leaves ZEN Design Team out.
- **Split is the site's layout** (author, 2026-12-08): picked over Current, Column and Stages, which
  are deleted (Stages' "See my work" reply too). `<html data-layout="split">` is set in Base.astro
  for every page; Split's CSS applies from desktop-sized windows, below that the page reads top to
  bottom as before. The dev switcher keeps only the page transition (plate / fade), still open.
- **Split intro starts centred** (author, 2026-12-08): the message (face, typing, two bubbles,
  stamp) is written in the middle of the screen, then glides across and up into the left column in
  one move (FLIP, 1 s, cubic-bezier(0.5, 0, 0.15, 1), after a 200 ms beat with the message complete,
  at 3 s). Covers arrive in the message's wake: the bento's right column first (from 420 ms), then
  its left column (from 680 ms), then after hours. A skip glides in 520 ms while the covers fade in
  together (280 ms, no rise). Covers take no clicks before they show. Timings: Fable 5.2's review.
- **After hours: three cards, no GitHub link, a full-card hover plate** (author, 2026-12-08). ZEN
  Design Team is off the site (its trailer files stay in `src/assets/side-projects`); Dino Mazes,
  Gustav's Forge and The Book of Magical Tales sit in one row (three columns from 48rem, one on
  phones). The GitHub button is gone: a click opens the live project. Hover/focus on fine pointers:
  the hover bar's dark glass plate at the card's foot, as tall as the title and the full
  description, the cover in view above it (as the work cards; a full-card plate was tried and
  dropped the same day). The description is clamped by card width so the bar never outgrows the
  card: full (≤ 4 lines) from 18rem cards (1440 px), 3 lines below, 2 below 16rem. Touch: a title bar.
- **Footer's last row** (author, 2026-12-08): one line on the right, "Made with love in ≈ Gdansk
  © 2026" (the sea moves; no name). It keeps the page transition's `foot` name.
- **Case study as an overlay: a variant to compare** (author, 2026-12-08; dev switcher "Case":
  Page / Overlay; desktop only, ≥ 64rem × 44rem; motion by Fable 5.2). The case page stays its own
  URL, but opens as a presentation over everything: a sheet with a 1.25rem margin over home, dimmed
  and blurred (a 160 px capture, `scripts/backdrop.mjs`; re-run it when home changes a lot). Inside:
  the face (home) and the theme at the top left; the text panel centred on the visual's middle (a
  panel too tall for that starts under the controls); the visual on the right; four dots under the
  visual at its left edge, one per stop, clickable. Scrolling swaps text and visual in place (a
  stop every 70% of a screen; no travel, no scroll-jacking). No footer, no prev / next arrows
  (author: confusing). Esc, the face and a click outside the sheet close it (history back when you
  came from home). Open: home recedes, the sheet rises 3vh from 0.965; close: it sinks, home returns.
  The scrollbar stays: hiding it changes the viewport and browsers then skip the page transition.
  Picked the same day (author): no top row at all (no face, no theme toggle) but a close button in
  the sheet's top right corner, so the text panels, the overview included, always sit on the
  visual's middle (a tall one reaches past it by the same amount at both ends); the dots centred
  under the visual, with arrows at its right edge that step through the parts, never to another
  project; a narrower gap between text and visual than on the page (`--cgap` clamp(2rem, 3vw,
  3rem)), so the visuals grow a little. Still open (dev
  switch "Facts"): the overview's facts as a list (as on the page) or a grid (years, role and team
  side by side, the scope under them), about 80–100 px shorter.
- **Case study back to one scrolling page, apple.com-style** (author, 2026-12-09; supersedes the
  case-study half of "Split is the site's layout" and the overlay layouts below: the fixed column
  with swapping text, the dots, the step arrows, A · Story, B · Keynote and C · Adaptive are gone;
  home keeps Split). The page from main again: wide visuals with the text between them in the
  narrow reading column, the pill nav. New hero after apple.com's product pages: a big title
  (`--fs-hero`), the intro under it in the reading column with its first paragraph as the lead (text
  colour), then the facts as a row of tiles as wide as the visuals (years, role, team, the wider
  scope; two columns on phones) instead of the card beside the intro. Compared with an
  **Overlay** (the same page as a sheet over the dimmed, blurred home, a close button instead of the
  nav); the author picked **Page** the same night, and the overlay code, backdrop capture and close
  icon were removed.
- **Case-study facts: Cards with chips** (author, 2026-12-09; B · Numbers, C · Highlights and the
  "Lines" wording compared and dropped). Three cards under the intro, as wide as the visuals: Role
  (years under it), Team (size under it) and a wider "What I did" card of broad chips, two rows high
  on desktop (its own row on tablets). Chips name the work plainly and broadly: design,
  development and marketing across areas (author: wider, more serious, more ambitious), never a vague
  category ("Payments & Fintech" became "End-to-end Payments": the author designed Docplanner's whole
  payment system). Stored in each project's `scope`.
- **Dev variant switcher removed** (author, 2026-12-09): no on-page switcher until the author asks for
  one again; `src/dev/LayoutSwitcher.astro` deleted. The copy switcher (CopySwitcher) stays for copy.
- **Page transition: Plate** (author, 2026-12-09; Fade dropped). Home ↔ case study, both ways,
  including the Home icon (it goes back in history when the page was opened from home, so home
  returns where it was). Rebuilt for smoothness under load (spec by Fable 5.2): only transform and
  opacity animate (the plate travels from the old rect by one transform keyframe; no size morph on
  the main thread); a lift when only one end is on screen; the new page's own animations wait until
  the transition ends; reduced motion gets a 150 ms crossfade. Speculation rules prefetch instead of
  prerender: activating a prerendered page dropped the transition about half the time in Chrome. The
  opt-in is also inlined first in every page's head (`@view-transition` in a `<style>`): without it
  Chrome skipped about 1 in 6 forward transitions ("ViewTransition opt-in disabled"); with it 18 of 18
  ran. Covers and visuals start (IntersectionObserver.observe) only after the transition, so the
  heavy home no longer competes with it (back home at 4× CPU: about 1.1 s to finish). Safari, whose
  pageswap has no navigation activation, takes the destination from the last link pressed.
- **Case nav: progress that works, and back to top** (author, 2026-12-09). The reading-progress bar
  in the floating pill never moved: the minifier folded `animation-timeline` into the `animation`
  shorthand, which browsers reject; the timeline now sits in its own rule. The bar is also a button
  ("Back to top"): on hover or focus it gives way to an up arrow, and a click scrolls to the top of
  the case study (instantly with reduced motion), moving focus to the title.
- **Home intro B: the greeting closes into the face** (author, 2026-12-09; spec by Fable 5.2; in
  review). On the first visit per session only the author shows: a big rounded landscape frame
  mid-screen, his own greeting, then the frame closes into the face circle at its home spot while
  the gesture is still going, and the message and covers arrive around it. Desktop (Split): he
  points and waves (source 1.0–5.5 s of `intro-avatar-desktop`). Stacked: he waves, then points
  down at the work (1.4–3.75 s and 4.95–8.3 s of `intro-avatar-mobile`, joined by a 0.2 s
  dissolve). The face loop is now a square crop (ping-pong of desktop 5.0–9.1 s). All films share one
  framing (see below), so the reel lands
  exactly on the loop. HEVC, AV1 and H.264 (BT.709): intro clips about 0.2 MB, loop 83–149 KB,
  fetched only when the intro runs. Skip on any input; no stage if the clip isn't ready in 800 ms
  or with Save-Data; none with reduced motion. Fable's first review, applied: the close is baked into
  keyframes in ratio space (size k^(1−p)) with the face centre as the pivot and y leading x; the
  message starts only after the landing (desktop typing 3150 ms, landing 3200; stacked 3800 vs
  3850); stacked is shorter (close at 3200 for 650 ms) and the work rises under the stage while he
  points at it (2700); no separate landing dip (stacked: a 0.97 give at the end of the close).
  Author's changes (2026-12-09): the stage is small and quiet (desktop up to 416 px wide, 30 % of
  the window; stacked up to 272 px; radius 20/16 px), so the taller stacked stage is dropped. The
  face circle is 64 px on desktop (was 52; 56 tried), paid for by the bubble's width, the stage
  shows the frame zoomed 1.25× around the face (same stage size), and the framing is
  tighter (face circle diameter 62 % of the frame height, loop re-cropped to 448 px), so the face
  fills the circle.
  Then (2026-12-09): one clip everywhere for now (the stacked waving-and-pointing-down clip is set
  aside; its files stay in `src/assets/avatar/`, unused); the stage a little narrower (desktop up
  to 368 px, stacked 248 px); it emerges slowly out of empty space (1.2 s: the frame opens from a
  soft window at its centre while it fades in, the picture settles from 1.08× and a 10 px blur;
  the clip waits still for 600 ms); on desktop the face lands at the column's foot, the chat is
  written there, then the whole chat glides to the column's middle (1.1 s) and stays; the face
  framing is tighter again (circle diameter 54 % of the frame height, loop 392 px).
  Then (2026-12-10): on desktop the covers wait for the chat's glide to the middle and arrive with
  it, one at a time and unhurried (from 250 ms into the glide, 140 ms apart, opacity over 0.9 s,
  a 1rem rise over 1 s, 110 ms apart since the second review); until then the right side stays empty.
  Fable's second review, applied (2026-12-10): the reveal is one curve, cubic-bezier(0.32, 0.72,
  0, 1): opacity over 420 ms, the window opening its last 7 % over 1.1 s with fixed corners, the
  picture settling from 1.05× over 1.4 s; no blur (it read as a loading placeholder). The still
  hold is 280 ms, and all times moved 320 ms earlier. Bubbles rise calmly (scale 0.96 and 6 px,
  420 ms); the dots and "Let's talk" keep their spring. Stacked: the dots sit under the face,
  the work rises at the landing, the stage is centred on the view. Desktop: the glide starts
  500 ms after the second message. Performance: covers' and visuals' observers are held until the
  face lands, then attached one per idle moment (Base.astro); move and mask are separate
  animations on separate layers; the close is cued by the clip's own frames
  (requestVideoFrameCallback, timer fallback); the loop's fetch waits for the clip; the intro
  clip is 960×540 (HEVC 175 KB, AV1 168 KB, H.264 334 KB).
- **Phones: the hero is a messenger, variant A** (author, 2026-12-10; picked over B, a chat header
  bar, and C, a "video note" with a progress ring). Under 40rem the face (44px) sits beside the
  bubble at its foot, the tail points at it, the time and "Let's talk" go under the bubble
  (bubble at `--fs-5`). The intro closes into that circle; the dots appear beside it. Tablets keep
  the 7rem face beside the bubble.
- **Dino Mazes card: final trailer from `main`** (author, 2026-12-10; `main` b1c74b5, take H2: AV1
  1.49 MB, H.264 3.97 MB, poster 167 KB, no HEVC). All three side-project cards now show their
  films; the placeholder card is gone. Optimised versions of all trailers come later (author).
- **New plates for ZEN.COM (Cash) and Docplanner Websites** (author, 2026-12-10). Docplanner
  Websites' visuals and cover use the Payments plate's colours turned the other way (light from the
  top right, gradient down-left; global `--dp-plate`; replaces the beige-to-sand plate). Cash's
  visuals and cover use ZEN's own marketing colours as a gradient (global `--zen-plate`): beige
  `#f0eee7` with light from the top left; dark theme near-black `#252525` to `#101010`, after its
  cards (`#232323` to `#0e0e0e`). Sampled from the author's screenshots of ZEN's assets. Shadows
  and veils on the plate lost their green cast. Replaces the green tint.
- **Side-project trailers, optimised, from `main`** (author, 2026-12-10; `main` f261a11). 960×720 files
  (the cards are at most ~410 CSS px): The Book HEVC 3.34 / AV1 3.74 / H.264 2.83 MB, Dino Mazes AV1
  1.06 / H.264 2.39 MB, Gustav's Forge AV1 0.74 / H.264 1.24 MB; codecs strings `hvc1.2.4.L120.90` and
  `av01.0.08M.10`; posters sized for three cards in a row. Phones (≤ 40rem) play only the most visible
  trailer; wider screens play every card on screen. ZEN Design Team's files are gone (the card was
  already out of this layout). Our markup, styles and card order stay; the merge with `main` keeps them.
- **ZENimator from `main` in the final layout** (author, 2026-12-10; `main` 19b141c/0f407e7): the
  case-study copy, slots 01–03 (recordings, phone framing, cameras) and the home cover "Director's
  cut" (`ZenimatorCover.astro`). Merged into this tree file by file: our grid, card plate, side-project
  order and trailer fix stay; the cover's `.zc` joins the touch/phone rules that make room for the
  plate. Its visuals sit on the new ZEN plate (`--zen-plate`) like Cash, replacing the green.
- **Avatar re-graded source** (author, 2026-12-10): `intro-avatar-desktop.mov` replaced with a better
  grade of the same take (same framing and timing), so the cuts stay: intro 1.0–5.5 s at 960×540, face
  loop crop 392² at (406,124) ping-pong of 5.0–9.1 s, poster = the loop's frame 0. HEVC/AV1/H.264,
  BT.709 tv range, faststart, no audio, no metadata: intro 176/169/334 KB, loop 102/117/175 KB,
  poster 16 KB. The intro geometry (face circle in the frame) is unchanged. `intro-mobile.*` (unused)
  still holds the old grade.
- **Avatar circle a touch wider** (author, 2026-12-10): the face loop's crop grew from 392 to 432 source
  px (same centre, scaled to 392), about 10 % less zoom; the intro's FD follows (0.5444 → 0.6) so the
  reel still lands exactly on the circle. Loop 87/106/153 KB (HEVC/AV1/H.264).
- **Settle on reload** (author, 2026-12-10, my pick of three: settle / short replay / continuity): a
  reload or direct entry at the top of a page brings the content forward in three quiet steps
  (opacity + 8 px rise, 560 ms, 0/70/140/210 ms stagger, < 0.8 s in all; `html.settle`, global.css,
  decided in Base.astro's head). Never with the intro, after an in-site link (the view transition),
  on back/forward, on a reload that returns mid-page (last scroll kept per page for the visit), with
  a #hash or with reduced motion. The case nav stays put. On home it replaces the bubbles' pop.
- **Site title and description** (author, 2026-12-10; was "Product Designer & Developer" on Framer):
  title "Artur Skwarek | Design engineer & tinkerer" (the hero's own words), case pages "<Project> |
  Artur Skwarek"; description (158 chars): "Design engineer and tinkerer from Gdansk. I design and
  build everyday payments at ZEN.COM; before that, products at Docplanner, Twisto and Schneider
  Electric." Case pages keep their own `summary`.
- **Favicon: chat bubble; social preview: the chat** (author, 2026-12-10, from four favicons: monogram,
  bubble, face, gradient AS; and three previews: chat, work wall, type). Favicon = the hero bubble's
  shape (tail bottom left) with the initials "as" in Rethink Sans 600, as outlines, as big as the
  bubble comfortably allows (ink 84 of 128 wide, one step down from 92; author, 2026-12-10, replacing a single "a"); `favicon.svg` inverts
  in the dark theme, `favicon.ico` (16/32/48) and `apple-touch-icon.png` (180, on #fcfcfc) are the
  light one. `og.jpg` 1200×630 (33 KB): face circle + the greeting bubble + the domain, on the page
  colour; one image for every page (`og:image`, `twitter:card` summary_large_image).
- **Headings in Rethink Sans 600, approved** (author, 2026-12-10, from a check of twelve faces on a
  case-study header: Ubuntu Sans, Google Sans Flex, Outfit, Lato, Manrope, Figtree, Instrument Sans,
  Onest, Rethink Sans, Schibsted, Hanken, Albert Sans; shortlist Rethink / Outfit / Ubuntu). Wider
  faces broke "Docplanner Payments" onto two lines. `.display` only; body stays Geist.
  "At work" and "After hours, mostly inspired by my son" one step lighter, 500 (author, 2026-12-10); the
  font loads as 500–600 (same files, variable range).
- **Hosting: GitHub Pages, repo public** (author, 2026-12-10). The free OVH hosting couldn't be
  ordered (payment step failed), and Pages needs a public repo on the free plan; the author chose
  making this repo public over a separate site repo or GitHub Pro (history checked first: no secrets,
  commit e-mails are machine names). Replaces OVH/Apache: no `.htaccess`, so no custom security
  headers or caching rules; Pages handles https, www→apex and the 404. DNS and mail stay at OVH
  (`docs/MIGRATION.md`).
- **Everything fetched ahead; nothing loads as you scroll** (author, 2026-12-10, after testing on a real
  iPhone: lazy images and films arriving as you scrolled made the site look as if it never finished
  loading). `src/scripts/fetch-ahead.ts`: once the page is up, every lazy image and every film is
  fetched, nearest to the fold first, a few at a time. On home it starts with the intro (the author's
  idea: the face's seconds are spent on the network, which is idle then); films wait for the landing so
  they never take bandwidth from the intro clip; building the covers' motion stays after the landing
  (main-thread work). Data saver: off, the old load-as-you-scroll stays.
- **Lean keyframes for Safari** (2026-12-10; the author saw card hovers stutter in Safari).
  The visuals sample their motion densely (up to ~1100 keyframes a track, 117k on the pages measured);
  WebKit walks a keyframe list every frame for every animation, and the home page ran at ~2 fps in
  WebKit (60 with the covers emptied). Every visual's tracks now go through `lean()`
  (`src/scripts/lean-keyframes.ts`): a keyframe goes when straight-line interpolation between its kept
  neighbours lands within 0.3 px / 0.05° / 0.0004 of a scale / 0.002 of opacity. 117k → 16k keyframes,
  every real track verified within those bounds; home in WebKit ~10× faster per frame. Self-check:
  `node scripts/qa/lean-check.mjs`. New visuals wrap their keyframes in `lean()` too.
- **Card hovers: the link alone takes the pointer** (2026-12-10): the cover and the plate are
  `pointer-events: none`, so the cover's moving layers are never hit-tested under a still cursor, and
  the plate's layers exist before the hover (`will-change`, fine pointers only).
- **Case nav pill centred by layout** (2026-12-10; the author saw it on an iPhone: going floating, the
  pill grew to the right and snapped back to the centre). It was centred with `translate: -50%`, and
  Safari ran that transition on the compositor from the pill's narrow width while the progress track
  widened it. Now: both insets 0, auto margins, `fit-content`; `translate` only lifts it (`0 -0.5rem`).
  Rule: never centre an element whose size animates with a percentage translate.
- **Intro arrival: the parting curtain** (author, 2026-12-10; picked A of three by Fable 5.2: A parting
  curtain, B the avatar's circle unrolling, C a line then parting; seen live on localhost). A
  full-height capsule slit at the stage's centre (8 % of its width) parts sideways to the full width
  over 1000 ms, `cubic-bezier(0.6, 0, 0.1, 1)`, the height breathing the last 4 % a side; fade-in
  240 ms; the picture settles from 1.04× around the face over 1300 ms on the same curve; the clip
  starts at 400 ms (was 280; Fable's review of the build: the hand came up on the curtain's fastest
  edge and was cut by it; it now arrives as the curtain slows, and the close still lands mid-wave). The
  mask's radius is baked as half the opening while narrow (no reliance on browsers' radius clamping).
  The stage is a step smaller again: 336 px max on desktop, 224 on phones. Then (same day, B of three
  rendered options) the frame became 3:2 at the same height: 284 × 189 px on desktop, 189 × 126 on phones,
  the face 46 % across so the waving hand keeps ~20 px of room on the right.
- **Contact in the hero everywhere; footer is one centred line** (author, 2026-12-10): phones,
  tablets and small windows get the contact sentence (Reach.astro) as a second hero message, as
  Split desktop already had, so the footer keeps only "Made with love in Gdańsk © year", centred
  (Split's left column keeps it on the right, under the chat). Stacked intro: the first message is
  said beside the face, moves up as the second is typed (FLIP), the second pops in under it; both
  rows' room is kept from the start, so nothing below moves. In every layout the second dots and
  message wait 140/160 ms for the first to make room (they used to land on it mid-push).
- **Home covers: transparent scenes hidden while clear** (2026-12-10, real iPhone: Brave reloaded the home
  page while scrolling, i.e. iOS killed its process for memory). Measured in Playwright WebKit (iPhone 15,
  `footprint` of the WebContent + GPU processes): peak 1.7–2.1 GB with the cards, ~0.2 GB without; DpPay
  ~820 MB, Cash ~460, DpWeb ~350, Twisto ~260, Schneider ~200. WebKit keeps a full drawing for every
  composited element even at opacity 0, and the covers stack their scenes. `src/scripts/clear-hide.ts`
  (home only) sets `visibility: hidden` on an element only while its script animations hold it at exactly
  0 now and for the next second, with a per-frame guard for seeks and cancels: peak 1.0–1.1 GB, scrolling
  frame times unchanged (Chrome 17 ms; WebKit median equal). Gate: `scripts/qa/clear-hide-check.mjs`
  (0 misses). Reviewed by Codex (gpt-6-astra); its findings fixed. Not on case studies: on Cash it saved
  ~10 % and cost frames. Left out: `will-change` removal (no effect), card-size layouts (DpPay's camera
  needs the design-size raster).
- **Home card images paint synchronously** (author, 2026-12-10, real iPhone: covers blinked blank when
  scrolled back to): iOS Safari drops the drawings of off-screen layers and repaints them on return; an
  image with async decoding repaints as a gap first. After the landing, `fetch-ahead.ts` decodes each
  home card image once (`img.decode()`, off the main thread) and sets `decoding = 'sync'`. Case studies
  keep browser decoding (memory). Measured on the phone layout: 510 compositing layers, ≈940 MB of
  backing, mostly the DpPay and DpWeb covers (paused WAAPI animations keep their layers; `will-change`
  alone changes nothing). Parked effects off screen and card-size layout were weighed (Fable 5.2) and
  left out: the home page is ~4 screens, so parking frees little, and DpPay's camera needs its
  design-size raster for the close-ups.
- **No listing page; /projects goes home** (author, 2026-12-10): home is the only list of work, so
  there is no /projects page to maintain. The old URL goes to / (Astro's `redirects` writes a
  redirect page; Pages can't send a 301). Ways back from anywhere lead home, or straight to a project.
- **404: "You sent a link"** (author, 2026-12-10; Fable 5.2 picked it from three: "Missed message",
  this, "Loose bubble"; spec by Fable, built by Opus; revised by the author the same day). Just the
  chat, centred: no nav, no footer. The address the visitor asked for is their own sent bubble;
  Artur types, stops, types again, then "Hm. That page isn't here." / "When I rebuilt this site I
  may have misplaced it myself." Replies stack on the right as messages not sent yet (the sent
  bubble's shape and tail, a dashed --soft outline; they fill in as sent on hover, focus and press):
  "I meant {project}" when the address is a near-miss of a project (edit distance ≤ 2, or
  contains/contained, ties none), "Take me home", and "Tell me a joke" (JS only). The joke reply
  goes out as the visitor's message, Artur types and answers; three jokes ("A designer walks into
  a bar. Then moves it 2 px to the left." / "I'd tell you a UDP joke, but you might not get it." /
  "There's no place like 127.0.0.1."), the button reading "Another one", "One more", then gone. No
  status line, no "Ask again". Any input skips the opening; reduced motion shows the end; without
  JS the two bubbles and "Take me home". The face without JS (here and on home) is the poster, not
  a video with native controls.
- **Spacing audit fixes** (Fable audit, 2026-12-10, applied without a taste call): case-study facts
  columns `minmax(max-content, 1fr) ×2 + minmax(0, 2fr)` (no three-row chips and dead space at
  1024–1151); phone chapter gap 64 px (`clamp(4rem, 8vw, 5.5rem)`); phone `main` top 56 px so the title
  sits closer to its intro than to the nav; VideoPair gap `var(--gutter)` like the home grid; a chapter
  with no copy yet hides its empty text block. Open for the author: Split from 80rem, Cash plates at
  the column width, phone facts, touch caption plates.
- **Case nav Home is a house icon** (author, 2026-12-10): Hugeicons "Home 01" (the "Let's talk"
  icon's set), stroke 1.75 to sit with the arrows. The face as a still looked odd at 28px (tried
  the same day). The 404 page's header keeps the new face (loop's first frame). `hero-loop.mp4`
  and `hero-poster.jpg` are removed. Recordings: `2026/intro-avatar-*-0.5.mov` (author).
- **Case-study intro in one colour** (author, 2026-12-09): both paragraphs in the text colour, as the
  chapters; the two-tone lead (second paragraph in `--soft`) is gone.
- **Side projects order: The Book of Magical Tales, Gustav's Forge, Dino Mazes** (author; 2026-12-09
  The Book before Forge, 2026-12-10 Dino Mazes moved last).
- **The Book card: final trailer from `main`** (author, 2026-12-09; `main` 60e87a6, take F B3). Its
  files (HEVC first, then AV1, then H.264, and the poster), the optional `film.hevc` and the
  matching `codecs` strings are carried over; its placeholder flag is gone. The trailer decisions
  themselves are logged on `main` and arrive with the next merge.
- **Case-study footer: the last line only** (author, 2026-12-09): "Made with love in Gdansk ©",
  centred under the end dots; the contact sentence stays on home.
- **Case overlay: three layouts to compare** (author, 2026-12-09; dev switcher "Case", the only
  other switch left beside "Transition"). The author found the fixed split's empty bands above and
  below the visual wasteful, and odd across laptop and monitor sizes. **A · Story**: the sheet is
  a scrolling card over home, like an apple.com product modal: wide visuals (as wide as the sheet,
  never taller than the screen) with the text between them in a narrow column at the visual's left
  edge; the facts as one row. **B · Keynote**: the swapping stops with each visual as large as the
  sheet allows and the text as a glass card on its lower left corner. **C · Adaptive**: the
  swapping stops, the text beside the visual, or under it in two columns when that gives the
  visual clearly more room, and the sheet only as tall as its content, centred like a modal. The
  page variant ("Page") and the "Facts" grid were dropped from the switcher.
- **Cover hover bar follows the theme** (author, 2026-12-09): white glass with dark text in the
  light theme, the dark glass in the dark theme (it was dark in both).
- **Theme choice survives the back button** (2026-12-08): a page restored from the back/forward
  cache takes the theme picked meanwhile on another page (Base head script, `pagereveal` and
  `pageshow`).
- **Play/pause on every visual, every layout** (author): one look in both themes, after Apple's
  media controls — a light grey button (#f1f1f1, #e8e8e8 on hover) with a dark icon (#171717),
  a soft shadow, a 0.92 press.

## 2026-12-07

- **Heading font: Lato 700** (author's pick from Geist, PT Sans, Lato, Ubuntu, Fira Sans, Source
  Sans 3 and IBM Plex Sans, compared at the same size on home and a case study). Applies to the home
  section headings and case-study titles (`.display`); body stays Geist. Serif display faces with an
  italic second line (Newsreader, Fraunces) and Bricolage were rejected as generic. Home section
  headings move one step up, `--fs-6` → `--fs-7`, with the page title's tracking and line height.
- **Home layout variant "Stages"** (in review, dev switcher): the page as scenes (hello centred on
  one screen with a scroll cue, then At work, then After hours, then the footer), each at least one
  screen tall, snap-proximity, the footer a resting point at the very bottom. Stacked sheets with
  shadows, rounded edges and receding scale were rejected ("simple, minimal, focus on one stage").
  Open: Flow vs Focus, the pill, Current vs Stages.
- **Side projects Dino Mazes and The Book of Magical Tales show placeholders** until their trailers
  are final (`placeholder: true` in `src/data/side-projects.ts`).
- **Card hover must stay at 60 fps on any machine.** The glass mats' hidden backdrop blur cost
  35–45% of frames while scrolling (fixed: hidden at rest); the hover itself still lags, so it gets
  a cheaper design (directions in review).

## 2026-11-26

- **Docplanner Payments case-study visuals** (directions by Fable 5.2; author picked one per slot).
  Style: the "Selected Works" of jakubantalik.com with an Apple / Linear bar: real UI from the
  author's Figma ("AS portfolio 2022-2026", page "2025-2026 assets", section Payments, and the flows
  beside it), shown as whole screens and close-ups, with the story carried by micro-interactions on
  the real components (a press, a modal, a copied link, a check drawing, a status flipping, a toast).
  - **01 doctors, "One workspace, one push"** (`DpPayArea`): the SaaS Overview in the site frame;
    the camera pushes into Upcoming visits, "Charge patient", the create-request modal turning into
    "Share your payment request" with the link copied, the toast, then Settings and a schedule
    toggle; the seam zooms back to the Overview.
  - **02 patients, "Unfolded"** (`DpPayWallet`): the app's Payments screen opens into three tiles
    (wallet, pay, transactions), each with its own interaction (a card added, Pay to a drawn check,
    a PAID item arriving with the receipt toast), then folds back into the phone. On phones the
    screen does not unfold; the same beats play in place.
  - **03 outcome, "Call and response"** (`DpPayLoop`): the doctor's request behind, the patient's
    phone rising over its right third (notification, PIN, Pay, check), and 200 ms after the check
    the doctor's status flips to paid, then more rows do. No metrics in the visual; the copy has them.
  - **03 narrow (4:5) is camera-led, like 01's narrow version** (2026-11-27): close on the desktop
    Request details → push to "Resend request" (pressed, the timeline gains a row) → pan off the
    app window to the patient's phone (whole, centred), who pays → pan back → Pending flips to Paid.
    The author rejected phone-centred layouts (the phone alone, a docked card, stacked) because
    slot 02 already shows the phone app. 16:9 unchanged. Text at ~0.55× reads well enough. The loop
    continues on the desktop: the Payment requests list with statuses changing, then Actions →
    the details view, which opens frame 0 (a visible cause instead of a fade). Built by Fable
    (19.7 s loop): one camera move to the list with the page change inside it (no breadcrumb
    click: no 4:5 pose holds the breadcrumb and whole cards), two rows flip to Paid, the pointer
    runs along Artur Skwarek's pending 4 May request to Actions → "See details" → frame 0.
  - **01 narrow (4:5) shows the desktop only** (2026-11-27): the same story as 16:9, told with
    camera moves over the SaaS screens, poses not too close (it must read as a desktop screen in
    a smaller frame). No phone act (slot 02 covers the mobile calendar). Desktop UI is never
    relocated for the narrow frame: the camera pulls out or travels to where it appears (e.g. the
    toast at the bottom of the SaaS view). Built by Fable and approved (50.5 s loop, ~0.5× poses):
    real toast placement and a readable desktop scale win over "no cut words" on secondary text;
    the slider keeps its close-up; the calendar page's own white background was removed (it
    painted the plate's rounded corners black, in 16:9 too). Toast rests centred on the toast.
    03 narrow approved too, with the list reached by a camera move (no breadcrumb click). The 4:5
    list pose frames Amount, Status, Patient and Specialist (Created out of frame), so the opened
    pending row matches frame 0 in every field shown and no date contradicts it.
  - **Plate** (`--pay-plate`): Docplanner's brand green, after Doctoralia's own marketing assets
    (dark green #095D50, turquoise #1FC3A6, mint #E1F7F4). Light: mint with light from the top left
    (radial #F6FCFA over #E2F6F0 → #C6ECE1); dark: deep forest (#0C3B34 → #061F1B) with a soft
    turquoise glow from the same corner. Picked "L2 + D3" over a plain mint, a teal wash, the
    brand green #095D50 and a plain forest; replaces the first grey-blue plate.
  - **Home cover scenario** (author, 2026-11-27; replaces an earlier SaaS-first order): the
    doctor's mobile onboarding screens (from 02), the doctor happily activates payments → a quick
    move to the SaaS dashboard, first a slow wide shot of the whole dashboard → zoom in on the
    payment request → the patient pays on mobile → the SaaS transaction details, where the timeline
    fills with the reminder and then the payment (Paid) → a creative transition into the Payment
    requests list, where several rows change status (Paid, and one Refunded or Canceled), ends the
    loop. Both mobile acts open a little further out (more of the phone frame); at the doctor's
    activation, the doctor's medallion (02) emerges from under the phone and slides left as the
    phone moves right; at the patient's success, the patient's medallion emerges and slides right as
    the phone moves left. It never opens on a transaction status or the patient's action.
    Round 2 (author, 2026-11-27): phones a little larger (less plate above and below); a toast
    confirming the request was sent, at its real place in the dashboard, revealed by a pull-back;
    the patient's medallion accent must not repeat the phone's check (options built live); the list
    ends on a gentle pull-back with varied statuses (e.g. Pending → Canceled, Paid → Refunded), no
    empty band under the table, then a crafted transition back to the doctor's phone.
    Round 3 (author, same day): transitions between acts are too fast and read as "something
    disappears, something appears" — they must be fluid and premium. The toast beat pulls back
    longer and wider while the toast leaves, then the next act; the list end pulls back longer,
    showing more rows and more of the page, then a refined seam; 2–3 more creative details → list
    variants behind a switcher. Planned by Fable, built by Opus, reviewed by Fable.
    Patient medallion accent: **Burst** (stars in the patient's colours, echoing the doctor's
    sparkles), picked live over a receipt badge, a banknote badge and a "200.00 PLN" chip.
  - **A cover is a sneak peek, so it zooms in** (author, 2026-11-27): a brief wide shot of the
    dashboard establishes the product, then the camera pushes in close on the most interesting
    interactions, transitions, illustrations and UI details, so they are the hero of the card and
    invite exploring the project. Applies to every cover card.
  - Open: which transaction is canon where both sides share a frame (03 and the cover); the
    designs use 50.00 €, 80.00 EUR, 40.00 € and 200,00 PLN.
  - **Round 2 (author's review, same day).** Desktop app shots are framed like whepworth.co's
    project visuals: home is the whole app (rail, sidebar, page) at the site frame; close-ups are
    rare, mild (≤ ~1.5× of home, never the old 1.6× crops) and only for product value (a card's
    state, the share link, settings unfolding); clicks on buttons and navigation happen wide.
    Overlays sit where the product puts them: the modal centred in the visible app, whole with its
    footer; the dark toast at the bottom centre of the wide frame, 32 design px above the visible
    app's bottom edge (as in the product).
  - **Round 3 content (author, after Fable's review of all Payments files):**
    - **02 becomes "The whole life of a payment"** (patient app, Figma Nfl5deye2a03PWJY6K5No0): a
      NOT PAID transaction in Payments → Transaction details → pay with a card → processing →
      success → the status turns Paid → "Send me a receipt" toast → the loop ends on the receipt
      opened on the phone (no refund coda). Picked over "Booked and paid", "Pay your way" and "Two
      phones". One transaction everywhere: doctor, service, price, dates and card are the same in
      every screen of the flow.
    - **01's settings use the newest layout (v1.3, Figma pOFci1Pxud2AgVqfBeYxoP 7753:3005)**: the
      act still starts on the approved payments-off state (2b card), the toggle turns on and the
      new three cards unfold; then Customize opens the cancellation modal and the slider glides
      24 → 48 hours (built first so the author can judge it; a lean variant goes straight to the
      calendar). **A calendar act follows** (doctor's day view, English layout 4076:85107): the
      visit as drawn in the design (Miguel Perez, X-Ray Scan, 60 €), popover "Card authorized",
      the visit drawer, the pill turns Paid.
    - **Every error found in the designs is fixed in the build** ("Docplannner", `{{value}}` /
      `{0}` placeholders, mismatched totals and card digits, Spanish copy in English layouts).
  - **Round 4: the visuals show the best version of the designs** (author's standing mandate: every
    flaw in copy, data, UX logic, layout or components is fixed without asking; production grade).
    A Fable audit (82 findings) is implemented in all three. Rules it set:
    - Amounts: dot decimal, two decimals, currency after a non-breaking space: `60.00 €`,
      `200.00 PLN` (English UI); never `EUR`, a decimal comma or a bare `60 €`.
    - One date/time format per context (the audit's G2), 24-hour time, en-dash ranges.
    - One meaning, one word, one colour per payment status ("Card authorized" is info blue without
      a check; "Paid" is green with the check); no badge repeated by a field saying the same.
    - 01 is the Spanish product (euro): "Doctoralia" instead of "ZnanyLekarz", local addresses and
      +34 phones. 02 and 03 are Polish (PLN). The patient's transaction uses one card everywhere
      (Visa •••• 3455).
    - The calendar drawer's card is held at booking and charged after the visit; an invoice is
      issued on payment.
    - Switches ON in the doctor's apps (SaaS and mobile) are green #007C68, as in Watson; the
      graphite #3D4348 used for the doctor app's switches is dropped (author).
  - **02 becomes "Through the phone"** (Fable V2; author): the doctor's path first: the three
    onboarding pages lie on the plate and the doctor's phone glides over them while each layered
    vector illustration builds in its own contextual choreography and the progress bar fills;
    "Payments are active" (designed from the product's patterns); Dr. Anna Maria Król turns
    payments on for her calendars; the hand-over to the patient's phone, where the request lands
    NOT PAID; then the patient flow (pay, Paid, confirmation). Every 16:9 frame holds 2–3
    intentional objects, never a lone phone. Replaces the patient-only 02.
    - **Served "in hand, close"** (round 6, Fable A2 + B1, after the author found the white page
      cards too plain): one still phone ~1.5× larger with real iOS paging and pushes inside it,
      the app's navigation continuing outside the glass as whole dimmed screens, the camera
      following the thumb; the patient's phone waits in the next seat from ~9 s, a designed push
      notification ("Payment request · Dr. Anna Maria Król · 200.00 PLN") carries the hand-over,
      and the camera moves one seat to the right. The confirmation opens in a neutral mail frame
      (radius 26, real subject/sender/time, skeleton toolbar) as a rounded message card. Picked
      over three phones in a row, call and response, a deck; a receipt card, a notification
      sheet, a PDF page.
    - **Superseded the same evening by the author's own idea:** ONE phone, centred and as large
      as the plate allows, still, with the app flowing inside it like a real app (no seat strip,
      no neighbour screens). The doctor's flow plays with an animated, drawn doctor avatar from the
      Illu Kit (Figma TJ9xtzrJOJE01aSnT1EFnj, 4713:26645) to its left, which exits creatively at
      the end; the phone then hands over to the patient's flow with a patient avatar (4713:32696)
      to its right, which also exits; the loop restarts. Avatars of similar size and shape:
      matching medallions (peach disc, thin teal ring), Ø 0.25 H at 16:9 (the author halved
      Fable's 0.50 H), doctor = a woman (Dr. Anna Maria Król, Illu Kit 4713:30304's figure),
      patient = a dark-haired man (Artur, 4888:9819's figure). On the 4:5 plate the phone moves
      aside to give the avatar room with even spacing: right for the doctor's act (avatar left),
      left for the patient's act (avatar right). The medallions sit close to the phone; their
      disc is always beige #FDF4EE (never follows the site theme). The doctor's and patient's
      phones swap by a depth move (old recedes to 0.94, new arrives from 1.05, slight overlap).
    - **Phone frames use real iPhone 15/16 proportions** (screen ≈ 393 × 852 pt, 1 : 2.17); content
      that doesn't fit scrolls like the real app. Primary actions always sit in the bottom button
      container, never inline under content. A mail-like screen keeps its top bar sticky while
      the message scrolls under it.
    - Avatar exit = reverse draw (the figure sinks behind the disc's rim as one piece, the disc
      folds, the ring un-draws); the next avatar draws in. Picked live over leaving with the
      phone, a goodbye gesture, a chip and the original dot. Toasts overlay the bottom of the
      screen above everything, as real mobile toasts do.
    - Avatar placement: vertically centred on the phone (the author tried a staggered layout —
      doctor top, patient bottom — and went back to centred). At "Payments are active" the
      doctor's medallion gets a burst of three Illu Kit
      sparkles (not a ✓, which would duplicate the screen's own check); the patient keeps his ✓
      for the successful payment. Picked live over a switch / złoty coin / "Active" pill accent.
    - Mobile components follow the design system: sheets with 10 pt top corners over the 66 pt
      modal status band; toasts are the App UI Kit toast (1408:227, Success · Low); buttons 48 pt,
      radius 4, bottom bars 16/16/34 (the payment step's 40 pt buttons were a design flaw).
    - The patients in 01 keep their UFC fighters' names (Amanda Nunes, Jorge Masvidal, …): the
      author's deliberate easter egg, not to be "fixed" by an audit. Only the spelling is corrected
      (Volkanovski).
  - **Loop length is not a cap for case-study visuals** (author): when a beat adds something
    interesting, valuable and delightful that shows more taste, craft and experience, the loop may
    run past MOTION.md's 16–22 s band (01 first); nothing is cut just to fit. The other motion rules
    hold.
  - **Buttons hug their label; a label change animates the width** (after checking Primer, Carbon,
    Polaris, Apple HIG, Atlassian — none reserves the widest width): transform-only three-piece
    surface anchored to the button's right edge, ~220–250 ms SETTLE, labels roll, the neighbour
    button keeps its gap; a button is never empty and text never pops during a swap.
  - **A scrollable panel never scrolls past its content**: its final scroll is clamped to the
    content's end plus the normal padding (the calendar drawer in 01).
  - 01's share step reads "Sent to Pedro Munoz by SMS and email" above the amount (one line).
  - **A framed window's edge is the same on every side** (author): the frame has no border, only its
    one soft shadow, so no product line may sit on the frame's edge (the SaaS rail's left divider,
    which in the product separates it from the browser's edge, was removed in 01 and 03). Lines
    inside the UI (rail | sidebar) stay. If a frame ever gets a hairline, it goes all the way round. Readability at the wide frame
    (small tables and pills) is accepted. Slot 03 gets the app chrome too, the phone beat is a pan,
    one 6% push on the status flip; the page is shown larger where it would leave an empty band.
  - Bold UI text one step lighter (500; 24 px titles and the big amount stay 600). Names: "Nachu
    Herrera" → "Nadia Herrera" everywhere (incl. the mobile settings image); the charged patient in
    Upcoming visits is "Amanda Nunes" (was Maria Sanchez). The patient e-mail in 03 stays
    artur.skwarek@docplanner.com (author's OK to show it).
  - **Configure with online payments off = progressive disclosure:** the settings are hidden; under
    the Inactive badge a quiet card says "You're managing payments manually. Switch on online
    payments to set up:" with three lines naming the real sections. Turning the toggle on morphs the
    badge to Active, the card goes, and the sections unfold in its place in the same order. Picked
    over the Figma's single sentence and a greyed-out skeleton; no icon tile and no title (author
    picked "2b": the text and the three lines only).
  - **The doctor's product (SaaS desktop and the doctor's mobile app) uses the updated Watson
    palette**, as on the current arturskwarek.com: accents green instead of blue. Primary `#007C68`
    (primary buttons, links, the selected nav marker, tab underline, toggles on, the rail's active
    tile with a white icon), brand `#00C3A5` (the logo), checked checkbox black, the mobile app's
    toggles graphite `#3D4348`. Info (`#E2E9FF` / `#1B5EA9`: "New", "Refunded"), success, warning and
    danger stay. The patient's app keeps its blue. Source: Figma "Colors" (Main palette) and
    "Watson Web" (Toggle, Checkbox, Tabs), checked against the live site's images. Done in code; the
    Figma files themselves were not touched.
  - Slot 01's table is the newer "Last visits" (Figma 5tDCRC06OZmyjXhvolDq2n, 5945:19134): title
    with "See all visits" as a link on the right above the card, patient search + Status /
    Specialist / More filters, a "See details" button per row. Slot 03 takes the same sidebar as 01
    (5945:20499) and the transactions list from 5945:20287, but its rows are hoverable: on hover an
    "Actions" button appears and opens a Watson dropdown (14379:22765) with "See details"; no
    per-row buttons, as in the current portfolio's image.
- **Schneider's Local Edge Configurator flyer: quieter icons** (author picked "B, balanced" of three
  options). The four green icons on the white panel were too large for the page (strokes ~6× the
  body text's stems). They are the flyer's own icons, scaled to 56% with the stroke thickened a
  touch so they keep their presence. Each icon's left edge sits on its text's left edge, their bottoms
  share one line a text line above the copy, and icons + copy are centred as one block between the
  green band and the apc.com/home button (the original's equal air above and below). Column 1's
  copy, 2 px higher than the others, now shares their top. Both files were edited in place:
  `campaign/flyer-configurator.png` (the cover) and `flyer-configurator-hd.webp` (slot 03, WebP q95).
  The originals are in git (`dfbf8e4`).

## 2026-11-25

- **Twisto's social ad fits its card** with at least 8% of plate above and below (on phones the cover
  sits above the caption bar and was cropped). Phone checks emulate a touch screen (hover: none), so
  the cover is measured at its real height. Tried and dropped: dimming the cover on card hover to
  lift the caption frame (looked odd, and the extra full-card layer cost frames during the hover).
- **One website frame on every cover, and no fragments** (author, after comparing the covers): on a
  desktop card a website sits in the same frame everywhere (0.9 of the card, 5% in, the same
  distance under the top, radius 1.4cqw, one subtle neutral shadow — Docplanner's was too strong,
  Schneider's page ran edge to edge); on a phone card it runs edge to edge from the card's top with
  nothing cropped (Docplanner's in-frame zoom, Twisto's close left-anchored header and Schneider's
  off-centre page are gone). While a shot rests, nothing of another shot shows at the card's edges:
  Docplanner's pages sit further apart (no neighbours at the deepest pull-back), Twisto's ad and
  guidebook page further from the shot before; checked by `scripts/check-cover-fragments.mjs`.
  Schneider's open brochure: the same centred push on every card, until the spread is a touch
  wider than the card (on a phone card it fills the card); a pan across the panels on phones was
  tried and dropped (the camera reversed direction and read as hesitant), as was the earlier push
  onto the left panel only.
- **One motion system for every animated cover** (`docs/MOTION.md`, `src/scripts/cover-motion.ts`;
  audit by Fable 5.2 from measured loops, approved by the author). Found: page scrolls 5× apart
  (Docplanner 0.35 H/s steady, Twisto peaking 1.63, Schneider 0.93, both stopping before their cut),
  moves that stall then whip (peaks 4.7–6.4 H/s), 15 easing curves with clashing names, uneven holds,
  three framings of a website. Now: speed bands by content type, steady scrolls that never stop
  in view, one TRAVEL curve with moves sized by distance (~0.8 s; the author chose this over
  Twisto's 0.65 s), a small curve set, hold and rhythm rules, one framing for website frames (5% sides,
  6% top, radius 1.4cqw). Applied: Docplanner (TRAVEL, 0.8 s moves, 0.3 s hero hold, a 4% breath,
  each drop on a still page, softer seam, z-index split off); Twisto (0.6 H/s page scroll handing over
  to the ad without stopping, 0.95 s per phone screen, page framed like Docplanner's, 60 fps);
  Schneider (0.45 H/s page scroll still moving at the cut, the brochure's back held ~0.54 s and its
  turn overlapping the unfold, flyers drifting). Phone cards (author's picks): Docplanner's pages
  zoomed 1.15–1.2× inside their frames; Twisto's phone stays close (never whole; the camera glides down
  it), its page header close and left-anchored, page 04 closer, a tighter grid; Schneider's flyers pan
  so no headline rests cut.
- **Home grid re-weighted, "similar" heights** (author, after jakubantalik.com: irregular but
  calm). Order: ZENimator, Cash, Payments, Websites, Twisto, Schneider (also prev/next and
  /projects; the Docplanner pair sits side by side). Two columns of 42 rows (a row is 1/20 of a
  column's width), two heights only: ZENimator 12 · Payments 15 · Twisto 15 | Cash 15 · Websites
  15 · Schneider 12, i.e. 1.67 and 1.33 : 1. Rule: the two columns' seams never line up (≥ 3 rows
  apart, ~100 px at 1440), or the grid turns regular. Compared live and rejected: a weighted grid
  (sizes per project, 1.22–1.8 : 1) and an equal 2×3 grid (1.4 : 1, seams aligned). Earlier
  rejected: a Payments-led layout (thin strips), a zig-zag of widths, a 2:1 Twisto ("too small").
  Phones keep one 4:3 column for now (varied ratios there offered, not decided).
- **Docplanner Websites home cover = "the carousel"** (`DpWebCover.astro`, ~21.7 s loop). An
  overview first, then the builder: docplanner.com → docplanner.tech → the clinics blog (no
  marketing pages), each in a frame ~0.9 of the card; the pages lie side by side and one camera
  travels right between them (0.75 s, pulling back ~8% mid-move). Every page comes in at its very
  top, holds its hero ~0.15 s, eases in (0.65 s), then scrolls at one steady speed down to just above
  its foot (the blog's footer stays out; the cover's blog has one more row of real posts). Every
  site gets about the same time (4.7 s, the blog 4 s; less on phones), each at its own steady speed, reaching its end as the next page lands — never slowing or stopping in view. Then
  HubSpot's editor: six quick drags from the Add panel onto an empty page (003 Header, 3 features
  row, Section with two cards, Section with three cards, FAQ two columns, CTA; ~0.34 s each, 0.7 s
  apart; the page scrolls to each drop, and on phones the Add panel scrolls to the next module), a
  zoom into the built page (0.85 s; it fills the frame, back at its header) flowing straight into a
  fast scroll through it, in its frame like the sites, that keeps going (slowing) until the page
  has left the card. Its last 1.1 s and the move back to docplanner.com are one camera move: the
  camera pulls back to 80% (the built page seen as a page on its own, docplanner.com showing at the
  right edge, the blog at the left), travels, and comes back in on docplanner.com; the scroll stops
  short of the foot by what the pull-back shows, so no editor canvas ever shows. The small breath of
  every other move is now smooth at both ends (sin²). The two-cards section's gap under its title is tightened (~200 → ~60 px
  of the 2788 preview, as in the CTA). "Section with three cards"
  and "FAQ two columns" (as on the MioDottore Pro Pricing and Payments pages: white, centred title,
  two columns of questions between hairlines, chevrons, the first open) are drawn in the kit's style (no capture of them exists; illustrative copy, no
  metrics or names — author's brief). Off-card pages wait just past the card's edge and never cross
  it (a hidden page interpolated across the card flashed at each hand-over). Rejected after live
  comparison: a stack (each page rising over the last), a glide (blur cross-fade), a 3D turn and a
  parallax slide; earlier, a builder-only cover ("drop, drop, done": wrong order, pages slowing).
- **Every cover that opens on a website holds its header first** (Websites, Twisto, Schneider):
  the page stands still for a moment after it appears (Websites ~0.15 s, Twisto and Schneider
  ~0.5 s), then starts to move gently.
  Twisto holds frame 0 for 0.5 s, then the camera goes down the whole twistuj.pl page to just above
  its footer, ending with a little plate under the sheet (the capture is now shown to 5400 of 5660 px, waitlist form included; was cut at 3400)
  in 4 s; the phone and everything after it moved down so the camera still goes straight right to
  it. Moves between shots take 0.65 s (were 0.85–0.9 s); the camera stays on the Apple Watch
  social ad while its 4 s video plays and is off it just before the video would loop (~16.6 s loop). Schneider's home page holds 0.5 s after the green cut has dissolved, its later
  scenes shifted by 0.6 s (17.1 s loop).
- **Twisto cover opens on mobile** (author: the other covers open on websites, so vary it). New
  order: the phone — a close-up (1.45×, 1.6× on phones) on the app's home (Przegląd: the sharpest
  capture, 981 px, so it stays crisp), the phone's top 10% under the card's and the phone running off
  the bottom edge (as phones are shown elsewhere in the portfolio; the no-JS still is this frame),
  that pulls back down the screen until the whole phone stands centred in the card
  (2.2 s), then, quicker (0.8 s each, 0.3 s dissolves), Płatność online, Podziel rachunek and the
  onboarding's "Wypróbuj, zanim zapłacisz."; then a 0.85 s move right that pushes in on the page's
  header. Researched first: the author's Figma and the press/archives of the 2019 Polish launch; the
  best public image is the same Płatność online mockup we have, the rest is too small (twisto.pl
  2020 mockups ~600 px wide, press screenshots) or the Czech app (App Store). Compared live and
  rejected: a shopping opening (a partner shop's cart → pay later) and the app with the #Twistuj card
  sliding out (C). Earlier this version: the phone (frame 0, held 0.5 s, the camera gliding down it
  while its three screens dissolve) → right to the twistuj.pl page (its header a beat, then down the whole page) → right to
  the Apple Watch social ad → right to guidebook page 04 and the pull-back over the brand-book grid
  → the phone settles back into frame 0. Every move goes right, level. No JS / reduced motion: the
  phone. The "holds its header first" rule below now applies to Websites and Schneider.
- **Twisto cover: the phone's screens look like one real iOS device.** The captures came with
  different status bars (9:41 full battery; 12:36, location arrow, two bars, half battery; a baked
  notch with no bar; none at all). Each capture's status band (44 pt) is painted over in its own
  background, and one vector iOS 13 status bar sits over every screen: 9:41, full signal, Wi-Fi,
  full battery, in the screen's own points, measured from the real bar in the split-bill capture;
  plus the iPhone X/11 notch (208 × 29 pt, speaker, camera), which the frame lacks, and one home
  indicator (134 × 5 pt, 8 pt up) on every screen (the onboarding's own one painted out). A black
  glass under the screen hides the hairline of plate between screen and bezel. One back button
  too: the captures carried three different arrows (bold, thin and long, small), now painted out
  and replaced by the payment screen's arrow (20 × 14 pt, 2.2 pt round stroke, #868e9d), 20 pt from
  the edge. The captures had their navigation row (arrow + title) at 56, 70 and 61 pt, so each is
  shifted to put it where iOS does, centred at 66 pt under the status bar: the arrow and the title
  sit at the same height on every screen. The 1–3 px of mock-up bezel along the sides of
  three captures is cropped off (the image 1.2% wider; the global img max-width lifted there).
- **Blog for clinics: the featured post has an excerpt** under its title (desktop, in full, 16 px;
  phone, cut with "…" like the list's), as every post on the blog has one; the design's own text
  was not kept, so it is written to match the post.

## 2026-11-24

- **Docplanner Websites, slot 03 = "the other sites", a short overview** (`DocplannerSites.astro`,
  ~15.9 s): docplanner.tech, docplanner.com and the patient blog, captured from the Internet
  Archive (tech 2021, com 2022, blog 2023; the author ran them until 2025; the PL pro blog article
  on the phone; replaced on 2026-11-25 by the live `DpBlog`, the author's English blog design). Fable's scroll-heavy directions (conveyor, lens) were rejected as too long; the
  author's direction: each site reads briefly from its top as a desktop page, then its frame
  narrows into a phone (returning to the top, header over header) and reads again from the top
  as its mobile page, while the next site rises in. Tech's phone taps "See open positions" into the
  careers page (its desktop capture lost its hero art in the archive, so careers is mobile only).
  The blog is the author's own "Doctoralia — Blog for clinics" design (2020), rebuilt as a live page
  (`DpBlog.astro`: desktop home 1440, mobile "Business" category 390): the archived Spanish patient
  blog looked poor next to the design, the design files are not in the portfolio Figma and the
  archived PL "Blog dla Placówek" lost its images. Layout and the design's own posts come from the
  old portfolio images; the other posts are real 2022 PL clinic-blog titles and excerpts, translated
  (author-approved); photos from the design and the archived Doctoralia blogs. The phone sits lower and larger (a screen, not a strip);
  on phones it sits right, covering less of the page. A fresh motion review led to: the
  desktop→mobile hand-over as a short fade (~130 ms, a 1.5 px softening) once the frame is near
  phone width, the mobile page on top and the desktop going under it: never a bare frame (the
  author saw that as a blink) and no long blurred overlap (seen as an artifact); an earlier rewind
  on the same curve, a visible tap ring, depth on the push. Blog headlines in Work Sans SemiBold
  (the design's weight; from the author's Docplanner font kit, subset to latin woff2).
- **Slot 03: the phone sits higher** (y 0.20 of the plate on desktop, 0.38 on phones); its corner
  is 12% of its width (was 14%; author, 2026-11-25: about an iPhone 14’s screen, 35 px at 1440).
  On Docplanner Tech the phone stops with Warsaw and Barcelona whole before the tap on Barcelona.
- **Slot 03 refined on phones** (author, 2026-11-25: the phone popped under the desktop page; both
  frames shared one right edge; "more refined, premium, clear"). One stacking order (rising <
  narrowing/phone < leaving), so nothing flips; on phones the desktop page is narrower (0.76 of the
  plate, right edge 0.81) and the phone (0.50, right edge 0.95) straddles its corner. After a fresh
  motion review: the hand-over is staggered (phone leaves 250 ms early, next site rises 250 ms late),
  frames travel on bez(0.25, 0.1, 0.25, 1) and leave on bez(0.45, 0, 0.55, 1), a page scrolls back to
  its top while it rests (not while it narrows), the phone's shadow deepens as it becomes the phone,
  and the tap opens its page 220 ms in (550 ms, quick out). Kept: the short hand-over fade with a
  light softening (a longer two-way crossfade would show the bare frame, the blink fixed before).
- **Docplanner visuals sit on a beige-to-sand gradient** (author, 2026-11-25; first sand `#e8e1d9`,
  then lighter on the author's word: `linear-gradient(135deg, #f7f2ed, #ede7e1)`, token `--dp-plate` in
  `global.css`, picked live from sand / beige+4% `#efeae5` / beige / this gradient). **The dark theme's
  plate is the brand's dark-green CTA band** (author picked G1 live): `bg-highlight-inverted-gradient`
  `linear-gradient(180deg, #0b4b3f, #007c68)` (doctoralia.es, znanylekarz.pl, noa.ai); compared with a
  135° version and a deeper pine `#025b4c` → `#0b4b3f`. Slot 03's frames
  lose their 1 px ring: a shadow only, the same as slot 01's pages (author: the ring read stronger).
  Earlier the same day: sand `#e8e1d9`, the same in both themes.
  Today's Docplanner sites (docplanner.com, pro.doctoralia.es, noa.ai, pro.znanylekarz.pl, read
  2026-11-25) share one token set: background secondary beige `#f7f2ed` (the dominant surface),
  tertiary sand `#e8e1d9`, highlight mint `#dff9f2` / `#c1f5e7`, teal `#00a085` (icon `#1cc9ab`),
  buttons `#007c68`, pine `#025b4c`, deep `#0b4b3f`, inverted warm black `#242727`, text `#242727` /
  `#565f5f`. Compared on slots 01 and 03 in both themes: beige, sand, mint, pine, charcoal. Sand
  won: today's brand rather than the old blue, warm against the blue pages, and dark enough that
  white pages stand out without leaning on shadows (beige is too close to white; mint merges with
  the pages' mint bands; pine is heavy and muddies navy; charcoal loses the brand). Shadows, the
  plate's hairline and the width badge use warm black `#242727` instead of navy, in both themes; the
  pause control is the site's usual one (dark glass in light, light glass in dark, so its focus ring
  keeps 3:1 on the green). Applies to slots 01, 02, 03 (and is the starting point for the cover art).
- **Slot 01 opens close:** Home starts large (84% of the plate, its header in full) and scrolls;
  it zooms out into the pair in one move only as Pricing comes in beside it. The first play starts
  on that landed frame (Home's entry belongs to the loop's seam).
- **Slot 03, no ghost frames:** a hidden frame is first hidden where it left, then parked below the
  plate; a visible jump between two places drew a half-transparent frame across the plate for one
  frame (sampled keyframes interpolate), seen as a glitch under the phone.
- **Slot 01 start is still:** the pages' resting CSS position equals the loop's first frame, and
  their layout width changes only with the first keyframes (it used to show the page off centre for
  ~0.3 s while the live page was measured).
  Captures are cropped to what the loop shows (3.7 MB); the first slot 01 page now loads eagerly
  (desktop LCP 1.6 → 1.3 s).

- **Docplanner Websites, slot 01 = direction A ("Stack and align"), revised** by the author
  (B "Reels" and C "Live instance" dropped for acts 1–2):
  - Act 1: Home lands and scrolls; Pricing lands over it and scrolls; Payments over both. Then a
    slight zoom-out lays the three pages side by side (not stacked: that read as clutter).
  - Act 2: the pages align on their shared kit components and 3–4 of them are marked at once,
    with names, on every page they appear on (FAQ two columns, Logo wall, CTA with title and
    buttons, Footer); then the pages scroll back up together and the Navigation is marked.
  - Act 3: marks off; one page (or two) is resized to mobile width. The resize must keep correct
    spacing at every frame (the author caught the hamburger touching the frame's edge mid-drag):
    the reflow now passes continuous change through exactly; only breakpoint switches glide, and
    text re-wraps as a browser does it.
- **Later the same day (author's second pass):**
  - Act 1: Home starts in the centre and scrolls from the first frame; it moves aside as Pricing
    lands, then Payments; every page keeps scrolling, a little faster, so the layouts read.
  - Act 2: side by side, the pages sit low, their ends a small margin above the plate's edge; the
    shared components are marked top to bottom. No Navigation beat.
  - Act 3 = "in place" (A of Fable's three): one continuous drag 1440 → 375 (no hold at tablet
    width), then a quick scroll through the whole page at mobile width, then the loop. The rest
    of the page below the live top is rebuilt in HTML at mobile width (calculator, three
    text-and-image sections, FAQ, CTA, footer), its stacking modelled on Doctoralia's live page
    (pro.doctoralia.es, the author's reference); the author's Figma has a mobile frame only for
    the top.
  - The live title must wrap as the PNG does (no `text-wrap: balance`), so the hand-over from the
    picture to the live page has no jump.
  - Docplanner visuals use a plain grey plate (`--surface`) for now: the blue merged with the pages.
    Other projects keep their plates until the author decides.
- **Third pass (same day):**
  - Act 1: two pages sit centred as a pair (equal margins); three fill the width. A joining page
    turns opaque early in its move. Payments slows onto its calculator, whose sliders move and
    whose sums follow: revenue kept = (no-shows + late cancellations) × average price; Payments'
    fee = 4.95% of it; profit = revenue − fee. (The design's sample €3,500 does not follow from
    its sliders; the 4.95% fee and the subtraction match it exactly.)
  - Act 2: the "009 Text and image, 2 columns" instance is marked on Home and Payments too; marks
    appear in a top-to-bottom sweep.
  - Act 3: Payments fills 0.84 of the plate before the drag; the badge shows the width only.
  - Fixes from a fresh motion review: pages enter and leave whole (no fades over pages), tags on
    a layer above the pages, the live hero matched to the picture within 1 px, breakpoint
    glides faster and translucent in flight, Home's entry on one curve across the loop's seam.
  - Copy: Pricing's lorem-ipsum FAQ answer replaced (Figma, our text); the Polish text in the
    three Payments illustrations replaced with English (they are raster in Figma, so the text is
    re-set in Roboto over the PNG).
- **Fourth pass (same day):** each page lands slowly on its header before its steady scroll; the
  live page's corners grow to a phone screen's (12 → 52 px) as it narrows (a rule for all
  mobile widths shown without a device frame, see the playbook); the mobile page is read in a
  calm 7 s scroll (loop 25.4 s).
- **Fifth pass (same day):** pages' corners ≈1.5% of the plate (≈9 px in act 1, ≈13.5 px for the
  large Payments page; Schneider's pages use 1.2cqi, Twisto's 1–1.1cqi), scaling with the page;
  the live frame starts at the same radius. Payments holds on its header before moving to the
  calculator. The marked components hold ~1 s less. The mobile frame runs past the plate's bottom
  edge (no lower corners; the screen is cut only at the top) and is read in a 10 s scroll.
  Loop 28.5 s.
- **Sixth pass (same day):** as the mobile scroll begins, the frame pulls back into a whole phone
  screen (iPhone 16 proportions, 375 × 813, every corner in view, no device frame) and is read to
  its footer inside it. Home and Pricing leave their headers a little sooner (Payments unchanged).
  The hand-over jump traced to word copies sized by line-height while words are measured as glyph
  boxes; copies now use the font's normal line height (live matches the picture within 0.5 px).
  Payment logos match the design (22 px boxes, 22 px gaps; were 20/24), so the whole left column
  of the live hero matches the picture to the pixel. The width badge fades right after the
  drag reaches 375 px.
- **Seventh pass (same day):** Home and Pricing scroll ~20% faster (0.75 rows/ms); the mobile page
  is read more slowly (11.5 s). Loop 30 s.
  The hand-over from the static Payments page to the live one happens in motion, in the last
  third of the zoom to the centre: the live page rides the picture's exact path and scale,
  painted beneath it (the picture at 99.5% so the browser paints what is under it) from 900 ms
  before, and the picture goes in one stepped keyframe while the live frame takes on its exact
  shadow. A swap on a still page always showed: the browser re-renders the live type a shade
  crisper the moment the picture is gone.
  Payments no longer holds on its header: it enters already moving and eases, in one curve, onto
  the live calculator (the earlier hold slowed the act down).
- **Phones (approved plan, same day):** no three pages squeezed side by side: one page at a time,
  each rising over the last (which steps back); then Payments alone with its four components
  marked; it drops away and rises at its top as the live page; act 3 as on desktop. Below the
  live top, the rest of the desktop page is a picture until the drag starts (no empty frame on
  the tall plate). Lighthouse (case study): mobile 100/100/100/100, desktop 97/100/100/100.

## 2026-11-23

- **Docplanner Websites, slot 02 = the UI kit in HubSpot, rebuilt as live UI**
  (`DocplannerEditor.astro`, ~22.4 s). The old visual's source is lost, so the design manager and
  the drag-and-drop page editor are rebuilt in HTML/CSS from the author's 2022 capture, with only
  real content: module 003's code (module.html, module.js), the kit's file tree (001–010), 003's
  fields and its documentation card, the kit docs' module names, and the kit's own retina
  component previews (`landingpage-ui-kit/docs/.../component-previews`). The beats:
  - The cursor starts beside `003` and opens it (0.7 s); the camera moves down module.html (with
    its CSS block), past the collapsed module.css, into module.js.
  - The editor: "AGENDA ONLINE" and the heading typed into 003's fields, the preview following.
  - Add → three drags: "3 features row", "Section with two cards", "CTA with title and buttons".
    Each drop zone opens once to the section's height; the page scrolls to the drop.
  - The second section is clicked; its own panel slides in, with the fields the author described
    (section title and description, per column an image and a rich-text field, two buttons each
    with a show toggle and a label; label wording ours). Its title is typed; the panel scrolls
    to show every field; "+" again.
  - Heights follow the copy, as in the kit: the label is hidden while empty, each heading line
    pushes the copy down, header 003 keeps its `min-height: 540px` (from its CSS) until the copy
    outgrows it; the sections below move with it. Room for a line opens just before its letter.
  - One spacing under every large heading: 60 kit px (2788 across; the kit had ~40, the author
    asked for more). All previews shown at one scale (the two-cards preview cropped to 2788).
  - Ends on the CTA with its foot at the frame's foot; a whip pan back to the code closes the
    loop (picked over a dissolve, a long take and a zoom through); each window resets off camera.
  - Not shown: FAQ, three cards, image with description, image with dropdowns (their previews
    are lorem ipsum, Italian, placeholders or "REMOVE ME").
  - Fonts: Lexend Deca (HubSpot's UI) and Work Sans 500 (the kit's headings), self-hosted, used
    only by this visual.
  - Framing: each beat's view stays inside the window it shows, so the window fills the frame (no
    plate strips); the plate shows only during camera moves. A 1 px `--line` ring on the plate (the
    cards' token), as white windows merge with the page. Every cursor move is a straight line on
    screen with 350 ms or more; carets step after the last typed letter; one field focused at a time.
  - HubSpot chrome as in the author's 2022 captures: top right search, ⚙ Settings, joined
    undo/redo; the left rail's icons (add, tree, gauge, flask, page, with dividers); a grey
    fields area with white fields; a two-row rich-text toolbar.
  - Section with two cards: no buttons (cut from its preview); both button toggles off in its panel.
  - Phones ("Glide to result", picked over camera-follow-only and a split view): the loop opens on
    the module list with the first code beside it, 003 is clicked, then a calm glide to the code.
    While each heading is typed the camera glides to the page (1.3 s pans, one zoom), stays to read
    it (0.9 s), and glides back; typing waits for the camera. Drags and returns are slower (1.5 s /
    1.2 s). Desktop timing is unchanged.
- **Docplanner Websites, sources for slots 01 and 03.** The MioDottore Pro pages are used from an
  English copy: LG_pages › page "Portfolio 2026 · EN" holds copies of 9 page frames with all Italian
  translated (testimonials faithfully, names kept) and typos fixed; originals untouched. Skipped:
  Online booking and Save time (Italian baked into raster notifications), Reminders ("00 something"
  placeholders). docplanner.com (2022) and docplanner.tech (2020–21) come from the Internet Archive;
  the local Nuxt app no longer builds on Node 24.

- **Slot 03: the key visuals hold shorter on desktop** — the puzzle key visual and PERFORMANCE
  are simple stills: 1.3 s each (was 2 s; 1.1 s was tried and read as too short). Loop 17.3 s. Phones keep 2.6 s (the camera pans
  across each; shorter read as too fast), loop 19.9 s.
- **Slot 03 cuts around the flyers: "Glide" (vertical).** Page → flyers and flyers → key visual:
  the outgoing scene drifts up slower, defocuses and dissolves; the next rises faster, out of
  focus, and is sharp by ~78% of the 1.3 s move; the camera lifts slightly. The flyers' box is
  larger than the view with feathered edges, so no edge of the page or the box crosses the frame.
  Picked over the plate dip, a straight travel, a sideways glide and a focus pull.
- **Sharpness everywhere.** Flyers in slot 03 are served from a 1.5× resample of the finals
  (595 px; the partner flyer 645 px) on 2× screens and the table drifts at 0.72× its old speed; `sizes` fixed where a zoom
  outgrew the served cut (Twisto cover's grid around page 04, Twisto's guidebook belt, the
  brochure's reading zoom on phones, both covers at tablet width). The brochure's dark-theme
  dimming is now a compositor-only overlay. Left at their source limit: the puzzle banner and
  PERFORMANCE (1594 px) and the APC page / hero banners (1920 px) in slot 03 on 2× screens.
- **Project cards on the home page: a border, not a shadow.** At rest a plain, subtle 1 px
  ring (`--line`, the same as the "After hours" cards, drawn over the cover so it fills the card
  into its rounded corners) and no shadow; the shadow (`--glass-shadow`) comes only with the
  hover mat, as before (the ring stays on hover). The author: shadows-over-borders is not a site-wide rule; the author
  decides where it applies (it stays the rule inside project visuals, see
  `docs/VISUALS-PLAYBOOK.md`). Supersedes "Elevation: subtle shadows, never borders" (2026-11-21)
  for these cards.

## 2026-11-22

- **Schneider home cover = "The green thread"** (`SchneiderCover.astro`, 16.5 s, now 17.1 s; direction with
  Fable 5.2, picked by the author over a long take — "the safe option" — and a single living
  page). A montage of four moving scenes whose cuts are made of the assets' own Life Green:
  the APC home page from slot 01 (lands on its green nav bar, scrolls to its green footer) → the
  tri-fold (lands on its all-green back panel, holds ~0.75 s, turns over, cover then flap unfold,
  a centred push until the spread is a touch wider than the card) → two flyers drifting (green
  band) → PERFORMANCE panning (green stripe) → the home page = frame 0. Each cut: the shape's
  text dissolves, the green (the file's measured colour) grows to the card as the scene dives
  6% into the shape, recedes into the next shape as that scene releases from 6%, and dissolves
  while settling. Sampled at 60 fps. Reduced motion / no JS: the home page, still.
  2026-11-26 (author's request): the loop now opens on PERFORMANCE — frame 0 is the banner just
  after the green cut into it has dissolved, then home page → tri-fold → flyers → PERFORMANCE. Same
  cuts, curves and 17.1 s loop (the timeline is rotated, not retimed); the home page still holds
  its header 0.5 s after its cut. PERFORMANCE's pan is retimed for frame 0 (MOTION.md): it rests
  with the whole word in the card, centred, holds 0.4 s, ramps in over 0.7 s and cruises at
  0.08 H/s (0.07 on phone framings: little banner is left to the right) into the unchanged cut. On
  a 4:3 card (a narrow desktop window) the word can't fit at full height and is cut evenly at both
  ends. Reduced motion / no JS: this frame, still; only its image loads with the page.
- The partners-page "long" crop made for the long-take direction was dropped with it.

## 2026-11-21

- **Schneider slot 03 = "Formats"** (`SchneiderCampaign.astro`, 18.7 s): the Edge Computing
  campaign across formats. The camera travels key visual (the puzzle banner) → PERFORMANCE → the
  Edge Computing partners page (running off the plate's bottom) whose header carousel slides
  through the four campaign hero banners (the capture's own dots and arrow painted out; our
  dots + both arrows on top); the page dips out (380 ms) and the flyers settle in (560 ms,
  1.04 → 1) on a table filling the plate — seven sheets in two neat rows, no overlap, each with
  its own paper character (curl corner and size, sheen, a soft wave, brightness); then the key
  visual settles in again. Picked over a flyer-only table and a "crucial piece" puzzle motion.
  Phones (4:5): the key visuals fill the plate's height and the camera pans each left to right;
  the page is 1.5× larger, framed on the carousel's text boxes, and fills the plate to the bottom.
  Card rule reaffirmed: images carry only a soft wide shadow (no tight edge shadow, no white
  backing); baked 1–3 px edges were trimmed from the key visuals.
- **Placeholder copy on the author's templates may be replaced** (author's request,
  2026-11-21) — with the campaign's own words only, never invented figures: the rack flyer's
  lorem → NetShelter / Rack PDU lines from "Year of the Edge" and the skyscraper's "Racks and
  PDUs from your trusted partner"; "Design edge solutions faster" lorem → its sibling flyer's
  real copy; "XX/YY/ZZ% OFF" → "Special offer", "Now XX% OFF!" → "Ask your distributor about
  this offer." Set in Helvetica Neue, matched in size, colour and baseline.
- **Schneider slot 02 = "It opens"** (`SchneiderBrochure.astro`, 16.6 s): the healthcare
  tri-fold (300 dpi print files extracted from `covers/digital_source_2.psd`) as a 3D paper model
  lying on the plate like a table, the closed cover corner to corner (60°; 18° on the 4:5 phone
  plate), centred by measurement in the browser. It unfolds like the real letter fold (cover,
  then flap — the flap's back shows the real outside panel), turning to lay the spread along the
  diagonal, then straightens and the camera glides close over the inside (a panel ≈ 40% of the
  plate, never past the brochure's edges), then folds shut. Paper realism: fine grain, a soft
  sheen, creases at the folds, outer panels resting lifted 4–5°, a two-layer table shadow (wide
  soft + thin contact). Dark theme: a pool of light under it, a deeper shadow, the paper at 90%
  on the table brightening to 98% for reading. Picked over "two sheets" (today's tilted
  composition) and "reading" (panel-by-panel long take). No JS: the open spread, still.
- **Narrow layout in the visuals is decided by the plate's shape (4:5), not its width** — at
  600 px the plate is already 16:9.
- **Floating nav shadow softer:** new `--glass-shadow-soft` (card hover keeps `--glass-shadow`).
- **Schneider Electric slot 01 = "the long take" over the APC campaign websites**
  (`SchneiderWeb.astro`, 16.6 s, Life Green plate). Public APC pages from the author's 2018
  full-length captures lie side by side; only the camera moves, always close: APC home → APC
  shop (product categories) → Edge Computing partners → Local Edge Configurator, each read to its
  footer with a little plate below (sine-like reads), calm moves between pages (1.6 s, soft start,
  long landing, a ~4% lift mid-move), then on to the APC home page once more, whose hero is
  exactly the first frame: a seamless loop that always moves forward. Narrow screens open just
  overfilling the plate's width and ease out to the whole home page. Picked over "two pages,
  alive" and "three widths"; endings tried and dropped: a wide pull-back over all pages
  (**rule: UI stays close, no full zoom-out** — playbook), flying back left, fading to the start.
  - Pages chosen for looks: the Edge Computing solutions and Easy UPS pages were dropped (broken
    icon tiles; plain). Retouches, all removals or plain spacing, nothing drawn: the broken
    icon-tile row cut from the partners page, 18 px added under its three-column photos (titles
    touched them), its stacked MSP banner moved to Local Edge above the footer (40 px either
    side), Local Edge's gap above the video block 72 → 30 px. Originals stay in the Work folder.
  - Assets: Fable's audit of the Schneider files (2026-11-21) — almost nothing needs cutting out;
    best sources are full-page captures and originals embedded in `covers/digital_source_2.psd`;
    flyers exist only at 595×842. The author made all the pieces himself (no co-credit needed).
- **Project card titles** in the hover bar: medium weight (500), not 600.
- **One glass material** (`--glass-*` tokens, see DESIGN.md): the project-card hover mat
  and the floating case-study nav use the same tint, blur, edge light and shadow; the
  nav's dark-mode hairline is gone. Card hover tightened: the caption rides the bar's top
  edge, no text blur, everything lands in ~0.4 s.
- **Page transitions: a quiet page change, no shared element.** The card's cover no
  longer morphs into the case study's first visual (they show different things). Into a
  case study the home page steps back and dims, the case study rises 8 px in; back home
  it mirrors. ≈ 0.35 s in all, cross-document view transitions (no JS to run them), off
  with reduced motion. A page is prerendered when the pointer rests on its link, so the
  change starts at once. Tried and not chosen: the title travelling from the card's glass
  bar into the H1, and the card's frame opening into the page.
- **The home intro plays only on arrival** (a link from elsewhere, the address bar, a
  search), once per session; never when coming back from a case study.
- **Twisto home cover: "the long take"** (`TwistoCover.astro`, 15.5 s loop, now ~16.6 s). All the
  pieces lie on one plate and only the camera moves, on a new axis each time: down the
  twistuj.pl page (large, running off the bottom) → right to the phone (5% closer,
  rising through the frame while Przegląd → Płatność online → Podziel rachunek dissolve
  in place) → diagonally to the Apple Watch social ad → right to guidebook page 04
  filling the card → the same camera pulls back over the grid of guidebook pages; the
  grid dims away and the site settles back in (no layers crossing). Directions explored
  with Fable 5.2. Rejected along the way: a trailer of cuts, a quarter-circle window, a
  3D turntable, a board flight over every piece at once, shape morphs (page → phone →
  landscape → page), cross-fades with double exposure, a vertical scroll, a stack of
  sheets.
- **Project card hover** (`ProjectGrid.astro`): Apple Liquid-Glass-like mat (6 px) that
  flows in from the side the pointer entered and becomes a 60 px bar at the bottom —
  title left (`--fs-6`, 600), sector over years right; a faint lip glint follows the
  pointer, one soft light pass, text materialises, the cover eases 3% closer and keeps
  playing (the hover pause was dropped). Light glass / dark text in the light theme, translucent dark glass over a
  dimmed backdrop / light text in the dark. Touch: the bar is always shown. The company
  is no longer repeated: the label is the project and its `sector`.
- **Elevation:** subtle shadows, never borders (`docs/DESIGN.md`).

## 2026-11-20

- **Case-study header keeps the facts card on the right** (title + intro left;
  card text at `--fs-4`, 15.5rem wide; the title is trimmed to cap height so it
  lines up with the card). Explored and set aside for now: a spec strip under the
  intro, a sticky side rail, a Stripe-style wide header, designme-style
  "LABEL — value" marks, a Linear-style visual-first header. Open: the first
  visual still sits low on a laptop screen.
- **Reading size:** intro and chapters at `--fs-read` (17 → 18 px, line-height
  1.5, tracking −0.008em), after apple.com's section copy. Supersedes `--fs-5`
  for case-study prose (2026-11-18).
- **Case-study nav:** no dividers; the reading-progress bar is hidden at rest and
  grows in between the arrows once the page scrolls (the pill turns to glass).
- **Twisto team:** "Startup" (was "Typical startup").
- **Twisto slot 01 is a film** (`TwistoFilm.astro`, 17.2 s loop, pause control):
  twistuj.pl (Figma 875:30322 layout) in a browser window scrolled top to bottom
  with the prize tiles and the open feature card lifting; three app screens in
  device frames (onboarding, bill split, overview); the two cards; a shop cart →
  "Płatność online" with the campaign figures; the partner-shop page rejoined into
  one long screen and scrolled in a phone. Four shapes from the twistuj.pl source
  (pac, yellow crossed circle, red hollow L, green quarter + violet ring) float
  behind the content for the whole loop. Chosen over a scroll-scrubbed story, a 3D
  cover flow, a reshuffling bento and the calm collage (all in commit 0d92ab6).
- **Slot 03 plate is green** (slot 02's second video plate), balancing two purple
  and two green plates on the page; the wall is zoomed in 8% so no page slivers
  show in the corners.
- **Dark theme:** purple plates use the light violet with a stronger mix so they
  read as purple, not black, next to the green ones.
- **Motion rules for case-study visuals** (spotlight only product value, never a
  plain button; lifts cover their original; shapes live through the loop):
  `docs/DESIGN.md › Motion › Case-study visuals`.

## 2026-11-19

- **Visual slots are deliberately wider than the text column**, on every project:
  visuals carry the story, text describes what, how and the result. References:
  dallasbarnes.com/widgets, damianskotzke.com/projects/miro-spaces.
- **Old presentation pattern is out.** The Dribbble-era framing of the Framer site
  (a white card on a pastel-blob background) is dated; visuals show the work itself,
  framed by the new site.
- **Motion ships as video, not GIF:** AV1 + H.264 fallback, muted, looped, loaded
  near the viewport, paused off-screen, poster frame, starts paused with reduced
  motion, native controls without JS.
- **Twisto slot 02 = two motion pieces** (Apple Watch social ad, Szopi.pl video ad;
  sources in `2025_assets/twisto/` of the main checkout), each cropped out of its
  old card and set on its own plate (`VideoPair.astro`, data in `src/data/visuals.ts`):
  - Plates: a subtle tint of the brand hue with soft light from one corner and a
    fine grain, mixed into the page colour, so light and dark themes each get their
    own variant (Twisto purple / violet, Twisto green).
  - No captions under visuals: what a piece is belongs in the copy (to fix when the
    texts are revised).
  - Play/pause after apple.com: a round frosted button in the plate's bottom-right
    corner, shown on hover (always on touch), kept visible with Play while paused;
    a click anywhere on the plate does the same. Plate radius is concentric with it
    (button radius + inset = 30px).

## 2026-11-18

- **Nav home button = the author's face** (the hero video's poster frame, 28px in the
  round button), not a house icon.
- **Research on 1X, Teenage Engineering, Sandbar, Not Boring** (art-direction brief by
  a Fable agent: `docs/research/2026-11-18-explorations.md`), tried as live variants.
  Picks (2026-11-19):
  - **Case header H1:** title and intro in the left column, the facts card beside both
    (rows 12px), so the two sides end close to level and the first visual sits higher.
  - **Reading progress in the nav:** a continuous 40px bar between the arrows fills
    smoothly from the start to the end of the case study (CSS scroll timeline on the
    article; JS fallback). Replaces the three-dot idea; no chapter chips on visuals.
  - Not taken now: quiet catalogue (index numbers, two-tone titles, always-on tile
    captions), loud numbers, H2–H4. Blueprint switch (D4) stays in the brief for when
    the living visuals are built. The exploration page and Lab were removed.
- **Case study page, round 2:** intro and chapter text one step up (`--fs-5`); the
  bottom "Next / All work" nav is gone; the footer keeps the home page's width.
  The header turns into a floating nav on scroll.
- **Case study nav: icon tile → glass pill.** Home · previous · next · theme, icons
  only, each with a tooltip naming the destination; centred. At rest the icons sit
  on a tile the colour of the home bubble (`--surface`, 1rem corners); on scroll it
  morphs into a floating frosted-glass pill (55% background, 12px blur).
- **Case study layout: one column** (picked over the aligned split): text in
  `--measure`, visuals the same width as the home work grid.
- **Wide content max-width: 1280** (`--wide` 80rem): work grid, side projects,
  case-study visuals.
- **Case study intro: side by side** (after the current site): intro on the left, a
  facts card in the bubble's colour on the right (stacked on phones). No company line
  above the title (the title already names it); years moved into the card ("Years").
- End of a case study: three quiet dots (the hero's typing dots at rest) centred
  between the last chapter and the footer, equal space above and below.
- Nav corners are concentric with the round buttons (outer radius = button radius +
  padding) at rest and floating; buttons 40px, 44px on touch screens.
- Polish pass (make-interfaces-feel-better + Emil Kowalski's design engineering):
  press feedback `scale(0.96)`; hover-only motion gated to `(hover: hover) and
  (pointer: fine)`; tooltips exit with ease-out, later tooltips on the nav show
  instantly; theme icons outlined (one stroke weight with the nav icons) and
  cross-faded on switch; headings `text-wrap: balance`, prose `pretty`.
- **Case study layout: sticky side** (restored from the earlier "split" variant).
  From 64rem the title, intro and Role/Team/Scope stay pinned on the left while the
  three chapters scroll on the right, in an 80rem frame. One column below 64rem.
- **Résumé: not published for now.** The author decides whether the PDF keeps
  his phone number; until a file is in `public/artur-skwarek-resume.pdf`, the
  footer's resume link is left out of the build (Footer.astro checks the file).
- **Metrics:** the NDA no longer applies; results from the CV (e.g. ZEN.COM cash
  gross profit +67% to €290K/month by Jun 2026) may be shown on the site.
- **Schneider Electric mark:** the "SE" symbol from the 2007 logo (Wikimedia
  Commons), one-colour for links and brand green for the placeholder tile.
- **Intro animation: "message arrives"** (picked over "words stream in" and "call
  connects"): face → typing dots → bubble → page, ~3 s. Rules: home only, once per
  session, any input skips it, off with reduced motion, content in the HTML from
  the start, 4 s fail-safe. The Lab panel is removed.
- **Theme rule:** the site follows the device/browser setting by default. The
  toggle switches it for the current visit only (sessionStorage); the next visit
  follows the device again.
- **Final picks:** intro "Hi! I'm Artur, a design engineer and tinkerer. These
  days I'm building everyday payments at ZEN.COM. Before that I built web
  services, then designed payments at Docplanner, helped launch Twisto in Poland,
  and worked on marketing and web projects at Schneider Electric." (Schneider is
  not framed as a first job). Headings: "At work" / "After hours, mostly inspired
  by my son". The Lab panel is removed.
- **Bubble and "Let's talk" tail corners** a little sharper: 6 px → 3 px.
- **Under the hero bubble (picked):** timestamp on the left, a "Let's talk" reply
  to cal.com on the right; when not looking, a red-dot "Not looking right now" instead.
- **Intro rewritten, newest first:** "Hi! I'm Artur, a design engineer and
  tinkerer. These days I'm building everyday payments at ZEN.COM. Before that I
  went from building websites to designing payments at Docplanner, helped launch
  Twisto in Poland, and started out on marketing sites at Schneider Electric."
- **Heading above the work grid:** no "payments" in it (author). Work and side-project
  headings are chosen as a matching pair; candidates in the Lab.
- **Intro wording:** keep Docplanner (code, then payments design) and Schneider
  Electric (marketing + web) distinct; never repeat "websites". The author's own
  wording is the default; two shorter alternatives are in the Lab.
- **Status copy, job-focused and short:** "Open to new roles · Book a call";
  when not looking: "Not looking right now" (red dot, no call to action).
- **Variant in the Lab:** a chat-style "Let's talk" reply on the right, with the
  theme switch + clock moved to the bubble's left edge.
- **Every link that leaves the site opens in a new tab** (`newTab` in
  `src/data/site.ts`, plus a screen-reader hint). Applies to company links,
  cal.com, LinkedIn/GitHub/X and side projects.
- **Proportions:** Docplanner Payments larger than Websites, Twisto larger than
  Schneider Electric (so ZENimator is now taller than Cash to keep both columns
  level); Dino Mazes smaller than The Book of Magical Tales, Gustav's Forge
  larger than ZEN Design Team.

## 2026-11-17 (late night)

- **Picked from the Lab:** Geist only; hero status line (green dot + "Book a
  call"); "After hours" heading centred; side projects as a mosaic; footer as one
  sentence. The Lab panel, its data and the candidate fonts were removed.
- **Mini design system** in `docs/DESIGN.md`, tokens in `src/styles/global.css`:
  seven type sizes (`--fs-1`…`--fs-7`), two weights, four line heights.
- **Footer one step up:** sentence 15 → 16 px (`--fs-5`), last row 13 → 14 px (`--fs-3`).
- **Availability status** (`src/data/site.ts` → `availability`): available =
  green pulsing dot + "Book a call"; not available = red dot, no call to action.

## 2026-11-17 (night)

- **Footer:** no icons on links. Last row: "Made with love in ≈ Gdansk" on the
  left (a small sea wave that moves, in Gdansk blue, like shwn.design's coloured
  words) and "© year Artur Skwarek" on the right.
- **Theme switch:** one style everywhere — icon shows the current theme, a soft
  circle and a small tooltip ("Switch to dark mode") on hover/focus, 36 px target.
- **"Let's talk" (cal.com) returns** under the hero bubble; style in the Lab
  (reply bubble / pill / text link / status).
- **Typeface candidates in the Lab:** Geist (current), Geist Serif for headings
  with Geist body (Vercel's new display serif, OFL, file copied from the `geist`
  npm package into `src/assets/fonts/`), Lora, Lato.

## 2026-11-17 (evening)

- **Picked from the Lab:** hero = speech bubble (face 7 rem, video slightly
  zoomed), intro = "Timeline", work grid = staggered, case study = wide visuals.
  The other variants were deleted.
- **Company links:** small one-colour marks (`src/assets/icons/`), full text
  colour against muted prose, underline only on hover (after micka.design).
  Schneider Electric has no vector mark yet — the author will send one.
- **Hero timestamp:** under the bubble, bottom right, like a chat message: a
  sun/moon theme switch and the visitor's local time. Home has no header.
- **Removed:** the "Selected work" label (kept for screen readers), the
  "Playground" label and its subtext, the Experience section, the Astro dev toolbar.
- **Side projects:** heading "After hours, mostly inspired by my son" and
  animated bento cards (variants in the Lab).
- **Footer:** résumé (PDF in `public/artur-skwarek-resume.pdf`, linked only once
  the file exists), email, LinkedIn, GitHub, X (variants in the Lab).

## 2026-11-17 (later)

- **Schneider Electric is back** (reverses 2026-11-16): six case studies — Cash,
  ZENimator (ZEN.COM), Docplanner Payments, Docplanner Websites, Twisto,
  Schneider Electric. The 301 is removed; `/projects/schneider-electric` is a page again.
- **Work grid is irregular** for six projects (no equal 2×N tiles).
- **Case-study structure = the current site's:** title, short intro, Role / Team /
  Scope, then three paragraphs each opened by a visual (placeholders now, animated
  Figma-built assets later). Copy for the four existing studies is verbatim from
  the current site; Cash and ZENimator wait for the author.
- **Header:** no name at the top of home; the author's face (looped video,
  larger) is the identity, followed by a friendly "Hi! I'm Artur…" intro. Inner
  pages show a small face + name linking home.
- **Company names are links** to the companies' sites, each with its icon mark
  (from the current site's "I worked for" row), subtly animated.
- **A line about side projects inspired by being a dad** to the author's son —
  in the hero, above Playground, or both (author picks).
- **Working rule (author):** for every section, show several stylistic variants,
  inspired by the references but original. Variants live in the dev-only Lab
  panel (`src/data/lab.ts`); production renders only each section's default.

## 2026-11-17

- **Visual direction: style A** (Geist), chosen from three variants (A Geist,
  B Inter dark index, C Instrument bento). Variants B/C and their fonts removed.
- **Light and dark mode.** Follows the system by default; a header toggle
  remembers the choice (localStorage), applied before first paint.
- **Simple, small type for now** after jakubantalik.com and jakub.kr: 15/25 body,
  14 px name at 500, two tones (text + muted), ~36 rem text column.
- **Project previews break out of the column** (after jakubantalik.com): a
  full-width 2-column grid, the first project spans both when the count is odd.
  Hover/focus shows a soft caption along the bottom edge (name + company · years);
  on touch screens it is always visible. Click opens the case study; the preview
  morphs into the case-study hero with a CSS cross-document view transition
  (no JS; off with reduced motion).

## 2026-11-16 (structure)

- **Site structure approved:** home = hero (round video, intro, "Let's talk") →
  Selected work → Playground → Experience → footer; `/projects` index; case
  study = header + facts → hero visual → outcomes → body → next project. The old
  "I specialize in", "I believe in" and "I also enjoy" sections are dropped.
- **Schneider Electric dropped for now.** `/projects/schneider-electric` 301s to
  `/projects/` (`.htaccess` + Astro `redirects`). Revert by adding
  `src/content/projects/schneider-electric.md` and removing both redirects.
- **Hero video downloaded** to `src/assets/hero-loop.mp4` (+ poster frame).
- **ZEN Design Team** joins Playground: github.com/ArtSkw/zen-design-team.
- **Fonts** come through Astro's built-in fonts API (Google provider, downloaded
  at build, self-hosted) — no npm dependency. Geist is the author's pick for one
  variant.

## 2026-11-16 (later)

- **Hero living element:** the author's looped video from the current site, in a
  round frame (Framer asset `RPrLVwuptXiNSZg201TiCNO8.mp4`, 607 KB).
- **NDA:** the author checked; showing the projects publicly is fine.
- **ZEN.COM case studies (working names):** *Cash* — the cash products the author
  designed; *ZENimator* — a tool built for the whole team, public on GitHub
  (`ArtSkw/zenimator-app`).
- **Playground (side projects):** Dino Mazes, The Book of Magical Tales,
  Gustav's Forge; maybe ZEN Design Team. Castle Atlas joins when finished.
- **Purpose:** a calling card in the spirit of the references, not a job-hunt
  or sales page.
- **Language:** English only for now (closes the earlier open question).
- **Framer renewal date:** not a concern for now.

## 2026-11-16

- **Direction (brief):** minimal, stylish, subtle; the work is the hero.
  Case studies get living, animated product views built from the author's
  Figma files instead of static images. Two ZEN.COM case studies are added.
  Side projects appear as single animated cards linking to GitHub or a URL.
  References: `references/README.md`.
- **Stack: Astro** (static output). Zero JS by default, case studies as
  Markdown/MDX content collections, interactive islands (GSAP, three.js,
  React) only where a section needs them; output is plain files.
- **Hosting: the author's OVH web hosting**, deployed from GitHub Actions
  (`lftp` mirror of `dist/` over SFTP/FTP). Apache `.htaccess` handles https,
  www→apex and the 404 page.
- **Repo: `ArtSkw/arturskwarek.com`, private** until launch; can go public as a
  showcase afterwards.
- **Framer media archived** to `archive/framer/` (44 files, 19 MB), git-ignored.
- Leave Framer completely: code in the author's GitHub, site self-hosted,
  Framer subscription cancelled after cutover.
- Full refresh of layout and structure — the current site is a content source,
  not a design to port.
- The domain `arturskwarek.com` stays; its DNS and mail are at OVH.

## 2026-11-27 — Who builds motion

- **Opus builds, Fable plans and reviews.** For animation, motion and creative assets, Fable 5.2
  writes the plan and reviews the build; Opus 5.5 builds the first proposals and fixes what the
  review finds. The author judges the result; if it is insufficient or below the bar, Fable 5.2
  takes over the animation, or implements the fixes, at the author's word. (Replaces "Fable builds
  the motion" from earlier the same day; the Payments cover round 2 already running with Fable as
  builder is finished as is.) Process in `docs/VISUALS-PLAYBOOK.md` §1 step 4.

## 2026-11-28 — Phone cover cards, Payments cover picks

- **Phone cover cards have no caption bar** (author): on phones (touch, ≤ 40rem) a home card is the
  animated cover alone — no glass bar with the title and sector; the cover fills the whole card,
  giving the animations more room. The title stays in the link for screen readers. Desktop and
  touch tablets keep the bar (hover / always shown). `ProjectGrid.astro`.
- **Payments cover:** details → list is **A · Carry** (the amount and the Paid pill carried from the
  summary into row 1), picked live over B · Fold and C · Pull-through. The doctor activates
  payments only after the third onboarding page. On phone cards the phones are shown whole (pulled
  back) or presented with a calm camera glide, never cut at rest.
  The dashboard toast beat must always be in the loop (it went missing once in a retiming). The
  medallion sparkles use three different colours from the visuals' palette (yellows, greens, no
  blue), the patient's set related to the doctor's but not identical; the same colours apply to the
  doctor's sparkles in slot 02 (author, for consistency).


## Copy — 2026-11-28

Revising the four existing case studies' copy (Schneider first, then Twisto, Docplanner
Websites, Docplanner Payments). Working rules from the author:

- **Interview first, short.** Per case study, 5–6 quick questions with clickable answers and one
  field each (local form, git-ignored: `.paradev/interviews/`, `node .paradev/interviews/server.mjs`
  → :4399). Answers may be jokes or blunt; only facts go on the page; "off" marks private bits;
  blank = make the claim smaller. Never invent details or push for numbers the author lacks.
- **New facts always come through the interview page**, including expansions of approved
  variants (a new round entry in the form), never as questions in chat.
- **Improve, don't rewrite from scratch.** Keep the author's facts, names and structure (intro,
  Role / Team / Scope, three chapters).
- **No AI slop.** Plain, concrete English (Wikipedia "Signs of AI writing", GOV.UK words to
  avoid, Paul Graham "Write simply"): no seamless / streamline / robust / leverage, no "-ing"
  tails, no inflated significance; each sentence passes the "could this be about anyone?" test.
- **Recruiter frame** (author's references: Jared Tredly, Radu Vucea, Verified Insider): the
  first lines carry the story; each chapter says what was wrong, what the author did, what came of
  it; own the contribution ("I"), name collaborators.
- **Visuals are evidence, not the subject.** Copy describes the body of work (websites, print,
  campaigns…); the visuals are samples from old files. Never "I designed this brochure", "pages
  like these", or per-asset credits.
- **Outcomes only from the author or public sources**, framed honestly: company results are
  context, never claimed as the author's result.
- **Every case study shows what the work did for the team and the company**, not only personal
  growth: a practical outcome (e.g. the team stopped waiting on other departments) and a real
  result where one exists (author or public source), per the recruiters' "I observed X, did Y,
  my decision brought Z". Applies to every project.
- **Variants on the page.** Copy variants live in `src/dev/copy-variants.ts` and switch in place
  on the case-study page in `astro dev` (`src/dev/CopySwitcher.astro`, a dev-only line in
  `[slug].astro`; absent from production builds). After the pick: the winner goes into the
  `.md`, the slug's variants are deleted.
- **Schneider Electric: variant B+ picked** (over today's text, B, C and C+; A and D dropped
  earlier). Problem → decision → outcome per chapter, ~340 words: in-house design + front-end
  (brief on Monday, draft by Friday; the team stopped queuing for other departments), emails in
  several EMEA languages tested in Outlook, browsers, phones and with local teams; print; the 2018
  Edge Computing campaign (puzzle idea credited to Dominik Bryński) with Schneider's FY2018
  results as context, not as the author's result. Scope now Web Design · Web Development · Email
  Templates · Campaign Design · DTP Design (Product Marketing and Brand Design dropped). Role and
  team unchanged.
- **Twisto: variant C+ "problem first, design-led" picked.** The story is winning trust (BNPL
  read as an ordinary loan in Poland); chapters: checkout UX and how Twisto was presented in
  shops, integrations, the launch app and usability sessions (→ installments, purchase split,
  longer deferral) · focus groups → twistuj.pl contest (Twisto's own 50k registered users in three
  months, money.pl, as context) and the Koszyk Roku audits with EDISONDA · brand book with Filip Wos
  (named, no link) and 200k+ transactions (author-confirmed). Design is stated first: the author
  spent at least as much time on design as on code. Scope reordered design-first (UX Design, UI &
  Prototyping, Usability Testing added/first; Localization dropped). Role "Jack-of-all-trades" kept.
  No day count for the payment window (2022 deck says 21, the interview 30; open).
- **Sources may include the author's older decks** (e.g. the 2022 portfolio presentation in
  Figma), read through the Figma MCP; facts only, same honesty rules.
- **Correction (author):** the author did not look after docplanner.com, docplanner.tech or the
  blog after moving into product design; a colleague took them over. (Supersedes "the author ran
  them until 2025" in the Websites slot 03 entry of 2026-11-24.) The blog for clinics was designed
  by David Ferreira; the copy names it with the campaigns and credits no designer.
- **Chapters are balanced in length** (author): roughly even text under each visual, not one
  short chapter and one long one.
- **Docplanner Websites: variant C+ (problem first, intro B) picked.** Intro: local teams needed
  pages fast, but each was built from scratch on years-old templates, teams waited for developers,
  the brand drifted; the author joined in 2020 as a Web Developer "focusing on front-end and
  technical implementation, with design work alongside it from the start" (from the original
  copy). Chapters, balanced (~110 / 110 / 85 words): the UI kit with David Ferreira + HubSpot
  modules, editor, training (hundreds of pages, 13 countries, days instead of weeks) · year-round
  localized campaigns and the per-country blog, COVID online consultations (Mexico 3M+ online
  appointments by early 2021, Mexico Business News) and Jameda / Germany (110k → 130k+ doctors,
  Forbes.pl / zm-online) as company context · docplanner.com and docplanner.tech (careers and
  employer branding; designed first by David Ferreira and Katarzyna Księżopolska; the ATS jobs
  engine), and testing → better conversion. HubSpot's own Docplanner story is not used (it
  predates the author). Scope: Design System, Web Development, HubSpot CMS, UX & A/B Testing, Data
  Analytics, Documentation, Localization. Role, team and years unchanged.
- **Campaign lists:** don't name a few campaigns as if they were all; describe their range
  ("from seasonal offers to health awareness campaigns").
- **Docplanner Payments: variant C+ (problem first) picked.** Intro: in 2022 payments were an
  add-on to online consultations, on Stripe, desktop-first; few doctors activated them, no-shows,
  patients paid outside; the author designed the product almost from scratch (web, iOS, Android).
  Chapters: Payments Area for doctors (activation in onboarding, no-show protection in schedule
  settings, verified review; paid bookings 71% → 78% over 2024 vs a 70% goal, author-confirmed
  from the workshop board) · patient research (marketplace surveys, prototype tests) and the
  wallet (Doctoralia's own page: 77% of patients save payment details, 75% fewer no-shows —
  framed as Doctoralia's claim) · payment requests, design sprint, the 11-star workshop the author
  ran, and results from the author's 2024 deck: revenue €71K (2021) → €1M+ (2024), TPV €0.97M →
  €2.89M, 16% QoQ (kept from the old copy at the author's word), 6 countries, after the switch
  from Stripe to cheaper local providers. Fact card: years 2022–2025, team size "5 → 11 people"
  (product team; 13 more in infrastructure, sales support and stakeholders not shown), scope
  Product Strategy, UX Research, User Testing, Workshop Facilitation, UI & Prototyping, Web &
  Mobile Design.
- **All four existing case studies now carry revised copy.** Pattern that worked (for ZEN.COM
  next): problem-first intro → three chapters following the visuals, each ending on an outcome →
  company results as honest context; design stated before code; ~350–400 words, chapters balanced.
- **Copy process recorded for the next projects:** `docs/COPY-PLAYBOOK.md`; the interview form
  moved into the repo (`scripts/interview/`, answers git-ignored).
- **ZEN.COM Cash, next (own workspace):** draft from the author's ZEN.COM Claude project via
  `docs/research/cash-extraction-prompt.md` (facts tagged public / ok-with-care / internal,
  achieved vs target, the author's part vs the team's), then the interview, deep public research
  (ZEN.COM cash results and partnerships, e.g. Euronet, Ria) and visuals from the author's Cash
  Figma files per `docs/VISUALS-PLAYBOOK.md`.

## ZEN.COM Cash — 2026-11-28

Sources: the author's extraction from his ZEN.COM Claude project (private,
`scripts/interview/answers/cash-extraction.md`), interview round 1 (private, `answers/cash.md`),
public research `docs/research/2026-11-28-cash-public-research.md`, Figma inventories and Fable's
directions in `archive/zen-cash/` (git-ignored: internal screens).

- **Three chapters (author):** 01 Cash Hub in the app · 02 the ATM and cash point locator (app +
  zen.com; the author's favourite strand, it gets its own visual) · 03 the CashCard path end to end:
  bought at Euronet ATMs → managed by distributors in my.zen.com and in ZEN's Back Office.
- **What is live (author):** Cash Hub v2.1 (two main tiles + a wide locator tile; the "Cash &
  crypto" tile is left out, Bitomat is on hold), the web locator on zen.com, the new Paysafecash
  top-up, cardless deposits and withdrawals at Euronet ATMs, CashCard at Euronet ATMs, CashCard in
  my.zen.com and in Back Office. Ria cash pickup in Cash Hub is queued for release, not live: show
  it as designed work only, until the author says it shipped.
- **The author's part in the Euronet launch (17 Mar 2026):** the in-app deposit flow, its
  instructions and copy, the fee modals, and the screens on the ATM. The Euronet logo may be shown.
- **Numbers allowed on the page (rounded):** about 155,000 people used Cash Hub in its first four
  months of tracking (May–Aug 2026); about 7 in 10 of them went to the point search. ZEN's ATM
  gross profit +67% since Oct 2025 only as company context, never as the author's result. No
  conversion rates, fees, limits or partner terms.
- **Research:** an in-app survey the author set up with ZEN's researcher, plus product analytics
  (Google Analytics); other validation was review with the team and stakeholders.
- **Fact card:** Senior Product Designer · Cash team of 4 · 2025–2026.
- **Locator map:** a map drawn by us from OpenStreetMap in ZEN's greys and greens (with the OSM
  credit), not Google tiles. Point hosts' logos (shops, banks) may appear, not only partners'.
- **Slot 01 may show the 2×2 Cash Hub (v2.0 grid with "Cash & crypto" and the locator) in one
  variant** (author: a good, interesting design); copy never claims crypto as live.
- **Map fallback:** if the OSM map doesn't work out, use the map look from the author's Figma
  frames (Google Maps / Apple Maps preview). **App font:** Nunito (confirmed in Figma).
- **CashCard channels (round 2):** ATM purchases and distributors are separate channels; a card
  bought at an ATM does not appear in a distributor's my.zen.com list. Slot 03 must not show that
  move literally.
- **Distributor and retail names on portal / Back Office screens:** build both a real-names and a
  neutral-names variant; the author compares and picks.
- **Chapter 03 outcomes (author):** distributors check their cards and balances themselves, fewer
  questions reach support and operations, and settlement reports are generated automatically
  instead of by hand. No numbers.
- **Settlement reports stay out of the visuals:** they ship as downloadable PDF files, and no
  layout of the PDF or of a CashCard reports screen exists (the only "Reports" frame is a 2023
  payment-gateway screen). Automatic reports are an outcome in the chapter 03 copy only.
- **Back Office shows every CashCard, ATM-sold ones included** (author): it is ZEN's operations
  view across channels, so slot 03 may close on Back Office holding both cards. A card still never
  moves from the ATM into a distributor's list.
- **ATM card's Back Office row uses a stand-in** (author approved, the real values are unknown):
  Sales channel "ATM"; Distributor ID = Euronet (the partner selling at its ATMs), Retailer code
  empty ("-", as Back Office writes empty cells), IDs as UUIDs like every ID in the frames. Plausible and
  operationally logical, not taken from production.
- **Slot 02 (locator): direction C "The city under the phone" picked** (author, 2026-11-28), with
  changes: the phone sits in the centre of the plate; point grouping on zoom must be rebuilt to the
  Figma cluster designs and be smooth (the first build's clusters were broken); an expanding bottom
  sheet shows more, varied points with different logos; in the sheet and the point card, point
  names, their details and the "View details" link go one type token up in ZEN's design system
  (a Figma flaw the author spotted). A and B stay in the code until C is approved, then go.
- **Copy:** three variants on the page (A "Where the app ends" in the .md, B, C in the switcher);
  the author reviews copy after all visuals are final.
- **Slot 02 tweaks (author):** "Nearest points" header one token up (H5 17/23); the selected
  point's card gets more room (taller, roomier line gap); a little more gap between a row's name
  and its parameters; the phone gets a 2 dp rim in ZEN's dark (#222, as the app's chips, clusters
  and buttons), in both themes, a nod to ZEN.COM's outlined style, and its shadow is softer. The rim
  is the author's call for this phone over a map, an exception to "shadows, not borders" in
  visuals, not a new default.
- **ZEN.COM phone screens, the default (author):** a 2 dp `#222` rim in both themes, a soft
  shadow, rim concentric with the 50 dp screen corners; for every ZEN.COM visual with mobile
  screens (Cash slots, ZENimator). Recipe and trap in `docs/VISUALS-PLAYBOOK.md` §2.
- **Slot 02 approved (author, 2026-11-29):** direction C after the review round (clusters rebuilt
  the way map apps draw them, 3.6 s zooms, filter-consistent sheet data, product-style details
  sheet). Variants A and B deleted. Next: slot 01, then slot 03.

## ZEN.COM Cash, restructure — 2026-11-29

- **Slot 01 first build rejected (author):** variants A/B/C were one phone centred on the plate,
  the same pattern as slot 02: too plain and poor for the opening visual, nothing that draws the
  eye, and a weak use of a 16:9 desktop plate. For ZEN.COM visuals on desktop, look for several
  screens side by side or several flows that mesh into each other, as the earlier case studies
  showed many assets and flows. Not one centred phone per slot.
- **New split of the three visuals (author):**
  - **01 Cash Hub overview:** a fast tour of several cash flows: the hub and its actions, managing
    cash (deposit, withdraw), Ria transfers (Figma `9776:138235`; Ria is not live yet, shown as
    designed work only) and browsing points on the locator map; e.g. one screen walks the hub,
    another next to it runs the Ria flow, and opening points on the locator map ties them together.
  - **02 CashCard:** ZEN's own e-money voucher: the card designs prepared with the brand team
    (`6541:36106`), the user flows for using a CashCard (`4883:80067`, `12387:76655`), product
    work in `557:16950`. Copy is reworked to match later.
  - **03 Euronet and the rest** (ATM screens and other strands), to be planned.
- **Assets to use as animated vector pieces (author):** the collected CashCards (`12735:97375`),
  states and transitions (`12387:76828`), Cash Hub graphics (`17119:68585`), the locator's
  first-open illustration (`11964:149121`).
- **Process:** Fable plans new, ambitious directions for all three slots (premium, creative), Opus
  builds variants, the author picks live.
- **The locator moves into 01 (author, confirmed):** it is no longer a standalone slot; its
  approved pieces (OSM map, clusters, bottom sheet, phone rim) are reused inside 01.
  `CashLocator.astro` stays until 01 is picked.
- **Final order of the three visuals (author, 2026-11-29; replaces the split above):**
  01 Cash Hub and the paths that grow from it (Ria, the locator with its map and points) ·
  02 Euronet ATMs and their paths (the app and the machine) · 03 CashCard and everything around
  it (card designs, user flows, ATM purchase, my.zen.com, Back Office). The story goes from the
  app, out to the machine, to ZEN's own product built on that channel. 01 keeps the Euronet
  deposit path out (it belongs to 02); 02 and 03 must not reuse the same kiosk screens or the
  same composition. The copy's chapters follow this order.
- **Answers on the rev 6 plan (author, 2026-11-29):**
  - **Ria:** a domestic withdrawal (PLN, pickup at a Polish point such as Poczta Polska in
    Gdansk) is how it really works; build it that way. The country list may appear as a UI
    detail if the visual has room for it.
  - **CashCard top-up in the app, the checkout and the balance page:** not live; a well-received
    design that may ship soon. Show as designed work; copy never claims they are live.
  - **Buying a CashCard online:** don't feature Giftsy.com (it looks weak). Instead, a simple,
    creative mock of a neutral white-label e-commerce shop showing a CashCard added to the cart
    and bought; explore several variants. A neutral stand-in shop, not a real brand.
  - **Euronet paths:** the only source is the FigJam board `YRtn5KFTUwQMUtnLCOSAH6`
    ("[External] ZEN.COM - Euronet"). Slot 02 shows that the author designed the deposit and
    withdrawal process for a ZEN.COM account at Euronet ATMs, without inventing screens the
    board doesn't have.
- **What CashCard is and what is live (author, 2026-11-29):** CashCard is ZEN.COM's own e-money
  voucher system, and it works: people buy CashCards on Giftsy.com (and at Euronet ATMs and from
  distributors) and pay with them in online shops that use ZEN.COM's payment gateway, which
  accepts CashCard. Not live: the newer designs in Figma (the app top-up with a CashCard, the
  redesigned checkout and the balance page), shown as designed work. Copy describes CashCard as a
  live product and the newer screens as designed, not shipped.

## ZEN.COM Cash slot 01 — 2026-11-30

- **Direction 1B "Three screens, one city" picked** (author), with changes: no map on the plate;
  the plate is the brand plate chosen for this project so far (the ZEN green tint, light and
  dark, as in `CashHub.astro`); the centre phone keeps its own map. The hub home is the 4-tile
  variant (Figma `16577:139622`, "Cash hub - new home | v2B": Deposit cash, Withdraw cash, Cash &
  crypto, Find ATMs & cash points); copy never claims crypto as live. 1A and 1C go after 1B is
  approved.
- **Hatch fills at Figma fidelity (author):** the grey fills on tiles and sections are a fine
  diagonal-line pattern in Figma; the simplified repeating gradient looked poor. Rebuild the
  pattern from Figma's own values (pitch, stroke, angle, colour), crisp at every scale.
- **Scroll fade on mobile screens (author, every project):** where scrollable content runs under
  a bottom button container, a sheet or a container's edge, show a fade with a soft blur at that
  edge, so it is clear there is more to scroll. A common mobile pattern; use it on every mobile
  screen we present. Rule in `docs/VISUALS-PLAYBOOK.md` §2.
- **1B tweaks (author, 2026-11-30):** the Ria confirmation's animated check gets one size step
  up in ZEN's design system; the time-left bar's grey fill read as a placeholder, so a few fill
  variants go behind the dev switch for the author to pick. The locator intro sheet keeps
  Figma's three points (`11964:149039`), the fee line rewritten without a fee claim rather than
  dropped. The World illustration's continents travel from the left edge into the centre and
  settle there, so the globe reveals itself instead of ending half empty.
- **1B picks (author, 2026-11-30):** time-left bar fill = ZEN dark `#222` (variant a); the
  confirmation's check in the 164 dp ImageContainer (one size up from 128). The rest of 1B looks
  right; next a fresh Fable review for polish, then slot 02.
- **Review order (author, 2026-11-30):** per-slot Fable reviews stay focused on one visual
  (actionable fixes); a site-wide Fable review of every visual and cover (consistency, level,
  repeated patterns, order on the page) runs once Cash slots 01–03 are done, before ZENimator,
  and again with ZENimator as part of the pre-launch gate.
- **1B approved as the direction (author, 2026-11-30):** 1A and 1C and every slot 01 dev control
  (variant, dim, bar, check, jump buttons) are removed; 8 % dim, dark bar and 164 dp check are
  baked in. Next: Fable review 1 (`archive/zen-cash/reviews/slot01-b-review-1.md`) P1 and P2
  applied; the fly-to keeps the cluster moment (the author's slot 02 craft) with a shorter stall,
  not Fable's single arc. Then Fable's three optional ideas (A depth relay, B the right phone
  resting on the confirmed order, C a soft focus light on the plate) as variants behind a new
  switch for the author to compare.
- **Slot 01 fx = A+B (author, 2026-11-30):** depth relay plus the right phone resting on the
  confirmed order; the fx switch and the other options go. Changes: on desktop the focused
  (scaled-up) phone sits in the vertical centre of the plate, equal space above and below. On
  phone widths (4:5) keep one screen at a time with the travelling camera, following the other
  projects' pattern: a slight zoom-out and refined camera moves so each screen's details read,
  panning top to bottom only where a screen has content lower down (judged per screen).
- **Slot 01 approved (author, 2026-11-30)**, with the 4:5 gap widened so neighbouring phones never
  show beside the centred one. Learnings from slots 01–02 collected in
  `docs/VISUALS-PLAYBOOK.md` §9 as the bar for every ZEN.COM visual.
- **Slot 02 (Euronet), start (author, 2026-11-30):** the deposit shows Pending, then Completed, as
  on the FigJam board. Keep §9's style and rules; agents are free to propose creative
  improvements. Directions: `archive/zen-cash/directions/cash-directions.md` §3.2 (rev 29b).
- **Slot 01, the right phone's resting state (author, 2026-12-01):** not the confirmed order (it
  showed the outcome before the flow) and not the withdrawal methods list: the Ria form's empty
  initial state (Figma `10386:67135`). When its turn comes, the form fills in a smooth, refined
  sequence, as most fields already do, and the flow continues to the confirmation and "Locate";
  at the seam the phone returns to the empty form while resting. Depth relay (A) stays.
  Addition (author): R may stay on the confirmation to the end of the loop; at the loop's
  restart a refined, subtle, visible transition swaps it back to the empty form (frame 0 stays
  the empty form; the seam stays invisible).
  Detail (author): the country is not tapped; the app reads the user's location when the
  Withdraw flow opens, so "Poland" fills by itself as the form becomes active.

## ZEN.COM Cash slot 02 — 2026-12-01

- **2B "Cash in, cash out" picked (author, 2026-12-01)**; it needs refining before review. 2A and
  2C go once the refinements are picked.
- **ATM render quality:** the drawn kiosk must reach the level of Apple product mockups or
  Dieter-Rams-inspired hardware renders (reference: dribbble.com/kevinandersson/collections/
  13580-Dieter-Rams). The level of finish, not the style: materials, edges, light, small parts.
- **Close-ups:** the zoom level is right, but the device in a close-up must sit in the centre of
  the plate with equal space left and right. In a phone close-up, the ATM's edge should not sit
  sharp at the side: blur it or treat it otherwise (variants planned by Fable).
- **Scan gesture:** the tilt toward the ATM screen looks good but should be more refined, closer
  to how a person really does it: a gentler angle, the phone carried toward the screen.
  Variants welcome.
- Process: Fable plans the variants, Opus builds them behind the dev switch, the author picks,
  then the fresh Fable review of 2B.
- **Line-art variant (author, 2026-12-01):** besides the refined 2B, build the same 2B flow and
  content in ZEN.COM's own illustration language (author's references: `.paradev/attachments/
  image_5.png`, `image_6.png`, `image_7.png` — monochrome line drawings, hatch fills, motion and
  burst ticks, sparkles, one looping line between objects, white clay phones), applied to the
  ATM, the banknotes and the scene. Fable judges how closely to follow it; Opus builds it as a
  switchable variant after the refinement build.
- **2B refine picks (author, 2026-12-01):** B1 (depth of field on the off-focus device), C2 (phone
  carried to the screen), wide frame centred. Open: the tilted phone in C2 needs depth — a shadow
  or another cue that it leans toward the ATM (variants).
- **Kiosk anatomy follows the real machine:** the speaker grille, receipt slot and lens were
  Fable's inventions, not parts of this Euronet kiosk. Remove them; the body follows the Euronet
  photo mockup in Figma (`11563:110313`, export `archive/zen-cash/figma/euronet-atm/`): side
  pillars, recessed screen under the Euronet sign, a shelf with the card reader (left) and the lit
  note slot (right), a plain lower door.
- **Line-art style liked (author, 2026-12-01):** the final pick is between the refined (render)
  kiosk and the drawn (line) kiosk. Changes: in light theme the drawn kiosk gets a tint slightly
  darker than its white screen, as it already has in dark (the screen with the author's design
  stays the brightest surface); the render style uses the drawn banknotes too, so the two kiosks
  compare with identical notes. Line plate stays green (paper plate dropped).
- **Slot 02 controls trimmed (author, 2026-12-01):** 2A and 2C deleted; B1, C2 and the centred
  wide frame baked in; jump buttons removed. The only dev switch left is Refined / Drawn. The
  phone-tilt depth cue (d=1 cast shadow, d=2 shadow + body) stays reachable by URL only until the
  author has seen it.
- **Phone-tilt depth = d=2 (author, 2026-12-01):** cast shadow plus the phone's body (side edge
  revealed as it turns, light falloff across the screen). Baked in; d=1 and the URL param go.
- **Drawn vs Refined (author, 2026-12-01):** Drawn tempts, but the current version is overdrawn
  (too many strokes); Refined has a classy minimalism. Fable studies ZEN.COM's official
  illustrations (Figma ZenDS-Assets `EKDrUoGy0WzN34vhlXOIyl`, node `16:8`) and proposes a more
  playful, sweet, pleasant way to show the ATM, as a new Drawn direction.
- **Fixes (author, 2026-12-01):** the profile's Settings icon must match the original design; the
  timer ring on "The deposit process has started" renders wrong (a wedge at the top) — match the
  design; the wide note slot with the 50 · 50 · 100 fan returns (more pleasant than the narrow,
  realistic slot).
- **Tilt shadow in Drawn (author, 2026-12-01):** the hatched shadow is badly placed and fights the
  frame's own soft shadow. Every style uses the frame's soft shadow language for the tilt, cast
  gently onto the ATM; the side edge uses the #222 rim family, not a white outlined edge.
- **Drawn = ZenDS D2, trimmed (author, 2026-12-01):** the Drawn style is rebuilt in the ZenDS
  illustration grammar (`archive/zen-cash/directions/slot02-zends-variant.md`, direction D2):
  slot "gulps" each note, a few sparkles on Completed and on notes-out, the 50 · 50 · 100 fan
  settling with a soft overshoot. Not now: the green ribbon, Zenek, halo discs (see Open). The
  switch stays Refined / Drawn; the author picks between them after this build.
- **Screen fidelity fixes (author, 2026-12-01):** kiosk screen type weights (button labels read
  too light) and the profile rows' icon alignment must match Figma exactly.
- **Kiosk headings one weight step up (author, 2026-12-01):** after the type fix, the kiosk screen
  titles go one weight token heavier; subtitles and buttons stay.
- **Status box corners (author, 2026-12-01):** on the receipt sheet the Pending → Completed box
  keeps all four corners rounded at every moment of the change, as in the app; radius and padding
  per state from Figma.
- **Slot 02 = Drawn (author, 2026-12-01):** the ZenDS Drawn style is picked. Refined and the style
  switch are deleted. Next: a fresh Fable review of slot 02, and in parallel the build of slot 03
  (CashCard). Open: kiosk buttons use Geist SemiBold as a stand-in for Figma's Inter (adding Inter
  needs the author's OK).

## ZEN.COM Cash slot 03 — 2026-12-02

- **3A/3B/3C rejected (author, 2026-12-02).** Slot 03 becomes two paths, both opening the same
  way: the CashCards with their denominations shown in a beautiful, playful, sleek way, like the
  official landing (zen.com/gb/cashcard); the card symbols and pictures may animate, or only the
  card picked for the transaction.
  - **Path A (pay):** a laptop mock drawn in the ZenDS style (as slot 02's Drawn ATM); someone
    buys something in a mocked e-commerce store and goes to ZEN's checkout (as on
    zen.com/gb/business/payment-gateway), picks the bought CashCard and pays with it — the user's
    happy path. Then, optionally, the balance checker (Figma `ivEDpO6y9Rpa4NQSP3uYb8` node
    `4883:80067`), and if it fits, the merchant/distributor portal's CashCards view (same file,
    node `15602:31397`). Back Office is dropped (not attractive visually or for animation).
    Checkout screens: the newest views in Figma `IJBLQ7frDgNuS3bInBmcOj` (New Checkout · ZEN.COM
    Pay 2.0), node `1:143`.
  - **Path B (top up):** same opening; a laptop mock where someone buys the CashCard itself in an
    example shop (Giftsy-like, neutral), then uses it to top up their account in the mobile app
    (the new full top-up path), and finally checks the remaining balance in the self-checker.
  - No other variants. Process as before: Fable plans, Opus builds both behind a dev switch.
- **Opening, not the landing (author, 2026-12-02):** the landing's card presentation is only an
  example; the opening should be more amusing, playful and charming than it, with bouncy, fluid,
  app-quality motion, while the card art stays the real artwork.
- **Slot 02 review picks (author, 2026-12-02):** bold ideas A (aim → lock), B (wide breath) and C
  (display drawing answers the notes) are all kept and baked in; the switch goes. Fix in A: the
  scanner viewfinder jumps; its push-in (and any resize) must be smooth and refined. Kiosk
  step-back stays 0.06 W, but in phone close-ups the kiosk gets a subtle, natural depth-of-field
  blur like the old Refined B1.
- **Slot 03 picks, round 1 (author, 2026-12-02):** path A (pay) wins; opening O1 stays (O2 goes).
  The author is considering a merge: after the e-commerce purchase, a quick top-up of the card's
  remaining amount into the account in the mobile app (B's app path). Tails: portal and balance
  both look good; judge again after these fixes. Fixes:
  - Shop mock: a nicer, refined controller drawing, and the whole shop mock in the style of the
    ZEN.COM DS illustrations (ZenDS), prettier and consistent.
  - Checkout method list: the selected CashCard row has sharp corners and is scrolled so content
    is cut; match Figma — proper radii, softness, legibility.
  - The CashCard redemption in the checkout must follow the author's production design (Figma
    `ivEDpO6y9Rpa4NQSP3uYb8` `1214:52301` and its sequence), not an invented flow; improvements
    and extra details are welcome only if they make it nicer for the viewer.
  - Portal: show it full width with the sidebar (Figma `16156:35750`) for full UI detail; row and
    day-divider spacing as in Figma (the build's is too tight).
- **Slot 03, round 2 feedback (author, 2026-12-02):**
  - Ending merged: after the e-commerce purchase, the app top-up of the remainder, then the
    balance in the portal, shown neatly. Brainstorm how to show that the portal is the
    merchant/distributor's view while the earlier beats are the customer's — e.g. the Docplanner
    Payments device of two people (illustration/avatar) to tell the paths apart.
  - A creative, charming end for the CashCard itself once it is used up (after the top-up and the
    portal's status change): it flies off, tears, anything that looks great; it closes the loop
    with a smooth, refined, premium transition back to the start.
  - All builder additions stay. The merchant tile logo in the checkout needs a better-quality
    logo that fits the shop. E-mail stays `@zen.com`.
  - Typing the CashCard code is too slow; faster.
  - The ZEN.COM CASHCARD logo top-left on the CashCard payment screens slightly smaller, for
    balance.
  - Processing → Payment completed: the spinner's stroke is thicker than the check circle's; make
    the two consistent and connect them in a better-animated, creative way.

## ZEN.COM Cash slot 03 — 2026-12-03

- **Round 3 (author):**
  - Customer = ZenDS Person1 (the woman).
  - CashCard payment screen: the Pay button carries the amount ("Pay 30.00 PLN"), a consistent UX
    pattern.
  - Distributor portal: a small, charming animation — e.g. the used CashCard's row expands into
    its details, per the layout in Figma — beautifully, creatively and smoothly animated.
  - Customer and merchant avatars (medallions): their entrances and exits more refined, creative,
    sleek and smooth (variants welcome).
  - The card's end (E2: green drains, card flies home) reads oddly: it doesn't say the card is
    used up. Explore other endings — e.g. the card breaking up into confetti, folding into a paper
    plane and flying off — playful, charming, creative, in the aesthetic and playfulness of the
    ZenDS illustrations.
- **Slot 03 on phones (author, 2026-12-03):** after the author approves the final desktop version,
  4:5 keeps the whole layout and every act; it only frames closer, with careful camera work, the
  same pattern as the Docplanner Payments desktop visuals at mobile widths. No separate
  phone-only story; the 46 s length is left until then.
- **Round 3b (author, 2026-12-03):** no shield icon on the CashCard payment screen's Pay button
  (the shield stays only on the checkout method list, where it comes from); the app top-up beat
  re-framed so the whole group (blurred laptop, card, phone, medallion) is centred on the plate;
  when the used card's row expands in the portal, the list scrolls further so the details sit
  near the vertical centre of the screen.
- **Round 4 picks (author, 2026-12-03):** card end C1 (stamp + confetti), stamp kept; medallions A
  (coin roll + pop-up), with smoother motion and no glitches; two desks and the customer's first
  medallion stay. Losing variants and their switches go. Fixes:
  - The picked CashCard hangs lifted a bit too long at the start; move on sooner.
  - The portal row's lift (a raised rounded container with a shadow) is too obvious and plain;
    something subtler and different (variants welcome).
  - During the top-up the card beside the phone hops twice (on add and on success); keep only
    one, nicely animated, at "Top-up successful".

## ZENimator — 2026-12-03

Sources: the public repo github.com/ArtSkw/zenimator-app (README, release notes, git history),
interview round 1 (private, `scripts/interview/answers/zenimator.md`), the author's notes in chat;
inventory and visuals brief draft in `archive/zenimator/` (git-ignored).

- **Copy: variant C "Taste as rules" picked** (over A "The queue" and B "Designed in code"),
  revised to C+ with the author's notes and moved into `src/content/projects/zenimator.md`;
  variants deleted. Intro: AI animation is easy, sign-off-quality motion is not; before
  ZENimator motion went to a freelancer or an agency, or was made by hand by willing team members
  as extra work between their projects, and one animation could take weeks (made by hand,
  tested, fixed, queued for developers). Chapters: the agent that looks at its own frames · rules
  from the team's feedback, then mechanical checks · refine, export packs, the team, the outcome.
- **Shorter, value stated once (author, same day):** the intro says only what was wrong (motion
  went outside or was made by hand between projects; weeks to reach the app) and that the author
  designed, built and tested ZENimator alone and set it up as a standalone app the team tested.
  The value (several takes on an animation or a screen transition in minutes; developers get a
  ready file in their platform's format) appears once, at the end of chapter 3. ~380 words.
- **Before / after (author):** a generation takes a few minutes, tuning a few more, so a designer
  can hand developers a finished file in about ten minutes, instead of weeks.
- **Credit (author):** the engine builds on Diffusion Studio's open-source text-to-lottie
  framework (MIT); the harness, skills, taste and rules are the author's, built from the team's
  feedback. Name Diffusion Studio; never claim the workbench was written from scratch.
- **No "savings" framing (author):** never suggest the tool took work away from freelancers or
  agencies; show the value for the in-house design team and the faster process and hand-off, in
  the right format and technology for every platform and ZEN.COM product.
- **Facts allowed on the page (author):** own initiative, started April 2026 (v1.0 had its own
  pipeline); designed and built solo, in code, with Claude Code (no Figma file exists); the whole
  design team, 14 people, tested it daily on their projects; users: product designers and
  web / mobile developers; shipped: animations in the app's hubs (Transfer Hub, Cash Hub), splash
  screens, onboarding animations for business customers in the web portal; also used to explore
  screen transitions (transfers, onboarding states). Claude Code may be named; linking the repo
  and the hosted app is OK (no link field in the template yet).
- **Fact card:** Years 2026–now · Role "Builder (concept, design & development)" · Team "Me +
  ZEN.COM Design Team", "14 people testing it daily" · Scope Product Concept, Product Design,
  Front-end Development, AI Agent Design, Motion Design (author, same day: "UX/UI Design" →
  "Product Design"; "Developer Handoff" and "Team Onboarding" dropped).
- **Project titles (author):** "ZEN.COM Cash" and "ZEN.COM ZENimator" (were "Cash" and
  "ZENimator"), following "Docplanner Payments" / "Docplanner Websites": the home cards show no
  company name, so the company leads the title. Slugs stay `/projects/cash` and
  `/projects/zenimator`. The Cash title changed on this branch (`cash.md`, one line).
- **Project titles and card descriptions (author, later the same day):** explored in
  `docs/research/2026-12-03-project-titles.md` (rounds 1–2: Apple-style name + line, new names,
  three case-header layouts). The author rejected the taglines ("they read as AI") and the new
  names: **titles stay as they are**, case headers stay as they are, and the home cards get a
  **plain description on hover**: what the project covered, concrete and general, no slogans,
  claims or bragging (e.g. "Brand, landing and marketing pages", "Web, brand and digital assets
  for APC campaigns"). Phones stay cover-only.
- **Picked (author, same day):** the description sits **under the title** in the hover bar
  (replaces the sector; years stay right; bar 64 px, 80 px on cards up to 64rem where it wraps).
  **Case headers get no extra line.** Wording, now `descriptor` in each project's front matter:
  ZENimator "Internal tool that turns images into export-ready animations"; Cash "Cash
  products, from the app to e-commerce, ATMs and back office"; Docplanner Payments "End-to-end
  payments for doctors and patients, web and mobile"; Docplanner Websites "Brand, landing and
  marketing pages and services"; Twisto "Checkout, app, campaigns and brand in Poland";
  Schneider Electric "Web, brand and digital assets for APC campaigns". The `sector` field is no
  longer shown anywhere (kept in the data for now).
- **Scope "Team Onboarding" (author):** first kept (the author trained the design team), then
  dropped the same day because it reads oddly in the list.
- **Visuals plan (author, same day):** browser screen recordings of the live app (no Figma),
  edited like the author's v1.2 text-slot demo (camera push-ins, blur transitions, cursor).
  01: a prompt is typed and an SVG illustration exported from Figma is attached, the minutes of
  generation are sped up, and it ends on the finished, living animation in the app's window.
  02: customisation: parameters change in the right panel and the animation follows; a
  different animation from 01. 03: an animation with text (like the onboarding ones): quick
  localisation and text edits, maybe one parameter, then the export modal with its formats,
  the export and the file ready. Never show the author's file system (the macOS save dialog,
  folder and file names) or the localhost URL. Delivery: AV1 + H.264, muted, looped, poster,
  loaded near the viewport (`docs/VISUALS-PLAYBOOK.md`). Draft brief (pre-plan):
  `archive/zenimator/VISUALS-BRIEF.md`.
- **Slot 03 (author, same day):** the v1.2 demo (text slots, localisation, export) as a screen
  recording in `ScreenVideo.astro`, on **ZEN.COM's green plate** as in Cash (over an unframed
  edge and a dark "ink" plate). The encode cuts the macOS save dialog (a 0.2 s cross-fade),
  patches the localhost status bar with the same pixels from a clean frame, and crops the top
  pixel row (the browser window's dark edge, which read as a border on the plate). AV1 2.8 MB,
  H.264 3.2 MB, 19.5 s, 1884 × 1078, 60 fps.
- **Slot 03 loop: "Match" (author, same day)** over a hard cut, a plain dissolve and a blur
  dissolve: in the last 0.7 s the exported page's astronaut glides (×1.06, about 120 px up) onto
  its place in the app while the app fades in around it, and the bubble turns from "Coraz bliżej
  celu…" back to "Almost there…". Built frame by frame from a near-lossless master, then encoded.
- **Slot 02 (2026-12-06, on the page for the author's review):** the author's own v1.3 recording
  (open another project, select layers, tune them in the right panel while the animation plays)
  in the same `ScreenVideo.astro` on the green plate. The encode crops the window's dark rim
  (12 px a side: the recording's zooms scale it up to 10 px) and patches out the browser's
  link-preview bubble (the hosted app's URL, about 3 s, bottom left) with the same pixels from a
  clean frame, warped per frame to follow the camera zoom and its motion blur. Loop: a 0.6 s
  dissolve from the last frame into the first (both full view, so it reads as a project switch).
  AV1 3.1 MB, H.264 3.6 MB, 27.7 s, 1696 × 1056, 60 fps.
- **Slots 02 and 03 on phones (author, 2026-12-06): the same files, only framed.** Up to 37.4375rem
  the video fills a 4:5 frame (no plate) and a virtual camera pans and zooms over it, synced to
  the playing frame (`requestVideoFrameCallback`), so the UI reads and every interaction is in
  view; source, length and loop stay as recorded (no phone re-encode). Camera keys per recording
  in `src/data/cameras/` (Fable 5.2 storyboards; author picked the "shots" direction for both:
  a hold on each action). Slot 02 also moves to the animation in the centre right after Shadow
  spread changes (holds 10.6–11.75 s), as the desktop recording does, then to the Body click.
  Travel is smoothstep with a mid-move pull-back so the pan stays near the playbook's limit (measured peak 1.4 frame heights/s: the recorded action times
  and the video's height cap it); slot 03 cuts with the recording's hard cut at 16.75 s. Without
  JS: a centred cover crop.
- **Slot 01 = the author's recording "from Figma to animation" (2026-12-09):** ZenDS Assets in
  Figma → SVG export → ZENimator → attach + brief → generate → the animation plays. Same treatment
  as slot 02: 12 px cropped a side (1696 × 1056), the link-preview bubble (25.5–26.6 s) patched
  with the same region of a clean frame (the play bar that fades in under it is matched per frame).
  The macOS save/open dialogs and the black loading screen stay (author: they are the story).
  **Loop seam = "dip with depth" (author's pick of 3, over a dissolve and a plain dip):** 0.9 s,
  ZENimator eases out to the canvas grey (Y 226) while receding 1 → 0.97, a 0.09 s hold, Figma
  eases in while settling 1.03 → 1; built per plane in YUV (`archive/zenimator/masters/v01/
  seam.py`). AV1 4.1 MB, H.264 4.3 MB, 30.4 s, 60 fps; the poster is the loop's first frame.
  Phones: the same live camera as slots 02–03 (`src/data/cameras/zenimator-v01.json`, Fable 5.2
  "shots" storyboard, 13 shots): every click, dialog and the brief up close, the generated
  animation centred and large for its last 5 s; peak pan 1.56 frame heights/s (the short save
  dialog, 4.2–4.9 s).
- **Home cover: direction B "The cast" built and rejected (author, 2026-12-10):** the characters
  alone from the author's 480–512 px exports (30 fps, multiplied onto a #F7F7F8 / #DCDCE0 canvas)
  looked low-frame-rate, soft and grey next to the other covers, and showed the animations, not the
  tool. **Picked instead: direction A "Director's cut"** — a re-cut of the three recordings that
  shows the real UI and controls: Figma → Export → brief, Loop, Generate → the animation in the
  studio → Jump height 22 → 20 px → typing the Polish bubble line → Export (HTML embed, Download,
  the file). 60 fps, pure white kept (bt709 throughout, no blending). Second take (author,
  2026-12-10: "too fast, too dynamic next to the other covers; longer, show the scenes and
  details"): 25 s, calm 0.6 s depth dissolves (also the built-in loop seam); Jump height holds
  both sliders, then the recording pulls back to the dance; the Loop/Generate shot is pushed in
  so the prompt's text and buttons fill the frame; the typing shot is framed wider so the right
  panel isn't cut. Third take (author, same day): the Loop/Generate push runs together with the
  recording's own zoom as one move; the slider drags play at 1.7×; the export dialog gets a
  zoom-in, then the shot pulls out to the downloaded file in the browser bar, held by a gentle
  slow-down (0.55×, blended frames) before the loop. Fourth take (author: "two things still cut
  off"): the Figma shot runs on through the macOS Save dialog (DataProcessing problem.svg, Save),
  and the export ends on the exported HTML page open in the browser (the astronaut flies in, the
  bubble appears; ~2 s) instead of the slowed browser-bar shot. 26.5 s. The Save and Open dialogs keep the
  author's real Downloads list visible (author's call, 2026-12-10: harmless, ship as is). All
  ZENimator videos are remuxed with bt709 colour tags and no metadata (encoder tags stripped).
  Edges (author, 2026-12-10): no crop may show the app window's rim, the white page beyond it,
  a rounded-corner wedge or the lighter app background around the prompt card; `cut.py` keeps
  every crop inside a per-shot clean area. On the phone, a shot of a control panel frames the
  panel's content centred with equal margins, never pushed to one side. The desktop studio
  shot (gears) is framed a little wider so more of the panels and the chat box show. Rendered offline by `archive/zenimator/cover/cut.py` in two framings: 5:3 for
  the desktop card (1280 × 768, AV1 2.6 MB) and 4:3 below 48rem (960 × 720, the slots' phone
  camera opened 1.3×, three shots reframed by hand; AV1 2.2 MB). Over the 0.9 MB cover budget on
  purpose: quality first; fetched only near the viewport.

- **Portal row highlight = lift 2 "focus" (author, 2026-12-03):** the other rows dim to ~45 %
  and a flat 15 % ZenDS hatch band sits behind the chosen row (no container, no shadow). Variants
  1 and 3 and the last dev switch go. Next: a fresh Fable review of slot 03, then the site-wide
  review of every visual and cover, then a commit.
- **Slot 03 review 1 (2026-12-03):** P1 and all P2 applied, P2-2 included (~+0.5 s loop); bold
  ideas A/B/C behind a switch for the author. Copy fix: "16-digit PIN" → "16-character" (the code
  is alphanumeric). The checkout e-mail becomes the neutral `anna.nowak@mail.example` to fit the
  woman customer (author).
- **Slot 03 bold ideas (author, 2026-12-03):** A (a copy of the portal's "Redeemed" pill arcs onto
  the card as the stamp) and C (the card's gamer reacts) kept; B (balance tag) dropped. One
  reaction grammar for the card in both flows: when the code is added (desktop payment and app
  top-up) a subtle reaction (blink, small lean); on success (payment completed and top-up
  successful) a hop of joy, as the success beats do now. The portal record keeps the builder's
  scroll (about 30 px below centre at 1440) unless the author says otherwise.
- **Faster loop return (author, 2026-12-03):** after the portal and the confetti, the return to
  frame 0 (the spread of eight cards) is quicker. Then the site-wide review and a commit.
- **Site-wide review 1 done (2026-12-03):** `archive/site-review/site-review-1.md` (git-ignored).
  Its open questions go to the author: plate palette (greens collapse once ZEN covers land),
  Payments 02 at 390, a loop budget per page, a tablet band for Cash/ZENimator plates, a home
  "Pause motion" toggle, Cash cover before ZENimator visuals. Nothing applied yet.

## ZEN.COM Cash — closing plan (author, 2026-12-03)

- Site-wide review findings and bold ideas wait: they become the next iteration once every project
  has landed in its current, acceptable form. First finish all projects.
- Cash order to close the project: (1) the Cash visuals on phones (slot 03's 4:5 framed closer with
  camera work, Payments pattern; slots 01–02 checked and polished at phone widths), (2) the ZEN
  green ribbon in slots 01, 02 and 03 — in motion, appearing and disappearing, guiding the flow and
  suggesting what is shown, not always on screen (source: Figma Onboarding 2.0
  `Mdm0dh3nFW1IzyS28YGWJ0` node `2202:148976`; landing references in
  `archive/zen-cash/research/cashcard-landing/`), (3) the Cash home cover card.
- **Slot 03 at 4:5 (author, 2026-12-03, refines the earlier note):** secondary beats that take
  much space may be dropped at phone width. Payments' approach: close-ups on details, then quicker
  transitions to the next element; use the space for what is charming, eye-catching and beautiful
  in a small frame. Key moments of every act stay.
- **Pacing on phones (author, 2026-12-03):** loop length is not a goal in itself; smooth beats
  fast. Push in on details and show them fluidly; no quick jumps on a phone. Balanced, pleasant,
  premium, Apple-level; length limits give way when they would cost quality.
- **Phones, round 2 (author, 2026-12-03):** camera transitions between screens at 4:5 are clearly
  too slow in slots 01, 02 and 03 — make them faster (the "smooth beats fast" note still holds for
  dwell on details, not for travel). Slot 03 at 4:5: the shop push-in is too close (mostly white
  space around the button) — frame wider; refine the camera pan on the checkout (the left edge);
  the portal record frame lacks centring and visual balance; the card is slightly cropped; the
  top-up phone's top-right rim is slightly clipped.
- **Ribbon picks (author, 2026-12-03, from the comparison page):** overall direction yes, with a
  change of role: the ribbon is decorative — it weaves through, appearing in the background as the
  flow moves, rather than pointing at or marking things. No ring around the picked card in slot 03
  (the lifted card already says which one); the pick keeps its sparkles. Slot 01: two threads
  (Withdraw → Ria, Locate → map). Width is not constant: like ZEN's marketing ribbons it is alive,
  thicker and thinner as it moves (a fixed width looks poor). Tail opaque pale green.
- **Tablet band (author):** Cash plates between 37.5rem and 58.75rem capped at 34rem wide and
  centred.
- **Ribbon reference (author, 2026-12-03):** ZenDS-Assets `EKDrUoGy0WzN34vhlXOIyl` node `7737:2`
  shows how fluid and alive the ribbon is (width variation, end variants); the prototype follows it.
- **Ribbon prototype feedback (author, 2026-12-03):** Slim width is best; the motion is fine. The
  ends must not taper to sharp points (it reads as a snake): ZEN's ribbon keeps thick, rounded,
  blunt ends, sometimes with small dots beyond the end like brush flicks.
- **Ribbon as short pieces (author, 2026-12-03):** not one long continuous object. Like the brand
  assets, a short ribbon appears, disappears and appears again, accenting the flow here and there,
  while its journey still runs through the whole frame in the background.
- **Ribbon final pick (author, 2026-12-03, prototype):** Medium width (44 px on a 1280 plate),
  "Liquid tip + dot" ends, short pieces in every gap of the path, pale opaque tail. The width
  breathes too much: keep it steady (at most a very slight swell; no frequent width changes).
  Spec: `archive/zen-cash/directions/ribbon.md` (Round 3, R3.3), prototype
  `archive/zen-cash/reviews/ribbon/prototype.html`. Next: build it into slots 01–03 (16:9, 3:2, 4:5).
- **Cash copy (author, 2026-12-03):** variant C "What people came for", reordered to the visuals
  (01 Hub + locator + Ria, 02 Euronet deposit/withdrawal, 03 CashCard). The portal screen is
  my.zen.com, the portal for ZEN's B2B clients (not a merchant back office). Status words: Ria
  pickup "ready but not yet live"; the app CashCard top-up "still to ship"; the CashCard checkout
  as in production. The 67 % ATM gross-profit line moved to the Euronet chapter. 419 words.
- **Ria in the copy (author, 2026-12-03):** Ria pickup launches within days; the copy states no
  status (no "not yet live"). This replaces the earlier rule for Ria in the copy only.
- **Cash copy approved (author, 2026-12-03):** the Euronet withdrawal by phone number + push is
  live; `draft: true` removed (the page is indexed); the copy variants are deleted.
- **Ribbon round 2 (author, 2026-12-03, live review):** much slower; 2–3× more often — at the
  hand-overs between screens and views (each time the presentation moves from one screen or element
  to the next, as in slot 01's phone hand-overs), appearing subtly somewhere or curling finely around
  a corner or element. Not only behind: now and then it wraps around a device — around a phone frame,
  or around one corner of a desktop frame — passing in front of it for a moment, as in the brand
  assets (never over UI text).
- **Ribbon round 3 (author, 2026-12-03):** it must not wander or slide along a path like an eel or
  a snake. At each transition it appears as a quick curl (a swirl, "świderek"): somewhere in the
  background, or curling around a screen's edge or corner, then it disappears; at the next
  transition another one curls and vanishes. Decorative, a touch of magic, no travelling. Where it
  wraps an edge, the in-front part is fully opaque and covers what it wraps, as in the marketing
  assets.
- **Ribbon curls (author, 2026-12-03, Fable's curl preview):** the curl shapes from the brand pieces
  are good; placement decides. A curl hooked in front over a device's corner looks random and
  ugly — no. Ornate curls go behind objects and suggest connections between them (kiosk ↔ phone,
  laptop ↔ phone, desk ↔ desk), ends tucked behind, the loop in the gap. For now background only, no
  in-front wraps, at each screen's transition; the author reviews that before anything else.
- **Ribbon curls round 2 (author, 2026-12-04, live):** most current curls read as small lines
  linking one screen to another — wrong. The right one is a large, beautifully wound curl in the
  background behind a screen (slot 01, the big S behind the locator phone). Rule: big, decorative
  curls like the marketing assets — they take the centre or a central part of the frame, sit
  behind the main content and compose with it (framing the screen's key details), larger and
  thicker than now; no small connectors between screens. Slower, more graceful draw-on and curl.
  References: `.paradev/attachments/Screenshot_2026-12-04_at_00.14.03.png`, `00.14.13.png`,
  `00.14.27.png`.
- **Ribbon curls round 3 (author, 2026-12-04, live):** size and draw-on are right; now:
  (1) more variety in curl shapes — every curl in a slot a different form, and each slot its own
  family (slot 02's curls differ from slot 01's, and so on), drawn from the brand assets
  (ZenDS-Assets `EKDrUoGy0WzN34vhlXOIyl` node `7737:2`, the curl library in
  `archive/zen-cash/directions/ribbon-curls/`); (2) slot 02 needs more curls: the hand-overs ATM →
  phone → ATM, including the opening deposit stretch, have none now; (3) slot 03: behind the
  distributor monitor the curl is almost hidden — try letting it wrap one corner of the monitor so
  part of it passes in front (opaque); if that looks weak, drop the curl there. The return to the
  loop start gets its own decorative curl in a shape not used before; (4) every curl's exit is
  refined: not only un-drawing — a beautifully animated fade-out (or similar) that reads premium.
  The `?curl=1|2` switch is superseded by per-curl shapes. Screens:
  `.paradev/attachments/Screenshot_2026-12-04_at_10.12.28.png` … `10.13.35.png`.
- **Ribbon shapes, round 5 sheet (author, 2026-12-04):** most shapes are good (slot 01 `hook-s`,
  `e-loop`, `tall-loop`; slot 02 `volute`, `c-scroll`, `trefoil`, `infinity`, `spring`, `zigzag`).
  Rejected as unfinished and not attractive enough: `paraph`, `lasso`, `alpha-loop`, `wrap-sash`,
  `wrap-beside` (the whole slot 03 set). Wanted instead: creative, more wound, spiral, decorative
  forms. Screen: `.paradev/attachments/image_15.png`.
- **Ribbon shape variety, clarified (author, 2026-12-04):** shapes may be similar across slots
  (the same wound, spiral ribbon language); slots need no strictly separate families. The rule is
  only that within one visual the same shape is not copied 4–5 times — each curl appears in its own,
  distinctive way.
- **Ribbon shapes must be brush strokes (author, 2026-12-04):** the round-5b slot 03 set
  (`s-scroll`, `curl-loop`, `bow`, `rosette`, `corner-coil`, `shell`) is rejected: too regular,
  ornamental and arranged — not ZEN. Brand ribbons are loose, custom, irregular brush strokes
  (asymmetric loops, uneven radii, a gesture rather than a figure). Ends: on some ends the
  irregular brush flick with a small dot beyond it, as in the assets; today every ribbon ends in a
  smooth round cap, which is wrong. Source of truth: ZenDS-Assets `EKDrUoGy0WzN34vhlXOIyl` canvas
  `7737:2` (brush nodes `7737:15201`, `15224`, `15233`, `15682`, `15995`, `16166`, `16567`,
  `16568`, `16717`, `9708`; screenshots in `archive/zen-cash/research/brand-brushes/`) and the
  author's screens `.paradev/attachments/image_16.png`, `Screenshot_2026-12-04_at_10.58.00.png` …
  `10.59.42.png`.
- **Ribbon brush shapes approved (author, 2026-12-04, round 5c sheets):** slot 03 `run-humps`
  (loop return, behind the card spread), `loop-wave` (shop on the laptop), `long-s` (top-up
  phone); distributor monitor `corner-loop`, fully behind (no in-front wrap); slots 01/02 all
  `-brush` versions (`tall-loop-brush`, `volute-brush`, `c-scroll-brush`, `trefoil-brush`,
  `infinity-brush`, `spring-brush`), `hook-s`, `e-loop` and `zigzag` keep their geometry with
  new ends. Ends: one end the brush flick + dot (geometry of `7737:15995`), the other a fade; the
  dot pops when the head arrives. Spec: `archive/zen-cash/directions/ribbon-curls/ROUND5C.md`.
  Exit motion still to pick live (`?exit=1|2|3`).
- **Ribbon live review, round 5c (author, 2026-12-04):** shapes and placements look good
  everywhere. Fix: (1) most curls draw too fast and abruptly — they pull attention from the main
  screens; the draw-on must be slower, gentler and subtler in motion, smoothness and easing curve,
  never competing with the content; (2) a blink at the end of every exit, on every curl in every
  slot, right after the fade — a bug; (3) the exit variants were only reachable by a URL parameter —
  variants for the author always get a visible on-page dev switcher.
- **Ribbon round 5c, picks (author, 2026-12-04):** exit 3 "Edge-on" (thins, fades, the dot goes
  last); the slower, gentler tempo is approved. Slot 03 start (`loop-wave` at the laptop) is OK.
  Missing: the last curl at the loop's return — when the CashCard is used up and turns into
  confetti and the portal view flows back to the deck of cards (the loop start), a ribbon winds in
  smoothly and beautifully and carries that creative transition. Fix: the flick tail of slot 02's
  first curl (`volute-brush`, left end with the dot) breaks at a stiff angle — it must be smooth
  and rounded. Screen: `.paradev/attachments/Screenshot_2026-12-04_at_13.07.48.png`.
- **Cash Hub illustration entry (author, 2026-12-04):** the wallet + coin + ribbon illustration
  above "Your cash. Your ZEN." in slot 01 shows the ribbon at first, then un-winds and winds again —
  wrong. At the start the ribbon is not visible (the screen and the art are still loading); then
  the wallet appears, the coin pops out and floats, and the ribbon winds decoratively around the
  wallet and stays there. Fable writes the entry animation. Screen:
  `.paradev/attachments/Screenshot_2026-12-04_at_12.06.28.png`.
- **Round 5d sheets (author, 2026-12-04):** hub illustration entry — the four variants (A as
  briefed, B staged build, C one gesture, D ink first) look good; the motion must be bouncy,
  playful and joyful, very pleasant and finely crafted; build them behind an on-page dev switcher.
  Slot 03 loop return `home-sweep` — rejected: too long, reads as a snake or eel again. Wanted: a
  shorter curl taking less space, more centred, beautifully wound like a lively spiral, not a long
  trailing, winding snake. Screen: `.paradev/attachments/image_17.png`.
- **Slot 03 loop return, pick (author, 2026-12-04):** A `home-s` (the s-curl) from
  `round5d-return-candidates.png` — short, centred above the arriving deck, spans the seam; timing
  per `ROUND5D.md` §1 (start `T.CAM + 600`, `corner-loop` hold 350 ms). B and C dropped.
- **Round 5d live picks and fixes (author, 2026-12-04):** (1) hub illustration entry: variant C
  "one gesture"; the wallet and its parts appear sooner, so the blank space in Cash Hub shows as
  briefly as possible; losing variants and the switcher go. (2) Slot 03 return `home-s`: it must
  not sit behind the cards at the loop start — when the deck starts animating again it is gone.
  It starts drawing right as the portal view ends and the used CashCard bursts into confetti; it
  closes the process and fills that empty final beat (screen `.paradev/attachments/image_18.png`).
  (3) Slot 02, first curl: after the QR scan on the ATM the camera returns to the phone and the
  curl is already fully drawn — wrong. The phone screen arrives first; only then the curl draws
  under it, smoothly.
- **Ribbon frequency and the slot 03 finale (author, 2026-12-04, live):** slot 02 curls look
  great but come too often and pull attention from the process — show them only at key moments,
  when an operation finishes, is confirmed or succeeds (on the ATM or the phone); lower the count.
  Slot 03 finale: the `home-s` curl is small, off to the right and reads as a random, unfinished
  insert (`.paradev/attachments/image_19.png`). Wanted: centred, a bigger, richer spiral (like the
  slot 01/02 curls), drawn and fading out in step with the deck of CashCards fanning out — not
  "curl first, cards wait until it's gone". Not on the very first play in the browser; from the
  second cycle on the curl and the deck interlock smoothly: sleek, smooth and refined.
- **Ribbon round 5 approved, Cash visuals final (author, 2026-12-05, live):**
  - **Slot 02 (desktop):** keeps three curls, all at success or confirmation moments:
    - `trefoil-brush` when the deposit completes;
    - `spring-brush` when the withdrawal is confirmed;
    - `zigzag` when the ATM dispenses the notes.
  - **Slot 02 (4:5):** two curls, `trefoil-brush` and `c-scroll-brush`.
  - **Slot 03 finale:** a centred `volute-brush` (size 1.15) sits behind the deck.
    - It starts 500 ms after the confetti burst and draws over 1.5 s while the deck returns and fans out.
    - It spans the loop seam and leaves edge-on about 1.8 s into the next cycle.
    - It is suppressed on the first play in the browser.
    - The deck no longer waits for it; the loop is back to 32354 ms at 1440.
    - `home-s` is removed.
  - The slot 01–03 visuals are signed off as done; next is the Cash home cover card.
- **Cash home cover uses the green ribbon (author, 2026-12-05):** the ZEN green ribbon is the
  brand's distinctive pattern and should catch the eye on the cover card.
  - **Moments:** show it only at key moments (an operation completing, confirmed or succeeding).
  - **Space:** only where the card has enough free space around the content. Mobile-frame views
    suit it best, since phones leave more room than desktop or ATM views.
  - **Rules:** the same ribbon rules as in slots 01–03.
- **Cash home cover: B "Up close" picked, with changes (author, 2026-12-06, live on `/dev/cash-cover/`):**
  A and C are dropped. Changes to B (screens `.paradev/attachments/Screenshot_2026-12-06_at_01.17.48.png`, `…01.18.38.png`, `…01.18.51.png`):
  1. **Opening:** the loop opens on a close-up of the hub's central illustration animation (today it plays only at the loop's end, so the loop starts badly). The camera then pulls out to show more of the phone frame.
  2. **Deposit-method list:** pulled back further, so the whole phone frame reads (not cut at the top), at the scale phones show in the other covers.
  3. **ATM flow:** the ribbon behind the "Completed" phone moves down; it is cut at the card's top edge today.
  4. **CashCard deck:** centred vertically; the space below it is smaller than the space above today.
  5. **Ending:** after the deck, a quick purchase with the CashCard on the laptop e-commerce view, for the card's whole amount. The CashCard then bursts into confetti and the loop returns to its start.
  - Everything smooth, sleek, premium and refined.
  - The laptop purchase replaces the phone top-up beat (author confirmed, 2026-12-06).
  - **Built (2026-12-06, `CashCover.astro`, 23.3 s; A, C and the switcher's variant buttons deleted, jumps and
    the ribbon toggle stay dev-only):** the art's entry from t 0 on a close-up (phone 1.3 W wide, 1.25 W on a phone
    card; the poster without JS or with reduced motion keeps the finished art); one zoom out to the whole phone at
    0.98 H (the DpPay/Twisto scale) for the hub and the method list; kiosk and "Completed" as before, curl 1 lowered
    (`dy` 0.14 / 0.02); the deck at 0.44 H with a smaller rise (centred at rest, the popped 50 clear of the top);
    the laptop comes in as the deck leaves (one pan): shop at 50.00 PLN → Buy now → the CashCard page (code typed,
    Add, applied 50.00 PLN, Pay 50.00 PLN) → processing → "Payment completed" → the 50 bursts into slot 03's 20
    pieces → the laptop is set down, the hub rises back into the close-up (seam 0 of 174 poses).
  - **Deviations:** no method list in the purchase (straight from the shop to the CashCard page, for tempo); no
    "remaining" line (the card is used up); no second ribbon curl (the laptop fills the card, no free plate; the
    burst is the success flourish); a phone card frames the laptop closer, in the wide page layout (the card is
    4:3, not 4:5).
- **Cash cover B, round 2 (author, 2026-12-06, live):**
  1. **Opening:** the close-up is too tight. Open on the hub phone frame at about 65–70 % of the card, cropped at the bottom.
  2. **Hub screen:** then the phone is pulled back too far. Keep it closer.
  3. **ATM "Completed" phone:** a little bigger and slightly lower; the ribbon behind it slightly higher.
  4. **CashCard deck:** a little lower and a touch closer.
  5. **Finale:**
     - When the purchase completes, the desktop shop dissolves smoothly into a centred CashCard, closer up.
     - The card turns into confetti while a chosen ribbon draws behind it, filling the card from the centre: smooth, beautiful, special.
     - Then the loop returns to its start.
  - **Built (2026-12-06, in review):** loop 24.6 s.
    - Opening: the hub phone 0.67 of the card wide, centred, top at 0.06 H, cut at the foot (also the no-JS still).
      At 1.6 s it eases back to 0.52 W (the tiles in view); as the methods rise (3.0 s), to the whole phone (0.98 H).
    - ATM phone 10 % bigger and 0.03 H lower; its curl raised (desktop `dy` 0.14 → 0.09, phone card 0.02 → −0.02).
    - Deck centre 0.44 → 0.48 H; cards 0.24 → 0.26 W (phone card 0.26 → 0.28 W, the fan tightened to 0.86 so its
      outer cards never show as slivers).
    - Finale (processing + 2.6 s, at 21.4 s): the laptop pushes in 6 % about the middle and fades out
      (transform and opacity only) while the card glides to the centre, 0.34 W wide (0.36 W on a phone card); 0.45 s
      later the finale's ribbon, `volute-brush` (new to the cover), starts drawing from the card's centre behind it
      (size 1.15, drawn 1.4 s, held 0.45 s, out 0.9 s); the card bursts at 22.3 s; at 23.6 s the hub rises back into the opening
      pose over the ribbon's edge-on exit, which ends 50 ms before the seam (frame 0 = frame D).
- **Cash cover B, round 3 (author, 2026-12-06, live; "almost perfect"):** screens `.paradev/attachments/Screenshot_2026-12-06_at_15.58.50.png`, `…15.58.58.png`, `…15.59.21.png`, `…15.59.24.png`, `…16.00.15.png`.
  1. **Hub:** the opening is great. After the first animation, pull back a bit more so all the tiles (the whole screen content) show.
  2. **Deposit-method list:** bigger and closer. The white space under the list isn't worth showing.
  3. **ATM deposit:** frame it a bit higher; the banknotes are cut at the card's bottom edge.
  4. **ATM "Completed":** the phone a touch higher, and its ribbon 16–24 px higher.
  5. **Finale:**
     - The centred CashCard is a little bigger. Before it breaks up, the gamer mascot celebrates with a beautiful, creative animation like slot 03's: happy, jumping, blinking.
     - It then bursts into confetti with the ribbon drawing visibly.
     - The ribbon is a little bigger and 8 px higher.
  - **Built (2026-12-06, in review):** loop 25.6 s.
    - Hub: after the opening it eases back (1.6–2.5 s) until all four tiles show (to 680 dp, 0.93 H); the method list
      (3.0–3.9 s) comes in close, to 490 dp (the white under it cut).
    - ATM deposit: the tip goes 0.3 H (was 0.2 H) so the slot and the notes sit in the card; a phone card also steps back
      to 0.8 as it tips (its slot was never in view).
    - ATM "Completed": the phone 0.02 H higher; its curl about 22 px higher at the 1440 card (`dy` 0.065, phone card −0.037).
    - Finale: the card centred at 0.38 W (0.37 W on a phone card). At 22.1 s the gamer celebrates: slot 03's hop of joy at
      1.5 × the height, a wide swivel, a double blink at the apex, sparkles both sides (marks 3–5 added); everything back
      at rest 150 ms before the burst (23.1 s). The volute (size 1.25, 8 px higher) starts drawing 250 ms before the
      burst, so it draws in view through the confetti; the hub rises at 24.6 s, the ribbon gone 50 ms before the seam.
    - Not done: the pad itself doesn't move (it is one fill under his hands' outlines; moved alone it detaches).
  - **Last tweaks (author, 2026-12-06, `…16.59.15.png`), built:** the "Completed" curl another 24 px up at the 1440 card
    (`dy` 0.019; phone card −0.075, scaled); the loop's end 0.6 s sooner (loop 25.0 s): the volute drawn in 1.2 s, held
    0.35 s, out 0.6 s; the hub rises from 24.2 s (800 ms) over its exit; the ribbon gone 50 ms before the seam.
    Addition: the "Completed" phone 16 px higher at the 1440 card (16/483 H, scaled); its curl, measured on the phone,
    rises with it: 40 px over round 3 in all.
- **Cash cover B, round 4 (author, 2026-12-06):** see `.paradev/attachments/Screenshot_2026-12-06_at_16.59.15.png`.
  - The ribbon behind the ATM "Completed" phone moves another 24 px up.
  - At the loop's end, the hand-over from the finale ribbon to the loop's start comes a little sooner.
  - Also: the ATM "Completed" phone frame goes 16 px up, and its ribbon another 16 px (40 px in total versus round 3).
- **Cash cover B, round 5, phone card (author, 2026-12-06):** the desktop width is approved as it is ("looks great"). Two fixes at the phone width; screens `.paradev/attachments/Screenshot_2026-12-06_at_17.07.48.png` and `…17.07.54.png`.
  1. **ATM arrival:** pull back a little, so the buttons under the screen content show; or move the camera smoothly down at once. Either way, not so far that the empty machine below the screen and its details fills the card.
  2. **ATM "Completed" phone:** centre it; today it sits near the left edge with the ribbon to its right. The ribbon sits behind it, large enough and also centred, so it animates beautifully as the process completes.
  3. **Finale (all widths):** the gamer's pad moves in the celebration (author, 2026-12-06). The 50 card's art is split into layers, so the pad and the hands move together.
  - **Built (2026-12-06, in review):** loop unchanged (25.0 s).
    - Phone card, ATM: it arrives a step back (0.82 about the display's top), CANCEL / CONTINUE in view, then tips to the
      slot as in round 3 (that framing unchanged).
    - Phone card, "Completed": the phone centred; the curl is the desktop's `e-loop` (flip, 180°, size 1.3) centred behind
      it, loops out on both sides, its drop top left on free plate; visible share 0.37–0.40 at 390, 0.30–0.33 at 360. It
      starts 0.55 s after Completed (on 1.65 s, hold 0.35, out 0.45) and is gone before the phone leaves, so the phone never
      uncovers it.
    - Pad: the 50's pad, grips and left hand are one layer, its right hand another; each has a moving copy (same paint
      order) shown only while the pad moves (22.1–22.95 s), the still layers hidden then. A transform track on the still
      layers alone shifted their anti-aliasing, so the copies keep the still look pixel-identical (frame 0 and the deck,
      1440 and 390: 0 px differ). The pad dips with the hop's crouch, rises and tilts up on the jump, shakes twice at the
      apex, and is pulled in a little while the swivel leans him left (his hand stays inside the card's edge). The
      swivel itself is unchanged.
    - Desktop: keyframes identical to round 4 except the four new pad tracks (kfhash at 1440 and 1024).
- **Cash home cover approved (author, 2026-12-06):** round 5 "looks great". Before the commit that closes ZEN.COM Cash: a Fable 5.2 quality and art review, an optimisation pass, a security check.
- **Cash cover B, final round (2026-12-06, from the Fable review; in review):** the only visual changes are Fable's fixes; everything else
  keeps its values (every `[data-k]` state, every 100 ms, old vs new build: identical but for two invisible ones).
  - P1, phone card laptop beat: the laptop at 1.0 W (the whole screen, logo to EN), the 50 at (0.885 W, 0.78 H), 0.20 W
    wide; measured at 390 and 360 the card covers none of "Buy now", "+ Add", the applied row or Pay (closest 4 px).
  - P2: the finale curl starts 100 ms before the burst (was 250: it popped in as a dot), loop 25.2 s; its plate x 0.46
    (was 0.5): the drop stays ≥ 3.8 % W clear of the hub phone's rim as the hub returns (1440, 1024, 390, 360); the
    methods zoom 700 ms (was 900), so the list rests before the Euronet tap.
  - P3: the desktop laptop 0.10 H down (was 0.07, no slivers); the kiosk's sharp → blurred swap a 200 ms dissolve; the
    deck's zoom-out 950 ms (≤ 4 H/s).
  - Main thread: a track the compositor can't run (an SVG element's, or a property other than transform / opacity) is
    one short animation per window where it changes, idle between; a timer wraps all tracks every loop. The ribbon engine's
    clock is its opacity track (the `visibility` track is gone) and its rAF runs only around a live curl. The slots use
    the same engine, unchanged on screen. Cover alone, one loop: 390 at 4× CPU, TaskDuration 427 → 240 ms/s, RecalcStyle
    132 → 53 (paused 39); 1440: 98 → 54, 30 → 11 (paused 37). What is left is the ribbon's drawing while a curl lives
    and the windows themselves.
- **ZEN.COM Cash closed (author, 2026-12-06):** the home cover ships after the Fable 5.2 review fixes (P1–P3), the main-thread pass and a clean security check. Next tasks move on from Cash.
- **Cash dev controls removed (author, 2026-12-06):** the cover's jump and ribbon panel and the `/dev/cash-cover/` review page are gone. Cash needs no dev controls any more; the keyframes are unchanged (kfhash identical at 1440 and 390).

## Side projects — 2026-12-03

- **Side-project cards work like the work grid's previews** (author). The whole card is an animated
  visual and links to the live project in a new tab. Hover/focus brings the same glass mat as
  "At work" (flows in from the pointer's side, 6 px window, cover 3% closer), with a bar at the
  bottom: the title, the description under it, and a round GitHub icon on the right that opens
  the repo in a new tab (tooltip "View on GitHub"), centred vertically on the description under
  the title, not on the whole caption (author). The bar is as tall as its text.
- **Order:** Gustav's Forge and The Book of Magical Tales swapped (author): Dino Mazes ·
  Gustav's Forge (right, top) · The Book of Magical Tales (left, bottom) · ZEN Design Team.
  Built in `SideProjects.astro`; the glass styles mirror `ProjectGrid.astro`.
- Touch: tablets show the bar always, the cover ending above it (as the work grid). Phones
  (touch, ≤ 40rem) show the cover alone, no bar (author), and the GitHub link is a round icon
  button in each card's top-right corner, in the plates' play/pause look (inverse of the theme).
- Description text on the light glass at 86% black (≥ 4.5:1 measured over the darkest cover).
- Covers are stills from the live projects for now, stand-ins until each project's trailer.
- **Covers become cinematic trailers** (author): muted 20 s loops rendered from each project's own
  scene with the UI hidden, not screen recordings. Each project gets a dev-only film mode (`?film`)
  in its own repo, on a separate branch, never pushed, the live app unchanged. Files: AV1 (10-bit)
  + H.264 fallback in MP4, poster = frame 0 (also the reduced-motion and no-JS still); fetched only
  near the viewport, played only while on screen. Weight held near the site's heaviest clip
  (AV1 ≈ 0.6–0.8 MB, H.264 ≈ 1.1 MB).
- **Gustav's Forge trailer: direction C2 "Reforged", subtle** (author, over C1 strong heat and
  A "The turn"): a slow camera along the sword under the forge light; four times a loop a heat line
  runs along the blade and the sword changes type behind it (greatsword → viking → estoc → bastard
  → greatsword), the old type dissolving into the new by each pixel's place along the sword, so a
  guard fades as one piece. The heat stays on the blade (hilt damped), a thin core and a short
  cooling trail. Background: the app's own forge plate, cross-faded at its loop wrap (the plate
  itself jumps there). Author's fixes: the greatsword's guard and grip must arrive smoothly (done:
  the line slows across the hilt and the dissolve follows each pixel's s); the estoc's blade base
  looked cut into the guard (an app model issue: fixed in the app, Swords 71d2f8c, which also gives
  the saddle estoc its écusson by default; its frames re-rendered).
- **Forge trailer framing: the sword at 40° on screen, corner to corner** (author, over 54° and 46°):
  the camera rolls so the tip points to the frame's top-right corner and the grip to its bottom-left,
  using the frame's diagonal; in the greatsword's close-ups its pommel may leave by that corner.
- **Forge trailer re-rendered at 60 fps** (author, 2026-12-05: "wyglądają bardzo dobrze"). The shots,
  framing and grade are unchanged. Every card's trailer is now 60 fps, and next to the others the
  30 fps cut looked less smooth. The 24 fps forge plate is resampled by time-weighted blending of
  neighbouring frames, with no synthesised motion. The light at the wrap is blended over the last
  1.5 s with a render at fire time t − D, as in The Book. Each codec has one keyframe, at frame 0,
  to avoid keyframe pulses. AV1 1.19 MB, H.264 2.06 MB. The fire jump at 8.1 s is in the app's own
  plate footage.
- **The Book of Magical Tales trailer: direction D "Evening read"** (author, 2026-12-04, over C "The
  endless book" orbit and A "Reading light" locked wide): it opens wide on the room (hearth, lantern,
  shelves, candle), then the camera rises so the desk and the book hold most of the frame; the wall
  is a decorative band after the opening, never about half the card (author). Close-ups look down
  at about 45–55°, so a page reads flat, not oblique (author), and glide from a page's text (title,
  drop cap) across the gutter onto its picture: the book as a whole, not the pictures alone
  (author). The leaf turns from a high view over the spread. 24 s at 60 fps for smoothness
  (author); AV1 CRF 62 ≈ 1.5 MB, H.264 ≈ 2.3 MB. The dark patch behind the desk in A was the
  camera looking past the painted wall's left edge; framing fixes it, no app change.
- **The Book's desk and props get a craft pass in the app first** (author): up close they read as a
  game asset (soft, repeating wood, 512 px props). A separate agent refines them in the Storybook
  repo (cozy medieval-fantasy, cinematic), then the trailer is re-rendered from the improved scene.
- **ZEN Design Team trailer: direction B "Orbit"** (author, 2026-12-04, over A "Walkthrough"): the camera
  orbits the diorama so the drawn hills slide in layers. Author's corrections: no tight close-ups (the
  Zeneks and the garden read best as a group; push in only gently), more of the environment (hills,
  water, birds, the plane, a fish, things on the lake) and the little house as a whole, and 2–3 of the
  Zeneks' speech bubbles, in English for the film, translated with humour (e.g. Artur: "Have you tried
  Zenimator yet?").
  B2 approved (author: wider group shots, gulls over Fuji instead of the plane, lines: Artur "Have you
  tried ZENimator yet?", Kamil "Wait, is that a Figma update?", Mateusz N "Nah, Claude did it better
  for me."); then: the opening and the loop's end pulled further back to show the lake's surroundings,
  the bubbles at least half their B2 size, and the dialogue earlier in the loop (author).
  **B4 final** (author): frame 0 centres the house on its pier in a wide view of the lake, a slow
  push (1–6 s) to the group, then the three lines (6–17 s), bubbles at half the B2 size, a pull back
  over the water toward Fuji and a return to the centred opening. 24 s, 60 fps; AV1 1.0 MB, H.264 2.1 MB.
- Losing variants deleted: The Book's C and A (D kept, its final render waits for the desk pass), ZEN's
  A, B, B2 and B3. Cards with a trailer carry no still.
- **Dino Mazes trailer: direction B "Mazu's quest"** (author, 2026-12-04): Mazu waves and asks for
  the strawberry, the maze is revealed, the camera follows the golden line through it, then pulls
  back for the strawberry, her joy and the paw prints. Picked over A (the whole maze, calm). Goal:
  playful, joyful, very charming; the game should enchant.
  - The desktop card is 1.79:1 (cover crop of the 4:3 film), so everything that matters sits in the
    central 1.79 band; the 4:3 frame shows the painted jungle above and below (the game laid out as
    on a wide screen, the backdrop as on a 4:3 one; nothing painted in).
  - Assets, animations or effects that fall short up close get fixed in the game first (author), as
    with The Book's desk; then the trailer is re-rendered.
  - First take on the card (2026-12-04): 22 s, 60 fps; AV1 1.4 MB, H.264 2.1 MB. Every card now
    has a trailer, so the still fallback and the dev variant switch are removed; a later change is
    compared by swapping the files.
  - Fresh review of that take: not ready. The camera holds one wide shot for 5 s near the end, the
    wrap is a cross-dissolve with two ghosted friends, and the payoff is small. The re-render after
    the game fixes gets new choreography: no still hold longer than about 1.5 s, the wrap hidden
    inside a camera move, and gentle push-ins on the line, the treasure and the friend's joy.
  - Author's feedback on that take (2026-12-04): the trailer shows the reward and keeps the UI for it.
    The arc runs: maze solved → treasure into the painted chest → "New treasure!" → the collection,
    with some treasures found and some hidden and the new one landing in its slot. The paw prints are
    shorter. The game's English UI is used, since the site is in English. The game gets a polish pass
    first, in a separate session run by the author.
  - After the polish pass (2026-12-06). Takes D and E failed fresh review: the celebration and the
    reward missed each other, there was a jump cut, and the tail sat still. The author's direction
    for the next take:
    - Open with a short, quick intro: the jungle revealed by leaves, as on the game's first launch,
      then a quick look at all the dino friends, then the quest card.
    - The friend is Mazu or Rocky, for their colours. Keep the same kinds of animation: celebration,
      joy, reaction. Nothing covers her (no leaf or bush in front).
    - The maze fills most of the space framed by the jungle, with no empty sand beside it.
    - In the collection, the camera moves close and glides through the treasures and their details.
      The whole panel shown full-width is hard to read on a small card.
    - Fable plans the creative direction and reviews; Opus builds.
  - Take F plan (Fable): "Mazu collects shells". It runs: the game's short opening (curtains, the
    five friends) → Mazu's quest → a 9×7 maze filling the jungle frame, with Mazu, the treasure and
    the chest kept in one shot → a close glide through the collection → a cut back to the curtains.
    The author (2026-12-06): the friends get the same full reaction art as Tiny (wave, cheer
    breakdowns, awe), Mazu first, made in the game before the full render. The friend on screen in
    the trailer must be the game's most polished art and motion.
  - The collection looks sparse up close (author, 2026-12-06). The game gets four new classic
    treasures (not Giganto's) as a middle row, making 3 × 4. The game's agent proposes candidates,
    the author picks four, and they are painted at the level of the best existing treasures. The
    collection shot is re-planned after that.
- **Trailer weight is optimised after the last two cards land** (author, 2026-12-07). The four films
  are the heaviest thing on the home page: about 5.1 MB as AV1 or 8.5 MB as H.264, none of it fetched
  on arrival. Candidates: a 960×720 source for phones (`<source media>`), HEVC instead of H.264 for
  Safari, and only the most visible card playing. The first two change the encoding, not the look.
  Meanwhile the author explores new layouts for the whole portfolio in another workspace, reusing
  the cards from `main`. A trailer update only swaps files in `src/assets/side-projects/` (and
  `src/data/side-projects.ts` if needed). `SideProjects.astro` and the cards' CSS are left to the
  layout work. Films are framed for about 4:3 (Dino and ZEN keep everything inside a 1.79:1 band),
  so a layout with another card shape may need a re-framed render.
- **The Book trailer, take E (2026-12-07/08).** It is re-shot from the app's `main` with the
  painted room all round the desk and candle light C, plus a true aperture depth of field in the
  dev-only film mode (Storybook branch `film-mode`, never pushed). Takes E and E1 kept direction D
  and showed two sample spreads of "The Dragon on the Old Bridge" (spread 3, then 9, turning back
  to 3). Author's feedback on E1 (2026-12-08): the shots look good, but two unrelated spreads
  turning one after another look odd. New arc:
  - the book opens smoothly while the camera moves;
  - the first three pages are shown in reading order: the first tale's title page, then the next
    page, then the next;
  - the loop ends smoothly by pulling back and turning right, to show the room's other (left)
    side, as the opening now shows its right side coming in from the left.
  The rules of direction D still hold: close-ups at 45–55°, text to picture across the gutter,
  leaf turns from a high view, no overshoot, no hold over ~1.5 s.
- **Safari without AV1 gets HEVC** (author, 2026-12-08). Safari decodes AV1 only on hardware with an
  AV1 decoder (A17 Pro, M3 and later). Most Apple visitors therefore got the H.264 fallback, and at
  2.3 MB H.264 broke into blocks on The Book's dense frames. A card's sources now run AV1 →
  HEVC (Main 10, `hvc1`, BT.709) → H.264 (superseded for The Book: HEVC first, see below). `film.hevc` is optional in `src/data/side-projects.ts`.
  The Book has it first; the other cards get it in the optimisation pass. On The Book, HEVC weighs
  2.5 MB, against 4.4 MB for an H.264 that stays clean (take E figures; the final file is 4.37 MB).
- **The Book trailer, take F: plan B** (author, 2026-12-08). Planned by Fable: one 28 s move with
  no cuts.
  - Poster (frame 0): the closed book, gold title, candle and fire.
  - The camera arrives from the left while the cover opens onto the title spread. The title spread
    is shown whole, with no close-up (author).
  - A leaf turn from high, then "An Unexpected Meeting": title and drop cap → across the gutter → the
    bridge picture.
  - A leaf turn from high, then one diagonal over "A Little Surprise" onto its picture plate and
    the unpressed choices.
  - The camera pulls back and turns right to the room's left side while the cover closes (the
    opening in reverse). Then it arcs left past the hearth, back to the poster.
  - Picked over closure A, a look-away with a hidden swap to the closed book, and over an open
    title page as the poster. Full light throughout; film mode with `thickness: "binding"` and the
    app's own cover motion.
- **The Book's sources lead with HEVC** (2026-12-08). On take F (28 s, dense text and pictures on
  the turning leaves), AV1 smears the turning leaf's text into grey bars at 620 px. The cheapest
  clean AV1 is CRF 52 at 4.9 MB; HEVC was clean at 2.5 MB on take E (4.37 MB on the final take). The Book therefore offers HEVC first
  (Safari everywhere, Chrome and Edge with hardware HEVC), then clean AV1 at 4.9 MB, then H.264 at
  4.7 MB. A card with `film.hevc` puts it first; whether the other cards do too is decided per film
  in the optimisation pass.
- **Take F feedback** (author, 2026-12-08). The scene plan and the animation are right ("exactly
  what I meant"); the camera work is not:
  - The book and desk sit low in the frame, near the bottom edge. The camera keeps aiming at the
    book's upper part instead of holding the book at the centre.
  - In the pull-back the room fills at least half the card, with the desk and book pushed down.
  Rule: the book (with the desk) holds the centre of the frame throughout. The room stays
  visible, but as a band around it, never about half of the card.
- **Take F, revision B3** (2026-12-09), reframed to the author's rule:
  - The book's centre stays at 46–55 % of the frame width and 49–52 % of its height throughout.
  - The room is a band of at most ~30 % of the frame height; most of the time it is far less.
  - Close-ups centre the passage being read.
  - The candle leaves the poster; it enters at ~2.4 s.
  - Rendered at 256 lens samples. Files on the card: HEVC 4.37 MB (served first), AV1 CRF 52
    4.94 MB, H.264 4.70 MB, poster 207 KB.
  - The wrap is smoother than the frames around it: 1.54 against 1.79 for HEVC, 1.51 against 1.75
    for AV1.
- **Ship check, take F B3** (2026-12-09). Two fresh reviews (the film; the card's code and weight).
  - Fixed: H.264 capped at level 4.2 (x264 `ref=8` had made it 5.0, too high for old hardware
    decoders); `codecs` strings matched to the files (`hvc1.2.4.L123.90`, `av01.0.09M.10`, all four
    AV1 files are level 4.1).
  - Left as is: the H.264 fallback blocks on the turning leaf's text at 1:1. It plays only where
    neither HEVC nor AV1 decodes. Left too: the cool inner face of the cover as it stands upright
    (~2 s and ~24.7 s), and leaf tips that cross the top edge at the turn peaks.
  - Weight: on arrival, +4.5 KB (the larger poster). Once the cards are in view, The Book costs
    4.4–4.9 MB against 1.5–2.3 MB before. This is accepted for clean text, and the optimisation
    pass deals with it.
- **Dino Mazes trailer, take G: direction B "Along the golden line"** (author, 2026-12-09). Planned
  by Fable on the game with the new middle row of treasures and Mazu's full reaction art. It was
  picked over A (whole pictures, gentle pushes) and C (two quests completing one row).
  - The camera stays close: it opens inside the parting leaves, pans along the friends to Mazu, and
    shows her quest with her face large. Then comes the maze and the ride along the golden line, a
    cut to Mazu cheering close, and the starfish flying to the chest and into its nest in the middle
    row. It ends on a glide along that row. About 22 s, on a 9×5 maze filling the jungle band.
  - Three changes (author, from the review of the key sheet):
    - The whole maze holds about 2.5 s before the push-in, so it reads as a maze.
    - The collection is fuller, the dandelion among the found treasures, and the starfish
      completes the middle row.
    - Clean frames: no clipped "Play" button in the pan along the friends, no labels cut in half.
  - Nothing covers Mazu. The jungle-edge foliage in front of her lower body is dealt with in the
    staging.
  - Take G (2026-12-09, not shipped): 22 s; the author's feedback on it:
    - The friends are shown once. Either all of them are visible together from a camera far enough
      back, or one smooth pan along them from a little distance. They don't pop up cropped and then
      get panned past again, and they are never shown too close.
    - Most shots are a little wider and show more of the game and the detail around the subject.
      Mazu with the quest card is too close and the card's edges are cut.
    - Collection: one treasure close, then the camera pulls back to the whole board with its
      backdrop (sky, plants). It no longer glides past several treasures at the close-up zoom.
  - **Take H, then H2, on the card** (2026-12-10, author: "looks great").
    - All five friends appear in one wide shot, drifting with the sign, and Mazu stands whole
      beside her quest card. The camera eases into the line ride.
    - The camera stays close on the starfish landing in its nest, then pulls back to the whole
      board with the waterfall and the sky. The leaf curtains close for the wrap.
    - H2 adds the polish from Fable's review:
      - the friends enter as the leaves clear;
      - a slow push-in on the whole maze;
      - the board blurs and shrinks under the closing curtains, so no ghost of it shows through;
      - tighter catches at the starfish and the chest;
      - Mazu is clearly inside the desktop band during the ride;
      - the nest close-up is reframed.
    - Film-only CSS hides the collection's close and "Next adventure" buttons. The game is
      unchanged.
    - 23.6 s at 60 fps: AV1 CRF 63, 1.49 MB (no difference from CRF 60 at card size); H.264
      High@4.2, 3.97 MB; poster 167 KB. There is no HEVC: on this flat painted art it is no
      smaller than H.264.
- **Trailer optimisation for the final layout** (author, 2026-12-10).
  - **ZEN Design Team is removed** from the portfolio, together with its card, data entry and files.
  - **Card sizes.** In the final layout (three 4:3 cards in a row, one column on phones) the cards
    measure at most 411 CSS px wide (1920 px and up), 294 px at 1440 and 358 px on a 390 px phone.
  - **One 960×720 file set for every screen** replaces the 1280×960 files. That is 822 device px
    at DPR 2 on the widest card. Weights before → after:

    | Film | HEVC | AV1 | H.264 |
    |---|---|---|---|
    | The Book | 4.37 → 3.34 MB | 4.94 → 3.74 MB | 4.70 → 2.83 MB |
    | Dino | – | 1.49 → 1.06 MB | 3.97 → 2.39 MB |
    | Forge | – | 1.19 → 0.74 MB | 2.06 → 1.24 MB |

    - The Book's AV1 stays at CRF 50 with grain 2: lower bitrates smear the turning leaf's text.
    - Forge has no source frames, so its files are downscaled from its H.264.
    - The new levels are AV1 4.0 (`av01.0.08M.10`), HEVC 4.0 (`hvc1.2.4.L120.90`) and H.264 4.2.
  - **Forge colour.** The old Forge files were BT.601 and untagged. The 960 files are converted to
    BT.709 and tagged.
  - **Playback.**
    - Desktop and tablet play every card on screen.
    - Phones (≤ 40rem) play only the most visible one, to spare battery and data.
    - Nothing is fetched on arrival, and reduced motion and no-JS still show the poster only.
  - **Posters.** `sizes` now matches the three-up card, with widths 480, 720 and 1080.
  - **Merge note for the layout workspace.** `main` carries a stopgap three-in-a-row grid for the
    old card markup. When merging, keep the layout workspace's markup and styles, but take from
    `main`:
    - the `<video>` width and height (960×720);
    - the two `codecs` strings;
    - the poster `sizes` and widths;
    - the trailer script block, with the phones-only single-play rule.
  - **Lighthouse (mobile, home).** Performance 74, accessibility 100, SEO 100, CLS 0. The slow LCP is
    the hero text behind render-blocking CSS, not the trailers. This is open before launch: the
    gate is 95.
- **Dino Mazes trailer: the busts' cut showed** (author, 2026-12-13). The trailer was captured on a
  16:9 stage, framed for the old 1.79:1 desktop band, with painted jungle filling the rest of the
  4:3 frame. The final layout shows the whole 4:3 frame, so the friends' straight waist cut now
  floats above the bottom edge. It shows in the welcome cast, at Mazu's quest card and in the maze.
  - The fix, approved by the author:
    - The game boots at 4:3, at 1280×960 (its own 4:3 layout; at 1024×768 the collection labels
      collide on the reward path), so its own layout rests every bust on the frame's bottom edge.
    - Close shots that show a character are anchored to the bottom edge: zoom from the bottom and
      pan only sideways.
    - A per-frame gate in the render fails any frame where a visible character's cut (less its
      `baseHidden` band) sits above the video frame's bottom.
    - A trailer-only foliage layer in front of a base is used only if a shot must keep a character
      high. There is no new art, and the game is not changed.
  - The story, order, pace and finish of take H2 stay; the bar stays at its level. Before and after
    stills of every character shot go to the author before the full render.
  - **Take I on the card** (2026-12-14):
    - The gate reports 0 failures over all 1414 frames; H2 failed on 768 story steps.
    - Fable reviewed the stills and four fixes followed:
      - Mazu and the quest card are framed closer from the bottom;
      - the payoff board is scaled to 0.88, film-only, so the waterfall and sky show above it;
      - the crop of the reward lift is now deliberate;
      - the banner is gone during the flight to the chest.
    - In the ride, Mazu stays out of frame.
    - 23.57 s at 960×720. AV1 CRF 63 is 1.04 MB and H.264 High@4.2 is 2.46 MB. The poster is frame 0.
    - Peak camera speed is 13.7 px/f (H2: 15.6), with no holds and a clean wrap.
  - **Game bug, reported, not fixed:** after boot, a window resize changes the canvas but not the
    scene's layout. The busts' cut then floats and the cast runs off the edge. Booting at the final
    size is correct.
  - **Take J** (author, 2026-12-14): two notes on take I.
    - Reward lift: the deliberate crop is gone. The camera is wider and anchored to the bottom, so
      the whole maze, the big starfish and the toast sit centred, with Mazu whole in her corner.
      Mazu's cheer hop would lift her cut off the edge, so the film drops 0.35 s of story there,
      hidden in the existing cut. The film is now 23.22 s.
    - Flight to the nest: the starfish took off over the board's Strawberry row. The take moves the
      chest bottom-right, below the maze, film-only, so the flight starts on the grass outside the
      board, as on a wide screen.
    - Game bug, reported, not fixed: `stageSpots()` in the game puts the chest under the maze's
      middle whenever there is sand below it, and the collection board then covers that spot. This
      happens at 1920×1080 (on the board's rim), 1440×900, 1280×960 and 1024×768; only screens like
      1280×720 start the flight outside the board.
    - Gate 0 failures; motion is the same as take I (peak 13.7 px/f, no holds, same wrap).
      AV1 1.02 MB, H.264 2.42 MB.
  - **Take K** (author, 2026-12-14):
    - Payoff board centred film-only, with a translate added to the 0.88 scale. The game's
      `collectionFrame()` (`src/platform/layout.ts`) leaves 200 px on the left and 271 px on the
      right of a 1280 screen: the right rail makes room for the "Next adventure" button, and even
      rails only apply when the board can keep 60 % of the width. The author may fix this in the game.
    - The final hold on the board is 0.6 s shorter. The payoff pull-back ends at zoom 1.13 instead
      of 1.0.
    - Maze drawing: the camera no longer follows the pen, so the maze stopped "flying around". It
      cuts into a lock with the hedge centred on both axes (zoom 1.61; Mazu is out of frame). Then
      one ease-in push ends with the starfish at the frame centre (zoom 2.3), followed by a 0.4 s
      hold on the solve.
      - Author's rule: the subject of a shot sits centred; no edge-hugging crops.
    - From Fable's review: the pen starts at 6.3 s, with no static wide shot first. The nest
      close-up holds 0.5 s, and the leaves rest shorter across the wrap.
    - 21.45 s. AV1 0.88 MB, H.264 2.23 MB. Gate 0 failures. Peak camera speed 12.7 px/f.
  - **Take L2, shipped** (author, 2026-12-14): the hard cut into the drawing lock is replaced.
    - The wide maze holds first. Mazu, risen in her corner, says her real line "First we look, then
      we draw. That's what scientists do!" (`VOICES.mazu.cheers[0]`, triggered by the game's own
      companion tap). The bubble is scaled 1.9x film-only so it reads at card size.
    - The bubble appears only once her rise has settled, and stays 1.4 s. Then one smooth eased push
      lands on K's centred lock.
    - A push never needs Mazu pinned: from a bottom-anchored frame, zooming in only raises the bottom
      edge past her cut.
    - Fable ship check: the toast popped back for 6 frames as the starfish dropped into the chest
      (the game's banner exit animation beat the film's opacity); hidden with !important. The end
      crossfade into the jungle now takes ~14 frames, with no step.
    - 23.45 s. AV1 0.95 MB, H.264 2.43 MB. Gate 0 failures.
  - **Take L4: Mazu's mouth calmed** (author, 2026-12-14). While her bubble showed, the game swapped
    her painted talk frames every 66 ms. Each frame has its own eyes and head shape, so at card size
    her whole face shimmered.
    - Film only: half-open mouth on each phrase, closed between them, then her rest frame. That is
      five swaps in the line instead of one every 66 ms.
    - The game still builds its own talk chart, with the same random draws and length, so the rest
      of the film is unchanged. Only frames 360–569 were re-rendered, with no seam at either end.
    - The game itself still swaps at that rate. Whether to calm it there is a game decision.
- **Phones play every trailer on screen** (author, 2026-12-14). This replaces the 2026-12-10 rule
  that phones play only the most visible one. Side projects now behave like the case-study covers:
  each card plays while at least 20% of it is on screen, at every width.
  - The old rule saved no data: each film is fetched as it nears the screen anyway.
  - It left the last card (Dino Mazes) still at the foot of the page, beside a moving one.
  - Nothing is fetched on arrival. Reduced motion and no-JS still show the poster only.

## Cash years and phone order — 2026-12-10

- ZEN.COM Cash `years` is `2025–now` (the project is ongoing), same format as ZENimator's `2026–now`.
- Phones stack the cards in one column with ZEN.COM Cash first: content `order` is now Cash 1, ZENimator 2, so the DOM, reading and tab order match what is shown; at 48 rem and up the grid areas swap the two so the desktop layout is unchanged (ZENimator left, Cash right). Side effect: the case studies' "next project" order follows the same list.

## Copy revision for a portfolio review — 2026-12-10

Text-only pass over the six case studies against a hiring team's portfolio brief (shipped work,
the why behind decisions, constraints and edge cases, rejected options, outcomes, hindsight). No
new visuals or sections. Proposals and the author's answers stay private in `archive/copy-review/`.

- **User value first** (author): every case study should land on what the work did for its users.
  Hindsight goes on the page only where the author gave it (Payments, Websites, Twisto); Cash and
  ZENimator carry none, and Cash closes on a user-value observation instead.
- **ZENimator:** v1.0 ran on the author's own pipeline; v1.1 moved to Diffusion Studio's framework
  because it was already tuned for Lottie and its motion was better out of the box, whatever the
  model (author).
- **Cash:** problem phrased as cash actions spread across the app; Euronet ATMs' physical side
  buttons force a fixed grid of eight (extraction, ok-with-care); the confirm-only-what-you-started
  safeguard kept (author: cardless is live); CashCard at Euronet ATMs is live and the top-up "still
  to ship" stays (author); the portal rule and no-new-components line were dropped (author: no
  value on the page); the analytics sentence cut for length.
- **Payments:** reasons stated per decision; rejected option = a full payments configurator in
  onboarding (doctors lack time, defaults that work out of the box won); hindsight = two or three
  ready setups to pick from, based on research (author). The 70% goal kept as is (author).
- **Websites:** the kit framed as usable by local teams without a developer; Jameda doctor counts
  cut; doctors checked features in their own accounts, so every feature got a real product example
  (author); hindsight = hand the kit to local teams sooner (author).
- **Twisto:** focus groups confirmed it sounded like a loan, so the campaign led with trust;
  hindsight = test the campaign message before launch (author's picks).
- **Schneider:** brand approvals handled face to face with the brand team in Warsaw, keeping APC's
  US and EMEA guidelines (author).
- **Revision after the local preview** (author): no closing "If I did it again" paragraphs (they
  read as AI slop); hindsight sits inside the sentence it is about (Payments setup, Websites kit
  hand-over, Twisto campaign message). Cash's user-value point moved into the intro ("people turn
  to cash when they need it now"), and the intro says "a product designer", not the title.
  ZENimator role shortened to "Designer & builder" (the team line already says it was built solo).
- **Websites restructured** (author): testing, leads and the doctors' "show the real product"
  lesson belong to the marketing and lead-generation pages (ch. 2), not to the flagship sites.
  Ch. 3 covers docplanner.com (company visibility: mission, values, corporate information) and
  docplanner.tech (employer brand: the product and tech teams, what candidates get, job offers
  from the ATS), keeps the full tech list (front-end/back-end experience) and Google Analytics in
  the tool list, and ends on the 2022 move to Payments with the sites handed to a colleague.
- **Home greeting** no longer bold/dark: in the bubble, dark text marks companies and links only.
- **Websites scale figure** (author picked): "For scale: by late 2021, Docplanner had about 80,000
  paying doctors across its countries, 20,000 of them in Poland" (Press.pl, 2021-11-05), framed as the
  pages' goal and scale, not as their result. No per-year paying-doctor counts are public; the
  Mexico 3M online-appointments figure was dropped (Mexico already appears in Payments).
- **Social preview redone** (author, 2026-12-10): dark only (it keeps its frame on white feeds and
  reads at thumbnail size), the "as" mark + name top left, the face and a 52 px bubble: "Hi! I'm
  Artur. Designer at heart, engineer by habit. Global products by day, toys for my son by night."
  No employer names and no footer line (author: the card is about him, not his employers; tone
  after notbor.ing). Chosen over a plain "global brands" line and a handoff joke. Source:
  `scripts/og/og.html` → `public/og.jpg` (~45 KB). Supersedes the 2026-12-10 "chat" og.jpg note.
