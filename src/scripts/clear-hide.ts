// Clear hide (2026-12-10, a real iPhone: Brave reloaded the home page while scrolling; Safari's engine keeps a
// full drawing for every composited element, even one at opacity 0). The covers stack their scenes and fade them
// in and out, so most of their layers sit fully transparent most of the loop: measured in WebKit at 390 px @3x,
// hiding those halves the home page's peak memory (1.7–2.1 → 1.0 GB). Home only (index.astro): on the Cash case
// study it saved ~10 % and cost frames. This hides an element (visibility: hidden)
// only while its own script animations hold it at exactly opacity 0 now and for the next LOOK ms, and shows it
// again before it fades in (in time to be drawn), so nothing on screen changes. A per-frame guard shows a hidden
// element the moment that stops being true now (a seek, a tick held up by a long task) or one of its animations
// is cancelled (a rebuild: the covers cancel the old set as the new one starts).
// Left alone: elements with an inline visibility of their own or a CSS animation, effects whose keyframes or
// timing this doesn't model (iterationStart, reverse, effect easing, composite, a visibility track, keyframes
// without offsets 0 and 1). The timing of an effect is read once (the covers never update it).
const TICK = 250, LOOK = 1000; // (TICK 150 → 250, 2026-12-11: still ≥ 750 ms ahead of every fade-in, 40 % less work)

type Info = { offs: number[]; op: number[]; d: number; n: number; delay: number; end: number; back: boolean; fwd: boolean } | null;
const cache = new WeakMap<AnimationEffect, Info>();
const info = (e: KeyframeEffect): Info => {
  let v = cache.get(e);
  if (v !== undefined) return v;
  v = null;
  const t = e.getTiming(), kf = e.getKeyframes();
  const offs = kf.map((k) => k.computedOffset as number);
  const plain = e.composite === 'replace' && !e.pseudoElement && t.direction === 'normal' && (t.easing ?? 'linear') === 'linear'
    && !(t.iterationStart ?? 0) && typeof t.duration === 'number' && t.duration > 0 && (t.iterations ?? 1) > 0;
  if (plain && kf.length > 1 && offs[0] === 0 && offs[offs.length - 1] === 1 && kf.every((k) => 'opacity' in k && !('visibility' in k))) {
    const d = t.duration as number, n = t.iterations ?? 1, delay = t.delay ?? 0, fill = t.fill ?? 'auto';
    v = { offs, op: kf.map((k) => parseFloat(String(k.opacity))), d, n, delay, end: delay + d * n + (t.endDelay ?? 0), back: fill === 'backwards' || fill === 'both', fwd: fill === 'forwards' || fill === 'both' };
  }
  cache.set(e, v);
  return v;
};

// The effect's opacity at local time lt, or undefined when it has no effect then (WAAPI: at a shared offset the
// last keyframe holds from it on).
const at = (f: NonNullable<Info>, lt: number) => {
  let p: number;
  if (lt < f.delay) { if (!f.back) return undefined; p = 0; }
  else if (lt >= f.delay + f.d * f.n) { if (!f.fwd) return undefined; p = f.n % 1 || 1; }
  else { const x = (lt - f.delay) / f.d; p = x - Math.floor(x); }
  const { offs, op } = f, last = offs.length - 1;
  if (p >= offs[last]) return op[last];
  let lo = 0, hi = last; // the last keyframe at or before p
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (offs[m] <= p) lo = m; else hi = m; }
  const a = offs[lo], b = offs[lo + 1];
  return op[lo] + ((op[lo + 1] - op[lo]) * (p - a)) / (b - a);
};

// The moments (ms from now, within [0, look]) where an effect's value can turn: its keyframes and phase edges.
// Between them it is linear, so the element's opacity over the window peaks at one of them (or just before one).
const knots = (f: NonNullable<Info>, now: number, look: number, out: number[]) => {
  for (const edge of [f.delay, f.delay + f.d * f.n]) if (edge > now && edge - now <= look) out.push(edge - now);
  const from = Math.max(now, f.delay), to = Math.min(now + look, f.delay + f.d * f.n);
  if (to <= from) return;
  for (let it = Math.floor((from - f.delay) / f.d); f.delay + it * f.d <= to; it++) {
    const base = f.delay + it * f.d;
    for (const o of f.offs) { const t = base + o * f.d; if (t > now && t <= now + look) out.push(t - now); }
  }
};

// Element opacity at dt from now: the topmost effect in effect decides (an element's animations come in
// composite order); none → its inline opacity.
const value = (el: HTMLElement, list: [Animation, NonNullable<Info>][], dt: number) => {
  let v: number | undefined;
  for (const [a, f] of list) { const x = at(f, (a.currentTime as number) + dt); if (x !== undefined) v = x; }
  return v ?? (el.style.opacity === '' ? 1 : parseFloat(el.style.opacity));
};

// The script animations of an element, each with what this needs to follow it, or null when any of them (or a
// CSS one) can't be followed.
const follow = (anims: Animation[]) => {
  const list: [Animation, NonNullable<Info>][] = [];
  for (const a of anims) {
    if (a instanceof CSSAnimation || a instanceof CSSTransition) return null;
    const f = a.effect instanceof KeyframeEffect ? info(a.effect) : null;
    if (!f || a.playbackRate !== 1 || a.currentTime == null) return null;
    list.push([a, f]);
  }
  return list.length ? list : null;
};

// Exactly 0 now and up to `look` ms ahead (a paused one is read ahead too: it may resume before the next tick).
// A finite effect is followed only up to its end: past it, an owner may loop it (CashCover does).
const clear = (el: HTMLElement, list: [Animation, NonNullable<Info>][], look: number) => {
  const ts = [0];
  for (const [a, f] of list) {
    const now = a.currentTime as number;
    if (f.end !== Infinity && now < f.end && now + look >= f.end) return false;
    knots(f, now, look, ts);
  }
  for (const t of ts) if (value(el, list, t) > 0 || (t > 0.5 && value(el, list, t - 0.5) > 0)) return false;
  return value(el, list, look) <= 0;
};

type List = [Animation, NonNullable<Info>][];
const hidden = new Map<HTMLElement, List>(); // and the animations it was judged by
const hide = (el: HTMLElement, list: List) => { hidden.set(el, list); el.style.visibility = 'hidden'; };
// (only if it is still ours: code that set visibility meanwhile owns it)
const show = (el: HTMLElement) => { hidden.delete(el); if (el.style.visibility === 'hidden') el.style.removeProperty('visibility'); };

// A paused cover (off screen) holds still, so its verdict from the last tick still stands: an element whose
// animations are all paused at the same times as then is not judged again (2026-12-11: judging all ~400 every
// tick cost ~10 ms of every 150 on a phone, 35–49 ms at 4× CPU; most of them are paused).
const last = new WeakMap<HTMLElement, { sig: string; ok: boolean }>();
const still = (anims: Animation[]) => {
  let sig = '';
  for (const a of anims) { if (a.playState !== 'paused') return ''; sig += `${a.currentTime}|`; }
  return sig + anims.length;
};

// Every TICK: hide what stays clear for LOOK ms, show what doesn't.
const tick = () => {
  const by = new Map<HTMLElement, Animation[]>();
  for (const a of document.getAnimations()) {
    const el = (a.effect as KeyframeEffect | null)?.target as HTMLElement | null;
    if (el?.style) (by.get(el) ?? by.set(el, []).get(el)!).push(a);
  }
  for (const el of [...hidden.keys()]) if (!by.has(el)) show(el);
  for (const [el, anims] of by) {
    const mine = hidden.has(el);
    const sig = still(anims), prev = sig ? last.get(el) : undefined;
    if (prev && prev.sig === sig && prev.ok === mine) continue; // paused as it was: the verdict stands
    const list = (mine || el.style.visibility === '') && follow(anims);
    const ok = !!list && clear(el, list, LOOK);
    if (ok) { if (mine) hidden.set(el, list as List); else hide(el, list as List); }
    else if (mine) show(el);
    if (sig) last.set(el, { sig, ok }); else last.delete(el);
  }
  if (hidden.size) frame();
};

// Every frame, while anything is hidden: one not clear right now, or with an animation cancelled since the tick,
// shows in this same frame (cheap: the tick's list, no lookup).
let raf = 0;
const guard = () => {
  raf = 0;
  for (const [el, list] of hidden) { // (deleting the entry being visited is safe in a Map's iteration)
    let v: number | undefined, gone = false;
    for (const [a, f] of list) {
      const t = a.currentTime as number | null;
      if (t == null || a.playbackRate !== 1) { gone = true; break; }
      const x = at(f, t);
      if (x !== undefined) v = x;
    }
    if (gone || (v ?? (el.style.opacity === '' ? 1 : parseFloat(el.style.opacity))) > 0) show(el);
  }
  if (hidden.size) frame();
};
const frame = () => { if (!raf) raf = requestAnimationFrame(guard); };

let timer = 0;
const run = () => { tick(); timer = window.setTimeout(run, TICK); };
const toggle = () => { clearTimeout(timer); if (document.visibilityState === 'visible') run(); };
// Not during the home intro: nothing is built yet, and the bubbles own the frames (Hero.astro sends intro-done).
const begin = () => { document.addEventListener('visibilitychange', toggle); toggle(); };
if (document.documentElement.classList.contains('intro')) document.addEventListener('intro-done', begin, { once: true });
else begin();
