# Motion concepts for the case-study visuals

Date: 2026-11-20. Creative/motion direction pass. Status: **proposal** — nothing here is
approved and no code was changed.

## 0. Contract and evidence

- **Deliverable:** a motion language for the portfolio, 2–3 concepts per Twisto slot,
  1–2 headline concepts for Docplanner Payments, Docplanner Websites and Schneider
  Electric, each with beats, tech, weight, fallback, risk and effort.
- **Constraints:** static Astro on Apache; content readable without JS; reduced-motion
  path; pause control for loops over 5 s; transform/opacity; real assets only; no new
  dependency without approval.
- **Non-goals:** ZEN.COM case studies (no assets yet), new copy, the home page.
- **Done when:** the author can pick one concept per slot from this file and a developer
  can build it from the numbers.
- **What I looked at:** CRAFT.md, REFERENCES.md, DESIGN.md, DECISIONS.md, BRIEF.md, the
  case-study template, `VideoPair.astro`, `TwistoBrand.astro`, all four case-study texts;
  all 30 guidebook pages; both Twisto ads frame by frame (contact strips at 1.2 fps); the
  twistuj.pl capture, its original source and layered PNGs; the 12 Framer collages for all
  four projects.
- **Reference sites, seen live:** headless screenshots (1440 px wide, tall windows) of
  apple.com/iphone-duo, linear.app, stripe.com, 1x.tech/neo, teenage.engineering,
  runway.com, daylightcomputer.com, notbor.ing, dallasbarnes.com/widgets,
  damianskotzke.com (Miro Spaces), designme.agency (Hint), grainient.supply,
  horizonx.so/explore and uberdesigner.ai/library. Findings in section 1.1; every
  concept names what it draws from.
- **Limits:** I judged existing motion from code and stills, not from a running page.
  The reference sites were also seen as stills, so anything I say about *their* motion
  is inferred; notbor.ing rendered mostly blank in the capture.
  Beat times inside the two ads are read from 1.2 fps strips (±0.4 s) and must be measured
  from the files before building. Weights are estimates.

Skills used as the rulebook: CRAFT.md numbers (primary), `animate` / `emil-design-eng`
(tool choice, never-ship list), `stageshow` (product scenes: one thing happens, every
motion has a cause, poster = payoff frame), `animation-performance` (composite-only),
`apple-design` (springs for anything touched, reduced motion = cross-fade).
DESIGN.md wins wherever a skill disagrees (for example the site's `--ease-out`).

---

## 1. Motion language for the portfolio

The principle: **the page is still, the work is alive.** Prose, headings and the facts
card never move. Motion lives only inside the plates, and each plate tells one cause-and-
effect story about the work shown in it.

| # | Rule | Numbers |
|---|---|---|
| 1 | **One hero move per slot.** Everything else is subordinate. | Secondary motion travels 50–70% as far and starts 100–200 ms later. Ambient motion stays under 5% of the hero's travel. |
| 2 | **Slots do not "reveal"; they wake.** A slot is a finished composition at first paint (its poster = the payoff frame, which is also the reduced-motion and no-JS state). Nothing fades or slides in. When the slot is 35% visible its contents start; the plate itself never moves. | Wake delay 150 ms after the threshold. No opacity-from-zero on anything that carries text (DESIGN.md). |
| 3 | **Easing by role.** | Entrances `--ease-out` (0.2, 0, 0, 1). On-plate moves `cubic-bezier(0.65, 0, 0.35, 1)`. Exits ease-in, 40–50% shorter than the entrance. Linear only for drift, scroll-linked progress and loop phase. |
| 4 | **Weight per class of object.** | Micro UI inside a scene (pills, toggles, checkmarks): 150–250 ms, overshoot ≤ 4%. Objects (a page, a card, a phone): 450–600 ms, spring damping ratio 0.8–0.85. Camera (a wall, a tilt, a push-in): 900–1400 ms or scroll-linked, damping 1.0, total rotation ≤ 16°, scale change ≤ 8%. Numerals: 900 ms roll, then a hold. Opacity and colour never bounce. |
| 5 | **Two kinds of loops only.** *Story loops* show one thing happening and hold on the result. *Ambient drifts* are slow enough to be read as stillness. | Story loop 8–16 s, payoff hold ≥ 1.2 s (text holds 0.3 s per word + 0.5 s), reset by a 400 ms cross-dissolve, never a rewind. Ambient drift period ≥ 120 s. Every loop over 5 s has the approved round play/pause in the plate's bottom-right corner. |
| 6 | **One live slot at a time.** The slot nearest the viewport centre plays; the others hold their last frame. Off-screen and hidden-tab slots pause. | IntersectionObserver thresholds 0.35 (play) / 0.15 (pause). Hand-over between slots 200 ms. |
| 7 | **Scroll belongs to the reader.** No pinning, no scroll-jacking, no snap. Scroll may drive a camera only. | CSS `animation-timeline: view()`, range `entry 0% → exit 100%`, transform only. Inner parallax: foreground 1.0, middle 0.5, background 0.2. |
| 8 | **The home morph is sacred.** While a preview morphs into slot 01, nothing inside it animates. | Morph 450 ms `--ease-out`; slot 01 wakes 150 ms after it ends (600 ms after navigation). The home tile and slot 01 share the same poster crop, so the morph is pure geometry. |
| 9 | **Reduced motion and no JS.** | Reduced motion: poster frame, no drift, no scroll-linked camera, videos paused with Play visible; state changes that explain something become 200 ms cross-fades. No JS: the same poster, native video controls. |
| 10 | **Budget.** | Per case study: ≤ 600 KB of visual weight before the first scroll, ≤ 4 MB in total, all below-the-fold media lazy. Hand-written JS ≤ 5 KB per slot, loaded with the slot. A library loads only on the slot that needs it, through a dynamic import on intersection. |

**Banned defaults for this project** (add to the list after every review): fade-and-
slide-up on scroll; count-up statistics with no hold; floating device mock-ups on blobs;
glow and lens effects; decorative particles; hover tilt on every card; two things moving
for attention at the same time; a browser-chrome frame around a screenshot; carousels
with dots; motion that resets by rewinding.

**Plates.** The approved recipe stays: brand hue mixed into the page colour, light from
one corner, static fine grain, one variant per theme. One optional refinement that would
serve every project: the corner light *breathes* (its `--k-glow` layer cross-fades with a
second, slightly shifted light layer; opacity only, 12 s period, ≤ 3% luminance change,
stops when the slot is not the live one). This gets the grainient.supply feeling without
a shader, and follows the Daylight rule: the light moves, the object rests. A real WebGL grain-gradient shader (about 3 KB, no dependency) is possible later
but is not needed for any recommended concept below.

### 1.1 What the live reference sites do (and what we take)

| Site | What is on the page | Principle taken |
|---|---|---|
| apple.com/iphone-duo | One object on a plain ground per section, one short statement above it ("Hello, hello.", "Take a closer look."). The hinge is shown so close that both halves run off the frame. Colour chips under the phone change the object in place. | The object is bigger than its frame. A change happens *to* the object, in place; nothing is swapped for a new picture. |
| linear.app | Fragments of the real interface that fade into the ground at their edges; in the whole first screen only one thing happens: a line being typed. Hairline "FIG 0.1" diagrams of stacked layers. | One live action per scene. Product UI cropped and faded, never boxed. Layers as an honest way to show how something is built. |
| stripe.com | Interface pieces hung from the edges of a tile and cut hard by it; a payment card standing upright, filling its tile; outcome figures as one row of thin numerals with two-line labels. | Hard crops. A card may be the hero if it is huge and cut. Numbers as typography, not as widgets. |
| 1x.tech/neo | The subject so close it becomes material: the knit fills the screen before you see the robot. | Start closer than is comfortable, then let the scroll reveal what it is. |
| teenage.engineering | One object, one light, a long shadow on a dark floor; the words sit inside the shadow. | Light is the composition. The object does not move; it is lit. |
| daylightcomputer.com | The product lies at an angle and runs off the frame; leaf shadows drift over it. | **The light moves, the object rests.** Ambient life comes from light, not from wobbling the product. |
| runway.com | The work is the hero at full width; a thin line between three labels fills as each film plays, so progress is also navigation. | Sequential playback with a visible hand-over instead of films competing. |
| dallasbarnes.com/widgets | Wide plates; widgets enlarged until the plate cuts them; pairs of phones on one plate split into two tinted halves. | A pair shares one plate and one baseline. Scale the work up until the plate crops it. |
| damianskotzke.com | Real interface on very large soft-grey plates with a generous inset; one cursor and one open state per plate; grey bars where the story is not. | One state per plate; real words only where the story is. |
| designme.agency (Hint) | Outcome numbers as three cards under the title; the brand shown full-bleed in its own colour; a moodboard as a wall of tiles in rows. | The brand's own colour as the ground. A wall of many is fine when it is clearly one body of work. |
| grainient.supply | Gradients as a horizon of light with a single flare, on near-black, not as blobs. | Plate light as a horizon or a corner source, never a blob behind an object. |
| horizonx.so, uberdesigner.ai | Card previews that are small live scenes: one object centred in atmosphere, or a dense bento of widgets. | Useful as a warning as much as a model: the single-object scenes are strong, the widget bentos all look alike. |

Two rules follow for every concept below: **scale the work until the plate crops it**, and
**move the light or the camera before moving the object**.

---

## 2. Twisto

Real material found (beyond what is already in `src/assets`):

| Asset | Where | Use |
|---|---|---|
| The original twistuj.pl landing: `index.html`, CSS, JS and layered transparent PNGs (prize tiles, tilted phone renders `easy_split` / `most_efective` / `next_level` / `pay_any_invoice`, `landing-card`, `cards-desktop`, `twisto-card-yellow.svg` as a 43 KB vector) | `My stuff/Work/Twisto/twistuj.pl/` | Slot 01. The site can be run locally and re-captured at any width and pixel density. |
| Full-page capture, 2880 × 7167 | `Work/Twisto/twistuj-screen.png` | Slot 01 text regions |
| Brand wave and blob SVG paths, the small geometric marks (quarter circle, "pac-man", leaf outline, crosshair coin) | `Work/Twisto/*.svg`, inside the landing | Secondary motion vocabulary: these are the brand's own shapes, already animated in both ads |
| 30 guidebook pages (18 imported so far) | `Work/Twisto/guidebook/` | Slot 03 |
| 223 partner e-shop logos | `Work/Twisto/eshops-page/logos/` | Possible, needs the author's call on showing third-party logos |

Two cautions: the landing uses the commercial Calibre typeface, so text regions should be
shipped as images rendered from the original, not as live HTML with the font. And
guidebook page 30 carries names, phone numbers and e-mail addresses; it stays out.

### Slot 01 — the opening visual

> **Updated the same day:** after the author's answers and his own static sketch, the
> slot 01 direction is refined in section 8 ("Twisto slot 01 — build spec"). The three
> concepts below are kept as the exploration record; 01-B's flip and 01-A's five layers
> are corrected there to what the assets really allow.

Chapter 1 is about launching BNPL in Poland and the author doing "everything digital":
the website, social and ads, on Django. The strongest real artefact for that is
twistuj.pl, which the author designed and built, and whose source still exists.

#### 01-A · "Twistuj, taken apart" — recommended (bold)

- **Idea:** the real twistuj.pl hero hangs in the plate as separate layers seen from the
  side, like sheets of glass, and the reader's scroll closes them into the finished page.
- **Why it fits:** the chapter says the author did design *and* development. Layers
  closing into a page is that sentence as a picture: the parts a developer handles
  becoming the thing a visitor sees. It also gives Twisto a family look: slot 01 leans
  the same way as the brand wall in slot 03, so the case study opens and closes on the
  same gesture.
- **Draws from:** Linear's layer diagrams (how a thing is built, shown as stacked
  planes); Apple's hinge shot (the object larger than its frame); 1X (start too close,
  then reveal). Nothing is taken from their layouts.
- **Composition:** plate 16:9. Five real layers cut from the original source, back to
  front: the purple ground with its wave edge; the yellow shape and green ring; the four
  prize tiles; the headline and button; the small brand marks. At entry they are 7cqi
  apart in depth, turned rotateY −28°, rotateX 8°, scaled so the stack runs off the
  right and bottom edges. The page is rendered 1040 px wide (81% of the plate) when closed.
- **Beats:**
  1. *Arrive (0–600 ms):* morph from the home tile, nothing moves inside. The home tile
     shows the same open stack, so the morph is pure geometry.
  2. *Close (scroll-linked, hero move, view range 15% → 55%):* the gaps close from 7cqi
     to 0 and the camera turns to face the page (−28° → 0°, 8° → 0°). The back layer
     arrives first and the marks last, each layer's range offset by 4% of the scroll.
     Shadows between layers fade with the gap (opacity only).
  3. *Settle (once, time-based, when the stack closes):* the prize tiles press in
     together, scale 1.03 → 1, 450 ms, damping 0.85. The headline never moves on its own.
  4. *Travel (scroll-linked, 55% → 100%):* the finished page slides up 320 px to show
     the start of the feature section with the tilted phone, at half the reader's speed.
  5. *Ambient:* the wave edge breathes ±4 px over 2.6 s once the page is closed; a soft
     band of light crosses the stack once while it is open (opacity ≤ 0.12).
- **Interaction:** scroll only. Scrolling back up opens the stack again.
- **Tech:** CSS 3D and scroll-driven animation (`view()`); one small WAAPI call for
  beat 3 (about 1 KB of JS). No dependency. Where scroll timelines are missing, the page
  is shown closed.
- **Weight:** five layers ≈ 260 KB, the feature-section slice ≈ 150 KB, poster ≈ 60 KB.
  About 0.5 MB; only the poster loads eagerly.
- **Reduced motion / no JS:** the closed page, front-on (the home tile then shows the
  closed page too; the morph is already off with reduced motion). This is the one slot
  whose first frame is not its payoff frame, because the scroll is what completes it.
- **Phone (390 px):** its own composition: plate 4:5, the original *mobile* hero captured
  from the source, three layers instead of five, 10cqi apart, turn −22°.
- **Risk:** "exploded layers" is also a well-worn Dribbble picture. What keeps it out of
  that territory: the layers are the real ones, there are no outlines, labels or grid
  floor, and it resolves into a flat, readable page instead of staying a diagram. Type
  on the closed page must stay above 11 px on screen.
- **Assets needed from the author:** none; the layers come from the original source.
  To confirm: that the prize product photos (iPhone, Apple Watch, Tesla) may be shown again.
- **Effort:** M–L.

#### 01-B · "The card, close" (medium-native: 3D and the pointer)

- **Idea:** the real #Twistuj card so close that the hashtag fills the plate and the card
  runs off three edges; it turns from edge-on to face-on as it scrolls in, and a band of
  light travels over it.
- **Why it fits:** the card is the most recognisable Twisto object and its vector
  artwork exists. At this scale it reads as a product photograph, not a mock-up.
- **Draws from:** Stripe's upright card that fills its tile; 1X's too-close framing;
  Daylight and Teenage Engineering for "the light moves, the object rests".
- **Beats:** edge-on at entry (rotateY 78°, a thin yellow line); scroll-linked turn to
  −14° at the plate's centre and −6° at exit, damping 1.0. One band of light crosses the
  face per pass (opacity ≤ 0.18, tied to the angle, not to time). With a fine pointer
  the *light* follows the pointer; the card itself answers by only ±3° (spring, response
  0.4 s, damping 0.85). Nothing loops.
- **Interaction:** scroll, plus the pointer on desktop.
- **Tech:** CSS 3D on the SVG (face, six stacked layers for the edge, a light layer),
  about 2 KB of pointer JS. No dependency. three.js (≈ 150 KB gzipped) would buy an
  embossed chip and true reflections; not worth it for one object.
- **Weight:** ≈ 60 KB.
- **Reduced motion / no JS:** the card at −10°, still.
- **Risk:** one step from the "floating card on a gradient" the author rejected. It
  survives only as a hard crop with nothing around it. A story risk too: the card's
  design may be Prague's work rather than the author's.
- **Assets needed:** confirmation of who designed the card. The dark variant exists only
  as a raster and there is no back face, so no flip unless the author supplies both.
- **Effort:** M.

#### 01-C · "The page, travelling" (safe)

- **Idea:** the finished twistuj.pl page as a tall object inside the plate; the reader's
  scroll moves down it, and the feature list changes the phone once as it passes.
- **Why it fits:** the same artefact as 01-A without the 3D opening; calmer and quicker
  to build.
- **Draws from:** Teenage Engineering's product pages (the scroll is the camera moving
  across one tall object); Dallas Barnes (the work scaled until the plate crops it).
- **Beats:** after the morph, the four prize tiles set down in reading order (scale
  0.94 → 1, 520 ms, damping 0.8, 70 ms stagger). Scroll-linked: the page moves up 520 px
  across the slot's view range; brand marks at 1.0 of that travel, the page at 0.5, the
  purple ground at 0.2. Once, when the feature block reaches the plate's centre: the
  active row changes and the phone render swaps to its real counterpart (out 240 ms, in
  480 ms), three rows, 2.4 s each, then it stops.
- **Interaction:** scroll only.
- **Tech:** CSS scroll-driven animation and about 2 KB of WAAPI. No dependency. ≈ 0.6 MB lazy.
- **Reduced motion / no JS:** the hero with the prize tiles in place.
- **Risk:** rendered small with air around it, it is a screenshot in a card. It must run
  off the bottom of the plate, with no browser frame.
- **Effort:** M.

### Slot 02 — the two motion ads

What is in the files: the Apple Watch ad is a 4 s loop, 696 × 872 (white ground, the
watch on a yellow shape with glitch lines for about 2.4 s, then a wipe to the green
#Twistuj hashtag). The Szopi.pl ad is 10 s, 1184 × 662 (live action with two titles,
"Co zapewnia jej Szopi.pl" and "Wygodnie?", for about 6.6 s, then the Twisto logo builds
and holds on white).

The weakness of the current pair is not the plates. It is that two loops of different
length run side by side, so there are always two things competing, and the two media
sit at different sizes inside equal squares.

#### 02-A · "Duet" — recommended (safe to build, large effect)

- **Idea:** the two ads share one stage and take turns; whichever is not playing rests
  on its end frame, which in both cases is a brand lock-up.
- **Why it fits:** one hero at a time (rule 1), and each ad's ending (#Twistuj, the
  Twisto logo) becomes a quiet poster while the other plays. The viewer always knows
  where to look.
- **Draws from:** Runway (films play in turn and the hand-over is visible); Dallas Barnes
  (a pair on one baseline); apple.com for the play/pause control already approved.
- **Composition:** from 900 px the two plates share a row with columns in the media's own
  proportion, 2.22fr : 1fr, so both films have the **same height** and share a baseline,
  like two frames on one strip. Inset stays one value on both. Below 600 px they stack as
  today.
- **Beats (one cycle ≈ 19.5 s):**
  1. Szopi plays 0 → 10 s and stops on the logo.
  2. Hold 600 ms. Hand-over, 600 ms on-plate ease: the Szopi plate's corner light drops
     from `--k-glow` 24% to 14%, the watch plate's rises from 14% to 24% (two stacked
     light layers, opacity only).
  3. The watch ad plays twice (8 s) and stops on #Twistuj.
  4. Hold 600 ms, hand back.
- **Interaction:** hovering or focusing a plate gives it the stage at once (200 ms
  hand-over). The approved round button stays on each plate; pausing either pauses the
  duet. On touch, the plate nearest the viewport centre has the stage.
- **Tech:** about 40 lines added to `VideoPair.astro`'s script (`ended` events instead of
  the `loop` attribute, two light layers). No dependency.
- **Weight:** unchanged, ≈ 1.1 MB AV1 (1.4 MB H.264), lazy.
- **Reduced motion / no JS:** both paused on their posters with Play visible; without JS
  the native controls and `loop` remain.
- **Risk:** the hand-over must not be theatrical: no dimming of the resting film itself,
  only the light behind it. The 4:5 plate becomes narrow at 900–1100 px; check that the
  watch ad stays at least 280 px wide, otherwise keep equal columns until 1100 px.
- **Effort:** S.

#### 02-B · "Lit by the film" (medium-native: the plate reacts to the picture)

- **Idea:** each plate's light takes its colour from what is on screen: watch-yellow,
  then #Twistuj green; banana yellow, fridge blue, then white for the logo.
- **Why it fits:** it turns the approved grainy plate into something only this medium can
  do, and makes the ads feel projected rather than pasted. It layers on top of "Duet".
- **Draws from:** grainient.supply (light as a grainy horizon, not a blob); Daylight (the
  light changes, the object does not); Stripe's colour ribbons behind product pieces.
- **Beats:** the colour follows the film's own cuts, each change 600 ms on-plate ease,
  starting 80 ms before the cut so the light leads the picture.
- **Interaction:** none.
- **Tech:** no live sampling. A build script reads the dominant colour at each cut (three
  per film) into `visuals.ts`; the plate carries three pre-tinted light layers and WAAPI
  cross-fades their opacity in step with `video.currentTime`. Composite-only, about 1.5 KB
  of JS. No dependency.
- **Weight:** + 0.
- **Reduced motion:** the plate keeps the approved static tint.
- **Risk:** saturation. Keep the mix at the current `--k-glow` (24% light, 34% dark);
  beyond that it becomes a TV-backlight effect. The colours must be the brand's own
  values from the guidebook, snapped from the samples, not raw video colours.
- **Effort:** S–M.

#### 02-C · "Keyframes" (bold: show the motion design itself)

- **Idea:** under each film a hairline strip of its real frames with a playhead; moving
  the pointer along the plate scrubs the ad frame by frame.
- **Why it fits:** the scope lists Motion Design. Scrubbing lets a design-literate
  visitor see the spacing and overshoot in the watch spin, which is the actual craft.
- **Draws from:** Apple's "Take a closer look" (the visitor handles the object); Teenage
  Engineering's panel-label typography for the strip.
- **Beats:** at rest the film plays and a 2 px playhead travels the strip linearly. On
  pointer entry the film hands control to the pointer within 120 ms; on leave it resumes
  from that frame.
- **Interaction:** pointer scrub on desktop, drag on touch; arrow keys step one frame.
- **Tech:** vanilla JS, about 3 KB. The films must be re-encoded with every frame a
  keyframe so scrubbing is instant: the watch ad grows to about 0.9 MB, the Szopi ad to
  about 3 MB, so only the watch ad should get this treatment.
- **Reduced motion:** the strip becomes eight stills the visitor steps through.
- **Risk:** it adds interface to a slot the author wants minimal, and a filmstrip can
  read as a video-editor screenshot. Only worth it if the strip is nearly invisible at
  rest (frames at 35% opacity, 28 px tall).
- **Effort:** M.

### Slot 03 — the brand book

The approved "Lean" wall is right and should stay as the resting state. What it lacks is
a beginning: the wall is already everywhere when it appears, so the visitor never sees
that this is *one book*.

#### 03-A · "Dealt from the cover" — recommended (bold, built on Lean)

- **Idea:** the slot opens on the cover alone, lying in the wall's own plane; the other
  pages are dealt out from behind it into their places, and the result is the Lean wall.
- **Why it fits:** chapter 3 says "I created Twisto's official brand book". One cover
  becoming a whole wall is that sentence as a picture: one document, then the system it
  holds. The cover ("Ahoj, poznajmy się!", the green basket) is also the most
  characteristic page.
- **Draws from:** the Hint case study's wall of tiles (many pieces read as one body of
  work); Apple (one object first, then the story); 1X (start closer than is comfortable).
- **Why it is not the rejected "zoomed page on top":** the cover is never above other
  pages. It sits in its own slot of the wall, in the same perspective, and the rest of
  the wall is empty plate until the pages arrive.
- **Beats (time-based, once, when the slot is 35% visible; 1.9 s in total):**
  1. *Poster state:* the plate with its light, and the cover in the middle row, second
     column, at scale 1.9, leaning with the wall (rotateY −26°).
  2. *0–900 ms, hero move:* the cover settles into its slot, scale 1.9 → 1, on-plate ease.
  3. *120–1500 ms, secondary:* the other pages travel from the cover's position to their
     slots, nearest ring first, in page order within a ring. Each 520 ms, spring damping
     0.85, 28 ms stagger, starting at scale 0.9 from behind the cover (no opacity-from-zero:
     they are hidden by the cover until they leave it).
  4. *1400–2600 ms:* the rows' drift ramps from 0 to full speed (WAAPI `playbackRate`
     0 → 1 over 1.2 s), so the wall never jerks into motion.
  5. *Throughout:* the approved scroll-linked straightening, 26° → 10°, unchanged.
- **Interaction:** scroll (the lean), plus the approved pause button. Optional, desktop
  only: hovering a page slows the drift to a stop over 600 ms and lifts that page 2cqi
  toward the viewer in place (250 ms); leaving restores the drift over 900 ms.
- **Tech:** WAAPI on the existing markup: each page animates from a transform computed
  from the cover's slot. About 2.5 KB of JS. No dependency. Only pages inside the plate at
  the end state are dealt (about 24); the rest of each belt is already in place off-plate.
- **Weight:** as today plus nothing if the same 18 pages are used: ≈ 0.7–1.0 MB of lazy
  images at 480 w (Astro's AVIF/WebP output should bring this down to about 0.5 MB).
- **Reduced motion / no JS:** the finished wall, still, as today.
- **Risk:** if the deal is too fast or too bouncy it becomes a card trick. No rotation on
  individual pages, no overshoot above 3%, and it never replays on re-entry. On a phone
  the plate is square and holds fewer pages: deal about 10, cover scale 1.6.
- **Assets needed:** none. Worth adding from the unused pages: 08, 10, 20, 23, 24 (clean
  typographic pages that make the wall less repetitive). Leave out 30 (contact details).
- **Effort:** M.

#### 03-B · "A wall with mass" (medium-native: the reader's scroll is the force)

- **Idea:** the drift picks up the reader's scroll speed and coasts back to rest, so the
  wall feels like a physical thing the visitor brushes past.
- **Why it fits:** it makes the liked wall respond to the one input every visitor
  already gives, with no new interface.
- **Draws from:** Not Boring and Teenage Engineering (objects with weight that answer the
  hand); Apple's fluid-interface rule that motion carries the user's own velocity.
- **Beats:** drift rate = 1 + (scroll velocity ÷ 600 px/s), capped at 4×, and it follows
  the direction of the scroll; when scrolling stops the rate returns to 1 over 1.2 s with
  damping 1.0. Alternate rows respond at 0.6 of the hero row's rate.
- **Interaction:** scroll.
- **Tech:** one passive scroll listener that sets `playbackRate` on the belt animations
  (about 1 KB); the animations stay on the compositor. No dependency.
- **Reduced motion:** off.
- **Risk:** above 4× it reads as a slot machine and can be uncomfortable; with several
  rows reversing at once it may look busy. Needs a real-device check on a phone.
- **Effort:** S. It combines with 03-A.

#### 03-C · "Lean, tuned" (safe)

- **Idea:** keep the wall exactly as approved and add depth and focus inside it.
- **Draws from:** Teenage Engineering and Daylight: depth from light falling off, not
  from blur or extra movement.
- **Beats:** atmospheric depth: pages on the receding side take a plate-coloured veil
  rising to 18% at the far edge (one gradient overlay on the stage, no blur), which gives
  a sense of distance and quiets the busy right side. The hover behaviour from 03-A.
  Nothing else changes.
- **Tech:** CSS only, plus 1 KB for the hover. **Effort:** S.
- **Risk:** low; also the smallest gain.

---

## 3. Docplanner Payments

**Available now:** three flattened Framer collages (1840 × 1000) showing the doctors'
Payments Area (transaction table with Pending / Refunded / Succeeded / Failed pills, the
Overview), the "Create payment request" and "Share your payment request" dialogs, the
"Activate Payments" onboarding, and the patient wallet (Payments, add card, the request
"Dr. Anna Maria Król has requested 200,00 PLN", "Your payment was successful").
They are cropped and baked onto a mint ground, so they are a reference, not source.

#### DP-1 · "One request, both sides" — headline, slot 01 (and it frames slot 02)

- **Idea:** one payment travels across the plate: the doctor creates a request on the
  desktop, it arrives on the patient's phone, the patient pays with a saved card, and the
  status pill in the doctor's table turns from Pending to Succeeded.
- **Why it fits:** the whole case study is "an end-to-end flow that served both patient
  convenience and doctor efficiency". This is the only picture that shows both sides and
  the link between them, and every motion in it has a cause.
- **Draws from:** Linear (one live action, interface fading off the edges); Stripe (a
  phone and a window cut by the tile, telling one event); Damian Skotzke (one state per
  plate, real words only where the story is).
- **Composition:** plate 16:9, Docplanner green tint. The Payments Area window fills the
  left 70% and runs off the left and bottom edges; the phone stands at the right,
  overlapping the window's margin, not its table. Quiet greys with real words only on the
  one request being followed (stageshow's restraint rule): about six real strings.
- **Beats (story loop ≈ 13 s):**
  1. 0–0.6 s: "Request payment" is pressed (scale 0.96, 120 ms). The dialog opens from the
     button, 300 ms.
  2. 0.6–2.6 s: the amount is filled and "Send request" pressed; the dialog closes in
     180 ms and a new row lands at the top of the table with a Pending pill, pushing the
     others down 44 px (480 ms, damping 0.85).
  3. 2.6–4.4 s, hero move: a notification arrives on the phone 150 ms after the row lands,
     and opens into the request screen (the card expands as one object, 520 ms).
  4. 4.4–7.0 s: "Pay with Card •••• 9987" is pressed; the success screen replaces it and
     the checkmark draws in 400 ms. Hold 1.2 s.
  5. 7.0–8.2 s, payoff: on the desktop the pill cross-fades Pending → Succeeded (200 ms,
     colour only), then holds.
  6. 8.2–12.6 s: hold on the payoff (both sides resolved). 400 ms dissolve to the start.
- **Interaction:** none; the corner pause button.
- **Tech:** live DOM, CSS and WAAPI with a small timeline helper (about 4 KB), so it is
  sharp at any density and follows the light and dark theme. No dependency. If the
  timeline grows past about 15 steps, GSAP (≈ 27 KB gzipped, loaded only on this slot)
  is the tool to ask for. Alternative: render it once with Remotion to video (≈ 500 KB per
  theme); simpler to ship, but soft on high-density screens and not theme-aware.
- **Weight:** ≈ 80–120 KB (markup, styles, two avatars).
- **Reduced motion / no JS:** the payoff frame: the Succeeded row and the phone's success
  screen.
- **Phone (390 px):** two stacked scenes, the phone first, the desktop table cropped to
  the one row and its neighbours.
- **Risk:** too much real text makes it look generated, too little makes it a wireframe.
  A hand-drawn phone or window frame would cheapen it; the frames must be exact. Product
  names, labels and amounts must come from the real designs, not be written for the scene.
- **Assets needed from the author:** Figma frames (or exports at 2×) of the request
  dialog, the transactions table, the patient request screen and the success screen;
  confirmation that the demo names and amounts in the designs can be shown; the exact
  status-pill colours.
- **Effort:** L.

#### DP-2 · "The result, set in type" — slot 03

- **Idea:** the outcome paragraph as a typographic plate: €2.8M TPV, more than €1M yearly
  revenue, 16% quarter on quarter, 6 countries; each figure rolls into place once and then
  stays.
- **Why it fits:** chapter 3 has no screen to show; its content *is* the numbers. Large,
  calm numerals on the brand plate are honest and match the site's restraint.
- **Draws from:** Stripe's row of thin outcome numerals with two-line labels; the Hint
  case study's outcome cards.
- **Beats (once, 2.4 s, no loop):** the four figures roll digit by digit, 900 ms each,
  120 ms stagger, digits staggered one frame; labels are in place from the start and never
  move. Then it is a still image.
- **Tech:** CSS only (digit columns translated on the compositor, tabular figures).
  ≈ 5 KB. **Reduced motion:** the final figures. **Effort:** S.
- **Risk:** this is the "count-up stats" cliché unless the typography is exceptional and
  it plays exactly once. A chart of quarterly growth would be stronger, but needs the real
  quarterly figures from the author; without them no chart, because the points would be
  invented. The names of the six countries would also need to come from the author.

---

## 4. Docplanner Websites

**Available now:** three collages on a blue ground: the HubSpot design manager with the
module `[lp-kit] 003 Header with text and image or video` (file tree of modules 001–010,
code, the editor fields, the live preview); landing pages for MioDottore Pro and
ZnanyLekarz; the corporate site, the careers page and the Doctoralia blog on mobile.

#### DW-1 · "Field to page" — headline, slot 02

- **Idea:** the HubSpot module editor on the left, the live page on the right: a content
  editor types a headline, flips "Show first button", and the page answers in real time.
- **Why it fits:** chapter 2 is exactly this: the kit brought to life inside HubSpot so
  local teams could build pages fast while the brand held. It shows the system doing its
  job, and it is the author's two skills (design system and code) in one frame.
- **Draws from:** Linear's single typed line as the one thing happening; Apple's colour
  chips (a control changes the object in place).
- **Beats (story loop ≈ 12 s):**
  1. 0–2.8 s, hero move: the "Header title" field is typed, and the page headline on the
     right follows 80 ms behind each character, re-wrapping as it grows.
  2. 2.8–4.6 s: "Show first button" is switched off (toggle 180 ms); the button on the
     page leaves in 200 ms and its neighbour closes the gap in 360 ms.
  3. 4.6–6.6 s: the image is swapped for the video variant (the module's real option);
     the page media cross-fades in 300 ms.
  4. 6.6–11.6 s: hold on the finished page. 400 ms dissolve.
- **Interaction:** none in the loop. Bolder variant: the visitor can really type into the
  field and watch the page change (the loop stops on first focus). That is the
  medium-native version, about + 2 KB.
- **Tech:** live DOM, CSS and WAAPI, about 4 KB. No dependency. ≈ 100 KB with one photo.
- **Reduced motion / no JS:** the finished editor and page side by side.
- **Risk:** HubSpot's interface is another company's product: draw its chrome in quiet
  greys and keep only the module name and field labels real. A code pane full of real
  code is noise; show it as a narrow strip running off the edge.
- **Assets needed:** the module's real field list and default content, one real page
  built with it (a URL is enough to capture), and the kit's type and colour tokens.
- **Effort:** M–L.

#### DW-2 · "One kit, thirteen markets" — slot 01

- **Idea:** one page structure stays perfectly still while its brand and language change:
  MioDottore, ZnanyLekarz, Doctoralia and the others, one after another.
- **Why it fits:** chapter 1's claim is scale with consistency: hundreds of sites in 13
  countries from one kit. Holding the layout fixed while only content changes proves it
  better than a grid of thumbnails would.
- **Draws from:** Apple's colour chips again (same object, new finish); Dallas Barnes's
  rows of the same phone in different themes.
- **Beats (story loop ≈ 14 s for five markets):** every 2.8 s the logo, headline, button
  label and photo change together, module by module from top to bottom, 60 ms stagger,
  each a 240 ms cross-fade with a 6 px shift; the grid, spacing and component shapes do
  not move at all. A small market label in the plate's corner changes with it.
- **Tech:** CSS only (stacked layers, opacity). ≈ 300–450 KB for five captures cut to the
  same crop. **Reduced motion:** one market, with the pause button doubling as "next".
- **Risk:** if the real pages do not share the same layout closely, the effect falls
  apart and turns into a slideshow, which is exactly the rejected pattern. It needs five
  pages that really used the same template.
- **Assets needed:** five live or archived landing pages built on the kit in different
  markets (URLs suffice), confirmed by the author as kit pages.
- **Effort:** M.

---

## 5. Schneider Electric

**Available now:** three collages on a pale green ground: the apc.com home page
("Don't forget to register your APC UPS!"), two flyers ("Airflow. Power distribution.
Cable management." and "2018: The Year of the Edge"), and a tri-fold brochure
("Healthcare Edge Solutions from APC by Schneider Electric") photographed at an angle.

#### SE-1 · "The fold" — headline (medium-native: paper as an object)

- **Idea:** the healthcare tri-fold as a real folded sheet that opens panel by panel as
  the slot scrolls into view: cover, then the inside spread.
- **Why it fits:** DTP is the one thing in this portfolio that existed as a physical
  object, and the copy names it ("various DTP assets that were key to the campaigns").
  Treating print as print gives this older, lower-key project its own distinct picture.
- **Draws from:** Apple's hinge shot on the iPhone Duo page (a fold shown close, running
  off the frame); Daylight (the object at an angle with light moving across it).
- **Beats (scroll-linked camera, no loop):** at entry the brochure is closed, seen 18°
  from the left. Between 20% and 60% of the view range the right panel opens 0 → 172°
  around its fold, then the left panel 150 ms later in scroll terms; a shading layer on
  each panel fades with its angle (opacity only) so the paper catches light. By the
  plate's centre it lies open at 6°, and stays.
- **Interaction:** scroll.
- **Tech:** CSS 3D and `view()` timelines; three panels, two faces each. No dependency,
  no JS. ≈ 250–350 KB for six panel images.
- **Reduced motion / no JS / no scroll timelines:** the brochure open at 6°.
- **Risk:** a fold without paper thickness and without shading looks like a 2012 CSS demo.
  It needs flat, sharp artwork; the angled photo in the archive cannot be used.
- **Assets needed:** the brochure's print PDF or flat exports of both sides. If it cannot
  be found, this concept is blocked; do not rebuild the artwork.
- **Effort:** M.

#### SE-2 · "One campaign, three formats" (safe)

- **Idea:** the "2018: The Year of the Edge" key visual held in place while its format
  changes around it: flyer, web banner, e-mail header.
- **Why it fits:** the chapter is about one small team delivering every format itself.
- **Draws from:** Stripe and Apple: shared elements that stay put while the frame around
  them changes.
- **Beats (story loop ≈ 10 s):** the rack image and the green pill stay as shared
  elements; the frame changes proportion in 600 ms (on-plate ease) and the text blocks
  cross-fade to the new layout 120 ms later; 2.4 s hold per format.
- **Tech:** CSS and WAAPI, ≈ 2 KB of JS, ≈ 300 KB. **Reduced motion:** the three formats
  side by side.
- **Risk:** only works if the three formats really exist for the same campaign.
- **Assets needed:** the flyer plus at least two other real formats of that campaign.
- **Effort:** M.

---

## 6. Dependencies and decisions needed

No recommended concept needs a new dependency. Everything above is CSS scroll-driven
animation, WAAPI and a few kilobytes of hand-written JS per slot.

| Would need approval | Only if | Cost | My view |
|---|---|---|---|
| GSAP | DP-1's timeline outgrows a hand-written helper | ≈ 27 KB gzipped, one slot | Decide during the DP-1 build |
| three.js | 01-B with real materials and reflections | ≈ 150 KB gzipped | Not worth it for one card |
| Remotion (build-time only) | DP-1 shipped as video instead of live DOM | no runtime cost; ≈ 0.5 MB per theme | Fallback plan only |
| WebGL plate shader | animated grain on every plate | ≈ 3 KB, no library | Later, if the breathing light is not enough |

Questions for the author:

1. Twisto slot 01: is twistuj.pl (design and build) the right opening artefact, and may
   the prize product photos be shown again? The home tile for Twisto would then show the
   open layer stack.
2. Who designed the Twisto card? That decides whether 01-B is honest.
3. Docplanner Payments: can Figma frames or 2× exports be supplied for DP-1, and are the
   demo names and amounts in them fine to show?
4. Schneider Electric: does the tri-fold's print file still exist?

---

## 7. Top picks

1. **Twisto 01 — "Launch day":** the landing page the author designed and coded, with
   the app and the two cards standing in front of it; the yellow card twists out from
   behind the phone and the page travels with the scroll. Build spec in section 8. M.
2. **Twisto 02 — "Duet":** the two ads at equal height taking turns, each resting on its
   brand end frame; optionally "Lit by the film" on top. S, no dependency.
3. **Twisto 03 — "Dealt from the cover":** the cover alone, then the pages dealt into the
   approved Lean wall. M, no dependency.
4. **Docplanner Payments — "One request, both sides":** one payment from the doctor's
   desktop to the patient's phone and back as a status change. L, needs Figma frames.
5. **Docplanner Websites — "Field to page"** and **Schneider Electric — "The fold":** the
   kit answering a content editor in real time; the tri-fold opening on scroll (blocked
   until the print file is found).

---

## 8. Twisto slot 01 — build spec (2026-11-20)

Written after the author's answers: twistuj.pl is his own design and front-end code and
should be shown proudly; the graphite and yellow cards and the first Polish version of
the app are what the team launched, shown as part of the launch story without claiming
the card's design. His static sketch (landing on the left, phone with both cards on the
right, pale lilac plate) is the starting point.

### 8.1 What the assets allow (checked)

| Fact | Consequence |
|---|---|
| The phone-and-cards composite is one flattened JPEG, 1280 × 1776, on white (`slot1/card-raw1.jpg`). The graphite card is in front, the phone in the middle, the yellow card behind. | Only one honest split exists: the **visible part of the yellow card** can become its own layer, because moving it left or down only hides more of it behind the phone. The graphite card cannot move: the screen beneath it does not exist. No flips, no separate phone. |
| The landing source still runs (`Work/Twisto/twistuj.pl/index.html`, fonts included). In it the hero is already built from separate parts: the purple ground with its wave, the text block, `prizes.png` (one image, 801 × 799: the four tiles, the yellow shape and the green ring together) and three small SVG marks. | The page can be re-rendered sharp at any size, and three real depth layers exist: page, prize group, marks. The prize tiles cannot be animated one by one (my earlier 01-A assumed they could). |
| The original page animated three things: the marks rotated continuously (`.rotate`), the prize group floated ±18 px (`@keyframes float`), and the feature list advanced every 8 s (`slider.js`). | Any of these may be restored without inventing motion. This spec uses the marks' rotation, tied to scroll. |
| "#Twistuj" is the campaign's verb. | The slot's one signature gesture is a twist. |

### 8.2 Recommended: "Launch day"

**One line:** the page he built fills the left of the plate and travels with the reader's
scroll; the product the team launched stands in front of it, and on arrival the yellow
card twists out from behind the phone.

**Why this over the sketch as a still:** the sketch already has the right two subjects.
What it lacks is a relationship between them and a reason to look twice. Here the page is
the ground (his work, the larger area, the thing that moves with the reader), the product
is the figure (still, in front, overlapping the page's edge), and one small event, the
twist, says the campaign's own word.

**Draws from:** Stripe (a phone and a window telling one story, pieces overlapping
rather than sitting side by side); Dallas Barnes (work scaled until it nearly fills the
plate, on a brand-tinted ground); Daylight and Teenage Engineering (the object rests, the
light passes over it); Apple (a change happens to the object in place).

#### Layers (back to front)

| # | Layer | Source and how it is produced | Output |
|---|---|---|---|
| 0 | Plate | The approved recipe, Twisto purple: `--hue: #4e0f89; --glow: #795cd3`, grain, light from the top-left corner. Light theme `--k-base 6% / --k-glow 24% / --k-deep 12%`; dark theme `10% / 34% / 20%` (the values of `VideoPair.astro`, not the heavier ones of the brand wall, because here the plate is visible). Radius `calc(var(--btn) / 2 + var(--btn-inset))`, as in slots 02 and 03. | CSS only |
| 1 | Page sheet | Re-render `twistuj.pl/index.html` in headless Chromium at a 1100 px viewport, device scale 2, full page, with the marks and the prize image hidden (`visibility: hidden`, so the real purple gradient is rendered beneath them) and all animations stopped. Crop from the top to the end of the "Ulubione funkcje w jednym miejscu" block (about 1350 CSS px). Fallback if the render misbehaves: crop the same region from the 2880 px FireShot capture. | AVIF + WebP at 1440 w and 720 w |
| 2 | Prize group | `static/img/prizes.png` as it is (transparent). Position and size read from the same render with `getBoundingClientRect`, stored as percentages of the sheet. | WebP with alpha, 800 w and 400 w |
| 3 | Marks ×3 | The three inline SVGs from the hero in `index.html` (red crosshair coin, yellow open circle, green "L" outline), copied as they are, positions read from the same render. | Inline SVG, about 1 KB |
| 4 | Yellow card | From `card-raw1.jpg`: everything inside the yellow card's rounded rectangle that is not covered by the phone, cut with a vector mask traced on the image (card about x 610–1230, y 35–1003, corner radius about 50; minus the phone outline). Mask inset 1.5 px to remove the white fringe. | WebP with alpha, 2× |
| 5 | Phone + graphite card | From `card-raw1.jpg`: the union of the phone outline (about x 275–1000, y 148–1582, radius about 110, side buttons included) and the graphite card (about x 50–670, y 772–1740, radius about 50, with its thumb notch left as part of the picture). Same 1.5 px inset. | WebP with alpha, 2× (1280 w source is enough: it is shown at most 461 px wide) |
| 6 | Light band | A CSS linear gradient (white at 0 → 14% → 0, 18° from vertical, one third of the card wide), masked with the graphite card's path as an SVG mask. No image. | CSS only |

Layers 4 and 5 each get `filter: drop-shadow(0 1cqi 3cqi rgb(30 20 60 / 0.14))`, set
once and never animated. The page sheet gets the brand wall's page shadow and
`border-radius: 1.1cqi 1.1cqi 0 0`, also the wall's value.

If the author can export the composite from Figma again as a 2× PNG with transparency,
or better as three separate objects, layers 4 and 5 become trivial and the graphite card
could move too. Not required for this spec.

#### Positions on the 16:9 plate

The plate is the container (`container-type: size`); 100cqi = plate width, the plate is
56.25cqi tall. At full width (1280 px) 1cqi = 12.8 px.

| Layer | Left | Top | Width | Notes |
|---|---|---|---|---|
| Page sheet | 7cqi | 6.5cqi | 56cqi (717 px) | Runs off the bottom edge. Visible window 49.75cqi tall; the sheet is about 69cqi tall. |
| Prize group, marks | inside the sheet, at their measured percentages | | | Children of the sheet, so they travel with it. |
| Product group (layers 4–6) | 56cqi | 3.2cqi | 36cqi (461 px), height 50cqi | Fully inside the plate, 3cqi clear at the bottom, 8cqi at the right. Its graphite card overlaps the sheet's right edge by about 7cqi. The pause button's corner (if one is ever added) stays free. |

Check after the first render: at a 1280 px plate the page headline must be at least
17 px on screen and the smallest paragraph at least 9.5 px. If not, re-render the page at
a 1000 px viewport (verify the desktop layout still holds below its 1080 px breakpoint).

#### Positions on a phone (plate 4:5 below 600 px; 100cqi wide, 125cqi tall)

A different composition, not a crop. Page sheet: re-rendered from the source at a 390 px
viewport, device scale 3 (the original mobile layout), left 6cqi, top 6cqi, width 78cqi,
running off the bottom. Product group: width 50cqi (height 69.4cqi), right 5cqi, bottom
5cqi, so the top 44cqi of the page (logo, headline, prize group) stays clear above it.
Key poses pushed further, per CRAFT.md: page travel 12cqi, twist start angle −10°.

#### Beats

| # | When | What | Values |
|---|---|---|---|
| 0 | First paint | Everything in its final place, except (with JS, motion allowed) the yellow card, which starts hidden behind the phone. | Yellow card: `translate(-20%, 7%) rotate(-8deg)` in its own box, pivot at its bottom-left corner. The builder must confirm on screen that it is fully hidden in this pose. |
| 1 | Navigation from home | The tile morphs into the plate. Nothing inside moves. | 450 ms, `--ease-out` |
| 2 | **The twist** (hero, once): when the slot is 35% visible, and not sooner than 600 ms after navigation | The yellow card slides and turns out from behind the phone into its place. | 900 ms, `--ease-out` (0.2, 0, 0, 1), **no overshoot**: any overshoot would expose the cut edge. Transform only. |
| 3 | 250 ms after beat 2 ends | The light band crosses the graphite card once, from its lower left to its upper right. | 1100 ms, on-plate ease `cubic-bezier(0.65, 0, 0.35, 1)`, peak opacity 0.14 (light theme) / 0.10 (dark). Transform only. |
| 4 | **Travel** (camera, scroll-linked) | The page sheet moves up; the prize group and the marks move a little more than the sheet, the product group a little, so the page slides behind the product. | `animation-timeline: view()`. Sheet: `translateY(0 → -18cqi)` over `cover 25% → cover 85%`, linear. Prize group: an extra `-1.2cqi` over the same range. Product group: `translateY(1.5cqi → -1.5cqi)` over `cover 0% → cover 100%`. |
| 5 | **Marks twist** (ambient, scroll-linked) | The three marks turn with the scroll, as they turned on the original page, each at its own rate. | `rotate(0 → 140deg)`, `0 → -90deg`, `0 → 200deg` over `cover 0% → cover 100%`, linear. |

The slot sits near the top of the page, so at load it is already at roughly `cover 17%`;
that is why the travel starts at 25%: the first frame is always the page's hero.

#### Interaction

- **Scroll:** beats 4 and 5, fully reversible, never pinned.
- **Hover (fine pointer only):** over the product group, the light band may cross once
  more, at most once every 2.4 s. Nothing else responds to hover; touch is identical to
  desktop minus this.
- **Loops:** none. Every motion is either a single event or tied to the reader's scroll,
  so WCAG 2.2.2 does not require a pause control and the slot has no button. (If the
  original continuous rotation or the 8 s feature rotation is ever restored here, add
  the approved round control in the bottom-right corner and its `is-paused` state.)

#### States

- **Reduced motion:** the final composition. Yellow card in place, no light band, no
  travel, marks at rest. Wrap beats 2–5 in `prefers-reduced-motion: no-preference`.
- **No JS:** the same final composition. The yellow card's hidden start pose is applied
  only under a `js` class set before first paint, so there is never a flash. Beats 4
  and 5 are pure CSS and still run without JS where scroll timelines exist.
- **No scroll timelines:** the sheet rests on the page's hero; the twist still plays.
- **Light and dark:** same layers. In dark theme the white page and the white phone
  screen sit on the dark violet-tinted plate, as the white ads do in slot 02; lower the
  drop shadows' opacity to 0.35 black, since tinted shadows vanish on dark.
- **Accessibility:** the figure keeps `view-transition-name: project-twisto`. All layers
  are `aria-hidden`; one visually hidden caption describes the picture: "The twistuj.pl
  landing page, with the Twisto app's overview screen on a phone and the graphite and
  yellow Twisto cards in front of it."

#### Tech and weight

- Astro component `TwistoLaunch.astro`, registered in `src/data/visuals.ts` as a new
  visual type for `twisto[0]`. CSS for layout, scroll-driven beats and the light band;
  about 25 lines of JS (one IntersectionObserver, two class changes). No dependency.
- Estimated transfer on a 2× screen: page sheet 150–220 KB (AVIF), prize group 60 KB,
  product layers 70 + 25 KB, marks 1 KB: **about 0.3–0.4 MB**; on a 1× screen about
  0.15 MB. The page sheet is the slot's largest image and is near the first viewport:
  load it eagerly at 720 w with `fetchpriority="high"`, everything else lazy.
- Self-check to leave in the repo: a small script that renders the slot at 1440, 768 and
  390 px in both themes with the yellow card at its start pose and fails if any pixel of
  layer 4 lies outside layer 5's silhouette.

#### What could make it look cheap

1. A white fringe around the phone and cards on the dark plate. The mask inset and a
   check at 300% zoom in dark theme are mandatory.
2. JPEG blocking in the composite when shown at 2×. If it shows, ask the author for a
   PNG export rather than sharpening.
3. The page shown too small, or with a browser frame, or with air beneath it. It must
   run off the bottom edge.
4. The twist with bounce, or replayed on every re-entry. Once, no overshoot.
5. The light band too bright or too slow: it then reads as a "shine" effect. If in doubt,
   remove it; the slot works without it.
6. The marks spinning fast. 200° over the whole pass is the ceiling.
7. Both subjects the same visual weight. The page is the ground and stays 20% wider than
   the product; do not enlarge the phone to match it.

#### Build effort and order

M. Order: (1) render and crop the page, cut the two product layers, check both themes as
a still; show the author that still first. (2) Scroll travel. (3) The twist. (4) Light
band and marks. (5) Phone layout. (6) Screenshots at 390, 768 and 1440 px in both themes
for the fresh-context reviewer.

#### For the home-page cover (next task)

Use the same layers and the same crop logic so the morph stays pure geometry: the tile
shows the product group and the page's hero. The twist can then be the tile's hover or
in-view gesture (card tucked in at rest, twisting out on hover), with slot 01 opening on
the finished pose. To be specified separately.

### 8.3 Alternative: "Launch day, leaning"

**One line:** the same two subjects, but the page stands behind the product as a wall
leaning away to the right, like the brand wall in slot 03, with its three real layers
slightly apart; the scroll straightens it and closes the layers.

- **Why consider it:** Twisto would open and close on the same gesture (slot 01 leans,
  slot 03 leans), and the separated layers say "designed and coded" more literally.
- **Draws from:** the approved Lean wall; Linear's layer diagrams; Apple's hinge shot.
- **Layers:** the same seven. The page sheet, the prize group and the marks become three
  planes: prize group 3cqi in front of the sheet, marks 5cqi.
- **Positions:** stage `perspective: 110cqi; perspective-origin: 0% 50%` (the wall's
  values). Sheet left 5cqi, top 5cqi, width 62cqi. Product group unchanged and **not**
  tilted: it faces the viewer, in front of the leaning page.
- **Beats:** scroll-linked over `cover 10% → cover 70%`: sheet `rotateY(-22deg)
  rotateX(4deg) scale(1.08)` → `rotateY(-6deg) rotateX(1deg) scale(1)`; layer gaps
  3cqi / 5cqi → 0.6cqi / 1cqi (they never close completely, so the depth stays
  readable). The twist and the light band as in 8.2. No page travel: the turn is the
  camera move.
- **Reduced motion / no JS:** the sheet at −6°, layers nearly closed, yellow card in place.
- **Weight and tech:** the same; CSS 3D only.
- **Risks:** text on a tilted plane shimmers while it turns, and the page's small type is
  harder to read at −22°. A flat phone in front of a perspective wall can look pasted on
  unless the shadow it casts on the page is right. Two depth systems (the wall's
  perspective and the product's occlusion) compete, so it is busier than 8.2.
- **Effort:** M–L.

**My pick is 8.2.** It is closer to the author's sketch, it keeps his page readable, and
its one event carries the campaign's word. 8.3 is the choice only if the author wants
slot 01 and slot 03 to rhyme more than he wants the page to be read.
