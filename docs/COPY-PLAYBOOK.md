# Copy playbook — case-study text

How we write case-study copy (`src/content/projects/*.md`). Distilled from rewriting Schneider,
Twisto, Docplanner Websites and Docplanner Payments (2026-11-28). Decisions and sources per project:
`docs/DECISIONS.md` → "Copy — 2026-11-28". Read this before drafting any case study.

## 1. Process

1. **Gather before writing.** Sources, in order of trust: the author's answers → the author's own
   decks, boards and files (Figma MCP; facts only) → public sources (press releases, company pages,
   trade press; primary over secondary). Never invent a fact, number, name or outcome.
2. **Map the three visuals first.** Each chapter covers the strand of work its visual illustrates
   (e.g. Websites: UI kit → HubSpot editor → other sites). Read the slot entries in `DECISIONS.md`.
3. **Interview, short.** 5–6 questions per round in the local form (`scripts/interview/`, see §6),
   clickable answers plus one field each; aimed at gaps in the draft, never in chat. Answers may be
   jokes or blunt: only facts go on the page; "off" = private; blank = make the claim smaller. Don't
   push for numbers the author doesn't have. More rounds when copy needs new facts.
4. **Research in the background** while the author answers (a Sonnet agent with a tight brief:
   facts + URL + date + verbatim quote, and a list of what couldn't be verified).
5. **Variants on the page**, not in chat: 2–3 variants in `src/dev/copy-variants.ts`, switched in
   place on the case-study page in `astro dev` (`src/dev/CopySwitcher.astro`). In chat: what
   changed, word counts, and the 2–3 judgement calls to check. Never paste the full copy in chat.
6. **After the pick:** the winner goes into the `.md` (quote YAML strings that contain ": "), the
   slug's variants are deleted, the pick and the source of every number go into `DECISIONS.md`,
   `npm run build` and `npm run check:urls` pass.

## 2. Structure that worked

- **Intro, problem first** (two short paragraphs): what was wrong, for whom, and why it mattered;
  then the author's entry ("I joined … in 2020 as …"), ideally echoing the author's own wording.
- **Three chapters, balanced** (~85–115 words each, two paragraphs each), each ending on an
  outcome. Total ~350–400 words. Design before code where the author did both.
- **Fact card:** Role (the author's real title, even "Jack-of-all-trades"), Team + size (growth
  can be shown: "5 → 11 people"), Years (inclusive: left in Dec 2019 = "2018–2019"), Scope 5–8
  items that the text supports, design-first ordering.
- **Summary** (meta description): one line naming the product, the audience and the scale.

## 3. Rules

- **Own the contribution:** "I designed / I built / I ran", per the recruiters' "I observed X. Did
  Y. My decision brought Z." Use "we" only for team decisions. Name collaborators who matter
  (David Ferreira, Filip Wos, Dominik Bryński…), never with links.
- **Every case study shows what the work did for the team and the company**, not only personal
  growth: a practical outcome (days instead of weeks, fewer developer requests) and a real result.
- **Company results are context, never the author's result.** Frame them as "Twisto reported…",
  "Doctoralia tells doctors…", "Schneider's 2018 results credited…". No implied causation.
- **Visuals are evidence, not the subject.** Describe the body of work; never "this brochure",
  "pages like these", or per-asset credits.
- **Ranges, not samples:** don't list three campaigns as if they were all ("from seasonal offers
  to health awareness campaigns"); don't list languages ("in several languages").
- **No over-description** of a site's sections; one clause on what it was for is enough.
- **Facts beat memory.** If the author's old deck and the interview disagree (21 vs 30 days),
  leave the detail out or ask; record it as open in `DECISIONS.md`.

## 4. Language (English on the site, US spelling)

Plain, concrete, first person. Cut on sight: seamless, streamline, robust, leverage, elevate,
empower, crucial, pivotal, foster, "solid foundation", "making sure…", "not only… but", trailing
"-ing" clauses ("ensuring…", "highlighting…"), forced triads, inflated significance, slogans.
Test each sentence: could it be about anyone? Then cut it or ground it in a fact. Em dashes are
not a default connector. Sources: Wikipedia "Signs of AI writing", GOV.UK words to avoid, Paul
Graham "Write simply"; the `miodkuj` skill's specificity ladder (never invent specificity).

## 5. Recruiter frame (author's references)

Lead with the work; the first lines carry the story (10-second test); problem → decisions and
trade-offs → measurable outcome; craft with reasoning; the site opens the door, depth is for the
interview — don't overload the page. (Jared Tredly / Shopify, Radu Vucea, Verified Insider "How to
pivot your design career", damianskotzke.com/projects/miro-spaces, anarodrigues.design.)

## 6. Tools

- **Interview form:** `node scripts/interview/server.mjs` → http://localhost:4399. Add a study or
  a round as an entry in `STUDIES` in `scripts/interview/index.html` (`chips`, or `groups` of
  chips with labels; `text` optional). Answers autosave to `scripts/interview/answers/<study>.md`
  (git-ignored; private context, never committed).
- **Copy switcher:** removed from the tree at launch (2026-12-10, no variants were open). For a new
  round, restore it with `git checkout 90818da^ -- src/dev` and its two lines in
  `src/pages/projects/[slug].astro`, then delete it again after the pick. Add variants under the
  slug in `src/dev/copy-variants.ts`; the panel shows
  word counts and the meta summary. Variants may override intro, role, team, teamSize, scope and
  chapters (not years). Click through them in headless Chrome before telling the author.
- **Figma:** decks and boards are read with `get_metadata` (text layer names) and `get_screenshot`
  of the final build of each slide column; big FigJam boards: extract sticky text to a file and
  give it to a Sonnet agent with a precise brief (problems, decisions, achieved vs target numbers).
- **Blocked pages** (Medium behind Cloudflare): ask the author for screenshots; JS-rendered
  counters: read them in headless Chrome after scrolling.
