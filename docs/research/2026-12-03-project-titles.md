# Project titles: one system for naming and presenting the six case studies

Date: 2026-12-03. Art-direction pass. Status: proposal; nothing approved, no code changed.

**Outcome (author, same day):** the taglines, new names and header layouts were rejected. Titles
and case headers stay; home cards get a plain description under the title. See DECISIONS
"ZENimator — 2026-12-03".

## 0. Contract

- **Deliverable:** three directions (safe / bold / medium-native) for how a case study is
  named and shown, with all six projects filled in, plus one recommendation.
- **Constraints:** English copy; slugs and URLs unchanged; WCAG 2.2 AA; content works
  without JS; DESIGN.md tokens only; real assets only.
- **Non-goals:** new facts, metrics or product names; new type sizes; a new header layout.
- **Done when:** every header can answer, at a glance, *what it is · its short name · the
  employer*, the same way for all six.
- **Evidence read:** BRIEF, DESIGN, DECISIONS, REFERENCES, the six frontmatters and intros,
  `ProjectGrid.astro`, `[slug].astro`, `CaseNav.astro`, `Base.astro`, our five screenshots
  and the reference captures (Skotzke, Hepworth, Huynh, Bao, Matsu).
- **Limits:** stills only; nothing was built, so widths below are estimates from the 1440 px
  screenshots (card about 628 px wide, case-header text column about 300 px).

## 1. What is wrong today

| Title today | Says the employer | Says what the project is |
|---|---|---|
| ZEN.COM ZENimator | yes | name only (an unknown product) |
| ZEN.COM Cash | yes | roughly |
| Docplanner Payments | yes | yes |
| Docplanner Websites | yes | roughly |
| Twisto | yes | no |
| Schneider Electric | yes | no |

Two more gaps sit beside the titles:

- The right side of the caption bar shows `sector`. "Finance" and "Healthcare" describe the
  company, not the project, and "Internal tools" is not a sector. That slot is the cheapest
  place to say what the project is.
- The case page has no line between the h1 and a long intro. A reader who lands on
  "Twisto" has to read a paragraph to learn it is about launching Buy Now, Pay Later.

What the references do: every one of them pairs a **short name** with **one plain line**.
They differ only in which is the big one (Skotzke and Hepworth: the line; Huynh, Bao,
Matsu: the name). None relies on the company name alone.

## 2. One data model under all three directions

Whichever direction wins, the content needs the same three pieces. `title` stays the full
string so `<title>`, the nav tooltips and screen readers never depend on layout.

| Field | Example | Used for |
|---|---|---|
| `company` (exists) | ZEN.COM | mark, link, composed strings |
| `name` (new, short) | Cash | where the company is shown by other means |
| `title` (exists) = company + name | ZEN.COM Cash | `<title>`, tooltips, accessible names |
| `tagline` (new, ≤ 7 words) | see tables | caption bar, case header, card `aria` text |

`summary` stays as the meta description. `sector` stays in the data but leaves the bar.

---

## Direction A (safe): "Company + Name", then one plain line

**Formula:** title = employer + short project name, always. A descriptor line of at most
seven words sits under it and takes the place of `sector`. Years stay on the right of the
bar and in the facts card. The employer is in the title, and the facts card gains a
"Company" row with the existing linked mark.

| Title | Descriptor | Company lives in |
|---|---|---|
| ZEN.COM ZENimator | Illustration-to-Lottie tool for the design team | title + facts row |
| ZEN.COM Cash | Deposits, withdrawals, ATM locator and CashCard | title + facts row |
| Docplanner Payments | Payments for doctors and patients | title + facts row |
| Docplanner Websites | Web UI kit and campaign pages | title + facts row |
| Twisto Poland | Buy Now, Pay Later: checkouts, app, brand | title + facts row |
| Schneider Electric Campaigns | Websites, emails and print for APC | title + facts row |

Longest title: "Schneider Electric Campaigns", 28 characters. Longest descriptor: 47.

**Where it appears**

- **Desktop caption bar:** left, two lines: title (`--fs-6`, 500) over descriptor
  (`--fs-2`, the bar's `--g-sector` colour). Right: years only (`--fs-1`, tabular). The
  two lines need about 40 px, so the 60 px bar holds them; if it looks tight, 64 px.
  On cards narrower than about 400 px the descriptor is dropped and the bar is as today.
- **Phone card:** stays cover-only (decision 2026-11-28). The link's accessible name
  becomes "title, descriptor". Placeholder cards show mark + title + descriptor.
- **Case header:** h1 = title (unchanged, `--fs-7`). Directly under it the descriptor at
  `--fs-6`, `--soft`, then the intro. Facts card: a first row "Company" using
  `Company.astro` (mark + link), then Years, Role, Team, Scope.
- **Prev/next:** "Next: Schneider Electric Campaigns" (34 characters, fine at `--fs-1`).
- **`<title>`:** "ZEN.COM Cash — Artur Skwarek" (pattern unchanged).

**Risks**

- "Twisto Poland" and "Schneider Electric Campaigns" are new names; the author has to
  agree they are fair. Alternatives: "Twisto Launch"; "APC by Schneider Electric" (25
  characters, the brand's real name, but then it says the brand and not the work).
- Two ZEN.COM and two Docplanner titles in a row repeat the first word. This is the
  honest state (two projects per employer) and matches Hepworth's two Unmind entries.
- "Twisto Poland" next to a descriptor must not say "Poland" again (it does not).
- Phones still show no words at all; a visitor learns the project only after the tap.
- A11y: descriptor on glass must hold 4.5:1 over moving covers; today's `--g-sector`
  values were tuned for that slot, re-check at 13 px on the lightest cover frame.

---

## Direction B (bold): the line is the title

**Formula:** the big text is a plain statement of what the project did (after Skotzke
and Hepworth). Employer and short name move to a small eyebrow above it:
"ZEN.COM · Cash". Years stay in the facts card and on the right of the bar.

| Eyebrow (company · name) | Title (statement) | Company lives in |
|---|---|---|
| ZEN.COM · ZENimator | Illustrations to Lottie in minutes | eyebrow, with mark |
| ZEN.COM · Cash | Cash for an app with no branches | eyebrow, with mark |
| Docplanner · Payments | Getting doctors paid before the visit | eyebrow, with mark |
| Docplanner · Websites | Campaign pages in days, not weeks | eyebrow, with mark |
| Twisto · Poland launch | Bringing Buy Now, Pay Later to Poland | eyebrow, with mark |
| Schneider Electric · APC campaigns | Campaigns designed and coded in-house | eyebrow, with mark |

Longest statement: 37 characters (three of them). Longest eyebrow: 34. Every statement
is taken from the existing copy ("an app with no branches", "days instead of weeks",
"a version takes a few minutes", "Get paid before the visit" on the Payments cover).

**Where it appears**

- **Desktop caption bar:** left, the statement (`--fs-6`, 500). Right, the eyebrow over
  the years. Reads like Hepworth's home rows: employer as label, outcome as the line.
- **Phone card:** cover-only does not suit this direction, because the statement is the
  point. It would need a caption under the cover (statement + eyebrow, outside the card),
  which reopens the 2026-11-28 decision.
- **Case header:** eyebrow (`--fs-3`, `--soft`, company mark first, company linked)
  above the h1; h1 = statement. In the 300 px column at 28 px the statement wraps to
  two or three lines, so the intro starts about 70 px lower.
- **Prev/next:** statements are too long for a tooltip; use the composed short title
  "Next: ZEN.COM Cash".
- **`<title>`:** "ZEN.COM Cash — Artur Skwarek" (name first for search and tabs; the
  statement goes to the meta description).

**Risks**

- It replaces "ZEN.COM Cash" and "ZEN.COM ZENimator" as visible titles, approved today.
- Six statements are six pieces of claim copy. Each needs the author's sign-off, and the
  form drifts toward slogans; "in minutes" and "before the visit" compress real nuance.
- The statement repeats the first intro paragraph on the case page.
- Scanning suffers: a recruiter looking for "the Docplanner one" reads small grey text.
- Two systems to keep in sync (statement for display, name for nav and `<title>`).
- The h1 no longer holds the product name; the eyebrow must stay inside the `<header>`
  and before the h1 in source order so screen-reader users hear the employer first.

---

## Direction C (medium-native): the mark is the company

**Formula:** the visible title is the short name alone. The employer is drawn, not
typed: its real one-colour mark (already in `src/assets/icons/`) sits before the name,
and the company name takes the slot where `sector` is today. The descriptor is the
second line. Years stay on the right and in the facts card.

| Mark + title | Descriptor | Company lives in |
|---|---|---|
| [zen] ZENimator | Illustration-to-Lottie tool for the design team | mark + right slot |
| [zen] Cash | Deposits, withdrawals, ATM locator and CashCard | mark + right slot |
| [docplanner] Payments | Payments for doctors and patients | mark + right slot |
| [docplanner] Websites | Web UI kit and campaign pages | mark + right slot |
| [twisto] Poland launch | Buy Now, Pay Later: checkouts, app, brand | mark + right slot |
| [schneider] APC campaigns | Websites, emails and print for APC | mark + right slot |

Longest visible title: 13 characters ("Poland launch", "APC campaigns").

**Where it appears**

- **Desktop caption bar:** left: mark (18 px, `currentColor`) + name (`--fs-6`, 500),
  descriptor under it (`--fs-2`). Right: company name over years, an exact swap for
  sector over years. Motion: the bar lands as today, then the mark pops with the site's
  existing spring (`cubic-bezier(0.34, 1.56, 0.64, 1)`, 300 ms, 90 ms after the bar),
  then the text appears. Reduced motion: no pop, text simply shown.
- **Phone card:** a small glass chip pinned to the cover's bottom-left corner: mark +
  name, 32 px high, `--glass-*` tokens, always on, inside the card's link (no extra
  target). The cover keeps almost all of its room, and phones finally say something.
  This is a small step back from "cover-only", so it is the author's call.
- **Placeholder cards:** already mark + title; they become mark + name + descriptor.
- **Case header:** eyebrow = `Company.astro` (mark + linked company name) above the h1;
  h1 = the short name; descriptor under it at `--fs-6`, `--soft`. A one-word h1 such as
  "Cash" at 28 px is light on its own, so the eyebrow and descriptor are required here.
- **Prev/next and `<title>`:** always the composed full title ("Next: Docplanner
  Payments", "Docplanner Payments — Artur Skwarek"). Short names never stand alone in
  text-only places.
- **Not proposed:** the mark or title travelling from the card into the case header.
  A shared-element title was tried and rejected on 2026-11-21.

**Risks**

- Recognition: the ZEN.COM, Twisto and Schneider "SE" marks are not known to every
  reader. On desktop the company name beside the years covers it; the phone chip has
  the mark and short name only, so "Poland launch" there depends on the Twisto mark.
- "Payments" and "Websites" are generic words; they only work with the mark attached.
- Real assets: the marks are the companies' own, already approved as one-colour link
  icons. Using them larger and as a badge is a wider use of a former employer's
  trademark; keep them one-colour, small and never as a cover element. The Schneider
  mark is the "SE" symbol from the 2007 logo (DECISIONS), not the current wordmark.
- A11y: each mark needs a text alternative that yields the full title ("ZEN.COM Cash");
  the chip's text needs 4.5:1 on glass over every cover frame, the mark 3:1.
- Reverses 2026-11-21 ("the company is no longer repeated") only in form: here the
  title no longer carries the company, so showing it once elsewhere is consistent.

---

## 3. Recommendation

**Direction A, with one loan from C:** keep "Company + Name" as the title everywhere
(new names "Twisto Poland" and "Schneider Electric Campaigns"), replace `sector` with the
descriptor line, and add the "Company" row with the linked mark to the facts card.

Why, in one sentence: it is the only direction where one string works unchanged in the
bar, the h1, the tooltip and `<title>`, it extends what the author approved today
instead of undoing it, and the descriptor closes the real gap (what the project is) at
the cost of one 13 px line.

Against the bar: A is less striking than Hepworth's statement rows. That is acceptable
here because the BRIEF puts the living covers first ("the UI around them steps back");
the title system should be exact and quiet, and the covers carry the character. If the
author wants more presence later, C's mark-in-the-bar and phone chip can be added on
top of A without renaming anything, because both use the same `name` and `tagline`.

## 4. Questions for the author

1. Names for the two bare ones: are "Twisto Poland" and "Schneider Electric Campaigns"
   right, or do you prefer "Twisto Launch" and "APC by Schneider Electric"?
2. Caption bar: may the descriptor replace the sector ("Finance", "Healthcare",
   "Internal tools"), leaving only the years on the right?
3. Phones: keep cover-only (2026-11-28), or try C's small glass chip (mark + name) on
   one card behind the dev switcher to judge it live?

## 5. Not checked

- Nothing was built: line wraps, bar height and contrast on moving covers are estimates.
- Descriptors are drafted from the existing frontmatter and chapters only; the author has
  not confirmed any of them, and ZENimator and Cash copy is still marked draft.
- Trademark guidance of the four companies on mark use was not read.

## Round 2 — Apple-style lines and header layouts

Date: 2026-12-03. The author liked A (company + name + line) and B (the line as headline) and
asked for Apple's register and a header that survives longer titles. Status: proposal; nothing
built. Research: `research-round2.md` in the session scratchpad (five portfolios, apple.com).

### R2.0 What the research changes

- Every reference puts the headline **above or outside** the facts. Nobody sets a headline in
  a half-width column beside a card. Today our `.head` is 36rem with a 15.5rem card inside
  it, so the title and intro get about 18.5rem (296 px). That is the squeeze.
- Apple pairs a **name** with **one line**, sentence case, ending in a period. Two registers:
  short and playful ("Pro further.") or a plain fact ("Now with the speed of the A16 chip…").
- Our names are often unknown ("ZENimator"), so each line must carry a fact from the page;
  a line with no fact in it is a slogan (playbook §4).

**Data model.** Two new frontmatter fields: `name` (sentence case, the big word: "Cash", "Poland launch") and
`tagline` (one line with its period). `title` is unchanged ("ZEN.COM Cash", "Twisto") and still
feeds `<title>`, tooltips and accessible names. `sector` leaves the caption bar.

### R2.2 Copy per project

Each line: (a) Apple-short, (b) plain fact, (c) what I did. **Bold** = my pick. "Support" is
the phrase in that project's `.md` that carries the claim.

**1. ZENimator** · ZEN.COM · 2026–now

| | Line | Support |
|---|---|---|
| a | Draw it. Watch it move. | "turns a designer's SVG and a short brief into a Lottie animation" |
| **b** | **From illustration to Lottie animation in minutes.** | same + "A version takes a few minutes" |
| c | The animation tool I designed and built for ZEN.COM's designers. | "I designed, built and tested it myself", "for the design team" |

Pick b: the name is unknown, so the line has to say "illustration", "Lottie" and "minutes".

**2. Cash** · ZEN.COM · 2025–2026

| | Line | Support |
|---|---|---|
| **a** | **Cash, without the branch.** | summary: "an app with no branches" |
| b | Cash in and out for an app with no branches. | intro: "to pay it in or take it out" + summary |
| c | I designed cash from the app to the ATM screen. | "the app, the screens at the machine, and the tools" |

Pick a: four words, and the fact (no branches) is inside it.

**3. Payments** · Docplanner · 2022–2025

| | Line | Support |
|---|---|---|
| a | Paid before the visit. | "doctors choose which patients pay upfront"; "pay before a visit" |
| **b** | **Payments for doctors, a wallet for patients.** | "one Payments Area"; "designed a wallet in the app" |
| c | I designed Docplanner's payments almost from scratch. | intro: "I got to design it almost from scratch" |

Pick b: a is stronger, but not every patient pays upfront ("book now and pay later" exists),
so it compresses the truth. If the author is happy with that, a is the better line.

**4. Websites** · Docplanner · 2020–2022

| | Line | Support |
|---|---|---|
| **a** | **Pages in days, not weeks.** | "A new page took days instead of weeks" |
| b | Campaign pages local teams build in days. | summary: "let Docplanner's local teams build campaign pages in days" |
| c | I co-created the web UI kit and built its HubSpot editor. | "With David Ferreira… I created"; "I then built the kit into HubSpot CMS" |

**5. Poland launch** · Twisto · 2018–2019 (fallback name: "Twisto")

| | Line | Support |
|---|---|---|
| a | Trust first. Pay later. | "Building trust was the job"; "gives you time to pay" |
| **b** | **Buy now, pay later for a country wary of loans.** | "sounded like an ordinary loan, and most Poles think badly of loans" |
| c | I handled everything digital for Twisto's Polish launch. | "handled everything digital: design, development and marketing" |

Pick b: it names the product type and the problem. "Buy now, pay later" is lower-case in the
line (sentence case); the body copy keeps "Buy Now, Pay Later".

**6. APC campaigns** · Schneider Electric · 2016–2018 (fallback name: "Schneider Electric")

| | Line | Support |
|---|---|---|
| **a** | **Monday brief. Friday draft.** | "a brief on Monday became a draft to test by Friday" |
| b | Campaign sites, emails and print for APC, made in-house. | summary; "a small in-house creative studio for APC" |
| c | I designed and coded APC's campaign pages and emails. | "I designed and coded websites and email templates" |

Longest pick: 49 characters (ZENimator); shortest: 25. Register (c) is picked nowhere: the
intro already says "I joined… I designed…", so a first-person line would say it twice.

### R2.3 Shared header parts (all three layouts)

Source order in every layout: `p.eyebrow` (Company mark + link, "· years") → `h1` (name, with a
visually hidden company when `name` ≠ `title`) → `p.line` → `.intro` → `dl.facts`.

- **One new token is needed:** `--fs-8: clamp(1.875rem, 1.5rem + 1.6vw, 2.5rem)` (30 → 40 px),
  with `line-height: 1.1`, `--tracking-tight`, `text-wrap: balance`. 28 px (`--fs-7`) is too
  small to read as a headline on a 36rem line. Needs the author's approval and a DESIGN.md row.
- **Two-tone headline (Apple's pattern):** `h1` = name, `--fs-8`, `--fw-medium`, `--text`.
  `.line` = same size, `--fw-regular`, `--soft` (5.2:1 light, 7.15:1 dark), set directly under
  the name with no gap, so the pair reads as one headline. At 40 px a 36rem line holds about
  27 characters: short picks take one line, long picks two.
- **Eyebrow:** `--fs-3`, `--soft`, existing `Company.astro` (mark + link), then "· years".
  It comes before the `h1` in the source, so screen readers hear the employer first.
- **Role with a note:** "Builder (concept, design & development)" renders as two lines, like
  Team: "Builder" in `--text`, "Concept, design & development" in `--soft`. Split on " (" in
  the template, or add an optional `roleNote`. No other role needs it.
- **Dark theme:** tokens only (`--surface`, `--line`, `--text`, `--soft`); nothing to add.
- **No-JS / a11y:** plain HTML and CSS grid; DOM order = reading order in every layout; the
  `dl` stays a `dl`; years stay in the facts too (the eyebrow is not the only place).

### R2.4 H1 "Margin card" (safe)

The text column becomes the full reading measure and the card moves out into the right
margin. Nothing is squeezed, and title, intro and chapter text share one left edge.

- **≥ 80rem (1440):** `.head { width: min(100% - 2 * var(--gutter), var(--wide));
  grid-template-columns: minmax(0, 1fr) var(--measure) minmax(0, 1fr); column-gap: 0; }`
  Eyebrow, `h1`, line and intro sit in column 2 (36rem, where they are today, but 576 px wide
  instead of 296). `.facts` sits in column 3, `grid-row: 1 / -1`, `align-self: start`,
  `margin-left: 2rem`, `width: 18rem` (was 15.5rem), top edge level with the eyebrow.
  At 1440 the right margin is 22rem, so 2 + 18 fits; at 1280 it is 20.5rem, still fits.
  Rows inside the card as today (`4rem 1fr`), scope in one column, `--fs-3`.
- **48–80rem (768):** one column at `--measure`. Order: eyebrow, name + line, intro, card.
  The card spans the measure and turns into two halves (`grid-template-columns: 1fr 1fr`,
  `column-gap: 1.5rem`): left Years, Role, Team; right Scope in one column. About 11rem tall.
- **< 48rem (390):** as today: stacked, card rows `5.5rem 1fr`, scope in one column.
  Name 30 px; the longest line wraps to three lines of 30 px, which is acceptable.
- **Risks:** the page is asymmetric (empty left margin, card right). Intended, like a margin
  note, but the author should see it. iPad landscape (1024) gets the stacked version.

### R2.5 H2 "Split headline, meta strip" (after Hepworth)

No card. The name sits in the left margin, the line leads the text column, and the facts
become one strip directly above the first visual, on the visual's own edges.

- **≥ 80rem:** same three-track grid as H1. Column 1: eyebrow, then `h1` (name, `--fs-8`,
  `--soft`). Column 2: `.line` (`--fs-8`, `--text`: here the line is the headline), then the
  intro, on the chapter text's left edge. Column 3 stays empty. Baselines of name and line
  align (`align-items: baseline` on that row).
- **Strip:** `.facts` spans all three tracks (80rem), `margin-top: 3rem`, a hairline above,
  no background. `grid-template-columns: 8rem 1.2fr 1fr 2fr; column-gap: 2rem;` each cell is
  `dt` (`--fs-2`, `--soft`) over `dd` (`--fs-3`). Scope uses `columns: 2`. ZENimator's role
  takes two lines in its cell ("Builder" / the note).
- **48–80rem:** eyebrow, name (now `--text`), line (`--soft`), intro in one measure column;
  strip at measure width as 2 × 2 (Years, Role / Team, Scope with `columns: 2`).
- **< 48rem:** stacked; strip becomes rows `5.5rem 1fr` with hairlines, no card surface.
- **Risks:** "a spec strip under the intro" was explored and set aside on 2026-11-20 and the
  author kept the card, so this reopens that. The strip adds a text block between the intro
  and the first visual, the spot where the page should speed up. Weakest of the three.

### R2.6 H3 "Title plate" (bold)

The card stops competing with the title by becoming its container: one wide `--surface`
plate holds eyebrow, name, line and the facts. The intro starts below it, alone, at full
measure. The plate is the same material and corner family as the home cards, so the case
page opens with the object the visitor just clicked.

- **≥ 64rem (1440):** `.plate { width: min(100% - 2 * var(--gutter), 56rem); margin-inline:
  auto; padding: 2.5rem; border-radius: 1.5rem; background: var(--surface); }`
  Top: eyebrow, then name + line two-tone at `--fs-8` (56rem inner width holds 40 characters
  per line, so five of six picks fit on one line). Top right, optional: the company mark on
  the existing `.tile` (4.5rem, `--bg`, soft shadow), decorative, `aria-hidden`.
  Bottom band: `margin-top: 2.5rem; padding-top: 1.25rem;` hairline above;
  `grid-template-columns: 7rem 1.2fr 1fr 2fr; column-gap: 2rem;` `dt` over `dd`, scope in
  `columns: 2`. Plate height about 17rem. The intro follows after 2.5rem, in `--measure`.
- **48–64rem (768):** plate at container width, padding 2rem; band 2 × 2 (Years, Role /
  Team, Scope in two columns).
- **< 48rem (390):** plate full width, padding 1.25rem, radius 1.25rem; band as rows
  `5.5rem 1fr` with hairlines (today's card, with the title above it); no mark tile.
- **Risks:** a grey slab at the top of every case page pushes the intro about 17rem down on
  desktop and more on phones (name, line and four fact rows before any prose). The plate and
  the first visual are two large rounded blocks close together; needs to be seen live.

### R2.7 Home card

- **Desktop caption bar** (bar 60 → 64 px). Left, two lines: line 1 = company in
  `--fw-regular` + name in `--fw-medium`, both `--fs-6`, `--g-title` ("ZEN.COM **Cash**",
  "Twisto **Poland launch**", "Schneider Electric **APC campaigns**"); line 2 = tagline,
  `--fs-2`, `--g-sector`. Right: years only, `--fs-1`, tabular. Sector is removed.
  The company stays typed next to the name, so scanning for "the Docplanner one" still works.
- **Narrow cards:** `container-type: inline-size` on `.preview`; below 26rem the tagline is
  hidden (never ellipsised: half a line is worse than none) and the bar returns to 56 px.
- **Card accessible name:** "ZEN.COM Cash. Cash, without the branch."
- **Phones:** today cover-only (2026-11-28). I would add the words **below** the cover, not
  on it: inside the same link, 0.75rem under the card, line 1 as above at `--fs-5`, tagline
  at `--fs-3`, `--soft`; gap to the next card 2rem. The cover stays clean and phone visitors
  finally learn what a project is before the tap. This reopens the decision, so it is a
  question below and should go behind the dev switcher first.
- **Prev/next tooltip:** unchanged, from `title`: "Next: ZEN.COM Cash", "Previous: Twisto".
- **`<title>`:** unchanged: "ZEN.COM Cash — Artur Skwarek". Meta description stays `summary`.

### R2.8 Recommendation

- **Copy register: "the shortest line that still carries a fact."** Sentence case, a period;
  at most six words when the name explains itself, a plain sentence of at most ten when it
  does not. Apple's own mix, plus one rule that keeps it from turning into slogans.
- **Layout: H1 "Margin card".** It fixes the actual fault (a 296 px text column) by giving
  the headline and intro the full measure, keeps the card the author chose on 2026-11-20,
  keeps one left edge for title, intro and chapters, and needs the least new CSS.
  Against the bar: H1 is correct and calm, not memorable. H3 is the one a visitor would
  remember, and the one most likely to be too heavy.
- **How to show it:** build H1 and H3 behind the dev-only switcher on one long case
  (ZENimator: longest line, longest role) and one short (Cash), light and dark, at 390, 768
  and 1440. Build H2 only if the author asks after seeing those two. Put the six picked
  lines into `src/dev/copy-variants.ts` with their (a)/(b) alternatives.

### R2.9 Questions for the author

1. Twisto and Schneider: big names "Poland launch" and "APC campaigns" with the company in
   the eyebrow, or keep "Twisto" and "Schneider Electric" as the big names (eyebrow = years)?
2. Payments: "Paid before the visit." is the stronger line, but some patients book now and pay
   later. Fair enough to use, or stay with "Payments for doctors, a wallet for patients."?
3. Phones: may name + line appear under the cover (reopens the 2026-11-28 cover-only call)?

### R2.10 Not checked, and risks

- Nothing was built: line breaks and card heights are estimates (Geist, about 0.52em a character).
- `--fs-8` is a new token and the 64 px caption bar is a new value; both need approval.
- ZENimator and Cash copy is `draft: true`; "an app with no branches" is in the summary of Cash
  variant A (not picked yet), so re-check the Cash line if another variant wins.
- Tagline contrast on glass (13 px, lightest cover frame) was not measured.
- "Poland launch" and "APC campaigns" are new names made from words in the copy, not names
  the companies used.
