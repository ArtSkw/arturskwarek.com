// kfhash.mjs - hash every animation's timing + keyframes (and optionally the DOM and t=0 computed styles) to PROVE a change left motion unchanged.
//
// usage: node kfhash.mjs --root SEL [--root SEL2 ...] --out hashes.json [--url PATH|URL] [--width 1440] [--key data-k] [--dom]
//        node kfhash.mjs --compare before.json after.json          (no browser; exit 1 if anything differs)
//   --key   attribute that names an animation's target (fallback: id, tag.class); duplicates get #1, #2 ...
//   --dom   also hash the root's innerHTML (framework attributes stripped) and the computed styles of all descendants at t=0
// workflow: run before the refactor -> before.json, after -> after.json, then --compare.
// example: node kfhash.mjs --url /projects/my-case --root '[data-hero]' --out /tmp/before.json --width 390
import { cli, need, openPage, sleep } from './cdp.mjs';
import fs from 'node:fs';

const a = cli({ root: { type: 'string', multiple: true }, out: { type: 'string' }, width: { type: 'string', default: '1440' }, key: { type: 'string', default: 'data-k' }, dom: { type: 'boolean' }, compare: { type: 'boolean' } });
if (a.compare) {
  const [x, y] = a._.map((f) => JSON.parse(fs.readFileSync(f, 'utf8'))); let bad = 0;
  for (const r of new Set([...Object.keys(x), ...Object.keys(y)])) {
    const A = x[r] || {}, B = y[r] || {}, diff = [];
    for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) if (A[k] !== B[k]) diff.push(`${k} ${A[k] ? (B[k] ? 'CHANGED' : 'REMOVED') : 'ADDED'}`);
    bad += diff.length; console.log(`${r}: ${Object.keys(A).length} -> ${Object.keys(B).length} entries,`, diff.length ? diff.length + ' differ:\n  ' + diff.join('\n  ') : 'IDENTICAL');
  }
  process.exit(bad ? 1 : 0);
}
need(a.root?.length, 'root'); need(a.out, 'out');
const p = await openPage(+a.width); await p.go(a.url); const res = {};
for (const root of a.root) {
  await p.center(root); await p.waitAnims(root); await sleep(1500);
  const o = JSON.parse(await p.ev(`(async()=>{const R=${p.q(root)},seen={},o={};
    for(const x of R.getAnimations({subtree:true})){const t=x.effect&&x.effect.target;if(!t)continue;const n=t.getAttribute(${JSON.stringify(a.key)})||t.id||t.tagName+'.'+String(t.className.baseVal??t.className).split(' ')[0];
      seen[n]=(seen[n]||0)+1;const ti=x.effect.getTiming();o[n+'#'+seen[n]]=JSON.stringify([ti.duration,ti.iterations,ti.fill,ti.delay,x.animationName||'',x.effect.getKeyframes()])}
    ${a.dom ? `R.getAnimations({subtree:true}).forEach(x=>{x.pause();x.currentTime=0});
    o['@dom']=R.innerHTML.replace(/data-astro-[a-z-]+(="[^"]*")?/g,'');
    o['@css']=[...R.querySelectorAll('*')].map(e=>{const c=getComputedStyle(e);return[e.tagName,c.transform,c.opacity,c.width,c.height,c.left,c.top,c.color,c.backgroundColor,c.font,c.boxShadow,c.borderRadius,c.clipPath].join('|')}).join('\\n');` : ''}
    // hash in the page: big visuals carry > 4 MB of keyframes, which stalls the CDP transfer
    const out={};for(const [k,v] of Object.entries(o)){const d=await crypto.subtle.digest('SHA-1',new TextEncoder().encode(v));
      out[k]=[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,12)}
    return JSON.stringify(out)})()`));
  res[root] = o;
  console.log(a.width, root, Object.keys(res[root]).length, 'entries');
}
fs.writeFileSync(a.out, JSON.stringify(res, null, 1)); console.log('wrote', a.out, p.logs.length ? 'CONSOLE ' + JSON.stringify(p.logs) : ''); await p.close();
