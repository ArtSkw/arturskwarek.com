# Visuals playbook — case-study visuals, cover cards, motion

What we learned building Twisto (2026-11-19 → 21), Schneider, Docplanner Websites and Docplanner
Payments (→ 2026-11-27): the process that worked, the look and motion the author approved, the
directions they rejected and why, and the technical traps.
**Read this before starting visuals for any project.** Decisions with dates live in
`DECISIONS.md`; tokens and rules in `DESIGN.md` (Motion › Case-study visuals, Glass).
Author quotes are translated from Polish.

## 1. Process that worked

1. **Source real assets first, then let the author pick.** Copy candidates into the
   project's assets folder and list them; the author says what each visual becomes.
   Sources, in order: the old Framer site (`archive/framer/`), the author's work folders
   (`~/My stuff/Work/<Company>`: old landing code, guidebooks, static/img), Figma
   (`AS-portfolio-2022-2026`, the brand's own files for shapes). Never invent screens,
   logos or metrics.
2. **Work slot by slot** (01 hero visual, 02 mid-story, 03 …, then the home cover card,
   then hover/transitions). Finish one before the next.
3. **Explore 3 directions (sometimes 4) behind a dev switch.** Safe / bold / medium-native.
   The author compares live and often mixes ("A with C's light effect"). The switch sits
   outside any link (on `body`) and `preventDefault`s, or switching navigates away.
4. **Opus builds, Fable plans and reviews** (author, 2026-11-27). For animation, motion and
   creative assets: Fable 5.2 writes the plan (directions/storyboards with timings, framing, seam,
   risks); Opus 5.5 builds the first proposals from that plan; Fable reviews the build from the
   frames and requirements (fresh context, not the builder's conclusions) and Opus fixes what's
   real. The author then judges the result. Only when the author finds it insufficient or below
   the bar, and says so, Fable 5.2 takes over the animation or implements the fixes the author
   points at. Give both the references (`~/.claude/REFERENCES.md`, `~/.claude/CRAFT.md`,
   apple.com, jakubantalik.com) and the craft skills; ask for bold, stylish, tasteful; the bar is
   fluidity, creativity, a premium look and quality feel.
5. **Put it on the page and say so — no screenshot rounds first.** The author audits in
   their browser. After approval: tests at 320/390/768/1024/1440 × light/dark, a fresh
   reviewer, build + `check:urls`, then commit — only when asked.
6. **Iterate in small, exact steps.** Feedback is precise (8% zoom, "a bit higher",
   one token down); apply exactly that, change nothing else, report what changed.
7. **Write approved decisions to `DECISIONS.md` the same day.**
8. **Polish motion with a review loop (the author's standard since Docplanner 01, 2026-11-24).**
   Every animated visual goes through it before the author's final look and before commit:
   1. *Directions:* Fable 5.2 researches how the best do it (4–6 references with URLs) and
      writes 2–3 storyboards with ms timings, framing on 16:9 and 4:5, end frame / poster,
      loop seam, risks and a pick.
   2. *Fresh motion review:* a separate agent, given only the brief (the author's accumulated
      notes), the code paths and the capture tools — never my conclusions — freezes the loop
      densely (every 100–150 ms around every transition) at 1440/768/390, light and dark, and
      returns ranked faults: time, width, what reads unpolished, a concrete fix with values.
   3. *Measure, don't eyeball:* sample positions/sizes every 100 ms through each move (one
      direction, a bell-shaped speed curve, no wobble or overshoot); screencast real-time
      playback and diff consecutive frames to catch blinks, blank frames and stalls; compare
      hand-over layers to ≤ 0.5 px; measure edge gaps (0 px); check shadows' brightness across
      a cut.
   4. *Fix, re-measure, then a pre-commit reviewer:* all widths, dark, reduced motion, no-JS,
      console, accessibility, plus Lighthouse (≥ 95; slice heavy builds under 50 ms).
   The bar is Apple-like: one continuous camera per beat, soft starts and long settles, no
   fades over pages, no double exposures, nothing that jumps when it lands.

## 2. Visual language the author approves

- **Visuals carry the story; text explains.** Slots are wider than the text column on
  every project (refs: dallasbarnes.com/widgets, damianskotzke.com/projects/miro-spaces).
- **Apple-like restraint:** show the most relevant thing in the most creative, amusing
  way, "without an overwhelming effect" — minimal and classy, premium, fluid.
- **Show the work, not a frame around it.** The Dribbble-era white card on a pastel
  background is out.
- **Plates:** a subtle tint of the brand hue (gradient, soft corner light, fine grain),
  with a light and a dark variant. Two checks the author always makes:
  - In dark mode the plate reads as the hue (purple), not black.
  - It is evenly lit: no side darker than the other plates.
  Balance plate colours across the page (2 purple + 2 green).
- **No borders.** Not around videos, the website frame or the nav. Elevation is a subtle
  shadow; with a shadow there is no border, hairline or white backing that reads as a rim.
  That includes the product's own chrome: a divider that sits on the frame's edge (a SaaS rail's
  left line) reads as a one-sided border and goes. A frame's edge is the same on every side.
- **A close-up goes where the action is.** When the camera pushes in for an interaction, it frames
  the element that acts (the card whose button is pressed, the field that changes), with that
  element in the frame's central area; never a general crop where the action happens at an edge.
- **Show the best version of the design.** Rebuilt product screens are audited before the author
  sees them (Fable 5.2 / Opus 5.5) and every flaw is fixed without asking: copy, one amount/date
  format per currency and language, consistent visit/transaction data, placeholders and typos,
  UX logic (no "Paid" field while only a card is authorized, no badge duplicated by a field
  saying the same), weak layouts and components. Report the fixes afterwards.
- **Choices are made live.** When the author picks between creative or design variants, all of
  them are built into the component behind a small dev-only switcher on the page (shown only in
  `astro dev`, stripped from production) with jump-to-moment buttons; the losers are deleted after
  the pick.
- **Status screens are centred.** On a mobile status screen (processing, success, failure,
  confirmation) the content group (icon, title, text) sits with equal space above and below:
  from the sheet's top edge, and to the top of the bottom action container, or to the sheet's
  bottom when there is no button. Measure it in the live build; the Figma may be off.
- **Crop clean.** No slivers of cards or white edges in corners. Zoom in a little (8% on
  the slot 03 wall, 5% on the phone). A first frame fills the card with no background
  showing.
- **Composition:** match the original static layout when the author points at it (page
  lower, phone lower, back page smaller showing more content). Bottom spacing equals the
  side spacing.
- **Mobile widths without a device frame read as a phone screen:** corners of about 14% of the
  screen's width (≈ 52 px at 375), not a card's 12 px. Use a real device frame only where the
  project shows one (Twisto). In a resize the radius grows with the narrowing width. A mobile
  page that runs past the plate's edge shows no corners there (cut only where it is cropped by
  design, e.g. the top). To read a whole mobile page, pull back to a full phone-screen shape
  (iPhone 16 proportions) with all four corners, rather than a strip bleeding off the plate.
- **ZEN.COM phone screens (default for every ZEN.COM visual with mobile screens; author,
  2026-11-28, Cash slot 02):** the phone screen gets a **2 dp rim in ZEN's dark `#222`** (the
  same colour and weight as the app's outlined chips, clusters and buttons), in light and dark
  themes, a nod to ZEN.COM's outlined style. It is the one exception to "No borders" above. The
  drop shadow under it stays soft: `0 2dp 8dp rgb(30 26 16 / 0.06), 0 24dp 60dp -12dp
  rgb(30 26 16 / 0.16)`. Screen 375 × 812 dp, corners 50 dp; the rim is concentric with them
  on every corner. Trap: if the rim is a spread shadow on a layer scaled to the screen (as in
  `CashLocator.astro`, where the screen itself is a `clip-path`), divide that layer's radius by
  its scale per axis, or the corners come out larger than the screen's and the screen covers
  the rim there (thin corners).
- **Website pages' corners:** about 1.2–1.5% of the plate's width (≈9–13 px), scaled with the
  page so they stay round when pulled back. Smaller (≈5 px) read as sharp.
- **No captions under visuals.** What a piece is belongs in the copy.
- **Spotlight only product value** (a feature, data, a real state). Never lift or zoom a
  plain button.
- **Decorative brand shapes:** 3–4, taken from the brand's own files, small and clean.
  They glide in once and live through the whole loop, drifting and spinning slowly.
- **Controls:**
  - Round glass play/pause, inverse of the theme, readable on every plate.
  - Inset 1rem; plate radius concentric with the button.
  - A click on the plate toggles it.
- **One glass material** (`--glass-*`) for anything floating over content: card hover mat,
  floating nav.

- **Scroll fade on mobile screens (author, 2026-11-30, every project):** where scrollable content
  runs under a bottom button container, a sheet, a sticky header or a container's edge, add a
  fade with a soft blur at that edge (a gradient to the surface colour over a light backdrop
  blur, masked so the blur fades too), so it reads as "more to scroll". Never let content just
  clip at a hard line under a button.
- **Patterns at Figma fidelity:** fills like ZEN.COM's diagonal hatch are rebuilt from Figma's
  own values (pitch, stroke, angle, colour) as a crisp pattern, never approximated with a coarse
  repeating gradient (author, 2026-11-30: "looks poor").

## 3. Motion that works

- **One continuous camera ("long take")** over pieces laid out on one plate. Only the
  camera moves, a new axis each beat (down, right, diagonal, pull back). No cuts.
- **Change screens in place** with a dissolve. To show more of a screen, move the whole
  device, never the screen inside its frame (that left a white gap under the bezel).
- **Stay close on UI.** Pages, screens and interfaces are shown near, filling the plate, so
  their detail reads. No full pull-back to a "wall" of small pages with empty plate around them
  (author, Schneider 2026-11-21: "a full zoom-out for assets like these doesn't appeal to me";
  a brand-book grid as on Twisto was the exception, not the rule).
- **Land on the header first.** A page that enters scrolling starts slowly on its header, then
  eases into the steady scroll (Docplanner 01). Reading a whole page (e.g. a mobile page after a
  resize) is a calm, even scroll, not a skim: about 0.6–0.7 screen px per ms at most.
- **Give each beat time.** Show more of a page before zooming out. Let the phone rise
  until its bottom edge and a little space below it show.
- **Close loops cleanly.** The outgoing layer fully fades before the opening frame returns
  (scale 1.035 → 1 + fade). Never two layers overlapping at the seam.
- **Timing:**
  - Films: entrances 0.75–0.9 s ease-out, exits 0.55–0.65 s ease-in.
  - UI (hover, page change): snappy, everything landed in ~0.35–0.4 s, exits ~0.2 s.
- **Text belongs to its surface.** A caption rides the glass bar's edge. No text blur and
  no separate drift. Title first, meta ~40 ms later.
- **Light effects:** one soft pass, then calm. The author asked twice for "more subtle".
- **Page transitions:** a quiet page change (old steps back and dims, new rises 8 px). No
  shared-element morph between things that show different content.
- **The intro plays only on arrival,** never on in-site navigation.
- **Off-screen pause; reduced motion** shows a still first frame.

## 4. Rejected — don't repeat

| Tried | Author's verdict | Lesson |
|---|---|---|
| Cover packing every piece at once (3 variants) | "none of these… it has to be simple" | A cover is a short sneak peek, not an inventory |
| A "duet" / split-screen cover | "makes no sense" | Don't invent concepts the brief didn't ask for |
| Sequential cuts, double-exposure crossfades | weak | Continuous camera beats cuts |
| Grid of all brand pages from the start | "the grid is only for the brand part" | Each medium gets its own beat |
| One card moving, everything else static | "looks poor" | Motion must feel alive across the frame |
| Large decorative shapes; shapes flying in/out per shot or orbiting | "too big and sloppy", "looks weird" | 3–4 small shapes living through the loop |
| Tilted wall with a zoomed page pasted on top | "looks weak" | Don't stack a duplicate over its own source |
| Faithful recreation of the static layout | "OK but safe" | Safe is a starting point; push one step further |
| Flat bright plates | "poor" | Subtle tinted gradients, per theme |
| Mat hover with dense frosted glass, inner shadow, strong beam | heavier than wanted | Lighter, more transparent glass; no inner shadow |
| Pausing the cover on hover | "unnecessary" | Don't add behaviour nobody asked for |
| Cover morphing into the case study's first visual | wrong: different content | Continuity only where the content really is the same |
| Text fading in with blur after the bar | "sloppy" | Attach text to its surface |
| One phone centred on a 16:9 plate, again in the next slot (ZEN.COM Cash 01, 2026-11-29) | "too plain and poor, nothing creative", "weak use of desktop width" | On desktop show several screens side by side or flows that mesh; never repeat one slot's composition in the next |

## 5. Home cover card recipe

- **A cover is a sneak peek that tells the project in its order** (author, Docplanner Payments,
  2026-11-27). Follow the case study's own sequence (e.g. the doctor's mobile onboarding → the SaaS
  dashboard → the patient paying on mobile → the transaction details → the list), never open on
  the outcome. Each product gets a brief wide establishing shot, then the camera pushes in hard
  (≈ 1.6–2.5× the wide shot on a desktop card, closer on a phone card) on the most interesting
  interactions, illustrations, transitions and UI details: they are the hero, so the card grabs
  attention and invites exploring. Pull back gently (reading scale, no empty band under a table)
  to reveal context such as a toast at its real place. Loop ≈ 16–24 s.
- **Characters/avatars as story beats:** a medallion avatar can emerge from under the device at the
  moment of the outcome and slide aside while the device moves the other way (the 02 layout). Its
  accent must not repeat what the screen already says (no ✓ badge next to a ✓ screen).
- **Earlier recipe (Twisto):**
- **Loop:** 12–16 s, four beats, each one medium of the project:
  1. Website: a large fragment, scrolled.
  2. App: the device rises, 2–3 screens dissolve in place.
  3. Marketing: a social or video ad.
  4. Brand: one page fills the card, then a pull-back over the grid of pages.
  Then a clean return to the start. Reference: jakubantalik.com.
- **Craft:**
  - Sizes relative to the card; the first frame fills the card.
  - Website frame with a shadow only.
  - Keeps playing under the hover glass.
- **Hover (fine pointers):**
  - A 6 px glass mat flows in from the pointer's side; the bottom becomes a 60 px bar.
  - Bar: title left (`--fs-6`, medium 500); sector over years right (13/12 px).
  - Cover 3% closer.
  - Touch: the bar is always visible and the cover ends above it.
- **No repeated company name;** sector + years replace the old gradient overlay.
- **Second approved form — a montage with brand-colour cuts** (Schneider, "The green thread"):
  four moving scenes, each cut made of a solid shape the assets share (Life Green). The green
  grows from the outgoing piece's own green shape to the card while the scene dives ~6% into
  it, then recedes into the incoming piece's green shape while that scene releases from 6%.
  - Measure each shape's rect and median colour from the file; the green must land exactly.
  - Text sitting on the shape dissolves under the green as it starts growing, and comes back
    as the green dissolves while it settles (from ~70% of the recede): never a pop.
  - A physical object can carry the cut: the brochure's all-green back panel → it turns over.
  - Paper texture must ride on the green too (same grain and sheen), or the dissolve flashes.
    Give the sheen corner-to-corner gradients (`to bottom right`): they survive the green's
    non-uniform scale, an angle in `deg` does not. Paper dimmed in the dark theme dims its greens.
  - Keep the green's colour on a child layer, so its transform and opacity stay composited.
  - Keep every scene moving; no pause at either end of a scroll (run it into the next dive).

## 6. Technical lessons

- **Choreography:** WAAPI with keyframes sampled from functions of time (every ~33 ms; 60 fps
  for fast cuts, where linear steps between samples show), one layer per piece, a camera model `{cx, cy, s}`. Zoom is interpolated in log space.
- **Images:** on hidden or rotated faces, lazy images never load, so use `loading="eager"`
  there.
- **Keyframes go through `lean()`** (`src/scripts/lean-keyframes.ts`, 2026-12-10): sample as densely
  as the motion needs, then hand the track to `el.animate(lean(frames), …)`. WebKit walks every
  keyframe list each frame; dense tracks took the home page to ~2 fps in Safari's engine. `lean()` keeps
  the motion within 0.3 px and drops ~85% of the keyframes. Per-keyframe easing or matrices: left as is.
- **Memory is the iPhone's limit, not frame rate** (2026-12-10): WebKit keeps a full drawing for every
  composited element, even at opacity 0, so stacked scenes that fade in and out cost their full size
  all the time. Over ~1.5 GB iOS kills the page and the browser reloads it (Brave first). On home,
  `src/scripts/clear-hide.ts` hides an element while its animations hold it at exactly 0 (halved the
  peak). Measure a new cover with `footprint` on Playwright WebKit's WebContent process, not RSS or
  Chrome's layer tree; `will-change` removal alone changed nothing.
- **CSS 3D flattening:** `will-change: opacity` (or any grouping property: opacity < 1,
  filter, overflow) on a 3D parent flattens it, and children of a flat parent paint in DOM
  order, not by depth (a tri-fold showed its flap over its cover). Keep the panels inside one
  `transform-style: preserve-3d` wrapper and give the 3D parent `will-change: transform` only.
- **Shared moving edges:** animate registered `@property` values on the common ancestor,
  so every child (glass and caption) shares one moving edge.
- **Minifier trap:** it keeps only the last of `-webkit-backdrop-filter` / `backdrop-filter`.
  Write the prefixed one first, or Chrome gets no blur.
- **Motion assets:** video as AV1 + H.264 with a poster, muted, looped, loaded near the
  viewport. Keep source assets sharp: re-export blurry pages (page-04 was replaced).
- **Sharp at the largest zoom:** `sizes` must describe the biggest an image ever gets on
  screen during the animation (a camera push, a reading zoom, a pull-back from one page over
  its neighbours), not its resting size, or 2×/3× screens get a cut that is stretched. Check:
  seek every animation through its loop and compare on-screen device px with the served file's
  width; anything over ~1.12× is visibly soft. When the source itself is too small (the 595 px
  flyers), serve a 1.5× Lanczos resample with a light unsharp mask (no new detail).
- **Compositor-only motion:** animate only `transform`, `opacity` and `filter`. A custom
  property or `filter: brightness(var(--x))` animated per frame recalculates style on the main
  thread; dim with a black layer at opacity 1 − brightness instead (same result).
- **Readable while moving:** text-bearing assets (flyers, pages) drift slowly; ones only on
  screen for part of a loop needn't move a whole period per loop.
- **A lost source becomes live UI.** When only a flat capture of a tool survives (HubSpot's editor),
  rebuild the tool in HTML/CSS from the capture with real content only (code, names, fields from
  the capture or the repo); the product's own pages go in as retina previews. Live text can be
  typed, panels slide, cards drag — and it stays sharp at any zoom.
- **Faux UI is decorative:** `aria-hidden="true"` and `inert` on its scene, the story in the
  figcaption. Otherwise audits read its headings and its product greys as page content.
- **One scale for raster previews.** Exports of one system come at different canvas widths (2788
  vs 3297): measure a shared element (a button's height) and crop to one width, or buttons and
  type change size between sections. Measure spacing on the render, not by eye.
- **Content-driven heights:** a component grows with its copy line by line (and keeps its coded
  min-height); open a line's room just before its first letter lands so nothing overlaps.
- **Typing:** per-character spans on sparse keyframes (on at their time), a caret stepped after the
  last typed letter, the preview a beat (~90 ms) behind the field.
- **Long sampled timelines stay cheap:** cache the camera and cursor per instant (every track samples
  the same times), drop keyframes that only repeat their neighbours, and build when the visual nears
  the viewport (after `document.fonts.ready`), rebuilding only on a settled width change. A 33 s
  phone loop went from 620 ms to ~40 ms of blocking time (Lighthouse mobile 84 → 100).
- **Phones see one part at a time, so the camera carries the story** (list → code; field → page
  while a heading is typed), with calm, longer pans (~1.3 s), a read hold, and the action waiting
  for the camera. Short pans between panel and page read as chaos.
- **Global `@keyframes` names:** prefix them per component.
- **QA artifacts that are not bugs:**
  - A downscaled large-area capture leaves low-res rasters (blurry later shots).
  - Headless Chrome aborts some cross-document view transitions; check in a headed
    window.
  - DevTools disables prerender.
  - At DPR ≥ 2, after seeking animations, headless Chrome can draw the card's glass mat fully
    blurred (Twisto too). Judge sharpness at DPR 1 or in a headed window.
- **Judge on the production build** (`npm run build && npx astro preview`). The dev server
  is slower for transitions.
- **Live reflow (Docplanner 01, `scripts/dp-reflow.ts`):** lay a hidden copy out at each width
  and measure; pass continuous change through exactly (frame edges stay right) and spring only
  breakpoint jumps; sample on the timeline's own grid and interpolate between samples; text
  re-wraps inside its block as a browser does (word-by-word motion read as clutter). A copied
  word must use `line-height: normal` (an inline word is measured as its glyph box).
- **Picture → live page hand-over:** match the live layout to the picture within 0.5 px, then
  swap *in motion* with the live layer already painted beneath (the picture at 99.5% so the
  browser paints under it) and one stepped keyframe for the picture and both shadows. On a still
  page the swap always shows: Chrome re-renders the live type a shade crisper the moment the
  covering layer goes, and a layer first shown from opacity 0 can be blank for a frame or two.
- **Heavy builds in slices:** measuring layouts and generating keyframes yields to the browser
  every few steps (each slice well under 50 ms at Lighthouse's 4× CPU throttle), then all
  animations start together, paused at 0 and played in one call (mobile TBT 340 → 20–30 ms).
- **Per-frame cost of a playing cover (Cash cover, 2026-12-06):** never animate `clip-path` (Chrome
  re-rasters its mask on every frame of the loop, even while the clip holds still: the cover's whole
  raster cost; cut with an opaque panel plus a composited corner cap instead). Transforms on SVG
  elements, the outer `<svg>` included, never composite: put the track on an HTML box around the SVG.
  A track that never changes is an inline style, not an animation. Measure the cost per frame in a
  trace with the cover playing and paused (headless at 60 fps is stable enough), not by feel.
- **A hidden `backdrop-filter` still costs every scrolled frame** (home cards' glass mats,
  2026-12-07): a mat masked to nothing at rest made the home page drop 35–45% of frames while
  scrolling at 1440. Glass that isn't showing gets `visibility: hidden` (visible on hover/focus,
  hidden again after its exit transition). Bisect jank by injecting CSS that turns one suspect off
  at a time and counting frames over 20 ms during a scripted scroll.
- **Scroll-linked CSS in longhands only:** the production minifier folds `animation-timeline` into
  the `animation` shorthand, which Chrome rejects, so the whole animation silently disappears in the
  build (it works in dev). Write `animation-name`, `-duration: auto`, `-fill-mode`, `-timeline`,
  `-range` separately and check the built CSS.
- **Phones get their own composition**, not a magnified desktop one: one page at a time, each
  rising over the last; marks on one page; a tall plate never shows an empty frame (put the rest
  of the page under a short live top).
- **Paging by scroll: mandatory snap is not enough on trackpads** (2026-12-08). When a trackpad
  gesture ends, Chrome and Safari settle on the nearest snap point, so a short flick springs
  back. One gesture = one stage needs a wheel handler that moves one stop per gesture and absorbs
  the momentum tail (a new gesture = a 160 ms pause or a fresh push). Content pinned by
  scroll-driven transforms also fools "is it in view": bring a scene in on keyboard focus.
- **Nothing light under a dark film in a rounded card** (2026-12-10, ZENimator cover). The card
  clips each layer with its own anti-aliased mask, so whatever sits under the video bleeds
  through its rounded edge as a light rim: a `#fff` fill, or a light frame-0 poster. Leave the
  cover transparent (the card's `--surface` shows, as on the other covers) and hide the poster
  once the film plays (`:has(video.on) picture { visibility: hidden }`).

## 7. Checklist for the next project

1. Inventory the real assets (old site, work folder, Figma) → the author picks per slot.
2. Plates: brand hue tint, light + dark, evenly lit, hue visible in dark.
3. Per slot: 3 directions behind a switch (one bold, one medium-native) → the author
   picks/mixes → exact refinements.
4. Motion: continuous, in-place changes, clean loop seam, small clean shapes, crop
   slivers away, spotlight only product value.
5. Cover: the project in its order, wide shot then hero close-ups (§5); the four-beat long take
   where it fits the project's media.
6. Narrow (4:5) versions, data in loops, dev panels and the glitch gate: §8.
7. No borders, no captions, glass from tokens, controls readable in both themes.
8. After approval: widths × themes, fresh reviewer, build, `check:urls`, decision logged,
   commit when asked.

- **Sampled keyframes interpolate every jump.** A track that switches place while visible (or while
  its opacity changes in the same step) is drawn in between for one frame: a ghost crossing the
  plate. Hide in place first, move while hidden. Gate: sample every frame's box every 5 ms and flag
  any visible box that moves > 40 px in one step.
- **The resting CSS position is the loop's first frame.** Layout changes made by a build wait for
  the first keyframes; otherwise the page shows mid-build while async measuring yields to paint.
- **Stacking never flips between two frames on screen together.** Give each phase one z for its
  whole life (rising 3 < narrowing/phone 4 < leaving 5): a page lifted over the phone it replaces
  pops above it in one frame where they overlap (seen only on phones, where slots overlap). Gate:
  seek every 10 ms at 390 and 1440, flag a z-order sign change between two visible, overlapping boxes.
- **Stagger hand-overs and keep one motion per moment.** Three frames starting on the same frame and
  curve read as a jumble: leave first (−250 ms), narrow, rise last (+250 ms). Scroll a page back to
  its top while it rests, not while its frame moves. Travel on a curve that moves from the first
  frame (bez(0.25, 0.1, 0.25, 1)); a stall-then-whip curve (0.6, 0, 0.3, 1) reads as a jolt.

## Cover motion system

Every animated cover follows `docs/MOTION.md` (speed bands, move durations, the curve set in
`src/scripts/cover-motion.ts`, holds, framing). Measure a new cover's loop against it before review.

## 8. Lessons from Docplanner Payments (2026-11-26 → 27)

**Narrow (4:5) versions tell the same story, on the same screens, with the camera.**
- A desktop product stays a desktop product on a phone plate: the same beats as 16:9, a virtual
  camera over the real desktop page at ~0.45–0.6× design scale, so window chrome and page structure
  still read as "a desktop screen in a smaller frame". Never swap in the product's mobile app to
  dodge the framing, and never re-show what another slot already covers (02 owns the phone app).
- Desktop UI is never relocated for the narrow frame: when a toast, modal, popover or drawer
  appears, the camera pulls out and/or travels to where it really is, holds, and returns.
- Real placement and readable scale win over "no cut words" on secondary text; key words and the
  acting element are never cut. Close-ups go where the action is (a button press, a pill morph).
- Phone-centred alternatives (the phone alone, a docked summary card, a stack) were tried and
  rejected for SaaS slots.

**Data in a loop must survive the seam.** When the loop ends by opening something (Actions →
"See details" → frame 0), the opened row must match frame 0 in every field shown. If one fixed
frame 0 can't be both the item just finished and the item opened next, frame out the conflicting
column (Created) rather than show a contradiction or two identical rows. One transaction's data
(patient, doctor, amount, currency) runs through every beat of a cover.

**Dev-only panels must never move the page.** Switchers and jump buttons wrap (`flex-wrap`,
`min-width: 0`, labels may wrap) and are capped at the plate's width; a non-wrapping panel once
widened the whole page on phones (393 → 445 px). Gate: `document.documentElement.scrollWidth ===
innerWidth` at 360 and 393 with the panel present.

**Glitch gate before the author's final look** (an Opus reviewer found 7 real defects this way):
- Load: the resting CSS is exactly frame 0 (same px as the script's pose); anything the `.js`
  class reveals stays hidden until the build is in place (a `.live` class); fonts ready first; no
  CLS; lazy images loaded before they're seen (Fast 3G + 4× CPU).
- Build all animations idle, then switch them on together (paused at 0, played in one call) — on
  first load and on every rebuild after a resize; never create-and-apply one by one while the old
  loop runs. A rebuild that finishes on screen resumes from the still, not from t = 0.
- Listen for `prefers-reduced-motion` changes while the page is open (show the still / rebuild).
- Run ≥ 3 cycles: frame 0 of each cycle pixel-identical; no stuck pointer, menu, toast or pill;
  the last keyframe present on every track (a missing one blends to CSS in the final ms).
- Pause/resume off-screen, resize across 16:9 ↔ 4:5 mid-loop, theme toggle mid-loop, frame times
  (16.7 ms median, no long tasks), flat memory, clean console in dev and in the production build.

**Avatars (medallions).** Illu Kit figures in a fixed beige disc (#FDF4EE) with a brand ring,
the same in both themes; the figure rises and leaves as ONE wrapper (separate layer tracks showed a
gap between body and neck); it starts fully hidden under the rim. Accents are contextual: the
doctor's activation gets sparkles, not a ✓ that repeats the screen's check.

**Working with agents.**
- Every brief carries the full context (file ownership, what is approved and must not change,
  the author's words, screenshots' paths, gates, where tools live); one agent per file.
- Roles (§1 step 4): Fable plans and reviews, Opus builds; Fable takes over only at the
  author's word. The reviewer gets only the frames, the requirements and the code paths, never
  the builder's conclusions.
- When a builder nears its context limit, stop it, snapshot the file, and hand over to a fresh
  agent with a written state (what's done, what's open, evidence paths).
- Close every headless tab you open; leftover tabs skewed frame-time measurements. Don't run
  capture-heavy agents in parallel with a performance audit.


## 9. Lessons from ZEN.COM Cash slots 01–02 (2026-11-28 → 30)

The approved bar for every ZEN.COM visual (Cash 02, 03, ZENimator). Reference build:
`src/components/CashHub.astro` (slot 01, approved 2026-11-30).

**Composition**
- Desktop never shows one centred phone. Several whole screens side by side or flows that mesh;
  each slot of a project gets its own composition and camera idea.
- Depth relay between screens: the active one at 1.08 with a lifted shadow, the resting ones at
  0.90 under an 8 % dark layer (12–16 % reads as disabled). The hand-over rests first and wakes
  the next 160 ms later; a hand-over follows a real control in the design (a tile, "Locate"),
  so it reads as cause → effect.
- Every screen, active or resting, sits on the plate's vertical centre (equal space above and
  below at its current scale). No "one phone a bit higher" offsets.
- Resting screens show a meaningful state that comes before their beat (e.g. the Ria form's empty
  initial state, which then fills), never an empty list and never the flow's outcome before it
  happens (the confirmed order at frame 0 read as a spoiler). A screen may stay on its outcome
  to the end of the loop, then return to its start state with a visible, designed transition
  that lands exactly on frame 0.
- The plate is the project's brand plate (ZEN green tint, light and dark), not a map or a
  busy picture; a map lives inside a screen.
- Between 58.75rem and 75rem the plate is 3:2, so 12 dp text never drops under ~8 px.

**Phone widths (4:5)**
- One screen at a time; the camera travels between them in one smooth bell-shaped arc of
  ~0.9–1.1 s (up to ~1.3 s for long distances; 1.3–1.6 s read as too slow, author 2026-12-03). Neighbours, rim and shadow included, stay fully outside the plate
  when a screen is settled: widen the gap, don't crop.
- Scale ~0.72 px per dp (a slight zoom-out; 15 dp text ≈ 11 px). Pan top → bottom only on
  screens with content lower down worth reading; screens with content up top don't pan.
- The action waits for the camera: nothing draws or types while the frame still moves (a check
  drawn mid-travel was a P1).
- Smooth beats fast for dwell, not for travel: let a detail read, but camera moves between
  screens stay brisk (CALM 1.3–1.6 s read as too slow on phones; aim ~0.9–1.1 s, one arc).
  Loop length is not a goal in itself (author, 2026-12-03).

**Screens**
- Figma fidelity: hatch fills rebuilt from Figma's values (ZEN: 32 dp tile, #161616 at 15 %,
  45°, 4 dp pitch); strokes keep their design weight at any size (scaling a drawing down thins
  its strokes: re-set them); type one token up where captions were Micro.
- DS sizes from the component, not guesses (ImageContainer 128 / 164 / 198; the success check
  uses 164).
- Progress fills are ZEN dark `#222` on the hatched track (grey reads as a placeholder; green on
  white fails 3:1).
- Scroll fades with a soft blur wherever content runs under a bar, button container, sheet or
  header; the fade belongs to the screen, not the content.
- Scroll rest positions are measured live so large type never parks under a fade.
- Full-screen sheets and modals dim the screen under them and carry a top shadow (white on white
  reads as a clipped screen).
- Typing at ~150 ms a digit with a caret; never several digits at once.
- Fix Figma's sample-data and copy flaws (one country, correct arithmetic, grouped codes, no
  fee/limit lines, wrapping names, grammar) and note each fix.

**Motion**
- No double exposures: two things never change in the same place at once (a sheet leaving while
  a card rises, a bar filling while the check draws): sequence them.
- Ambient life on resting screens is small and constant (a coin bob, a location-dot pulse, a
  drifting map), so the plate is never a still gallery.
- Illustrations animate into their best pose and rest there (the globe's continents enter from
  the left and settle centred, never drift off and leave it empty).
- A map fly-to keeps the cluster moment (points gathering into counts) with a short stall at
  the top (~250 ms) and one settled sequence after landing.

**Process that worked:** Fable plans 2–3 directions per slot → Opus builds them behind a dev
switch → the author picks live and tunes → a fresh Fable review (P1/P2/P3 with exact values,
plus optional bold ideas built as switchable variants) → the author picks → all switches and
losing code removed.

**Added after Cash slots 02–03 (2026-12-01 → 03)**
- Drawn objects (an ATM, a laptop, a monitor, a shop mock) follow the ZenDS illustration grammar:
  one even line, each part outlined once, 2–3 solid black shapes for weight, ZEN green as the only
  accent, no hatch fields on the object. Overdrawing (seams, side faces, many hatch areas) reads
  busy; reference `CashEuronet.astro`, spec `archive/zen-cash/directions/slot02-zends-variant.md`.
- Hardware follows the real device (the Euronet photo mockup in Figma); never add parts a machine
  doesn't have (speaker grille, receipt slot, lens). Readability may win over a real proportion
  only where the author says (the wide note slot with the 50 · 50 · 100 fan).
- The off-focus device in a close-up gets a soft depth-of-field blur (~0.005 W, ≤ 8 px) with haze,
  ramped with the camera; close-ups centre the object with equal margins (measured ≤ 1 px).
- A carried or tilted phone gets the frame's soft shadow on what's behind it and a thin #222 side
  face; never a drawn/hatched shadow.
- Screen fidelity is checked against Figma at DPR 2: type family and weight per element (Inter in
  Figma → Geist SemiBold stand-in; Nunito for ZEN app/web), rows' icon/text alignment, rounded
  boxes keep every corner at every moment of a change (animate a clip with a fixed radius), timer
  rings and spinners as clean stroke arcs with one stroke weight and diameter.
- Product delights follow one grammar per object: a subtle reaction on an intermediate step
  (blink, 2–3° lean, ≤ 450 ms) and one hop of joy on success; never two hops for the same thing.
- People/role markers: real ZenDS person or place illustrations in a ringed medallion (coin roll
  in, figure pops up and blinks, ducks and rolls out), one per side, never two on screen at once.
- An ending that "uses up" an object must say so at once (a stamp from the UI it came from, then
  confetti of its own artwork) and return to frame 0 quickly (≈ 250 ms hold, ≈ 1.25 s home).
- QA traps: seek with playback frozen (frames come out late otherwise); `kfhash.mjs` hashes in the
  page; kill every headless Chrome and stray `astro check` when an agent finishes.
