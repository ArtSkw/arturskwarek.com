// nojs.mjs - the stills: JS disabled vs prefers-reduced-motion vs JS at t=0, plus CLS and "resting CSS == frame 0".
//   - screenshots <width><l|d>-{nojs,reduced,js0}.png of the clip; nojs vs reduced and reduced vs js0 are pixel-diffed
//   - reduced: counts running animations (should be 0 for a still); CLS of each page load
//   - js: computed pose of every [data-k] element at t=0 vs with all animations cancelled (the resting CSS) - the playbook's
//     "resting CSS is exactly frame 0" load gate; any difference is a visible jump when JS takes over
//
// usage: node nojs.mjs --root SEL --out DIR [--url PATH|URL] [--clip SEL] [--widths 390,1440] [--themes light,dark] [--key data-k]
// needs python3 + Pillow + numpy for the diffs.
// example: node nojs.mjs --url /projects/my-case --root '[data-hero]' --out /tmp/nojs
import { cli, need, openPage, list, sleep, STATE_JS } from './cdp.mjs';
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const a = cli({ root: { type: 'string' }, out: { type: 'string' }, clip: { type: 'string' }, widths: { type: 'string', default: '390,1440' }, themes: { type: 'string', default: 'light,dark' }, key: { type: 'string', default: 'data-k' } });
need(a.root, 'root'); need(a.out, 'out'); fs.mkdirSync(a.out, { recursive: true });
const py = fileURLToPath(new URL('./imgdiff.py', import.meta.url)); const clip = a.clip || a.root;
const diff = (x, y) => { try { return execFileSync('python3', [py, 'pair', x, y]).toString().trim(); } catch (e) { return String(e.stdout || e.message).trim(); } };
for (const W of list(a.widths, Number)) for (const th of list(a.themes)) {
  const tag = `${a.out}/${W}${th[0]}`, info = {};
  for (const mode of ['nojs', 'reduced', 'js']) {
    const p = await openPage(W, { dark: th === 'dark', nojs: mode === 'nojs', reduced: mode === 'reduced' });
    await p.go(a.url); await p.center(clip, 500);
    if (mode === 'js') {
      await p.waitAnims(a.root); await p.ev(STATE_JS); await p.seek(a.root, 0); await sleep(300);
      const k = JSON.stringify(a.key), R = p.q(a.root);
      const s0 = await p.ev(`JSON.stringify(__qaSnap(${R},${k}))`); await p.ev(`${R}.getAnimations({subtree:true}).forEach(x=>x.cancel())`);
      info.resting = await p.ev(`__qaDiff(${s0},__qaSnap(${R},${k}))`); info.n = JSON.parse(s0).length;
    } else info.anims = mode === 'reduced' ? await p.nAnim(a.root) : 'n/a';
    await p.shot(clip, `${tag}-${mode === 'js' ? 'js0' : mode}.png`);
    info['cls_' + mode] = await p.ev('typeof window.__cls==="number"?+window.__cls.toFixed(4):"n/a"');
    if (p.logs.length) info['console_' + mode] = p.logs;
    await p.close();
  }
  console.log(W, th, `reduced anims=${info.anims}`, 'CLS', info.cls_nojs, info.cls_reduced, info.cls_js, info.console_nojs || info.console_reduced || info.console_js ? 'CONSOLE ' + JSON.stringify([info.console_nojs, info.console_reduced, info.console_js]) : '');
  console.log('   nojs vs reduced:', diff(`${tag}-nojs.png`, `${tag}-reduced.png`)); console.log('   reduced vs js t=0:', diff(`${tag}-reduced.png`, `${tag}-js0.png`));
  console.log(`   resting CSS vs t=0: ${info.resting.length} of ${info.n} elements differ`); info.resting.slice(0, 12).forEach((x) => console.log('     ', x));
}
