// Fetch ahead (author, 2026-12-10): every lazy image and every film on the page is fetched while the visitor is
// still at the top, so scrolling never meets a blank tile or a poster waiting for its film. On home it starts
// with the intro (Hero.astro sends intro-start once its clip can play through): the face owns the main thread
// and the network is idle, so the work arrives during those seconds. Elsewhere, once the page has loaded.
// Nearest first, a few at a time; fetching only (decoding stays with the browser, so a long case study can't
// hold a phone's memory). Building the covers' motion is main-thread work and still waits for the landing
// (Base.astro holds their observers). Data saver: nothing ahead, they load as you scroll.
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

  const IMG_AT_ONCE = 6;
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
    if (!open && !imgs.length) film();
  };
  // Films one at a time, after the images (they are the heavy part): until it can play through, 8 s at most.
  // During the intro they wait for the landing, so they never take bandwidth from the face's own clip.
  const film = () => {
    if (document.documentElement.classList.contains('intro')) { setTimeout(film, 400); return; }
    const v = films.shift();
    if (!v) return;
    let t = 0, moved = false;
    const next = () => { if (moved) return; moved = true; clearTimeout(t); v.removeEventListener('canplaythrough', next); v.removeEventListener('error', next); film(); };
    v.addEventListener('canplaythrough', next, { once: true });
    v.addEventListener('error', next, { once: true });
    t = window.setTimeout(next, 8000);
    v.preload = 'auto';
    if (v.readyState >= 4) next();
  };
  pump();
};

if (!conn?.saveData) {
  if (document.documentElement.classList.contains('intro')) {
    document.addEventListener('intro-start', start, { once: true });
    document.addEventListener('intro-landed', start, { once: true }); // (skipped, or the clip never came)
  } else if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
}
