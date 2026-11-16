# Content inventory — current Framer site

Snapshot of https://arturskwarek.com taken 2026-11-16 (Framer, last published
2026-08-13). This is the source for migrating copy; it is not a design spec.
Media URLs per page: `scripts/framer-media.tsv` (44 files); download them with
`scripts/archive-framer.sh` into `archive/framer/`.

## Site map

| URL | Title |
|---|---|
| `/` | Artur Skwarek \| Product Designer & Developer |
| `/projects` | Selected projects (index) |
| `/projects/docplanner-payments` | Docplanner Payments |
| `/projects/docplanner-web` | Docplanner Websites |
| `/projects/twisto` | Twisto - BNPL |
| `/projects/schneider-electric` | Schneider Electric |
| `/404` | Not found |

Meta description (same on every page — new site should write one per page):
"Product designer with a background in web development and 8+ years of
experience in the digital products industry. Focused on creating exceptional
user experiences." OG image: `framerusercontent.com/assets/rukyx7QsGQ1TBsPPpKc7c80234.png`.

## Home `/`

Anchors: `#home`, `#projects`, `#services`, `#other`. Hero has a video
(`RPrLVwuptXiNSZg201TiCNO8.mp4`).

- **Hero:** "Hi! I'm Artur — a product designer with a web development
  background." CTA "Let's talk" → https://cal.com/artur-skwarek
- **I worked for:** logo row — ZEN.COM, Docplanner, Twisto, Schneider Electric (SVG).
- **I helped building:** Docplanner Payments (Healthcare) · Docplanner
  Websites (Healthcare) · Twisto – Buy Now, Pay Later (Finance) · Schneider
  Electric – Marketing (Energy management).
- **I specialize in:**
  - Product Design — UX research, Product strategy, UI & Prototyping
  - Web Development — Front-end, Back-end, AI-native workflows, No-code tools
  - Brand Design — Brand identity, Visual design, Motion design
- **I believe in:**
  - Function over form — "Self-taught and purpose-driven, I focus on design
    that works and brings measurable value to users & businesses."
  - Human at the core — "I work with people, for people—driven by empathy,
    human creativity and passion to build better products."
  - Evolving journey — "Design isn't perfect—it's a journey. I intend to stay
    open, adapt, and craft solutions addressing current needs."
- **I worked as:**
  - Senior Product Designer — ZEN.COM — 2025–Now — Remote, Gdańsk, Poland
  - Product Designer — Docplanner — 2022–2025 — Barcelona, Spain
  - Web Developer — (Docplanner) — 2020–2022 — Warsaw, Poland
  - Digital Marketing Ninja — Twisto — 2018–2019 — Hybrid
  - Marketing & Web Specialist — Schneider Electric — 2016–2018
- **I also enjoy:** Knowledge sharing · Travelling · Making music · Family time
- **Summary line:** "8+ years in the digital products industry. Focused on
  exceptional user experience design."
- **Footer:** "I am also available here:" LinkedIn
  (linkedin.com/in/arturskwarek), GitHub (github.com/ArtSkw), X
  (x.com/ArtSkwar), art.skwar@gmail.com · "2026 | Made with love in Gdańsk."

Note: the location/work-mode lines in "I worked as" are flattened in the HTML;
confirm which line belongs to which role before reuse.

## Projects index `/projects`

"Selected projects": the four case studies with sector tags. Note the
inconsistency: Twisto is "Book now, pay later" here and "Buy Now, Pay Later"
on home.

## Case study template (all four)

Title → intro (2 paragraphs) → Role / Team (+ size) / Scope → body with 3–4
images → "Request full case study" (mailto with subject "Hi! 👋 Case study
request") → footer.

### Docplanner Payments `/projects/docplanner-payments`

- Role: Product Designer · Team: Product & Tech, 11 people · Scope: Product
  Strategy, Product Research, UX Research, User Testing, UI & Prototyping
- Intro: Docplanner introduced online consultations with payments in 2020; in
  2022 Artur joined to deliver a new end-to-end payment desktop and app
  experience for patients and healthcare providers.
- Doctors: new Payments Area inside the Docplanner SaaS account — upfront
  payments, ad hoc requests, Book Now Pay Later; centralised dashboard for
  finances and calendars; "verified review" label for patients who paid
  through the system.
- Patients: in-app wallet — saved cards, one-tap payments, payment history and
  status, linked to visits in the medical history.
- **Outcome (launch 2024):** adoption in all 6 countries, **€2.8M TPV**,
  **>€1M yearly revenue**, **16% QoQ growth**.

### Docplanner Websites `/projects/docplanner-web`

- Role: Web Developer · Team: Global Web, 6 people · Scope: Web Development,
  UX Testing, Design System, Data Analytics, Documentation
- Joined Global Web in 2020 (front-end and technical implementation).
- With brand designer David Ferreira, led the first comprehensive Web UI kit —
  foundation for hundreds of doctor/specialist websites and landing pages
  across **13 countries**.
- Implemented the system in HubSpot CMS for local content teams; one of the
  biggest improvements for the Global Web team.
- Also built the corporate site and career pages (Vue.js, Nuxt, Twig, Symfony).

### Twisto – BNPL `/projects/twisto`

- Role: Jack-of-all-trades · Team: Typical startup, 6 people · Scope: Product
  Marketing, Brand Design, Motion Design, UI & Prototyping, Web Development,
  Data Analytics
- Founding team for Twisto's entry to Poland (first foreign market) in 2018;
  all things digital — design, development, marketing. Web framework: Django.
- Helped build Twisto's first unified design system with the Prague product
  team (app + brand); created the brand book for the Polish market.
- **Outcome:** one of Poland's leading BNPL services in 2019, **200k+
  transactions in under a year**.
- Media includes two GIFs (motion work).

### Schneider Electric `/projects/schneider-electric`

- Role: Marketing & Web Specialist · Team: Marketing Team, 5 people · Scope:
  Product Marketing, Brand Design, DTP Design, Graphic Design, Web Development
- Joined the global marketing team in 2016 (company in 100+ countries): brand
  websites, email templates, social creatives, DTP.
- Took over design and more complex web development to remove dependency on
  other departments; built best practices with Creative and Tech; delivered
  for Schneider Electric and APC.
- Stack: Bootstrap + vanilla customisations, Salesforce as CMS; DTP with
  graphic designer Dominik Bryński.

## Gaps worth filling in the brief

- No ZEN.COM case study although it is the current role.
- No per-page meta descriptions or OG images.
- Case studies end in "request by email" — decide what can be public.
