// lean-check.mjs - self-check for src/scripts/lean-keyframes.ts: the lean track plays within tolerance of the
// dense one, keeps cuts and shape changes, and leaves tracks it can't read untouched.
// usage: node scripts/qa/lean-check.mjs   (Node >= 22.18 runs the .ts directly)
import { lean } from '../../src/scripts/lean-keyframes.ts';

let fail = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fail++; };
const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2);
const nums = (s) => [...String(s).matchAll(/-?(?:\d+\.?\d*|\.\d+)/g)].map((m) => +m[0]);
// The value of a keyframe list at offset t (linear between keyframes, one property).
const at = (kf, key, t) => {
  let i = 0; while (i < kf.length - 2 && kf[i + 1].offset <= t) i++;
  const a = kf[i], b = kf[i + 1], u = (t - a.offset) / (b.offset - a.offset || 1);
  return nums(a[key]).map((v, c) => v + (nums(b[key])[c] - v) * Math.min(1, Math.max(0, u)));
};

// 1. An eased 600 px move with a scale and a fade, sampled every 4 ms over 4.4 s, with a cut at 3 s.
const D = 4400, dense = [];
for (let t = 0; t <= D; t += 4) {
  const u = Math.min(1, t / 2500), x = t < 3000 ? 600 * ease(u) : 20;
  dense.push({ offset: t / D, transform: `translate(${x.toFixed(2)}px, ${(40 * Math.sin(t / 700)).toFixed(2)}px) scale(${(1 + 0.3 * ease(u)).toFixed(4)})`, opacity: (t < 3000 ? 1 : 0.4).toFixed(3) });
}
const thin = lean(dense);
let worstPx = 0, worstS = 0;
for (let k = 0; k <= 4000; k++) {
  const t = k / 4000, d = at(dense, 'transform', t), l = at(thin, 'transform', t);
  if (Math.abs(t * D - 3000) < 5) continue; // (the cut itself: both jump within one sample)
  worstPx = Math.max(worstPx, Math.abs(d[0] - l[0]), Math.abs(d[1] - l[1])); worstS = Math.max(worstS, Math.abs(d[2] - l[2]));
}
ok(thin.length < dense.length / 4, `fewer keyframes: ${dense.length} -> ${thin.length}`);
ok(worstPx <= 0.31 && worstS <= 0.00041, `within tolerance: ${worstPx.toFixed(3)} px, scale ${worstS.toFixed(5)}`);
ok(thin.some((k) => Math.abs(k.offset * D - 2996) < 1) && thin.some((k) => Math.abs(k.offset * D - 3000) < 1), 'the cut at 3 s keeps both sides');
ok(thin[0] === dense[0] && thin.at(-1) === dense.at(-1), 'first and last kept');

// 2. A shape change ("none" <-> translate) keeps both sides.
const shapes = Array.from({ length: 30 }, (_, i) => ({ offset: i / 29, transform: i < 15 ? 'none' : `translateX(${i}px)` }));
const ls = lean(shapes);
ok(ls.some((k) => k === shapes[14]) && ls.some((k) => k === shapes[15]), 'shape change keeps both sides');

// 2b. Each run keeps its own units: a px run, then a rotation run (deg is held to 0.05, not to the px 0.3).
const runs = Array.from({ length: 400 }, (_, i) => ({ offset: i / 399, transform: i < 100 ? `translateX(${i}px)` : `rotate(${(20 * ease((i - 100) / 299)).toFixed(3)}deg)` }));
const lr = lean(runs);
let worstDeg = 0;
for (let i = 100; i < 400; i++) worstDeg = Math.max(worstDeg, Math.abs(nums(runs[i].transform)[0] - at(lr.filter((k) => k.offset >= runs[100].offset), 'transform', runs[i].offset)[0]));
ok(worstDeg <= 0.051, `rotation run within 0.05 deg: ${worstDeg.toFixed(3)}`);

// 3. Untouched: per-keyframe easing, missing offsets, matrices, short tracks.
const eased = dense.slice(0, 20).map((k) => ({ ...k, easing: 'ease-in' }));
ok(lean(eased) === eased, 'per-keyframe easing: untouched');
const noOff = dense.slice(0, 20).map(({ offset, ...k }) => k);
ok(lean(noOff) === noOff, 'missing offsets: untouched');
const mx = dense.slice(0, 20).map((k) => ({ offset: k.offset, transform: 'matrix(1, 0, 0, 1, 0, 0)' }));
ok(lean(mx) === mx, 'matrix: untouched');
const short = dense.slice(0, 5);
ok(lean(short) === short, 'short track: untouched');

process.exit(fail ? 1 : 0);
