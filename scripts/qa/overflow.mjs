// overflow.mjs - horizontal-overflow gate: scrollWidth vs innerWidth at several widths, light + dark, after the page has been scrolled through
// (so lazily built visuals exist); lists the elements that stick out and the console. Exit 1 on any overflow.
//
// usage: node overflow.mjs [--url PATH|URL] [--widths 360,393,768,1280] [--themes light,dark] [--root SEL]
//   --root   optional visual to scroll to and wait for animations in, before measuring
//   Dev-only panels (variant switchers) are measured as they are on the page - leave them on to prove they never widen it.
// example: node overflow.mjs --url /projects/my-case --widths 360,393,1280
import { cli, openPage, list, sleep } from './cdp.mjs';

const a = cli({ widths: { type: 'string', default: '360,393,768,1280' }, themes: { type: 'string', default: 'light,dark' }, root: { type: 'string' } });
let bad = 0;
for (const W of list(a.widths, Number)) for (const th of list(a.themes)) {
  const p = await openPage(W, { dark: th === 'dark' }); await p.go(a.url);
  await p.ev(`(async()=>{for(let y=0;y<document.body.scrollHeight;y+=innerHeight*.8){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}scrollTo(0,0);return 1})()`);
  if (a.root) { await p.center(a.root, 200); await p.waitAnims(a.root); }
  await sleep(500);
  const r = JSON.parse(await p.ev(`JSON.stringify((()=>{const sw=document.documentElement.scrollWidth,iw=innerWidth;
    const off=[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>iw+.5&&getComputedStyle(e).position!=='fixed').slice(0,5).map(e=>e.tagName.toLowerCase()+'.'+String(e.className.baseVal??e.className).split(' ').join('.')+' right='+Math.round(e.getBoundingClientRect().right));
    return{sw,iw,off}})())`));
  const over = r.sw > r.iw; bad += over;
  console.log(W, th, `${r.sw}/${r.iw}`, over ? 'OVERFLOW ' + JSON.stringify(r.off) : 'ok', 'console', p.logs.length ? JSON.stringify(p.logs) : 'clean');
  await p.close();
}
process.exit(bad ? 1 : 0);
