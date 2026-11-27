// load.mjs - what a visitor sees while the page loads (throttled): screencasts EVERY painted frame with the visual scrolled on screen
// before the scripts run, logs the visual's state over time (class changes, animation count/state) and flags lazy images that are on screen
// but not yet decoded. Then imgdiff.py film lists frames where the clip changed (blink, blank frame, pop-in) and writes a sheet.
//
// usage: node load.mjs --root SEL --out DIR [--url PATH|URL] [--clip SEL] [--width 390] [--cpu 4] [--net] [--ms 8000] [--dark]
//   --net   Fast 3G + cache disabled; --cpu N: CPU slowdown (4 = Lighthouse mobile). Both default off.
//   --clip  region to diff (default --root)
// Output: DIR/f0000.png ... + meta.json + sheet.png. Needs python3 + Pillow + numpy.
// example: node load.mjs --url /projects/my-case --root '[data-hero]' --out /tmp/load --width 390 --net --cpu 4
import { cli, need, openPage, resolveUrl, sleep, withTimeout } from './cdp.mjs';
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const a = cli({ root: { type: 'string' }, out: { type: 'string' }, clip: { type: 'string' }, width: { type: 'string', default: '390' }, cpu: { type: 'string' }, net: { type: 'boolean' }, ms: { type: 'string', default: '12000' }, dark: { type: 'boolean' } });
need(a.root, 'root'); need(a.out, 'out'); const clipSel = a.clip || a.root;
fs.rmSync(a.out, { recursive: true, force: true }); fs.mkdirSync(a.out, { recursive: true });
const init = `document.addEventListener('readystatechange',()=>{if(document.readyState==='interactive'){const e=document.querySelector(${JSON.stringify(clipSel)});if(e)e.scrollIntoView({block:'center'})}});`;
const p = await openPage(+a.width, { cpu: a.cpu, net: a.net, dark: a.dark, init });
const t0 = Date.now(), fr = [], st = [], seen = new Set();
p.on((d) => {
  if (d.method !== 'Page.screencastFrame') return;
  fs.writeFileSync(`${a.out}/f${String(fr.length).padStart(4, '0')}.png`, Buffer.from(d.params.data, 'base64')); fr.push(Date.now() - t0);
  p.send('Page.screencastFrameAck', { sessionId: d.params.sessionId }).catch(() => {});
});
await p.send('Page.startScreencast', { format: 'png', everyNthFrame: 1 });
p.send('Page.navigate', { url: resolveUrl(a.url) });
const probe = `(()=>{const R=${p.q(a.root)};if(!R)return null;const P=R.getBoundingClientRect(),A=R.getAnimations({subtree:true});
  const vis=el=>{const b=el.getBoundingClientRect();if(b.right<P.left||b.left>P.right||b.bottom<P.top||b.top>P.bottom||b.width<1)return 0;let o=1;for(let e=el;e&&e!==R;e=e.parentElement){const c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden')return 0;o*=+c.opacity}return o};
  const bad=[...R.querySelectorAll('img')].filter(i=>!(i.complete&&i.naturalWidth>0)&&vis(i)>.05).map(i=>i.currentSrc.split('/').pop().slice(0,40)||'(no src yet)');
  return JSON.stringify({cls:R.className&&R.className.baseVal===undefined?String(R.className):'',a:A.length,ps:A[0]?A[0].playState:'',t:A[0]?Math.round(A[0].currentTime):-1,bad})})()`;
while (Date.now() - t0 < +a.ms) {
  const r = await withTimeout(p.ev(probe).catch(() => 'err'), 400);
  if (r && r !== 'timeout' && r !== 'err') {
    const s = JSON.parse(r); st.push([Date.now() - t0, `class="${s.cls}" anims=${s.a} ${s.ps}`]);
    for (const src of s.bad) if (!seen.has(src)) { seen.add(src); console.log(`VISIBLE-NOT-LOADED ${src} at ${Date.now() - t0} ms (loop t=${s.t})`); }
  }
  await sleep(60);
}
await p.send('Page.stopScreencast');
const clip = (await p.clipOf(clipSel).catch(() => null)); const box = clip ? [clip.x, clip.y - await p.ev('scrollY'), clip.width, clip.height].map(Math.round) : null;
fs.writeFileSync(`${a.out}/meta.json`, JSON.stringify({ fr, st, clip: box, logs: p.logs }));
console.log('state changes:'); st.filter((x, i) => i === 0 || x[1] !== st[i - 1][1]).forEach((x) => console.log('  ', x[0] + ' ms', x[1]));
console.log('frames', fr.length, 'clip', box, 'CLS', await p.ev('+window.__cls.toFixed(4)'), 'logs', JSON.stringify(p.logs));
await p.close();
if (box) console.log(execFileSync('python3', [fileURLToPath(new URL('./imgdiff.py', import.meta.url)), 'film', a.out]).toString().trim());
