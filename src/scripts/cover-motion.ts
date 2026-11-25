// The home covers' shared motion language (motion audit by Fable 5.2, approved 2026-11-25; the
// rules are in docs/MOTION.md). One set of curves and one scroll profile for every animated cover,
// so moves between shots, scrolls, zooms and dissolves feel the same whatever a cover shows.

export type Ease = (u: number) => number;

// A CSS-style cubic-bezier(x1, y1, x2, y2) as a function of progress.
export const bez = (x1: number, y1: number, x2: number, y2: number): Ease => {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t, sy = (t: number) => ((ay * t + by) * t + cy) * t, dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x; for (let i = 0; i < 8; i++) { const d = sx(t) - x; if (Math.abs(d) < 1e-5) break; const s = dx(t); if (Math.abs(s) < 1e-6) break; t -= d / s; }
    return sy(Math.min(1, Math.max(0, t)));
  };
};
export const LIN: Ease = (u) => u;

// The easing set. No overshoot anywhere.
export const TRAVEL = bez(0.42, 0, 0.3, 1);    // the camera between shots, paper turning: moves at once, long settle
export const ZOOM = bez(0.45, 0, 0.22, 1);     // zooms, pull-backs, pushes
export const CALM = bez(0.4, 0, 0.6, 1);       // drifts, slow pushes, fades of 400 ms or more
export const SETTLE = bez(0.25, 0.1, 0.25, 1); // UI landing: a carried module, a cursor, a section, a phone at the seam
export const DISSOLVE = bez(0.2, 0, 0, 1);     // in-place fades of 300 ms or less
export const LEAVE = bez(0.5, 0, 0.75, 0.35);  // an accelerating exit into a cut

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
// Progress of t through [t0, t1], eased.
export const seg = (t: number, t0: number, t1: number, e: Ease = LIN) => e(clamp01((t - t0) / (t1 - t0 || 1)));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;

// A move between shots takes longer the further it goes, but not proportionally: 720 · d^0.4 ms
// for d card-heights of travel on screen, within 600–900 ms.
export const moveMs = (d: number) => Math.round(Math.min(900, Math.max(600, 720 * Math.pow(Math.max(d, 0.01), 0.4))));

// The scroll profile: distance after x ms of a scroll whose speed rises smoothly (smoothstep) from 0
// to v over `ramp` ms, then holds. Constant speed is the point: a page is read while it moves.
export const travel = (x: number, v: number, ramp: number) => {
  if (x <= 0) return 0;
  if (x < ramp) { const u = x / ramp; return v * ramp * (u * u * u - (u * u * u * u) / 2); }
  return v * (x - ramp / 2);
};

// A scroll of `dist` over `T` ms: speed-up over rampIn, cruise, slow-down over rampOut (rampOut 0:
// it ends at full speed, for a scroll that hands over to a move while still going). Returns
// position(x) and the cruise speed.
export const scrollOver = (dist: number, T: number, rampIn: number, rampOut: number) => {
  // (a scroll shorter than its two ramps: the ramps share its time; nothing to scroll: stand still)
  dist = Math.max(0, dist); T = Math.max(1, T);
  if (rampIn + rampOut > T) { const k = T / (rampIn + rampOut); rampIn *= k; rampOut *= k; }
  const v = dist / Math.max(1, T - rampIn / 2 - rampOut / 2);
  const at = (x: number) => {
    if (x <= 0) return 0;
    if (x >= T) return dist;
    if (x < rampIn) return travel(x, v, rampIn);
    if (rampOut > 0 && x > T - rampOut) return dist - travel(T - x, v, rampOut);
    return v * (x - rampIn / 2);
  };
  return { at, v };
};

// The website frame (docs/MOTION.md, Framing): the same on every cover. On a desktop card 0.9 of the
// card wide, 5% of its width in from the sides and the same distance under its top, the bottom
// running off; on a phone card (< 450 px) edge to edge from the card's top, nothing cropped.
export const siteFrame = (W: number) => (W < 450 ? { x: 0, y: 0, w: W } : { x: 0.05 * W, y: 0.05 * W, w: 0.9 * W });
