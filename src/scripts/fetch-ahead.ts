// Fetch ahead (author, 2026-12-10): every lazy image and every film on the page is fetched while the visitor is
// still at the top, so scrolling never meets a blank tile or a poster waiting for its film. On home it starts
// with the intro (Hero.astro sends intro-start once its clip can play through): the face owns the main thread
// and the network is idle, so the work arrives during those seconds. Elsewhere, once the page has loaded.
// Nearest first, a few at a time; fetching only (decoding stays with the browser, so a long case study can't
// hold a phone's memory), except the home cards (settle, below). Building the covers' motion is main-thread
// work and still waits for the landing (Base.astro holds their observers). Data saver: nothing ahead, they load
// as you scroll.
const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

let begun = false;
const start = () => {
  if (begun) return;
  begun = true;
  // Distance from the fold: what the next swipe reaches comes first, then outwards both ways.
  const away = (el: Element) => { const r = el.getBoundingClientRect(); return r.bottom < 0 ? -r.bottom : Math.max(0, r.top - innerHeight); };
  const near = <T extends Element>(els: T[]) => els.map((el) => [el, away(el)] as const).sort((a, b) => a[1] - b[1]).map(([el]) => el);

  const imgs = near([...document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')]);
  // Films with a source of their own; not the intro's clip (Hero.astro runs it) and not one a script fills later.
  const films = near([...document.querySelectorAll<HTMLVideoElement>('video:is([preload="none"], [preload="metadata"])')]
    .filter((v) => !v.closest('[data-reel]') && (v.getAttribute('src') || v.querySelector('source'))));

  const IMG_AT_ONCE = 4;
  let open = 0;
  const pump = () => {
    while (open < IMG_AT_ONCE && imgs.length) {
      const im = imgs.shift()!;
      im.loading = 'eager';
      if (im.complete) continue;
      open++;
      const done = () => { open--; pump(); };
      im.addEventListener('load', done, { once: true });
      im.addEventListener('error', done, { once: true });
    }
  };
  // Videos (Apple.com pattern): buffer each film once it is within ~1 viewport (800 px) of the
  // scroll position instead of dumping multi-MB below-the-fold clips at t = 40 ms. Still ready
  // before the visitor reaches it, without saturating initial load or main-thread decode.
  if (films.length && 'IntersectionObserver' in window) {
    const pre = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const v = e.target as HTMLVideoElement;
        pre.unobserve(v);
        if (v.preload !== 'auto') v.preload = 'auto';
      }
    }, { rootMargin: '800px 0px' });
    for (const v of films) pre.observe(v);
  }
  pump();
  settle(near);
};

// The home cards (2026-12-10, a real iPhone): Safari drops the drawings of layers off screen and repaints them
// on the way back; a cover image painted with async decoding then shows blank for a moment, every time. So
// each card image is decoded once ahead, off the main thread (after the landing: nothing competes with the
// intro), and then marked to paint synchronously: a repaint draws it in the same frame instead of a gap.
// The home page is short, so holding its few dozen images costs little. Each waits for its own load.
const settle = (near: <T extends Element>(els: T[]) => T[]) => {
  if (document.documentElement.classList.contains('intro')) { setTimeout(() => settle(near), 400); return; }
  const list = near([...document.querySelectorAll<HTMLImageElement>('main :is(.grid, .cards) img')]);
  const one = () => {
    const im = list.shift();
    if (!im) return;
    const loaded = im.complete ? Promise.resolve() : new Promise((r) => { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }); });
    loaded.then(() => im.decode()).catch(() => {}).then(() => { im.decoding = 'sync'; one(); });
  };
  one();
};

const idle = (fn: () => void) => {
  const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  if (ric) ric(fn, { timeout: 1200 }); else setTimeout(fn, 200);
};

if (!conn?.saveData) {
  if (document.documentElement.classList.contains('intro')) {
    // Wait until the intro lands (after hero LCP & Living Dither finish) so 62 lazy images never
    // compete with initial paint; still ~2 s ahead of Split covers appearing and before scrolling.
    document.addEventListener('intro-landed', () => idle(start), { once: true });
  } else if (document.readyState === 'complete') idle(start);
  else addEventListener('load', () => idle(start), { once: true });
}
