# Visuals playbook — case-study visuals, cover cards, motion

What we learned building Twisto (2026-11-19 → 21): the process that worked, the look and
motion the author approved, the directions he rejected and why, and the technical traps.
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
4. **Use Fable 5.2 for creative direction** when ideas run thin or the author asks
   ("how would Apple do it?"). Give it the references (apple.com, Teenage Engineering,
   1X, Stream, jakubantalik.com) and the craft skills; ask for bold, stylish, tasteful.
5. **Put it on the page and say so — no screenshot rounds first.** The author audits in
   his browser. After approval: tests at 320/390/768/1024/1440 × light/dark, a fresh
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

## 5. Home cover card recipe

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
- **Phones get their own composition**, not a magnified desktop one: one page at a time, each
  rising over the last; marks on one page; a tall plate never shows an empty frame (put the rest
  of the page under a short live top).

## 7. Checklist for the next project

1. Inventory the real assets (old site, work folder, Figma) → the author picks per slot.
2. Plates: brand hue tint, light + dark, evenly lit, hue visible in dark.
3. Per slot: 3 directions behind a switch (one bold, one medium-native) → the author
   picks/mixes → exact refinements.
4. Motion: continuous, in-place changes, clean loop seam, small clean shapes, crop
   slivers away, spotlight only product value.
5. Cover: the four-beat long take (§5) adapted to the project's media.
6. No borders, no captions, glass from tokens, controls readable in both themes.
7. After approval: widths × themes, fresh reviewer, build, `check:urls`, decision logged,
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
