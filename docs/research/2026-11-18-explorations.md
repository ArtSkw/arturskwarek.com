# Creative brief: explorations for home and the case-study template

Date: 2026-11-18. Author of this brief: art direction pass on four reference sites.
Status: proposal. Nothing here is approved; nothing in the repo was changed.

## 0. Contract and how to read this

- **Deliverable:** a teardown of four reference sites, five fixes for the case-study
  header, six exploration directions, and a build order for a dev-only exploration page.
- **Constraints:** Astro static + CSS + small vanilla JS, no new dependencies; Geist
  only; real assets only; content works without JS; reduced-motion path; WCAG 2.2 AA.
- **Non-goals:** new copy, new metrics, invented screens, a themed site.
- **Done when:** each proposal has numbers a developer can build from, a trade-off, and
  a place in the build order.
- **Evidence:** I read all 110 screenshots (1x 23, te 26, sandbar 24, notboring 27,
  ours 10) plus `report.json`, DESIGN.md, DECISIONS.md, BRIEF.md, REFERENCES.md and the
  case-study template (`src/pages/projects/[slug].astro`).
- **Limits of the evidence:** stills only. Every statement about motion is an inference
  and is marked "inferred". Pixel values for the reference sites are measured off
  1440 px screenshots (about ±4 px); font data comes from `report.json`.

One honest note before the directions: all four references are carried by world-class
photography, 3D or film. Our pages currently show grey placeholders. No direction below
can be judged properly until at least one living visual exists. The build order in
section 6 is arranged so that the first steps do not depend on visuals.

---

## 1. Where the current site stands

Measured from `ours/*.png` at 1440 px.

| Thing | Value |
|---|---|
| Text column | 576 px, x = 432 to 1008 |
| Wide content | 1280 px, x = 80 to 1360 |
| Case header | title 28 px at y = 157, then a 312 px intro beside a 232 px card, 32 px gap |
| Docplanner Payments | intro 210 px tall, card 273 px tall (card overshoots by 63 px) |
| Twisto | intro 270 px tall, card 346 px tall (card overshoots by 76 px) |
| Twisto card rows | Years 50, Role 50, Team 73, Scope 162 px. Scope is 47% of the card |
| First visual starts at | y = 540 (Docplanner), y = 614 (Twisto) |

What already works and stays: the chat-bubble hero, the one-column case study with
1280 px visuals, the tile-to-glass nav, the footer sentence and the Gdańsk wave.

Where it falls short of the bar today:

1. The case header is the only place on the site where two blocks compete. Everywhere
   else one thing leads.
2. The jump from a 576 px column to a 1280 px visual has no bridge. Nothing in the
   header relates to the visual's width.
3. The three-dots motif (typing dots in the hero, end mark in the case study) appears
   twice and is not yet a system.
4. Work tiles carry no information at rest on desktop: a logo tile and a name. The
   caption with company and years appears only on hover.

---

## 2. Teardowns

### 2.1 1X (1x.tech)

**Layout and grid.** Home is three full-viewport stages (900 px each at 900 px height).
Each stage has exactly three things: one image or film, one headline at the left edge
(x = 32) vertically centred (y = 450), and one action at the right edge on the same
baseline. Inner pages use a 1280 px media container with 80 px side margins, the same
width as our `--wide`. Media corners are very large: about 80 to 100 px on 1280 px
frames, about 56 px on the 752 px frames, 40 px on the order page.

**Type.** ABC Diatype. Display 44/44, weight 500, tracking −1.32 px (−0.03em). Inner
page headings go to 56/67. Sub copy 20/26 at 72% black. Small copy 12/19.2 at 60%. Nav
and meta labels are 10 to 11 px uppercase with about 0.13em tracking. Text is never
pure black: rgba(0,0,0,0.72).

**The signature move: two-tone names.** "NEO" in dark, "Home Robot" in mid grey, same
size, same line. Also "Careers / 102 Open roles", "Experience / NEO", "EVE / Industrial".
A noun and its descriptor, separated only by tone. On mobile the two parts stack on two
lines.

**Imagery.** Studio photography with textile textures and a narrow palette (sand, slate
blue, warm grey). People and product share the frame. One isometric line drawing with a
stepper on the factory page.

**Controls live inside the media.** A caption chip at the top centre of a film ("Put
Away Dishes"); a "Walk / EXAMPLES" chip with previous and next arrows; frosted "Watch"
and "Read" pills at the bottom of a card; a two-option segmented toggle over the
illustration; 11 pagination dots under a step card.

**Motion (inferred).** The "Experience NEO" headline sits at the same screen position
in two consecutive captures, so stages pin or stack while the film moves behind. The
nav sits transparent over imagery and gains a solid bar with a hairline once content
scrolls under it.

**Navigation.** Logo left, six links centred, one action right. The product page swaps
in its own sub-nav (section anchors plus three pills).

**Pacing.** One idea per screen. No section has two messages.

**Spec and facts handling.** The order page: bold name plus regular descriptor centred,
then option cards with label left and price right, the price carrying a 10 px sub-label
beneath it. The selected option is a white card nested in a grey container with
concentric radii. The Stories list puts the title at the left and date plus author at
the far right of the same line, under the image. The About page pins a product figure
on the left while dated entries scroll on the right (year 11 px, title 18 px, body
12/19).

**Tone.** Domestic, soft, unhurried. High technology presented as furniture.

**Transfers to a one-person portfolio.**
- Two-tone names for case titles: company in `--text`, product in `--soft`.
- A caption chip inside each living visual that names the state on show.
- Controls for a living visual placed inside its frame, not beside it.
- Label left, value right, with a small sub-label, for the facts.
- One idea per screen as a pacing rule for the home page.

**Does not transfer.** Headlines over photography (contrast cannot be guaranteed);
80 px radii (ours are 16 px and concentric); six-viewport stage scrolling for six
projects without six hero-grade images.

### 2.2 Teenage Engineering (teenage.engineering/designs)

**Layout and grid.** Side margins 66 px. The designs page has no grid: full-bleed
photographs stacked edge to edge with no gaps and no radius. Each object is taller than
the viewport (1.3 to 1.9 screens), so the reader scrolls across the object rather than
past a picture of it. Backdrops alternate between black and light grey (#e5e5e5). The
store uses a 2:1:1 row (648 / 316 / 316 px tiles) alternating with 1:1 rows, 14 px
gaps, #f4f4f4 tiles, square corners.

**Type.** A custom face (te-20) at weights 100 to 300. Base 19.1/22. Everything
lowercase. `report.json` finds no headings at all on the designs page. The only words
are captions: one product name, about 13 px light, in a bottom corner, alternating
right and left.

**Header as an index.** Five columns, each a pictogram, one 28 px light label and three
13 px sub-links. Pictograms are outlined on dark pages and solid on light pages.

**Spec and facts handling.** Under a store tile: name on the first line, price on the
second, a plus sign at the far right. Category filters are one row of soft grey words,
the active one black, with a count at the far right ("143 products"). Badges are small
black pills in the tile's top-right corner. On the hardware itself: tiny uppercase
panel labels, one accent colour, bracket lines grouping controls.

**Product landing.** Headline, price and one boxed button are centred inside the
object's own shadow. The button says "AGREE!". Humour sits in one label.

**Motion (inferred).** Very little. The page is a sequence of stills; the scroll does
the work. Hover probably swaps a tile image.

**Mobile.** Tiles gain 16 px radii and the caption moves inside the tile, top-left.

**Tone.** Deadpan engineering. Playful through the object, never through the interface.

**Transfers.**
- The caption as the only text on a visual, sitting inside a corner of the frame.
- Visuals taller than the viewport, so scrolling is the camera move.
- Alternating backdrop tone per project, like a studio floor.
- Name over meta under a tile, with the action mark at the far right.
- A filter row with a count for the work index.
- Panel-label typography for annotations: tiny, uppercase, one accent.

**Does not transfer.** Weight 100 type (fails comfortable reading and fights Geist);
all-lowercase copy (ours is sentence case); no headings (breaks our accessibility rule).

### 2.3 Sandbar (sandbar.com)

**Layout and grid.** Side margins 48 px. Cream page (#faf8f0), near-black text
(#0c0b0b). Sections are separated by 300 to 450 px of empty page. Cards are four-up at
327 px with 12 px gaps and 16 px radii. Bordered cards hold an image inset 10 px with a
matching inner radius. The article column is 626 px.

**Type.** Messina Sans. Display 76/91, weight 300, tracking −4.56 px (−0.06em). Section
titles are only 22/30.8 at weight 500, so the page has two voices: one very large and
light, one small and medium. Body 16/22.4 at weight 500. Article text is set at about
22/33, far larger than anything else on the page. Section headings in the article are
numbered run-ins: "1/ Keeping up with the speed of thinking".

**Imagery.** Extreme close-ups of people (mouth, hand, neck), blurred interiors, the
ring on sand. Film is used as texture behind text.

**The signature moves.**
- A live transcript line runs across the hero film: spoken words in white, upcoming
  words in grey (inferred to advance with the film).
- One sentence alone in an empty screen: "The mind moves fast. Thoughts rarely wait."
  It was captured at about 10% opacity, so it reveals with scroll (inferred).
- Time chips over media: a "7:30AM" pill with a sunrise icon at the top-left of a
  picture, pacing a day in chapters.
- A six-segment progress bar under the "A day with Stream" hero, like story segments
  (inferred to fill as the film advances).
- The announcement pill in the header loses its pill background after scrolling and
  becomes plain text. This is the same idea as our tile-to-glass nav.

**Spec and facts handling.** Hairline rows with label left and value right ("Media &
partnership inquiries … media@"). Three steps with circled numerals, a 15 px medium
title and two lines of soft text. Download cards: icon plus title, a 12 px description,
one wide soft button. A status word above a title ("Winner", "Finalist").

**Navigation.** Logo left, three links and one black pill right. Footer: three link
columns on the right half, logo on the left.

**Tone.** Warm, literary, close to the body. Technology described as thinking.

**Transfers.**
- A chip at the top-left of each visual that marks the chapter.
- Segmented progress for a three-chapter story.
- Numbered run-in chapter openers.
- One sentence given a whole screen, used once.
- Hairline label and value rows as an alternative to a filled card.

**Does not transfer.** The newsletter modal and the cookie panel (they cover a third of
most captures); weight 300 at 76 px; cream as page colour (our neutrals are approved).

### 2.4 Not Boring (notbor.ing)

**Layout and grid.** Statement blocks sit in an 864 px column that starts at x = 288.
Catalogue grids are three-up at a 420 px pitch with the object centred and the label
centred beneath. The product page hero image is 1240 px wide; body text sits in a
640 px column.

**Type.** Founders Grotesk. Display 76/76 at weight 700. Statements pair a bold
two-line claim (about 40 px) with a regular elaboration at the same size, left-aligned.
Product page: lead about 32/44 centred, body 24/32, feature headings 48/48 bold on two
lines. Labels are monospace uppercase at 11 to 12 px with about 0.1em tracking, in
three stacked lines: name in bold, tagline in regular, catalogue number in grey
("APPx006", "SKNx015", "ISSUE 016").

**The signature moves.**
- Everything has a catalogue number. Apps, skins and essays share one numbering voice.
- Debug views are shown as art: a wireframe sphere with an axis gizmo labelled "3D",
  and skins named Wireframe ("reveal the structure"), Normal ("reveal the contour") and
  Depth ("reveal the space").
- A spec tag rotated 90° beside the product title: a bordered box with SKU, type and
  release date in monospace.
- A real-time 3D hero where the logo letters are knocked about by objects (WebGL;
  physics inferred from two different captures of the same scene).
- Feature lists as 36 px icons beside 28 px names.

**Navigation.** Uppercase links and one black rectangular button.

**Tone.** Toy shop with an engineer's vocabulary. Loud, generous, funny.

**Transfers.**
- Index numbers for projects, in one consistent voice.
- Structure shown as a view: wireframe, tokens, final. For a design engineer this is
  the proof of the job title.
- The three-line label under an object: name, one-liner, index.
- After-hours projects presented as objects on a shelf.

**Does not transfer.** Weight 700 at 76 px, the yellow band, WebGL in the hero (the
face film already owns that spot), prices and plans.

### 2.5 What the four agree on

| Principle | 1X | TE | Sandbar | Not Boring |
|---|---|---|---|---|
| One idea per screen | yes | yes | yes | mostly |
| Words live inside or on the edge of the visual | chips, pills | corner caption | time chip, title in card | label under object |
| A two-voice type system (one big, one tiny) | 44 + 10 px | 28 + 13 px | 76 + 22 px | 76 + 11 px |
| Facts as label left, value right, on hairlines | yes | yes | yes | rotated tag |
| A tiny uppercase label voice | yes | on hardware | eyebrow | monospace |

Our system has the small voice (12 to 17 px) and one title size (28 px). It has no tiny
label voice and nothing that places words on a visual. Those two gaps drive most of the
proposals below.

---

## 3. Problem 1: case-study header balance

Diagnosis in one line: the title sits above both blocks, so the left side starts 47 px
late, and Scope alone adds 162 px to the right side.

Five options. H1 to H3 keep the approved side-by-side split. H4 and H5 change it.

### H1. Title joins the left column (layout)

Move the `h1` out of the full-width row and into the left cell. The card's top edge
aligns with the top of the title's line box.

- Grid from 48rem: `grid-template-columns: minmax(0, 1fr) 14.5rem; column-gap: 2rem;
  align-items: start`. Left cell: `h1` (`--fs-7`), 12 px gap, intro (`--fs-5`,
  `--soft`). Right cell: the card, unchanged in width (232 px).
- Tighten card rows from 14 px to 12 px vertical padding.
- Result, Twisto: left 47 + 270 = 317 px, card 346 − 16 = 330 px. Difference 13 px,
  down from 76.
- Result, Docplanner Payments: left 257 px, card 273 − 12 = 261 px. Difference 4 px.
- The first visual rises by 47 px plus the padding saved: about 63 px on Twisto.
- Below 48rem nothing changes: title, intro, card, stacked.
- Trade-off: the title measure drops from 576 to 312 px. "Docplanner Payments" is about
  275 px wide at 28 px, so it holds on one line, but a longer future title wraps to two
  lines. That adds 35 px to the left side, which helps balance but changes rhythm
  between pages. Also depends on intro length: Cash and ZENimator have no intro yet, and
  a one-paragraph intro brings the imbalance back.

### H2. Type rebalance (typographic)

Keep the layout. Change the sizes so the text gains height and the card loses it.

- Intro, first paragraph: `--fs-6` (17 px), `--lh-lead`, colour `--text`. It becomes a
  true lead. Second paragraph stays `--fs-5`, `--soft`.
- Card: `--fs-2` (13 px), `--lh-snug`; row padding 10 px.
- Result, Twisto: intro about 190 + 16 + 102 = 308 px; card about 286 px. Text leads by
  22 px.
- Result, Docplanner Payments: intro about 254 px; card about 226 px.
- Header height falls by about 38 px on Twisto (346 to 308).
- Trade-off: facts at 13 px are the smallest reading text on the page and sit on
  `--surface`. Contrast still passes (`--soft` on `--surface` needs a check: 5.2:1 is
  measured on `--bg`, so verify it stays at or above 4.5:1 on #f1f1f1). The lead in
  `--text` makes the header one tone darker, which changes the two-tone rule in
  DESIGN.md ("`--soft` for the rest").

### H3. Scope as a sentence (content format)

Scope leaves the card and becomes a run-in line under both columns.

- Card keeps Years, Role, Team: about 183 px tall.
- Under the split, spanning the full 576 px, 16 px below the taller block: one `dl` row
  set inline. Label "Scope" in `--soft`, items in `--text` separated by a middle dot,
  `--fs-3`, `--lh-snug`. Six items wrap to two lines (about 42 px).
- Mark-up stays a `dt` and a `dd` containing a `ul` with `display: inline` items, so a
  screen reader still hears a list of six.
- Result, Twisto: text 270 px, card 183 px. The text is now the taller block, which
  reads as normal (a card as an aside). Header height: 270 + 16 + 42 = 328 px, 18 px
  less than today.
- Trade-off: the facts are split across two places. The card becomes small enough that
  it may look under-filled on pages where Years is missing (two rows, about 125 px).

### H4. Spec rail on the visual (layout and content, after TE and 1X)

The facts stop being a block beside the intro. They become a single line that belongs
to the first visual, at the visual's width. This is how TE and 1X handle product facts:
name and meta sit on the edge of the picture, not in a box next to the copy.

- Header: `h1`, 12 px, intro at the full 576 px (Twisto drops from 10 lines to about
  6: roughly 170 px).
- Then, inside `.bleed` (1280 px), directly above the first visual with 12 px between:
  a `dl` laid out as `grid-template-columns: repeat(3, max-content) 1fr; column-gap:
  3rem`. Each pair is inline: label `--soft`, value `--text`, both `--fs-3`, one line
  (22 px). Team reads "Typical startup · 6 people". Scope sits in the last column as a
  dot-separated list, right-aligned, wrapping to a second line when needed.
- Left edge of the rail equals the left edge of the visual (x = 80). It relates to the
  visual, not to the text column, which gives the page the missing bridge between
  576 px and 1280 px.
- Result, Twisto: 47 + 170 + 40 + 22 + 12 = 291 px against 393 px today. The first
  visual rises by about 100 px.
- 64rem and below: two rows (Years, Role, Team; then Scope). 40rem and below: the
  stacked `dl` with a 5.5rem label column, no card background.
- Trade-off: this removes the side-by-side split the author approved on 2026-11-18,
  although it serves the reason he gave for it (visuals higher). The intro and the
  facts no longer share a glance. At 1280 px, six Scope items need about 590 px of the
  roughly 616 px available, so a long list wraps. The facts lose the bubble colour that
  ties the card to the hero.

### H5. Margin card (bold layout, after 1X About and the earlier sticky-side variant)

From 72rem, the card leaves the column and hangs in the right margin. Scope becomes the
sentence from H3.

- Text column stays centred at 576 px with the intro at full width.
- Card: `position: absolute; left: calc(100% + 2rem); top: 0; width: 14.5rem` relative
  to `.head`. It needs 576 + 2 × (32 + 232) + gutters = 1152 px, hence 72rem.
- Card holds Years, Role, Team (183 px). Scope runs under the intro as in H3.
- Result, Twisto: 47 + 170 + 16 + 42 = 275 px. The first visual rises by about 118 px.
- Below 72rem: falls back to H1.
- Trade-off: two header layouts to maintain and test. A centred page gains one
  asymmetric object, which may look accidental at widths just above 72rem. The right
  margin is also where a browser scrollbar and the eye's exit sit, so the card gets
  less attention than it does today.

### Considered and rejected

- **Scope behind a disclosure** ("6 areas", opens on click). Hides the information a
  recruiter scans for. Native `details` works without JS, but hidden is still hidden.
- **Scope as chips.** Six pills take more room than six lines and look like a tag
  cloud from a template.
- **Back to the sticky side layout.** Already tried and replaced on 2026-11-18.
- **Stretch the intro block to match the card with extra spacing.** Hides the problem
  with air.

### Header recommendation

Build H1, H2 and H4 as switchable variants on Twisto (worst case), Docplanner Payments
(typical) and Cash in its draft state (shortest intro; the stress test). My pick is H1:
it costs about ten lines of CSS, keeps the approved split, cuts the imbalance from 76 px
to 13 px and lifts the visual by 63 px. If Cash and ZENimator end up with one-paragraph
intros, H1 fails and H4 becomes the pick, because it does not depend on text length.

---

## 4. Proposed additions to the type system

Two tokens. Neither is needed by every direction; each direction says which it uses.

| Token | Value | Use |
|---|---|---|
| `--fs-0` | 11 px · 0.6875rem, weight 500, uppercase, tracking 0.08em, line-height 1.45 | Labels on or beside visuals: index numbers, chapter chips, blueprint notes. Never for sentences. |
| `--fs-8` | clamp(2rem, 1.2rem + 3.2vw, 2.75rem) (32 to 44 px), weight 500, line-height 1.1, tracking −0.03em | One display line per page at most. |

**Typeface.** Geist stays. I do not argue for a display face: the references get their
character from one extreme (weight 100, weight 300 at 76 px, weight 700 at 76 px), and
each of those would fight the quiet two-weight rule. The tiny label voice can be set in
Geist with uppercase, tracking and `font-variant-numeric: tabular-nums`. One optional
exception, for the author to decide: Geist Mono for blueprint annotations only
(direction D4). It is the same family and would come through the Astro fonts API, so it
is not an npm dependency, but it is a second font file (about 30 to 40 KB) and DECISIONS
says "Geist only".

---

## 5. Problem 2: six exploration directions

Shared rules for all six: tokens from DESIGN.md unless a new one is named; motion uses
`--ease-out` (cubic-bezier(0.2, 0, 0, 1)); hover-only movement stays behind
`(hover: hover) and (pointer: fine)`; text never fades in from invisible.

### D1. Quiet catalogue (safe)

**Idea.** Give every project an index and a two-tone name, and let that one label voice
appear wherever a project appears. The site reads as a small, well-kept catalogue
instead of a grid of boxes.

**Borrows (principle).** 1X's noun plus descriptor in two tones; Not Boring's single
numbering voice; TE's name-over-meta under a tile.

**The author's own.** The index is real: the six projects in their existing `order`.
The two tones are the site's existing `--text` and `--soft`. No new colour, no new
shape.

**Specs.**
- Name: company in `--text`, product in `--soft`, same size and weight. "Docplanner
  Payments", "ZEN.COM Cash", "Twisto BNPL" only if the author approves that wording
  (today the title is "Twisto"; a one-word title stays one tone).
- Work tile, at rest, bottom-left inside the tile, 16 px inset: index "01" in `--fs-0`,
  `--soft`, tabular numerals; 8 px; name in `--fs-3`, weight 500. Bottom-right: years in
  `--fs-2`, `--soft`. This replaces the hover-only caption.
- Hover and focus: the tile's logo plate lifts 2 px over 200 ms; an arrow (the existing
  16 px icon) slides in 6 px from the left beside the years, 200 ms. Press:
  `scale(0.99)` on the tile (a full 0.96 on a 600 px tile is too much travel).
- Case study: the `h1` uses the two-tone name. Above it, the index and years in
  `--fs-0`: "03 · 2022–2024".
- Side projects: the same three-line label under each card (name, one line, "GitHub"),
  with an index "A1" to "A4" so after-hours items are visibly a second series.
- Case header: pairs with H1 or H4.

**Sections touched.** Work grid, case header, side projects, `/projects` index.

**Needs.** `--fs-0`. The author's wording for two-part names. Nothing else.

**Risks.** Reverses an approved decision (caption on hover only, 2026-11-17), so it
needs a gate. Labels on a tile must sit on `--surface`, not on a future visual, or
contrast is unknown: reserve a 56 px label strip at the bottom of each tile. Index
numbers imply a ranking; "01" on Cash says it is the best work.

### D2. Three dots (medium-native)

**Idea.** The site already owns a motif: three typing dots in the hero and three dots
at the end of a case study. Every case study has exactly three chapters. Make the dots
the reading instrument: three dots in the floating nav fill as the three chapters pass,
driven by CSS scroll timelines, and come to rest as the end mark.

**Borrows (principle).** Sandbar's segmented story progress and its chapter chips on
media; 1X's caption chip inside a film.

**The author's own.** The dots, the three-chapter structure and the pill nav all exist.
This connects them. Nobody else's portfolio can use it, because it grows out of this
hero.

**Specs.**
- Nav pill, floating state only: a row of three dots centred under the icons, 4 px
  each, 6 px apart, 6 px below the icon row; pill height grows from 48 to 56 px. Colour
  `--line` at rest, `--text` when filled.
- Each dot is tied to its chapter with a named view timeline: `view-timeline-name:
  --ch1` on the chapter, `animation-timeline: --ch1` on the dot,
  `animation-range: entry 0% exit 0%`. The dot's fill is a `scaleX` on an inner element
  from 0 to 1, transform-origin left, linear (progress is the one place linear is
  right). At 100% the dot gives a small pop: scale 1 to 1.25 to 1, 240 ms,
  cubic-bezier(0.34, 1.45, 0.64, 1).
- Wrap all of it in `@supports (animation-timeline: view())`. Without support the dots
  are hidden and the nav is exactly today's nav.
- Chapter chip: top-left inside each visual, 16 px inset. Height 28 px, radius 14 px,
  padding 0 10 px, background `color-mix(in srgb, var(--bg) 78%, transparent)` with
  `backdrop-filter: blur(12px)` (the nav's own recipe), text `--fs-0`. Content: the
  chapter number and a real date or phase taken from the copy, for example Docplanner
  Payments "1 · 2022", "2 · Wallet", "3 · 2024 launch". The author supplies or approves
  each chip. Without approved wording the chip shows only "1 of 3".
- Chip entrance: `translateY(6px)` to 0 over 320 ms when the visual enters the
  viewport (view timeline, `entry 10% entry 40%`). Transform only; no opacity.
- End mark: unchanged. With D2 on, the three dots of the end mark animate once when
  reached, left to right, 80 ms apart, the same pop as above.
- Home hero: unchanged. The typing dots are the origin of the motif.

**Reduced motion.** No fill animation and no pops. Dots switch state without movement
(a `step-end` timing on the same timeline), chips are simply present.

**Without JS.** Entirely CSS. Content is untouched.

**Sections touched.** Case nav, chapters, end mark.

**Needs.** `--fs-0`. Chip wording per chapter (18 short labels) from the author.
Replaces the placeholder caption "Visual 1 of 3 · coming soon".

**Risks.** Scroll-driven animations: Chromium and Safari support them; check Firefox at
build time and rely on the `@supports` fallback. The nav currently has four icons in a
tight pill; three extra dots could make it busy, so test at 390 px. Progress dots must
be `aria-hidden`; they add no information a screen reader lacks. The chip sits on an
unknown future visual, hence the frosted background.

### D3. Loud numbers, quiet page (safe)

**Idea.** The page stays small and quiet, and one real outcome per case study is set at
display size. Two voices, like all four references: one big, the rest small.

**Borrows (principle).** The two-voice type systems of Sandbar (76 + 22) and 1X
(44 + 10); 1X's two-tone line.

**The author's own.** The numbers are his results, already in the approved copy. A
payments designer showing money figures at display size is on subject.

**Specs.**
- One "outcome line" per case study, placed between the last chapter and the end dots,
  in the 576 px column. `--fs-8` (44 px at desktop, 32 px at 390 px), weight 500, the
  figure in `--text` and its label in `--soft`, `text-wrap: balance`.
- Content, only from existing copy:
  - Docplanner Payments: "€2.8M total payments volume", "€1M+ yearly revenue",
    "16% quarter-on-quarter", "6 countries". Up to three, stacked, 12 px apart.
  - Twisto: "200k+ transactions in under a year".
  - ZEN.COM Cash: "+67% gross profit, to €290K a month by June 2026" (from DECISIONS
    2026-11-18).
  - Docplanner Websites, Schneider Electric, ZENimator: no figure in the copy, so no
    line. The template omits the block.
- Entrance: each line shifts `translateY(12px)` to 0 over 700 ms with 90 ms stagger
  when the block enters (view timeline or a 12-line IntersectionObserver). No count-up:
  a number that changes while being read breaks the hold rule in CRAFT.md.
- Home, optional: the same figure in the tile label strip at `--fs-2` (needs D1's
  strip).
- Case title: stays `--fs-7`. One display size per page.

**Reduced motion.** Lines are simply present.

**Sections touched.** End of case study; optionally work tiles.

**Needs.** `--fs-8`. The author's approval of each figure's wording. No assets.

**Risks.** Three of six case studies have no figure, so the template is uneven; the
block must look deliberate when absent (it is, because the end dots follow the last
chapter as today). The figures also appear in chapter three's prose, so the line repeats
it; shorten the prose or accept the echo. A 44 px line is a visible step away from
"simple, small type" (2026-11-17).

### D4. Blueprint switch (medium-native)

**Idea.** Every living visual has two views of the same DOM: Final and Blueprint. A
small switch inside the frame strips fills, draws outlines, and shows spacing and token
names. The title says "design engineer"; this lets the visitor check.

**Borrows (principle).** Not Boring's debug views shown as art (wireframe, normal,
depth); 1X's controls living inside the media.

**The author's own.** The living visuals are planned as rebuilt DOM, not screenshots,
so the second view is the same elements under a different stylesheet. A portfolio that
can show its own structure is a statement only a designer who codes can make.

**Specs.**
- Switch: bottom-right inside the visual, 16 px inset. A two-option segmented control,
  32 px tall, radius 16 px, frosted like the nav, labels "Final" and "Blueprint" in
  `--fs-0`. Built as two radio inputs with visible labels, so it works with a keyboard
  and without JS: `.visual:has(#bp:checked)` flips the view. Hit area 44 px on touch.
- Blueprint view: fills become transparent; every component gets `outline: 1px solid
  color-mix(in srgb, var(--text) 35%, transparent)`; images become hatched boxes
  (`repeating-linear-gradient` at 45°, 6 px pitch); text keeps its size but turns
  `--soft`.
- Annotations: up to four per visual, written in the mark-up as `data-note` and drawn
  with `::after` in `--fs-0`: a component name, a spacing value, a token name. Each one
  is true to the build ("radius 16", "gap 12"), never decorative.
- Transition: outlines draw in over 260 ms; fills fade over 180 ms; notes appear 120 ms
  later, 40 ms apart, `translateY(4px)` to 0. Back to Final: 160 ms, no stagger (exits
  shorter than entrances).
- Thumb of the control slides 200 ms with `--ease-out`.
- Home tiles, pointer devices only: holding the pointer over a tile for 600 ms shows
  the blueprint view of the tile's visual. Off by default in the first build; it is a
  second step.
- First prototype without any Figma visual: apply it to real pieces of this site. The
  hero bubble, the facts card and the nav pill are real work by the author. The dev
  exploration page shows those three with the switch.

**Reduced motion.** Views swap with no drawing and no stagger.

**Without JS.** Works. The 600 ms hold on home tiles is the only part that needs
script, and it is optional.

**Sections touched.** Case-study visuals; optionally work tiles and the 404 page (a
blueprint of an empty frame is a fitting 404).

**Needs.** Living visuals built as DOM with class names that can be outlined. `--fs-0`.
Optionally Geist Mono for notes (author's decision; see section 4).

**Risks.** Effort: each visual needs a blueprint pass and honest notes, perhaps 20 to
30% more work per visual. If visuals arrive as video or canvas, the idea does not apply
to them. Outline-only views can drop below 3:1 for non-text contrast in dark mode; test
both themes. It is the one "creative touch" the brief allows, so if it ships, nothing
else on the site should compete with it.

### D5. Studio floor (bold)

**Idea.** Treat each project like an object photographed in a studio: its own backdrop
tone, a frame taller than the screen that you scroll across, and one caption in a
corner. The work stops being cards and becomes a sequence of rooms.

**Borrows (principle).** TE's designs page: alternating black and light backdrops,
objects larger than the viewport, the caption as the only text.

**The author's own.** The site has exactly two themes. Each product can be shown in the
theme opposite to the page, so both sides of the design system are always on screen:
a light interface on the dark floor, a dark one on the light floor.

**Specs.**
- Two backdrop tokens that do not follow the page theme: `--floor-light` #ececec and
  `--floor-dark` #141414. Projects alternate by index. On each floor, caption text uses
  the matching foreground (#171717 or #e8e8e8), so contrast is fixed at about 14:1 and
  does not depend on theme.
- Case study: visuals keep the 1280 px cap and 16 px radius (approved), but the first
  visual of each case becomes tall: `aspect-ratio: 4 / 5`, no `max-height`, so at
  1280 px it is 1600 px high and takes about 1.8 screens to cross. The living visual
  inside is `position: sticky; top: 12vh` within the frame for the first 60% of the
  frame's height, then releases: the product holds still while the floor moves.
- Caption: bottom corner inside the frame, alternating left and right per chapter,
  24 px inset, `--fs-2`, sentence case.
- Home: tiles take the floor colour of their project. The mosaic proportions stay.
- Variant to test: full-bleed first visual (no radius, edge to edge). It contradicts
  the 1280 px decision, so it is a variant only.

**Motion.** Sticky positioning only. No scripted scroll.

**Reduced motion.** Sticky is not animation and stays; if the author prefers, drop the
tall frame to 16:9 under `prefers-reduced-motion`.

**Sections touched.** Work grid, chapters. Header pairs with H4 (the rail sits on the
floor colour).

**Needs.** Visuals that exist in both themes or have transparent backgrounds. Real
content tall enough to justify 1600 px (a long flow, a full page, a component sheet).

**Risks.** The largest departure from "quiet two-tone": half of the tiles become
near-black in light mode. Tall frames with thin content look empty, and with today's
placeholders this direction cannot be judged at all. A sticky element 12vh below the top
can sit under the floating nav; add scroll margin. More scrolling per case study.

### D6. Toy shelf for after hours (bold)

**Idea.** The work section stays calm. The after-hours section becomes a shelf of four
objects you can pick up: each side project is a small running thing on a plinth, with a
three-line label, and it reacts to the pointer. The contrast between the two sections
tells the story in the heading ("mostly inspired by my son").

**Borrows (principle).** Not Boring's catalogue of objects on plinths with a
three-line label; TE's "playful through the object, not the interface".

**The author's own.** The four projects are real, public and his. Three of them are
built for or with his son. No other section of the site has permission to be a toy.

**Specs.**
- Layout: four across from 64rem (each 296 px with 32 px gaps inside 1280 px), two
  across from 40rem, one below. This replaces the mosaic for this section only.
- Plinth: a square, `--surface`, radius 24 px, with a 6 px darker lip at the bottom
  (`box-shadow: inset 0 -6px 0 color-mix(in srgb, var(--text) 6%, transparent)`).
- Object: a looping capture of the running project, 1:1, masked to the plinth's inner
  radius (18 px), `muted playsinline loop`, poster frame first, loaded when the shelf
  enters the viewport. Target 400 KB or less each.
- Label, centred under the plinth: name `--fs-3` weight 500; one line `--fs-2`
  `--soft` (the first sentence of the existing description); "A1 · GitHub" in `--fs-0`.
- Pointer: the plinth tilts toward the pointer by up to 6° on each axis
  (`perspective: 800px`, about 25 lines of vanilla JS writing two custom properties),
  returns over 500 ms with cubic-bezier(0.34, 1.36, 0.64, 1). Press: `scale(0.96)`.
  Touch: no tilt; the capture plays when the card is in view.
- The whole card is one link, opening in a new tab with `<NewTab />`.

**Reduced motion.** No tilt, no autoplay; the poster frame shows with a play affordance
that links out.

**Without JS.** Poster, label and link work. Tilt is the only scripted part.

**Sections touched.** Side projects; optionally the footer wave (the wave could react
to the pointer the same way, as a second step).

**Needs.** Four square screen captures (the author records them from the live
projects) and four poster frames. `--fs-0`.

**Risks.** Four autoplaying videos cost performance; lazy-load, pause off-screen, and
check Lighthouse stays at or above 95. Descriptions shrink to one line, so the full
text moves to `title` or is dropped (author's call). Reverses "side projects as a
mosaic" (2026-11-17). A toy section next to a quiet work section may read as two sites
if the plinth styling drifts from `--surface` and the existing radii.

### Summary of the six

| | Label | Depends on visuals | Reverses an approved decision | New tokens | JS |
|---|---|---|---|---|---|
| D1 Quiet catalogue | safe | no | caption on hover | `--fs-0` | none |
| D2 Three dots | medium-native | no | none | `--fs-0` | none |
| D3 Loud numbers | safe | no | small type (partly) | `--fs-8` | none or 12 lines |
| D4 Blueprint switch | medium-native | yes (prototype on site UI) | none | `--fs-0`, maybe Geist Mono | none |
| D5 Studio floor | bold | yes | two-tone palette; maybe 1280 cap | 2 colours | none |
| D6 Toy shelf | bold | needs 4 captures | side-project mosaic | `--fs-0` | about 25 lines |

---

## 6. Recommendation: what to build on the dev-only exploration page, and in what order

`src/pages/explore/[...slug].astro` already exists; use it. Every variant is a class on
`<html>` switched by a small control on that page, so the same real content is compared.

**Step 1. Header balance: H1, H2, H4.** On Twisto, Docplanner Payments and draft Cash.
Cheapest, independent of visuals, and it fixes the one thing the author named as wrong.
Screenshots at 390, 768 and 1440.

**Step 2. D1 Quiet catalogue.** It is the base layer the others sit on (it introduces
`--fs-0` and the label strip). One afternoon of CSS.

**Step 3. D2 Three dots.** Pure CSS on top of the existing nav and chapters. Small
effort, and it is the proposal with the most identity per line of code.

**Step 4. D3 Loud numbers.** One block, three case studies. Lets the author judge
whether a display size belongs on this site at all.

**Step 5. D4 Blueprint switch, prototype only.** On the hero bubble, the facts card and
the nav pill. Decide whether to commit before the Figma visuals are built, because it
changes how they must be built.

**Not yet: D5 and D6.** Both need assets (two-theme visuals; four captures). Building
them on grey boxes would produce a false negative. Revisit when the first living visual
and the first capture exist.

**What I would pick.**
- Header: **H1**, with H4 held as the fallback if the two ZEN.COM intros come in short.
- System: **D1 + D2** together. D1 gives the site the tiny label voice all four
  references have and ours lacks. D2 turns a motif the author already owns into the
  site's signature, with no new shape, no dependency and a clean fallback.
- Creative touch: **D4**, once visuals exist. The brief allows "one distinctive idea,
  not a themed site". Blueprint is that idea: it proves "design engineer" instead of
  stating it, and it comes from the way the visuals will be built anyway.
- **D3** only for Docplanner Payments, Twisto and Cash, and only if the author likes
  the 44 px line next to 15 px body in step 4.

Why not the bold ones first: the brief's three words are minimal, stylish, subtle. D5
and D6 are both good, but each replaces a decision made this week, and each needs
assets we do not have. They are the right second round, not the first.

**Questions for the author at the gate (after step 3).**
1. Is a caption that is always visible on work tiles acceptable, or does hover-only
   stay? (Decides D1.)
2. Do the three dots in the nav read as progress, or as noise beside four icons at
   390 px? (Decides D2.)
3. May the facts leave the bubble-coloured card if the header gets shorter (H4)?

---

## 7. Skipped, unchecked, and risks

- **Partly hidden frames:** several Sandbar frames are covered by a cookie panel and a
  newsletter modal, so Sandbar's mid-page sections (the three-up cards, "Universal
  Dictation") were read through a blur. `notboring/sub4-*` is the App Store page, not
  the studio's own site, and was not used.
- **Motion:** nothing was observed in motion. Every "inferred" above should be checked
  on the live sites before it is quoted as fact.
- **Measurements of the reference sites** are from screenshots, not from computed
  styles, except the font data in `report.json`.
- **Heights in section 3** are computed from line counts at 1440 px. Real wrapping at
  17 px and at 576 px may differ by a line; the variants on the exploration page are
  the real test.
- **Contrast:** `--soft` on `--surface` is not documented in DESIGN.md (only on `--bg`).
  H2, D1 and D2 put small `--soft` text on `--surface` or on frosted chips. Measure
  before shipping.
- **Browser support:** scroll-driven animations (D2, D3) and `:has()` (D4) need a check
  against the author's support targets; both have a stated fallback.
- **Copy the author must supply or approve:** two-part project names (D1), 18 chapter
  chip labels (D2), wording of each outcome figure (D3), one-line descriptions (D6).
- **Decisions that would be reversed** are flagged per direction. None should be built
  into production without a line in `docs/DECISIONS.md`.
- **No reviewer in a fresh context has checked this brief.** It is one art director's
  read of stills.
