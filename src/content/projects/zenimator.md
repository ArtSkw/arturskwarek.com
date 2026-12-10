---
# Copy: variant C "Taste as rules" picked 2026-12-03, revised to C+ with the author's notes (see
# docs/DECISIONS.md "ZENimator — 2026-12-03"). Sources: interview round 1 (private,
# scripts/interview/answers/zenimator.md), the author's notes in chat, and the public repo
# github.com/ArtSkw/zenimator-app (README, release notes, history); notes in
# archive/zenimator/INVENTORY.md (git-ignored).
title: ZEN.COM ZENimator
summary: "ZENimator, a standalone app I designed and built for ZEN.COM’s design team: an agent turns a designer’s own illustration into a Lottie animation, with files ready for developers on web and mobile."
intro:
  - "At ZEN.COM, motion went to a freelancer or an agency, or was made by hand by whoever on the team had time between projects. One animation could take weeks to reach the app."
  - "In April 2026 I started ZENimator on my own initiative. I designed, built and tested it myself, in code, and set it up as a standalone app for the design team. It turns a designer’s SVG and a short brief into a Lottie animation."
company: ZEN.COM
sector: Internal tools
descriptor: "Internal tool that turns images into export-ready animations"
years: 2026–now
order: 2
role: Designer & builder
team: Me + ZEN.COM Design Team
teamSize: 14 people testing it daily
scope: [Product Concept, Product Design, Front-end Development, AI Agent Design, Motion Design]
chapters:
  - |
    A Claude Code agent reads the illustration’s real paths, writes a script that builds the animation, renders frames and judges them, then fixes what looks wrong before the designer sees anything. Its notes and the frames it is checking stream into the app as it works. The designer can also skip the brief: the tool reads the artwork and drafts one, with the beats, what must stay true to the drawing, and how it ends.

    The animation uses the designer’s own artwork, not a redrawn copy.
  - |
    The first version ran on a pipeline of my own. Since v1.1 the engine builds on Diffusion Studio’s open-source text-to-lottie framework: it was already tuned for Lottie, and its motion looked better out of the box, whichever model ran it. The harness around the agent, its skills and its rules are mine. The rules came from the 14 people on ZEN.COM’s design team, who tested it daily on their own projects. A blink closes all the way. A breath changes the body’s shape, not only its size. Gear a character wears never floats off. When the agent kept talking its way around a written rule, I turned the rule into an automatic check every animation has to pass.

    Because the rules sit in the tool, animations keep one motion style across ZenDS, whoever makes them.
  - |
    Designers refine by talking to the same agent or with controls built from the scene’s motion, and text goes into editable slots, so a speech bubble resizes to fit a translation. Exports run from Lottie and video to ready packs for web, React Native, iOS, Android and Flutter.

    A version takes a few minutes, so designers can try several takes on an animation or a screen transition. A good take plus a few minutes of tuning gives developers a file for their platform in about ten minutes. Animations made this way run in the app’s hubs, such as Transfer Hub and Cash Hub, in splash screens and in web onboarding for business customers.
draft: true
---
