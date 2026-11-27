// seam.mjs - loop-seam checks for a looping visual:
//   1. pixel change between consecutive 60 fps frames from D-600 to D+600 ms (a hard cut shows as a spike at the seam)
//   2. frame 0 of N cycles pixel-identical (seek to c*D)
//   3. computed pose (transform / opacity / visibility) of every [data-k] element at t=0 vs t=D-0.5: the last keyframe must equal the first
//
// usage: node seam.mjs --root SEL --out DIR [--url PATH|URL] [--clip SEL] [--width 1440] [--cycles 3] [--dark] [--key data-k]
// needs python3 + Pillow + numpy (imgdiff.py).  Frames are written to DIR/seam-<width>/ and DIR/cycle-<width>/.
// example: node seam.mjs --url /projects/my-case --root '[data-hero]' --out /tmp/seam --width 390
import { cli, need, openPage, sleep, STATE_JS } from './cdp.mjs';
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const a = cli({ root: { type: 'string' }, out: { type: 'string' }, clip: { type: 'string' }, width: { type: 'string', default: '1440' }, cycles: { type: 'string', default: '3' }, dark: { type: 'boolean' }, key: { type: 'string', default: 'data-k' } });
need(a.root, 'root'); need(a.out, 'out');
const py = fileURLToPath(new URL('./imgdiff.py', import.meta.url)); const W = +a.width, clip = a.clip || a.root;
const sdir = `${a.out}/seam-${W}`, cdir = `${a.out}/cycle-${W}`;
for (const d of [sdir, cdir]) { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); }
const p = await openPage(W, { dark: a.dark }); await p.go(a.url); await p.center(clip);
if ((await p.waitAnims(a.root)) < 0) { console.error('no animations under', a.root); process.exit(1); }
await sleep(800); const D = await p.loop(a.root); console.log(W, 'loop', Math.round(D), 'ms');
// 3. pose at the ends
await p.ev(STATE_JS); await p.seek(a.root, 0);
const s0 = await p.ev(`JSON.stringify(__qaSnap(${p.q(a.root)},${JSON.stringify(a.key)}))`); await p.seek(a.root, D - 0.5);
const s1 = await p.ev(`JSON.stringify(__qaSnap(${p.q(a.root)},${JSON.stringify(a.key)}))`);
const diffs = await p.ev(`__qaDiff(${s0},${s1})`);
console.log(`pose t=0 vs t=D-0.5: ${diffs.length} of ${JSON.parse(s0).length} elements differ`); diffs.slice(0, 20).forEach((x) => console.log('   ', x));
// 2. frame 0 across cycles
for (let c = 0; c < +a.cycles; c++) { await p.seek(a.root, c * D); await sleep(150); await p.shot(clip, `${cdir}/c${c}.png`); }
for (let c = 1; c < +a.cycles; c++) console.log(`frame 0: cycle 0 vs ${c}:`, execFileSync('python3', [py, 'pair', `${cdir}/c0.png`, `${cdir}/c${c}.png`]).toString().trim());
// 1. per-frame change around the seam
let i = 0; for (let t = D - 600; t <= D + 600; t += 1000 / 60, i++) { await p.seek(a.root, t); await sleep(60); await p.shot(clip, `${sdir}/s${String(i).padStart(3, '0')}.png`); }
console.log('seam (frame 36 = D):', execFileSync('python3', [py, 'series', sdir, '36']).toString().trim());
if (p.logs.length) console.log('CONSOLE', JSON.stringify(p.logs));
await p.close();
