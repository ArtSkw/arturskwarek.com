// clear-hide-check.mjs - gate for src/scripts/clear-hide.ts (home only): every frame for --secs while scrolling
// the page down and up, any element the script hid (inline visibility: hidden, script-animated, no visibility
// track of its own) whose rendered opacity is above 0 is a visible miss. Prints the frames, the most elements
// hidden at once and each miss with its animation's state; exit 1 on a miss or a console error.
// usage: node clear-hide-check.mjs [--url /] [--width 390] [--secs 20]
import { cli, openPage, sleep } from './cdp.mjs';

const a = cli({ width: { type: 'string', default: '390' }, secs: { type: 'string', default: '20' } });
const p = await openPage(+a.width, { init: `try { sessionStorage.setItem('intro', '1'); } catch {}` });
await p.go(a.url || '/', 5000);
const r = await p.ev(`new Promise((res) => {
  const bad = new Map(); let frames = 0, most = 0, y = 0, dir = 1;
  const H = document.documentElement.scrollHeight - innerHeight, t0 = performance.now();
  const f = () => {
    frames++; let n = 0;
    for (const an of document.getAnimations()) {
      if (an instanceof CSSAnimation || an instanceof CSSTransition) continue;
      const el = an.effect?.target;
      if (!el?.style || el.style.visibility !== 'hidden' || an.effect.getKeyframes().some((k) => 'visibility' in k)) continue;
      n++;
      const o = parseFloat(getComputedStyle(el).opacity);
      if (o > 0) {
        const k = (el.getAttribute('class') || el.localName) + (el.dataset?.k ? '#' + el.dataset.k : el.dataset?.e ? '#' + el.dataset.e : '');
        if (!bad.has(k)) bad.set(k, { opacity: o, frames: 0, t: Math.round(an.currentTime), state: an.playState });
        bad.get(k).frames++;
      }
    }
    most = Math.max(most, n);
    if (frames % 3 === 0) { y += dir * 60; if (y > H) { y = H; dir = -1; } if (y < 0) { y = 0; dir = 1; } scrollTo(0, y); }
    if (performance.now() - t0 < ${+a.secs * 1000}) requestAnimationFrame(f); else res({ frames, most, misses: [...bad] });
  };
  requestAnimationFrame(f);
})`);
await sleep(100);
console.log(`${a.width}px ${a.url || '/'}: ${r.frames} frames, up to ${r.most} hidden at once, ${r.misses.length} missed`);
for (const [k, v] of r.misses) console.log('  MISS', k, JSON.stringify(v));
for (const l of p.logs) console.log('  console', l);
await p.close();
process.exit(r.misses.length || p.logs.some((l) => /error|exception/.test(l)) ? 1 : 0);
