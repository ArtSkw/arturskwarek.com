// Lean keyframes for WebKit (2026-12-10). The visuals sample their motion densely (one keyframe every few ms,
// up to ~1100 per track). Chrome finds its place in a keyframe list at once; WebKit walks the list, every
// frame, for every animation, and the home page fell to a few frames a second in Safari (hovers stuttered,
// covers lagged). lean() keeps only the keyframes the motion needs: a keyframe goes when straight-line
// interpolation between its kept neighbours lands within a hair of it (0.3 px, 0.05°, 0.0004 of a scale, half a
// step of 8-bit opacity, 0.15% of an em travel), so what plays is the same motion, drawn with fewer points.
//
// Values interpolate number by number when two keyframes share their shape ("translate(#px, #px) scale(#)"),
// which is what the sampled tracks produce; where the shape changes (a "none", a different function list) both
// sides are kept as they are. Tracks with per-keyframe easing, composite, missing offsets or matrices are
// returned untouched.
type KF = Keyframe & Record<string, unknown>;

const NUM = /-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;
const META = new Set(['offset', 'easing', 'composite', 'computedOffset']);

const tolOf = (key: string, unit: string, range: number) =>
  key === 'opacity' ? 0.002 : unit === 'px' ? 0.3 : unit === 'deg' ? 0.05 : unit === '%' ? 0.02 : unit === 'em' || unit === 'rem' ? Math.max(1e-4, range * 0.0015) : 4e-4;

export const lean = <T extends Keyframe>(frames: T[]): T[] => {
  const kf = frames as unknown as KF[];
  if (kf.length < 8) return frames;
  if (kf.some((k) => typeof k.offset !== 'number' || ('easing' in k && k.easing !== 'linear') || 'composite' in k)) return frames;
  const keys = Object.keys(kf[0]).filter((k) => !META.has(k)).sort();
  if (!keys.length || kf.some((k) => Object.keys(k).filter((x) => !META.has(x)).sort().join() !== keys.join())) return frames;

  // Each keyframe as a shape (the text with its numbers taken out) and a vector of its numbers.
  // (a shape keeps its units, so one run of a shape has one set: units[i] and owner[i] belong to keyframe i)
  const shape: string[] = [], vec: number[][] = [], units: string[][] = [], owner: string[][] = [];
  for (const k of kf) {
    let s = '';
    const v: number[] = [], u: string[] = [], o: string[] = [];
    for (const key of keys) {
      const text = String(k[key]);
      if (/matrix/i.test(text)) return frames;
      s += key + ':' + text.replace(NUM, '#') + ';';
      for (const m of text.matchAll(NUM)) {
        v.push(+m[0]); o.push(key);
        u.push(/^[a-z%]+/i.exec(text.slice(m.index! + m[0].length))?.[0].toLowerCase() ?? '');
      }
    }
    shape.push(s); vec.push(v); units.push(u); owner.push(o);
  }

  const keep = new Uint8Array(kf.length);
  keep[0] = keep[kf.length - 1] = 1;
  // Runs of one shape are simplified on their own; a shape change keeps both sides of it.
  let a = 0;
  for (let i = 1; i <= kf.length; i++) {
    if (i < kf.length && shape[i] === shape[a]) continue;
    const b = i - 1;
    keep[a] = keep[b] = 1;
    if (b - a > 1) simplify(kf, vec, a, b, units[a], owner[a], keep);
    a = i;
  }
  const out = kf.filter((_, i) => keep[i]);
  return (out.length < kf.length ? out : kf) as unknown as T[];
};

// Ramer–Douglas–Peucker over time: between two kept keyframes, keep the one furthest off the straight line
// (in tolerances), until every dropped keyframe is within one.
function simplify(kf: KF[], vec: number[][], a: number, b: number, units: string[], owner: string[], keep: Uint8Array) {
  const n = vec[a].length;
  const tol = new Array<number>(n);
  for (let c = 0; c < n; c++) {
    let lo = Infinity, hi = -Infinity;
    for (let i = a; i <= b; i++) { lo = Math.min(lo, vec[i][c]); hi = Math.max(hi, vec[i][c]); }
    tol[c] = tolOf(owner[c] ?? '', units[c] ?? '', hi - lo);
  }
  const stack: [number, number][] = [[a, b]];
  while (stack.length) {
    const [s, e] = stack.pop()!;
    if (e - s < 2) continue;
    const t0 = kf[s].offset as number, span = (kf[e].offset as number) - t0;
    let worst = 0, at = -1;
    for (let i = s + 1; i < e; i++) {
      const u = span > 0 ? ((kf[i].offset as number) - t0) / span : 0;
      for (let c = 0; c < n; c++) {
        const d = Math.abs(vec[i][c] - (vec[s][c] + (vec[e][c] - vec[s][c]) * u)) / tol[c];
        if (d > worst) { worst = d; at = i; }
      }
    }
    if (worst > 1) { keep[at] = 1; stack.push([s, at], [at, e]); }
  }
}
