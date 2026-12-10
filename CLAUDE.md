# Portfolio 2026 — arturskwarek.com

Artur Skwarek's personal portfolio (senior product designer with a web
development background). A full redesign of the current Framer site, moved to a
GitHub repo and self-hosted so the Framer subscription can be cancelled.

Status: **launch-ready on `main` (2026-12-10)**: six case studies with living
visuals, every section picked (see `docs/DECISIONS.md`; type and colour tokens in
`docs/DESIGN.md`). Pushes to `main` deploy to GitHub Pages; the domain moves from
Framer when DNS at OVH points to Pages. Current state and open items: `docs/HANDOVER.md`.
Case studies: `src/content/projects/*.md` (file name = URL slug). Side
projects and site facts: `src/data/`.

Stack: Astro 7 (static output, `build.format: 'directory'`), Node ≥ 22.
Hosting: GitHub Pages (custom domain `arturskwarek.com`; DNS and mail stay at OVH),
deployed by GitHub Actions. Repo: `github.com/ArtSkw/arturskwarek.com` (public since launch:
never commit secrets or private notes).

Commands: `npm run dev` (agents: `npx astro dev --background`, then
`astro dev stop|status|logs`) · `npm run build` · `npm run check:urls` ·
docs: https://docs.astro.build

## Where things live

| Path | What |
|---|---|
| `docs/BRIEF.md` | Creative brief: goals, audience, tone, structure, references. Source of truth for direction. |
| `docs/DECISIONS.md` | Approved decisions and open questions, dated. Read before changing direction or stack. |
| `docs/HANDOVER.md` | Where the work stands: uncommitted pieces, what's approved, open items, tools. Read first in a new session. |
| `docs/VISUALS-PLAYBOOK.md` | How we make case-study visuals, cover cards and motion: process, approved look, rejected directions, traps. Read before any project's visuals. |
| `docs/COPY-PLAYBOOK.md` | How we write case-study copy: process (interview → variants on the page → pick), structure, rules, language, tools. Read before any case-study text. |
| `docs/DESIGN.md` | Mini design system: type scale, weights, colours, layout, motion. Use its tokens, not raw values. |
| `docs/CONTENT-INVENTORY.md` | Every page, text and media file of the current Framer site. Source for migrating copy. |
| `docs/MIGRATION.md` | Framer exit plan: URLs to keep, DNS, cutover, cancelling Framer. |
| `references/` | Visual references from the author (images, links in `references/README.md`). |
| `archive/framer/` | 44 media files downloaded from the current site (git-ignored; copy what we keep into `src/assets/`). |
| `src/pages/` | Routes. `public/` is copied as-is (icons, OG image). Pages serves `404.html` and handles https + www→apex. |
| `scripts/` | `archive-framer.sh` (media backup), `check-urls.mjs` (legacy URL gate). |
| `scripts/interview/` | Local interview form for case-study copy (`node scripts/interview/server.mjs` → :4399); answers in `answers/` stay git-ignored. |
| `scripts/qa/` | QA toolkit for visuals and covers over headless Chrome (capture frames, contact sheets, speed tables, keyframe hashes, overflow, seam, live glitch checks, no-JS, throttled load). See its README. |
| `.github/workflows/deploy.yml` | Build on every push/PR; deploy to GitHub Pages from `main` (DNS in `docs/MIGRATION.md`). |

## How we work here

- Global rules: `~/.claude/CLAUDE.md`. Quality bar: `~/.claude/REFERENCES.md`.
  Before any UI, motion or 3D work read `~/.claude/CRAFT.md`.
  Before visuals, cover cards or motion for a project read `docs/VISUALS-PLAYBOOK.md`.
  Before case-study copy read `docs/COPY-PLAYBOOK.md`.
- Explore 2–3 directions (safe / bold / medium-native) before building; the
  author picks at a gate with screenshots. For every section, offer several
  stylistic variants (inspired by the references, but original), switchable on
  localhost; after the pick, delete the losing variants.
- Real assets only: never invent project screens, logos, metrics or client
  names. Metrics in case studies come from `docs/CONTENT-INVENTORY.md` or the
  author.
- Copy on the site is in English (as today) unless the brief says otherwise.
  Chat with the author is in Polish; code, commits and docs are in English.
- Decisions the author approves go into `docs/DECISIONS.md` the same day.
- Theme follows the device/browser setting by default; the toggle only changes it
  for the current visit (no long-term storage).
- Links that leave the site open in a new tab: spread `newTab` from `src/data/site.ts`
  and add `<NewTab />` inside the link.

## Must not break

- Existing public URLs keep working after cutover: `/`, `/projects`,
  `/projects/docplanner-payments`, `/projects/docplanner-web`,
  `/projects/twisto`, `/projects/schneider-electric` (or 301 to their new home).
- The site works without JavaScript for content (case studies readable, links
  usable); motion is an enhancement and respects `prefers-reduced-motion`.
- Accessibility: WCAG 2.2 AA contrast, keyboard navigation, alt text on every
  meaningful image.
- Don't cancel Framer until the new site is live on the domain and verified
  (see `docs/MIGRATION.md`).

## Verify

`npm run build` passes; `npm run check:urls` passes (fails until the legacy
routes and `404` exist — then set repo variable `CHECK_URLS=true` so CI
enforces it); Lighthouse ≥ 95 on
performance/accessibility/SEO for home and one case study, screenshots at
390 px, 768 px and 1440 px reviewed by a fresh-context reviewer.

## Non-goals (for now)

- A CMS. Content lives in the repo as files.
- A blog, unless the brief asks for one.
- Analytics or cookies that need a consent banner.
