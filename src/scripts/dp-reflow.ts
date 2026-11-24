// Fluid reflow for a live page (DpLive.astro): the hidden copy is laid out at every width of a
// resize and measured. What changes continuously with the width (padding, centring, a column
// growing) is passed through exactly, so every gap to the frame's edge is right at every frame;
// only a breakpoint's jump (the page's data-* layout switches change) glides, on a critically
// damped spring. Everything else, text re-wrapping included, is exactly what a browser lays out.

export type Box = { x: number; y: number; w: number; h: number; o: number; s: number };
type Kind = 'w' | 'img' | 'box' | 'mark';
type Ch = 'x' | 'y' | 'w' | 'h';
export type Reflow = {
  count: number; // samples
  tracks: [HTMLElement, (k: number) => Keyframe][];
  marks: { el: HTMLElement; tag: HTMLElement; name: string; at: (k: number) => Box }[];
  height: (k: number) => number; // the page's measured height (layout px)
};

const cid = (el: Element) => [...el.attributes].filter((a) => a.name.startsWith('data-astro-cid'));
const CH: Ch[] = ['x', 'y', 'w', 'h'];

/** Splits [data-split] text into word spans once (they carry the parent's type class). */
export function prepare(mp: HTMLElement) {
  mp.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const cls = [...el.classList].find((c) => c.startsWith('c-')) ?? '';
    const words = (el.textContent ?? '').trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, i) => {
      const s = document.createElement('span');
      s.className = `w ${cls}`; s.dataset.i = 'w'; s.textContent = w;
      cid(el).forEach((a) => s.setAttribute(a.name, a.value));
      el.append(s);
      if (i < words.length - 1) el.append(' ');
    });
  });
}

/**
 * raw: a value per sample; der: its rate of change with the width (continuous part); dw: the
 * width step into each sample; bp: samples where a breakpoint switched. Continuous change passes
 * through; a breakpoint's jump is taken up by a residual that springs back to zero.
 */
const glide = (raw: number[], der: number[], dw: number[], omega: number, dt: number, snap: boolean[], bp: boolean[]) => {
  let r = 0, v = 0; const sub = 4, h = dt / sub;
  return raw.map((x, k) => {
    if (k === 0 || snap[k]) { r = 0; v = 0; return x; }
    const ex = x - raw[k - 1] - ((der[k - 1] + der[k]) / 2) * dw[k];
    if (bp[k] && Math.abs(ex) > 0.75) r -= ex;
    for (let i = 0; i < sub; i++) { const a = -omega * omega * r - 2 * omega * v; v += a * h; r += v * h; }
    return x + r;
  });
};

/**
 * mp: the hidden copy; lvl: the visible layer (emptied and refilled); setWidth lays mp out at a
 * width; widths: the width at each sample; dt: seconds between samples. Measures in slices
 * (yielding to the browser), so it resolves asynchronously.
 */
export async function reflow(mp: HTMLElement, lvl: HTMLElement, setWidth: (w: number) => void, widths: number[], dt: number, omega = 20): Promise<Reflow> {
  prepare(mp);
  const src = [...mp.querySelectorAll<HTMLElement>('[data-i]')];
  const kinds = src.map((e) => e.dataset.i as Kind);
  const markSrc = [...mp.querySelectorAll<HTMLElement>('[data-mark]')];
  const parents = [...mp.querySelectorAll<HTMLElement>('[data-split]')];
  const par = src.map((e) => (kinds[src.indexOf(e)] === 'w' && e.parentElement?.hasAttribute('data-split') ? parents.indexOf(e.parentElement) : -1));
  const varFont = src.map((e) => e.classList.contains('c-prov') || e.classList.contains('c-ft'));
  // Everything measured: items, then text parents, then marks; the page itself last.
  const all: HTMLElement[] = [...src, ...parents, ...markSrc, mp];
  const N = widths.length, M = all.length;
  const raw: Box[][] = all.map(() => []);
  const der: Record<Ch, number>[][] = all.map(() => []);
  const measure = () => {
    const r0 = mp.getBoundingClientRect();
    return all.map((e, i) => {
      const r = e.getBoundingClientRect(), shown = r.width > 0 || r.height > 0;
      return { x: r.left - r0.left, y: r.top - r0.top, w: r.width, h: r.height, o: shown ? 1 : 0, s: i < src.length && varFont[i] ? parseFloat(getComputedStyle(e).fontSize) : 1 };
    });
  };
  const bp: boolean[] = []; let sig = '';
  const idle = () => new Promise((r) => setTimeout(r, 0));
  for (let k = 0; k < N; k++) {
    if (k % 2 === 1) await idle(); // measured in short slices (well under 50 ms on a slow phone)
    // The rate of change with the width, from a second layout half a pixel narrower.
    setWidth(widths[k] - 0.5); const b = measure();
    setWidth(widths[k]); const a = measure();
    const sg = JSON.stringify({ ...mp.dataset }); bp.push(k > 0 && sg !== sig); sig = sg;
    a.forEach((box, i) => {
      const prev = raw[i][k - 1];
      raw[i].push(box.o ? box : { ...(prev ?? { x: 0, y: 0, w: 0, h: 0, s: 1 }), o: 0 });
      const d = {} as Record<Ch, number>;
      CH.forEach((c) => { const v = (box[c] - b[i][c]) / 0.5; d[c] = box.o && b[i].o && Math.abs(v) < 1.6 ? v : NaN; });
      der[i].push(d);
    });
  }
  // A rate that could not be read (hidden, or a breakpoint inside the half pixel) takes its neighbour's.
  der.forEach((ser) => CH.forEach((c) => {
    let last = 0; ser.forEach((d) => { if (Number.isNaN(d[c])) d[c] = last; else last = d[c]; });
  }));
  // An item that has never been shown takes its first shown place.
  raw.forEach((ser) => { const f = ser.find((b) => b.o > 0); if (f) ser.forEach((b) => { if (b.w === 0 && b.h === 0) Object.assign(b, { x: f.x, y: f.y, w: f.w, h: f.h, s: f.s }); }); });
  const dw = widths.map((w, k) => (k ? w - widths[k - 1] : 0));

  // Visible clones: blocks that hold other items are cloned empty (their background only).
  lvl.textContent = '';
  const disp = src.map((e) => {
    const c = e.cloneNode(!e.querySelector('[data-i]')) as HTMLElement;
    c.removeAttribute('data-split'); c.removeAttribute('data-i');
    lvl.append(c); return c;
  });
  const last = (i: number) => raw[i][N - 1];
  // Base size of each clone: its final (mobile) layout; images and variable type scale from it.
  const fsBase = src.map((_, i) => (varFont[i] ? parseFloat(getComputedStyle(disp[i]).fontSize) : 1));
  disp.forEach((c, i) => { if (kinds[i] === 'img') { c.style.width = `${last(i).w}px`; c.style.height = `${last(i).h}px`; } });

  const appears = (ser: Box[]) => ser.map((b, k) => k > 0 && b.o > 0 && ser[k - 1].o === 0);
  // Leaving is quick (about 100 ms), arriving a little slower, so a vanishing element never lingers
  // over the one taking its place.
  const fade = (ser: Box[]) => {
    let c = ser[0].o;
    return ser.map((b) => (c += (b.o - c) * (b.o < c ? 0.6 : 0.3)));
  };
  // In flight between two layouts, an element turns translucent with its distance from home, so
  // blocks that pass each other at a breakpoint read as motion, not as a broken layout.
  const flight = (s: Series, ser: Box[]) => s.o.map((o, k) => o * (1 - 0.65 * Math.min(1, Math.hypot(s.x[k] - ser[k].x, s.y[k] - ser[k].y, (s.w[k] - ser[k].w) / 2) / 48)));
  type Series = Record<Ch | 'o' | 's', number[]>;
  const smooth = (j: number, om = omega): Series => {
    const ser = raw[j], snap = appears(ser), out = {} as Series;
    CH.forEach((c) => (out[c] = glide(ser.map((b) => b[c]), der[j].map((d) => d[c]), dw, om, dt, snap, bp)));
    out.s = ser.map((b) => b.s); out.o = fade(ser);
    if (j < src.length) out.o = flight(out, ser);
    return out;
  };
  const S = all.map((_, j) => (j < src.length && par[j] >= 0 ? null : smooth(j)));
  // Words sit exactly where the browser puts them inside their text block, so a paragraph re-wraps
  // as it does in a real resize and every frame is a true layout; the block itself glides.
  src.forEach((_, i) => {
    const p = par[i]; if (p < 0) return;
    const pj = src.length + p, P = S[pj]!, ser = raw[i], pser = raw[pj];
    const pf = flight(P, pser); // a word fades with its block in flight
    S[i] = { x: ser.map((b, k) => b.x - pser[k].x + P.x[k]), y: ser.map((b, k) => b.y - pser[k].y + P.y[k]), w: ser.map((b) => b.w), h: ser.map((b) => b.h), s: ser.map((b) => b.s), o: fade(ser).map((v, k) => v * pf[k]) };
  });
  // Between samples, values are interpolated, so a layout and the frame's edge never drift apart.
  const box = (s: Series) => (k: number): Box => {
    const c = Math.min(N - 1, Math.max(0, k)), j = Math.min(N - 2, Math.floor(c)), f = c - j;
    const l = (a: number[]) => (N < 2 ? a[0] : a[j] + (a[j + 1] - a[j]) * f);
    return { x: l(s.x), y: l(s.y), w: l(s.w), h: l(s.h), o: l(s.o), s: l(s.s) };
  };
  const at = S.map((s) => box(s!));

  const f2 = (v: number) => v.toFixed(2);
  const tracks: Reflow['tracks'] = disp.map((c, i) => [c, (k: number) => {
    const b = at[i](k);
    if (kinds[i] === 'box') return { transform: `translate(${f2(b.x)}px, ${f2(b.y)}px)`, width: `${f2(b.w)}px`, height: `${f2(b.h)}px`, opacity: b.o };
    const sc = kinds[i] === 'img' ? b.w / Math.max(1, last(i).w) : varFont[i] ? b.s / fsBase[i] : 1;
    return { transform: `translate(${f2(b.x)}px, ${f2(b.y)}px) scale(${sc.toFixed(4)})`, opacity: b.o };
  }]);
  // Instance marks follow their component through the reflow.
  const m0 = src.length + parents.length;
  const marks = markSrc.map((e, i) => {
    const el = document.createElement('div'); el.className = 'mark';
    const tag = document.createElement('span'); tag.className = 'mtag'; tag.textContent = e.dataset.name ?? '';
    cid(lvl).forEach((a) => { el.setAttribute(a.name, a.value); tag.setAttribute(a.name, a.value); });
    el.append(tag); lvl.append(el);
    return { el, tag, name: e.dataset.name ?? '', at: at[m0 + i] };
  });
  const pageH = at[M - 1];
  return { count: N, tracks, marks, height: (k) => pageH(k).h };
}
