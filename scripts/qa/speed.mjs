// speed.mjs - sample the on-screen boxes of named elements every frame (60 fps) through the whole loop -> JSON for speed.py.
//
// usage: node speed.mjs --root SEL --track name=SEL [--track name2=SEL ...] --out FILE.json
//        [--url PATH|URL] [--width 1440] [--fps 60] [--camera NAME]
//   --root    the animated visual; its box is the "view" (speeds are reported in px of this box and H/s)
//   --track   an element inside --root (selector relative to it); repeat for each layer / cursor / phone
//   --camera  which track is the scene layer a virtual camera moves (its centre-point flow is computed,
//             not its own displacement). Default: none.
// example: node speed.mjs --url /projects/my-case --root '[data-hero]' --track world='[data-k=world]' --track cursor='[data-k=cur]' --camera world --out /tmp/s.json
import { cli, need, openPage } from './cdp.mjs';
import fs from 'node:fs';

const a = cli({ root: { type: 'string' }, track: { type: 'string', multiple: true }, out: { type: 'string' }, width: { type: 'string', default: '1440' }, fps: { type: 'string', default: '60' }, camera: { type: 'string' } });
need(a.root, 'root'); need(a.out, 'out'); need(a.track?.length, 'track');
const tracks = a.track.map((s) => { const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1)]; });
const p = await openPage(+a.width);
await p.go(a.url); await p.center(a.root);
if ((await p.waitAnims(a.root)) < 0) { console.error('no animations under', a.root); process.exit(1); }
await p.sleep(1500);
const r = await p.ev(`(()=>{const R=${p.q(a.root)},A=R.getAnimations({subtree:true});A.forEach(x=>x.pause());
  const D=Math.max(...A.map(x=>Number(x.effect.getTiming().duration)||0)),rc=R.getBoundingClientRect(),els=${JSON.stringify(tracks.map((t) => t[1]))}.map(s=>R.querySelector(s)),rows=[];
  if(els.some(e=>!e))return JSON.stringify({missing:els.map((e,i)=>e?null:${JSON.stringify(tracks.map((t) => t[0]))}[i]).filter(Boolean)});
  for(let t=0;t<D;t+=1000/${+a.fps}){A.forEach(x=>x.currentTime=Math.min(t,D-0.01));
    const row=[+t.toFixed(1)];for(const e of els){const b=e.getBoundingClientRect();row.push(b.left-rc.left,b.top-rc.top,b.width,b.height,+getComputedStyle(e).opacity)}rows.push(row)}
  return JSON.stringify({D,W:rc.width,H:rc.height,fps:${+a.fps},names:${JSON.stringify(tracks.map((t) => t[0]))},camera:${JSON.stringify(a.camera || null)},rows})})()`);
const j = JSON.parse(r);
if (j.missing) { console.error('tracks not found:', j.missing.join(', ')); await p.close(); process.exit(1); }
fs.writeFileSync(a.out, r);
console.log(`loop ${Math.round(j.D)} ms, ${j.rows.length} frames, view ${Math.round(j.W)}x${Math.round(j.H)}, tracks ${j.names.join(',')}`, p.logs.length ? 'CONSOLE ' + JSON.stringify(p.logs) : '');
await p.close();
