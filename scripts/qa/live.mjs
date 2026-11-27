// live.mjs - runtime glitch checks for a looping visual (playbook sec. 8 "glitch gate"). One tab, in this order:
//   frame times (rAF, 240 frames) + long tasks | scroll away: does the loop hold? | back | theme toggle mid-loop |
//   reduced-motion on/off mid-loop | resize across widths and back | 3 cycles at x10 speed + heap before/after | page lifecycle freeze/resume | console
// Prints one line per step with the animation state (count, loop ms, play states, current time, spread between tracks) and
// "FLAG:" lines for what looks wrong (exit 1): median frame > 17.5 ms, long tasks, loop running off-screen, state not restored, heap growth > 5 MB, console output.
//
// usage: node live.mjs --root SEL --out DIR [--url PATH|URL] [--clip SEL] [--width 1440] [--resize 500]
//        [--theme-toggle SEL] [--seek-ms N]
//   --resize        the other width(s) to cross, comma list (default 500: 16:9 <-> 4:5 style layouts); returns to --width after
//   --theme-toggle  a clickable element that flips the theme (default '[data-theme-toggle]:not([hidden])'; skipped when absent)
//   --seek-ms       where to take the theme-toggle screenshot (default half the loop)
// Screenshots go to DIR. Close other capture work first: parallel tabs skew the frame times.
// example: node live.mjs --url /projects/my-case --root '[data-hero]' --out /tmp/live --width 1440 --resize 500
import { cli, need, openPage, list, sleep } from './cdp.mjs';
import fs from 'node:fs';

const a = cli({ root: { type: 'string' }, out: { type: 'string' }, clip: { type: 'string' }, width: { type: 'string', default: '1440' }, resize: { type: 'string', default: '500' }, 'theme-toggle': { type: 'string', default: '[data-theme-toggle]:not([hidden])' }, 'seek-ms': { type: 'string' } });
need(a.root, 'root'); need(a.out, 'out'); fs.mkdirSync(a.out, { recursive: true });
const W = +a.width, clip = a.clip || a.root, flags = []; const flag = (m) => { flags.push(m); console.log('FLAG:', m); };
const p = await openPage(W); const R = p.q(a.root);
await p.go(a.url); await p.center(clip); if ((await p.waitAnims(a.root)) < 0) { console.error('no animations under', a.root); process.exit(1); } await sleep(500);
const st = () => p.ev(`(()=>{const A=${R}.getAnimations({subtree:true});const c=A.map(a=>Number(a.currentTime));return{n:A.length,D:Math.round(Math.max(...A.map(a=>Number(a.effect.getTiming().duration)||0))),states:[...new Set(A.map(a=>a.playState))].join(','),t:Math.round(c[0]),spread:+(Math.max(...c)-Math.min(...c)).toFixed(2)}})()`);
const L = (...x) => console.log(W, ...x);
const s0 = await st(); L('start', JSON.stringify(s0));
// frame times
const ft = await p.ev(`new Promise(r=>{const d=[];let l=performance.now();const lt0=window.__lt.length;const f=n=>{d.push(n-l);l=n;if(d.length<240)requestAnimationFrame(f);else{d.sort((a,b)=>a-b);r({med:+d[120].toFixed(1),p95:+d[228].toFixed(1),worst:+d[239].toFixed(1),longtasks:window.__lt.slice(lt0)})}};requestAnimationFrame(f)})`);
L('frames', JSON.stringify(ft)); if (ft.med > 17.5) flag(`median frame ${ft.med} ms`); if (ft.longtasks.length) flag(`${ft.longtasks.length} long task(s) while playing`);
// off-screen hold: scroll the visual fully out of view (up if it is far down the page, else to the bottom)
await p.ev(`(()=>{const r=${p.q(clip)}.getBoundingClientRect();scrollTo(0,r.top>innerHeight?0:document.body.scrollHeight);return 1})()`); await sleep(800);
if (await p.ev(`(()=>{const r=${p.q(clip)}.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight})()`)) L('away: visual could not be scrolled out of view - skipped');
else { const a1 = await st(); await sleep(1000); const a2 = await st(); L('away', JSON.stringify(a1), 'held', a1.t === a2.t); if (a1.t !== a2.t) flag('loop keeps running while off-screen'); }
await p.center(clip, 800); const back = await st(); L('back', JSON.stringify(back)); if (back.spread > 1) flag(`tracks out of sync after returning (spread ${back.spread} ms)`);
// theme toggle
const tg = a['theme-toggle'];
if (await p.ev(`!!document.querySelector(${JSON.stringify(tg)})`)) {
  await p.ev(`document.querySelector(${JSON.stringify(tg)}).click(),1`); await sleep(400);
  const s = await st(); L('theme ->', await p.ev('document.documentElement.dataset.theme'), JSON.stringify(s)); if (s.spread > 1 || s.n !== s0.n) flag('animations changed after theme toggle');
  await p.seek(a.root, +(a['seek-ms'] || s0.D / 2)); await sleep(200); await p.shot(clip, `${a.out}/${W}-theme-toggled.png`);
  await p.ev(`${R}.getAnimations({subtree:true}).forEach(x=>x.play()),document.querySelector(${JSON.stringify(tg)}).click(),1`); await sleep(400);
} else L('theme toggle', tg, 'not found - skipped');
// reduced motion on / off mid-loop
await p.setMedia({ reduced: true }); await sleep(1500); const ron = await st(); L('reduce on', JSON.stringify(ron)); await p.shot(clip, `${a.out}/${W}-reduced-on.png`);
await p.setMedia({ reduced: false }); await p.center(clip, 300); await p.waitAnims(a.root, 5000); await sleep(1500); const roff = await st(); L('reduce off', JSON.stringify(roff));
if (roff.n === 0 || roff.states === 'paused') flag('loop did not resume after reduced-motion turned off');
// resize and back
for (const w2 of [...list(a.resize, Number), W]) { await p.resize(w2); await sleep(2500); await p.center(clip, 300); const s = await st(); L('resized', w2, JSON.stringify(s)); if (!s.n) flag(`no animations at ${w2}`); }
// 3 cycles at x10 + heap
const heap = async () => { await p.send('HeapProfiler.collectGarbage'); return (await p.send('Runtime.getHeapUsage')).usedSize / 1e6; };
const h0 = await heap(); await p.send('Animation.enable'); await p.send('Animation.setPlaybackRate', { playbackRate: 10 });
const sb = await st(); await sleep(Math.min(20000, (sb.D * 3) / 10 + 500)); const s1 = await st(); await p.send('Animation.setPlaybackRate', { playbackRate: 1 });
const h1 = await heap(); L('3 cycles @x10', JSON.stringify(s1), 'heap MB', h0.toFixed(1), '->', h1.toFixed(1)); if (h1 - h0 > 5) flag(`heap grew ${(h1 - h0).toFixed(1)} MB over 3 cycles`);
for (let c = 0; c < 4; c++) { await p.seek(a.root, c * sb.D); await sleep(200); await p.shot(clip, `${a.out}/${W}-cycle${c}.png`); }
await p.ev(`${R}.getAnimations({subtree:true}).forEach(x=>x.play()),1`);
// lifecycle freeze / resume (headless Chrome may restore a fresh document; the visual is scrolled back into view before waiting)
try { await p.send('Page.setWebLifecycleState', { state: 'frozen' }); await sleep(1500); await p.send('Page.setWebLifecycleState', { state: 'active' }); await sleep(1000); await p.center(clip, 300); const back2 = await p.waitAnims(a.root, 4000); L('after freeze: animations back after', back2, 'ms', JSON.stringify(back2 < 0 ? null : await st())); if (back2 < 0) L('NOTE: no animations after freeze/resume - headless Chrome restores a fresh document here; confirm in a headed window'); } catch (e) { L('freeze skipped', e.message.slice(0, 60)); }
L('scrollWidth/innerWidth', await p.ev(`document.documentElement.scrollWidth+'/'+innerWidth`)); const logs = p.logs.filter((x) => !/Back-Forward Cache/.test(x)); L('console', JSON.stringify(logs)); if (logs.length) flag('console output');
console.log(flags.length ? `${flags.length} flag(s)` : 'no flags'); await p.close(); process.exit(flags.length ? 1 : 0);
