// capture.mjs - freeze a visual's Web Animations at given times and screenshot it -> numbered frames.
// Works for case-study slot visuals and home cover cards (any element with WAAPI/CSS animations inside).
//
// usage: node capture.mjs --root SEL --out DIR [--url PATH|URL] [--clip SEL] [--widths 1440,768,390]
//        [--times 0,500,1000,end | --step 500] [--dark] [--reduced] [--nojs] [--dpr 1] [--tag NAME]
//        [--box x:y:w:h] [--eval JS] [--wait 90]
//   --root   element whose getAnimations({subtree:true}) are seeked (e.g. '[data-dpa]')
//   --clip   element to screenshot (default: --root). A cover card: --clip '.preview:has([data-dpc])'
//   --times  ms list; 'end' = loop length - 1.  --step N: every N ms across the loop (+ the last ms)
//   --box    sub-rectangle of the clip as fractions x:y:w:h (e.g. 0:0.5:1:0.5 = bottom half)
//   --eval   JS run once after the first load, then the page reloads (e.g. "localStorage.setItem('k','v')")
//   --nojs / --reduced: no seeking, one still per width (t = 0)
// Frames: DIR/<tag><width><l|d>-<t>.png.  Widths < 500 get touch emulation (hover: none).
// example: node capture.mjs --url /projects/my-case --root '[data-hero]' --out /tmp/f --widths 1440,390 --step 500
import { cli, need, openPage, list, sleep } from './cdp.mjs';
import fs from 'node:fs';

const a = cli({ root: { type: 'string' }, out: { type: 'string' }, clip: { type: 'string' }, widths: { type: 'string', default: '1440' }, times: { type: 'string' }, step: { type: 'string' },
  dark: { type: 'boolean' }, reduced: { type: 'boolean' }, nojs: { type: 'boolean' }, dpr: { type: 'string', default: '1' }, tag: { type: 'string', default: '' }, box: { type: 'string' }, eval: { type: 'string' }, wait: { type: 'string', default: '90' } });
need(a.root, 'root'); need(a.out, 'out'); fs.mkdirSync(a.out, { recursive: true });
const clipSel = a.clip || a.root;

for (const W of list(a.widths, Number)) {
  const p = await openPage(W, { dark: a.dark, reduced: a.reduced, nojs: a.nojs, dpr: +a.dpr });
  await p.go(a.url);
  if (a.eval) { await p.ev(a.eval); await p.go(a.url); }
  await p.center(clipSel);
  const still = a.nojs || a.reduced;
  let D = 0;
  if (!still) { if ((await p.waitAnims(a.root)) < 0) console.log(W, 'WARN no animations found under', a.root); else D = await p.loop(a.root); }
  const times = still || !D ? [0] : a.step ? [...Array.from({ length: Math.ceil(D / +a.step) }, (_, i) => i * +a.step), D - 1]
    : list(a.times || '0', (x) => (x === 'end' ? D - 1 : +x));
  let c = await p.clipOf(clipSel);
  if (a.box) { const [x, y, w, h] = a.box.split(':').map(Number); c = { x: c.x + x * c.width, y: c.y + y * c.height, width: w * c.width, height: h * c.height, scale: 1 }; }
  for (const t of times) {
    if (!still && D) { await p.seek(a.root, t); await sleep(+a.wait); }
    const r = await p.send('Page.captureScreenshot', { format: 'png', clip: c, captureBeyondViewport: true });
    fs.writeFileSync(`${a.out}/${a.tag}${W}${a.dark ? 'd' : 'l'}-${String(Math.round(t)).padStart(6, '0')}.png`, Buffer.from(r.data, 'base64'));
  }
  console.log(W, a.dark ? 'dark' : 'light', 'frames', times.length, 'loop', Math.round(D), 'ms', 'clip', Math.round(c.width) + 'x' + Math.round(c.height), p.logs.length ? 'CONSOLE ' + JSON.stringify(p.logs) : 'console clean');
  await p.close();
}
