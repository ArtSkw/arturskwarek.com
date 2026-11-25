# Cover motion system

The shared motion language of the animated home covers (motion audit by Fable 5.2, approved by the
author 2026-11-25). Every animated cover follows it, so covers that show very different things (a
website, a phone app, a printed brochure, a video) still move alike. It is a set of bands and rules,
not one cover's values copied onto another: each cover picks its values inside the bands to suit its
content. Code: `src/scripts/cover-motion.ts` (curves, scroll profile, move durations); read it with
`docs/VISUALS-PLAYBOOK.md`.

Units: H = the card's height. Measure a loop before and after a change (frames every 100 ms, on-screen
translation speed by phase correlation, plus mean frame change for zooms, fades and cuts).

## Speeds (cruise, H/s)

| Content | Desktop card | Phone card | Profile |
|---|---|---|---|
| Dense website (small type, under 0.45× of its source) | 0.30–0.45 | 0.35–0.55 | steady |
| Marketing page, a recap skim (large type) | 0.45–0.65; up to 0.8 for a page just watched being built | 0.5–0.8 | steady |
| App screen (the device glides) | 0.12–0.25 | 0.15–0.25 | CALM |
| Print with body text | 0.03–0.08 | 0.05–0.15 | CALM |
| Display type, a poster | 0.08–0.20 | 0.10–0.25 | CALM |
| Video | camera still | camera still | — |

- A scroll is `travel()` / `scrollOver()`: a ramp in of 700–800 ms, a constant cruise, and a ramp out
  only while a move, cut or zoom takes over. It is still at ≥ 50% of cruise when the hand-over
  starts. Never a visible stop at a foot.
- Pages of one type within a cover stay within ±15% of each other.

## Moves between shots

- Duration by on-screen travel: `moveMs(d) = 720 · d^0.4` ms within 600–900 (≈ 720 ms for 1 H,
  800 for 1.24 H, 850 for 1.5 H). Peak ≤ 4 H/s on desktop.
- Keep shot-to-shot travel ≤ 1.4 H: shrink the gap on the plate rather than speed up.
- Zooms: ≥ 1000 ms per octave (minimum 700 ms), interpolated in log space.
- A cut (Schneider's green): 1.0–1.2 s. A loop seam: 1.0–1.8 s in the cover's own vocabulary.

## Curves (one set; a cover may keep one signature curve)

| Token | cubic-bezier | Use |
|---|---|---|
| TRAVEL | .42, 0, .30, 1 | the camera between shots, paper turning: moves at once, long settle |
| ZOOM | .45, 0, .22, 1 | zooms, pull-backs, pushes |
| CALM | .4, 0, .6, 1 | drifts, slow pushes, fades of 400 ms or more |
| SETTLE | .25, .1, .25, 1 | UI landing: a carried module, a cursor, a section, a phone settling |
| DISSOLVE | .2, 0, 0, 1 | in-place fades of 300 ms or less |
| LEAVE | .5, 0, .75, .35 | an accelerating exit into a cut |

No overshoot anywhere. Schneider keeps its green cut's own recede curve (.22, .8, .3, 1).

## Holds and rhythm

- First frame: 300–500 ms still, then a ramp of ≥ 700 ms. Frame 0 is a finished composition and the
  reduced-motion still.
- After a transition: ≥ 500 ms before the next move. In-place dissolve series: ≥ 950 ms per item,
  at most 3 after the first. An image-led shot ≥ 1.2 s, a text-led shot ≥ 2 s.
- Nothing fully static for more than 1.2 s (except while a video plays): a resting shot drifts (print
  band) or pushes ≤ 2%/s.
- About one accent (a peak above 2 H/s, or a cut) per 3 s; micro-UI accents count as one phrase.
- At most one camera move + one content motion + micro-UI at a time. A drop or tap target is still
  when it is hit. No periodic zoom pulse near 0.2 Hz (a camera "breath" ≤ 4%).
- Loops 16–22 s, 4–5 acts. The seam reuses the cover's own transition; no two layers overlap at a
  dissolve seam.

## Framing

- **The website frame is one thing on every cover** (`siteFrame()` in `cover-motion.ts`, edge and
  shadow as `--cover-site-radius` / `--cover-site-shadow` in `global.css`): on a desktop card 0.9 of
  the card wide, 5% of its width in from each side and the same distance under its top, the bottom
  running off (at a page's foot, the same distance of plate under it); radius 1.4cqw; one subtle
  neutral shadow. On a phone card (< 450 px) edge to edge from the card's top, nothing cropped at the
  sides, no zoom inside the frame. Sheets of other kinds (an ad, a printed page) use the same edge and
  shadow.
- **No fragments**: while a shot rests, nothing of another shot shows at the card's edges (not a
  neighbouring page, not the next asset's corner). Neighbours sit far enough away for the camera's
  widest view, including a pull-back. Gate: `node scripts/check-cover-fragments.mjs <cdp> 1440` and
  `390` must print `clean` for every cover.
- Other framed objects (a device): side margin 5% of the card on desktop, 4% on a phone card; top
  margin equal to the side margin; the bottom runs off.
- A bleed runs ≥ 4% past every bled edge. A margin between 0 and 3% is never used.
- Minimum scale against the source: websites 0.35× desktop, 0.28× phone; app screens 0.50× desktop
  (screen ≥ 190 px), 0.40× phone (≥ 150 px). A print headline is never cut by the card's edge at rest.
  Pulling back below these floors only for a non-UI "wall" (Twisto's brand grid), once per loop.
- Phone cards get their own key poses, 10–30% closer (not the desktop composition squeezed).

## Performance

Transform and opacity only in a composited animation; discrete properties (z-index) in their own
animation; never animate opacity on SVG children (use separate boxes). Only frame 0's images load
with the page (`loading="eager"`); the rest are `lazy` and the script switches them to eager when the
card comes near (an IntersectionObserver, rootMargin 100%), so no-JS and reduced-motion visitors load
one frame. Rebuild after a resize only once it settles (~150 ms). A design unit made of cq units in a
custom property resolves where it is used: set it in px from the script when nested containers sit in
between. Sample at 60 fps and drop keyframes that only repeat their neighbours. No animated blur.
Velocity continuous at every joint; hand-overs overlap 30–50% of the shorter move.
