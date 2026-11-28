# Cash (ZEN.COM) — extraction prompt for the author's Claude project

The author pastes the prompt below into his Claude project for ZEN.COM (a year of project work and
context). The answer is the raw material for the first draft of `src/content/projects/cash.md`,
written by the rules in `docs/COPY-PLAYBOOK.md`. Save the answer in the Cash workspace as
`scripts/interview/answers/cash-extraction.md` (git-ignored: it may hold internal details).

---

## Prompt (copy from here)

I'm writing a short portfolio case study about my work on **Cash at ZEN.COM**: the cash products I
designed as Senior Product Designer (2025–now). Use everything in this project — documents,
chats, specs, research, metrics, decisions — and pull out the facts I need. This is extraction,
not writing: give me raw material, not polished copy.

**Rules**
- Facts only, each with where it comes from in this project (document or chat name, date).
  If something is your inference, label it "inference". Never invent numbers, names, dates,
  quotes or outcomes; if a fact is missing, write "not found".
- Mark every item **[public]** (already published or clearly fine to show), **[ok-with-care]**
  (fine as a rounded or relative figure, e.g. "+67%") or **[internal]** (must not go on a public
  website: partner terms, unreleased plans, security details, personal data, anything under
  contract). When unsure, mark [internal].
- Separate **achieved results** from **targets, forecasts and ideas**. Give the period for every
  number (month/quarter/year) and what it is measured against.
- Keep my contribution separate from the team's: what **I** decided, designed, tested or changed,
  versus what the team or partners did. Name the people I worked with and their roles.
- Plain English, short bullet points. No marketing language.

**What I need**

1. **Context.** What ZEN.COM is in one or two lines; what "Cash" covers (deposits, withdrawals,
   transfers, cash pick-up, top-ups at retail or ATMs…); who uses it and in which countries; the
   partners and their role (e.g. Euronet, Ria) and when each partnership started or launched.
2. **The problem.** What was missing, broken or costly before my work — for users, for the
   business, for operations or support. Concrete symptoms: drop-off, complaints, tickets, manual
   work, fees, time to complete, trust or compliance issues.
3. **My role and team.** My title; team name and size (and how it changed); who I worked with
   (PM, engineering, compliance, partners, other designers); the period of each project.
4. **What I did, project by project** (list each cash project separately): the goal, the key user
   insights or research (method, how many people, what we learned), the main design decisions and
   the trade-offs behind them, what was tested or validated and how, and what shipped and when.
5. **Outcomes for the team and the company.** Achieved numbers with period and baseline: gross
   profit, revenue, volume, number of transactions, active users, conversion or completion rates,
   time to complete, support tickets, costs saved, new markets or partners launched. Include the
   CV figure "cash gross profit +67% to €290K/month by Jun 2026" with its source and baseline.
   Also practical outcomes: faster releases, fewer manual steps, a reusable pattern or component.
6. **Three strands for three visuals.** The case study has three chapters, each opened by an
   animated product view rebuilt from my Figma files. Suggest the three strongest strands of the
   work (e.g. a key user flow, a partner integration, an operations or admin view), each with: the
   screens or flow that show it best, the problem it solved, my decision, and its outcome.
7. **Quotes and moments.** Short verbatim feedback from users, partners, stakeholders or the team
   about the work, with source; any moment I could tell in one sentence (a launch, a hard
   constraint, a turnaround).
8. **Public sources.** Any press releases, blog posts, app store notes, partner announcements or
   articles about ZEN.COM's cash features or partnerships (title, outlet, date, URL if known).
9. **Fact card proposal.** Role, team + size, years, and 5–8 scope items supported by the facts
   above (e.g. Product Strategy, UX Research, User Testing, UI & Prototyping, Partner
   Integrations), design-first.
10. **Gaps.** What you couldn't find that a recruiter would expect (a baseline, a result, my part
    in a decision), so I can answer it in an interview.

Format: the ten numbered sections above, bullets inside, tags [public] / [ok-with-care] /
[internal] on every fact, source in brackets at the end of each bullet.
