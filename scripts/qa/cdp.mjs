// cdp.mjs - shared helpers for the QA scripts: a minimal Chrome DevTools Protocol client
// (Node >= 22 global fetch + WebSocket, no dependencies) and a page() wrapper that opens its OWN tab,
// emulates device / theme / reduced motion / touch / throttling, and collects console errors, CLS, long tasks.
// Not run directly. Needs headless Chrome on --remote-debugging-port=9333 (see README.md).
import { parseArgs } from 'node:util';
import fs from 'node:fs';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const withTimeout = (p, ms) => Promise.race([p, sleep(ms).then(() => 'timeout')]);
export const BASE = process.env.BASE || 'http://localhost:4321';
export const resolveUrl = (u = '/') => (/^https?:/.test(u) ? u : BASE + (u.startsWith('/') ? u : '/' + u));
export const list = (s, f = (x) => x) => String(s).split(',').map((x) => f(x.trim())).filter((x) => x !== '');

// Parse CLI flags. `options` adds script flags; common ones are --url --port --help.
// --help prints the leading // comment block of the calling script.
export function cli(options = {}) {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: { url: { type: 'string' }, port: { type: 'string' }, help: { type: 'boolean' }, ...options } });
  if (values.help) {
    const lines = fs.readFileSync(process.argv[1], 'utf8').split('\n');
    console.log(lines.filter((l) => l.startsWith('//')).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); process.exit(0);
  }
  return { ...values, _: positionals };
}
export function need(v, name) { if (!v) { console.error(`missing --${name} (see --help)`); process.exit(2); } return v; }

export async function openTab(port = process.env.CDP_PORT || 9333) {
  const t = await (await fetch(`http://localhost:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pend = new Map(); const handlers = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pend.has(d.id)) { const p = pend.get(d.id); pend.delete(d.id); d.error ? p.rej(new Error(JSON.stringify(d.error))) : p.res(d.result); }
    else if (d.method) handlers.forEach((h) => h(d));
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  const close = async () => { try { ws.close(); await fetch(`http://localhost:${port}/json/close/${t.id}`); } catch {} };
  return { send, on: (h) => handlers.push(h), close };
}

// Open a tab at width W. o: {h, dpr, dark, reduced, nojs, touch, net, cpu, init, port}
//   touch  default W < 500: mobile metrics + touch + (hover: none, pointer: coarse)
//   net    Fast 3G + cache disabled;  cpu  CPU slowdown factor (4 = Lighthouse mobile)
//   init   JS source run before every document's scripts
export async function openPage(W, o = {}) {
  const tab = await openTab(o.port); const { send } = tab; const logs = [];
  tab.on((d) => {
    const p = d.params;
    if (d.method === 'Runtime.consoleAPICalled' && ['error', 'warning', 'assert'].includes(p.type)) logs.push(p.type + ': ' + p.args.map((a) => a.value ?? a.description).join(' '));
    if (d.method === 'Runtime.exceptionThrown') logs.push('exception: ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text));
    if (d.method === 'Log.entryAdded' && ['error', 'warning'].includes(p.entry.level)) logs.push(`log ${p.entry.level}: ${p.entry.text} ${p.entry.url || ''}`);
  });
  await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable');
  const st = { dark: !!o.dark, reduced: !!o.reduced, touch: o.touch ?? W < 500, h: o.h };
  const media = () => send('Emulation.setEmulatedMedia', { features: [
    { name: 'prefers-color-scheme', value: st.dark ? 'dark' : 'light' },
    { name: 'prefers-reduced-motion', value: st.reduced ? 'reduce' : 'no-preference' },
    ...(st.touch ? [{ name: 'hover', value: 'none' }, { name: 'pointer', value: 'coarse' }] : []),
  ] });
  const resize = async (w, h) => {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h ?? st.h ?? (w < 500 ? 844 : 900), deviceScaleFactor: o.dpr || 1, mobile: st.touch });
    await send('Emulation.setTouchEmulationEnabled', { enabled: st.touch, maxTouchPoints: st.touch ? 5 : 1 });
  };
  await resize(W); await media();
  if (o.nojs) await send('Emulation.setScriptExecutionDisabled', { value: true });
  if (o.net) { await send('Network.enable'); await send('Network.emulateNetworkConditions', { offline: false, latency: 562.5, downloadThroughput: (1.6 * 1024 * 1024) / 8 * 0.9, uploadThroughput: (750 * 1024) / 8 * 0.9 }); await send('Network.setCacheDisabled', { cacheDisabled: true }); }
  if (o.cpu) await send('Emulation.setCPUThrottlingRate', { rate: +o.cpu });
  // layout-shift (CLS) and long-task observers: window.__cls, window.__shifts, window.__lt
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__cls=0;window.__shifts=[];window.__lt=[];
    try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput){window.__cls+=e.value;window.__shifts.push([Math.round(e.startTime),+e.value.toFixed(4)])}}).observe({type:'layout-shift',buffered:true})}catch(e){}
    try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push([Math.round(e.startTime),Math.round(e.duration)])}).observe({type:'longtask',buffered:true})}catch(e){}
    ${o.init || ''}` });

  const ev = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error('page eval: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r.result.value;
  };
  const q = (sel) => `document.querySelector(${JSON.stringify(sel)})`;
  const go = async (url, settle = 1500) => {
    await send('Page.navigate', { url: resolveUrl(url) });
    for (let i = 0; i < 100; i++) { await sleep(150); if ((await withTimeout(ev('document.readyState'), 1000)) === 'complete') break; }
    await sleep(settle);
  };
  const setMedia = async (patch) => { Object.assign(st, patch); await media(); };
  const clipOf = async (sel) => {
    const c = await ev(`(()=>{const e=${q(sel)};if(!e)return null;const r=e.getBoundingClientRect();return{x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1}})()`);
    if (!c) throw new Error('selector not found: ' + sel);
    return c;
  };
  const shot = async (sel, file) => {
    const r = await send('Page.captureScreenshot', { format: 'png', clip: await clipOf(sel), captureBeyondViewport: true });
    if (file) fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
    return r.data;
  };
  const center = async (sel, ms = 300) => { await ev(`${q(sel)}.scrollIntoView({block:'center'}),1`); await sleep(ms); };
  // Web Animations of a visual (root selector), including CSS animations on descendants
  const A = (root) => `${q(root)}.getAnimations({subtree:true})`;
  const nAnim = (root) => ev(`${A(root)}.length`);
  const waitAnims = async (root, max = 20000) => { const t0 = Date.now(); while (Date.now() - t0 < max) { if ((await nAnim(root)) > 0) return Date.now() - t0; await sleep(100); } return -1; };
  // loop length = the longest animation duration (tracks of one visual share it; cover cards may add shorter helpers)
  const loop = (root) => ev(`Math.max(...${A(root)}.map(x=>Number(x.effect.getTiming().duration)||0))`);
  const seek = (root, t, play = false) => ev(`(()=>{const a=${A(root)};a.forEach(x=>{x.pause();x.currentTime=${t}});${play ? 'a.forEach(x=>x.play());' : ''}return a.length})()`);
  return { send, on: tab.on, ev, q, go, shot, clipOf, center, nAnim, waitAnims, loop, seek, resize, setMedia, logs, close: tab.close, sleep };
}

// In-page helpers: snapshot the computed pose of every [key] element, diff two snapshots (px / opacity tolerances).
// Elements invisible in both snapshots (opacity < 0.02) are ignored. Use: await p.ev(STATE_JS); await p.ev(`__qaDiff(__qaSnap(R,'data-k'), __qaSnap(R,'data-k'))`)
export const STATE_JS = `window.__qaSnap=(R,key)=>[...R.querySelectorAll('['+key+']')].map(e=>{const c=getComputedStyle(e),m=new DOMMatrix(c.transform==='none'?undefined:c.transform);return[e.getAttribute(key),m.e,m.f,m.a,m.b,+c.opacity,c.visibility]});
window.__qaFmt=(x)=>x.slice(1).map(v=>typeof v==='number'?+v.toFixed(3):v).join(',');
window.__qaDiff=(a,b)=>{const o=[];a.forEach((x,i)=>{const y=b[i];if(!y||(x[5]<.02&&y[5]<.02))return;if(Math.abs(x[1]-y[1])>.5||Math.abs(x[2]-y[2])>.5||Math.abs(x[3]-y[3])>.002||Math.abs(x[4]-y[4])>.002||Math.abs(x[5]-y[5])>.02||x[6]!==y[6])o.push(x[0]+': '+__qaFmt(x)+' | '+__qaFmt(y))});return o};1`;
