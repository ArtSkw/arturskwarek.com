# Design system — arturskwarek.com

The site's small design system. Tokens live in `src/styles/global.css` (`:root`);
use them instead of raw values. Change a value here and there together.

## Type

Two families, self-hosted through Astro's fonts API: **Geist** (weights 400–600) for everything,
and **Rethink Sans** for headings (`.display`: the home section headings and the case-study
title; `--font-display`, `--fw-display` 600; the two home section headings use 500; 2026-12-10,
replacing Ubuntu Sans, which replaced Lato). Six sizes, the case-study hero and a fluid reading
size for case studies; "one step up" means the next token.

| Token | Size | Use |
|---|---|---|
| `--fs-1` | 12 px · 0.75rem | Timestamp, tooltip, figure caption |
| `--fs-2` | 13 px · 0.8125rem | Meta: preview caption (description · years), status line, small links |
| `--fs-3` | 14 px · 0.875rem | Secondary: card text, case-study facts and meta, footer last row |
| `--fs-4` | 15 px · 0.9375rem | Body (default) |
| `--fs-5` | 16 px · 1rem | Card titles, footer sentence |
| `--fs-6` | 17 px · 1.0625rem | Lead: hero bubble |
| `--fs-hero` | 40 → 60 px, fluid | Case-study title, the page's hero (after apple.com, 2026-12-09) |
| `--fs-read` | 17 → 18 px (fluid) | Case-study reading text: intro and chapters (with `--lh-read` 1.5, `--tracking-read` −0.008em), after apple.com's section copy (17/25) |

| Token | Value | Use |
|---|---|---|
| `--fw-regular` | 400 | Everything by default |
| `--fw-medium` | 500 | Names, headings, the greeting, emphasis — the only other weight |
| `--lh-tight` | 1.25 | Page title |
| `--lh-snug` | 1.5 | Text at 14 px and below |
| `--lh-lead` | 1.6 | Lead |
| `--lh-base` | 1.6667 | Body (15 / 25) |
| `--tracking-snug` | −0.005em | Lead |

Two tones: `--text` for what matters (names, links), `--soft` for the rest (the
home greeting too, since 2026-12-10). Links are `--text` against `--soft` prose; the underline appears only on
hover/focus (1 px, slides up from 0.35em to 0.2em).

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | #fcfcfc | #0f0f0f | Page |
| `--surface` | #f1f1f1 | #1a1a1a | Bubbles, cards, previews |
| `--text` | #171717 | #e8e8e8 | Primary text |
| `--soft` | #6b6b6b | #9e9e9e | Muted text (5.2:1 / 7.15:1 on `--bg`) |
| `--sea` | #2a74b0 | #6cb2e8 | "Gdańsk" and its wave only (4.85:1 / 8.4:1) |

Status dots: available #2fbf71 (pulses), not available #e5484d (still).

### Glass (approved 2026-11-21)

One translucent material for small controls that float over content: the floating case-study
nav and the home pill. Not for the project cards any more (2026-12-07): a backdrop blur over a
live cover dropped frames on hover and on scroll, so card captions are an opaque **plate**
(`--plate`: `--bg` light, `--surface` dark; `--plate-shadow`, static) that moves by transform and
opacity only. Tokens in `global.css`, per theme:

| Token | Light | Dark |
|---|---|---|
| `--glass-bg` | white 46% | rgb(20 18 28) 55% |
| `--glass-blur` | blur 24px · saturate 1.9 · brightness 1.05 | blur 24px · saturate 1.4 · brightness 0.7 |
| `--glass-spec` / `--glass-spec-soft` | white 85% / 35% | white 22% / 10% |
| `--glass-shadow` | 0 1px 2px black 4% + 0 10px 30px −6px violet 18% | 0 10px 30px −6px black 55% |
| `--glass-shadow-soft` (floating nav) | 0 1px 2px black 3% + 0 6px 20px −8px violet 12% | 0 6px 20px −8px black 40% |

Light catches the edge facing up (`--glass-spec`, a softer glint below); a shadow lifts it;
never a hairline. Write `-webkit-backdrop-filter` before `backdrop-filter`: the minifier
keeps only the last of the pair, and Chrome reads only the unprefixed one. The small
play/pause buttons on visuals are a separate, theme-inverted control, not this material.

## Layout

- Text column `--measure` 36rem; gutters `--gutter` clamp(1rem, 2vw, 1.5rem).
- Wide content (`.bleed`: work previews, side-project cards, case-study visuals) is
  capped at `--wide` (80rem · 1280 px) plus gutters.
- Case studies: one column; prose is `--fs-read`; from 48rem title + intro on the left and
  a facts card (`--surface`, 1.25rem corners) beside both; a centred nav (face · previous
  · reading progress · next · theme) on a `--surface` tile that turns into a
  frosted-glass pill on scroll. The progress bar is 40×4px, track `--text` at 14%.
- Nested corners are concentric: outer radius = inner radius + padding.
- Icons: 24-grid outline, stroke 2 (renders 1.5 px at 18 px), `currentColor`.
- Hit areas: icon buttons ≥ 40 px, 44 px on touch (`pointer: coarse`).
- Radius `--radius` 1rem for previews and cards; bubbles 1.5rem with one 0.1875rem
  "tail" corner toward the speaker.

## Motion

- Easing `--ease-out` cubic-bezier(0.2, 0, 0, 1); springy pops
  cubic-bezier(0.34, 1.36–1.56, 0.64, 1) for small objects (bubble, marks, icons);
  `--ease-snap` cubic-bezier(0.23, 1, 0.32, 1) for presses (moves on the first frame);
  `--ease-drawer` cubic-bezier(0.32, 0.72, 0, 1) for a panel sliding in or out (the card hover plate).
- UI feedback 150–250 ms; the bubble pop 640 ms; ambient loops (wave, status
  ping) 2.4–2.8 s.
- Text never fades in from invisible: entrances animate transform only.
  Exception: the home intro, which hides then reveals content once per session,
  is skippable by any input and has a 4 s fail-safe (Base.astro).
- Press: `scale: 0.96` on buttons, never smaller, down 100 ms, back 180 ms (`--ease-snap`); cards
  sink 1.5–2% through an inner wrapper (the link never shrinks). Hover-only movement sits behind
  `@media (hover: hover) and (pointer: fine)` (no sticky hover after a tap).
- Tooltips: 400 ms delay on the first, then instant while the pointer stays on the
  group; enter and exit with ease-out (never ease-in).
- Icon swaps cross-fade: opacity 0 → 1, scale 0.25 → 1, blur 4 px → 0, 300 ms
  cubic-bezier(0.2, 0, 0, 1).
- Name transitioned properties; never `transition: all`.
- `@keyframes` names are global even in scoped component styles: prefix them with the
  component (`tb-drift`, `tl-back`). Two components once shared `drift` and one silently
  overrode the other.
- Everything has a `prefers-reduced-motion: reduce` path.

### Case-study visuals (approved 2026-11-20)

- Spotlight (lift, zoom, pop) only what shows product value: a feature, data, a real
  interface state, content. Never a plain button or CTA on its own; it says nothing
  about the product.
- A lifted fragment scales up in place over its own copy (no offset), so the static
  original never shows underneath.
- Decorative brand shapes: a few (3–4, mixed colours and forms, taken from the brand's
  own files) that live through the whole loop behind the content: glide in once from
  beyond the nearest edge, then float loosely near the corners, each at its own pace,
  spinning about their own centres (one turn per ~6–9 s) while the content changes. Per-shot sets flying in and out, and shapes
  travelling on arcs, were tried and rejected: they read as orbiting, not floating.
- Transitions: entrances 0.75–0.9 s ease-out, exits 0.55–0.65 s ease-in; anything
  faster reads as frantic, slower as a slideshow.
- In project visuals, elevation is a subtle shadow, never a border; an element with a shadow
  gets no border, hairline or white backing that reads as a rim (approved 2026-11-21). Not a
  site-wide rule: the author decides per place — the home page's project cards have a subtle
  border at rest and a shadow only on hover (2026-11-23).

## Edge

Cover cards (`.edge`) and case-study visual frames carry a 1 px gradient hairline, after
linear.app: lit from the top-left corner, fading towards the opposite one, about as strong as a
1 px #e8e8e8 border (`--edge-hi` → `--edge-lo`, light and dark values in `global.css`). Drawn by a
masked `::after`, static. The hover bar (`.plate-bar`) is always dark (`--plate`, `--plate-text`,
`--plate-soft`) with its own hairline lit from the top; on fine pointers it is dark glass (80%,
saturate 180% + blur 20 px, only while hovered or focused). Not for other UI unless the author says so.

