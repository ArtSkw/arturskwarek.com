// Production Living Dither reveal for the home intro (author, 2026-12-13).
// Runs a transient 2D <canvas> directly above <video> inside .reel-x, sized to the exact logical
// Bayer grid (189×126 desktop, 126×84 phones -> uniform ~1.5 CSS px dots, zero moiré banding,
// ~86 KB / ~42 KB GPU backing store in WebKit).
// Choreography locked to video playback time:
//   - 0.00 -> 0.90 s: crisp 5-tone theme-matched editorial Bayer dither with boosted face/beard clarity
//   - 0.90 -> 1.60 s: warm real color blooms from the face outward through the dither matrix
//   - >= 1.28 s:      pure GPU-composited opacity fade (1 -> 0 over 720 ms, backdated if a frame slips);
//                     cleanup() runs strictly on fadeAnim.finished (guaranteed alpha 0 before close()).

export interface IntroDitherOptions {
  inner: HTMLElement;
  video: HTMLVideoElement;
  presentedTime: () => number;
  wl: number;
  wt: number;
  ww: number;
  wh: number;
  W: number;
  H: number;
  sw: number;
  ax: number;
  ay: number;
  settleMs: number;
}

const TONE_STEPS = 4; // 5 crisp tonal levels
const BAYER_SPREAD = 0.36;
// Pre-centered 4×4 ordered Bayer offsets in [-0.5, +0.5]
const BAYER_4X4 = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
].map((v) => (v + 0.5) / 16 - 0.5);

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const clamp255 = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v);
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeSineInOut = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(t));

function isDarkTheme(): boolean {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === 'dark') return true;
  if (explicit === 'light') return false;
  return matchMedia('(prefers-color-scheme: dark)').matches;
}

export function runIntroDither(opts: IntroDitherOptions): () => void {
  const { inner, video, presentedTime, wl, wt, ww, wh, W, H, sw, ax, ay, settleMs } = opts;

  const BW = sw < 230 ? 126 : 189;
  const BH = sw < 230 ? 84 : 126;

  const canvas = document.createElement('canvas');
  canvas.className = 'reel-fx';
  canvas.width = BW;
  canvas.height = BH;
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'absolute',
    left: `${wl}px`,
    top: `${wt}px`,
    width: `${ww}px`,
    height: `${wh}px`,
    display: 'block',
    pointerEvents: 'none',
    transformOrigin: `${ax * 100}% ${ay * 100}%`,
    imageRendering: 'pixelated',
    willChange: 'opacity, transform',
  });
  inner.append(canvas);

  const settleAnim = canvas.animate([{ scale: 1.03 }, { scale: 1 }], {
    duration: settleMs,
    easing: 'cubic-bezier(0.45, 0, 0.15, 1)',
  });

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) {
    canvas.remove();
    return () => {};
  }

  let raf = 0;
  let stopped = false;
  let fadeAnim: Animation | null = null;
  let fallbackTimer = 0;

  const cleanup = () => {
    if (stopped) return;
    stopped = true;
    if (raf) cancelAnimationFrame(raf);
    if (fallbackTimer) clearTimeout(fallbackTimer);
    try { settleAnim.cancel(); } catch {}
    try { fadeAnim?.cancel(); } catch {}
    canvas.width = 0;
    canvas.height = 0;
    canvas.remove();
  };

  const startFade = (delay: number) => {
    if (fadeAnim || stopped) return;
    if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = 0; }
    fadeAnim = canvas.animate([{ opacity: 1 }, { opacity: 0 }], {
      delay,
      duration: 720,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      fill: 'forwards',
    });
    fadeAnim.finished.then(cleanup, () => {});
  };

  // Safety fallback if video playback ever stalls before the fade cue
  fallbackTimer = window.setTimeout(() => startFade(0), 1550);

  const vw = video.videoWidth || 960;
  const vh = video.videoHeight || 540;
  const sx = (wl / W) * vw;
  const sy = (wt / H) * vh;
  const sWidth = (ww / W) * vw;
  const sHeight = (wh / H) * vh;

  const dark = isDarkTheme();
  // Tinted slightly from --bg (#fcfcfc / #0f0f0f) so the growing circle reads crisply from frame 1
  const paperR = dark ? 18 : 240, paperG = dark ? 18 : 240, paperB = dark ? 18 : 239;
  const inkR = dark ? 242 : 18, inkG = dark ? 242 : 18, inkB = dark ? 242 : 18;
  const dR = inkR - paperR, dG = inkG - paperG, dB = inkB - paperB;

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = BW;
  srcCanvas.height = BH;
  const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true })!;

  const outImg = ctx.createImageData(BW, BH);
  const outData = outImg.data;

  const count = BW * BH;
  const lumBuf = new Float32Array(count);
  const sharpLum = new Float32Array(count);
  const dists = new Float32Array(count);
  const faceMask = new Float32Array(count);
  let maxD = 0;

  for (let y = 0; y < BH; y++) {
    const ny = (y + 0.5) / BH;
    for (let x = 0; x < BW; x++) {
      const nx = (x + 0.5) / BW;
      const idx = y * BW + x;
      const d = Math.hypot((nx - ax) * 1.12, (ny - ay) * 0.92);
      dists[idx] = d;
      if (d > maxD) maxD = d;

      const fdx = (nx - ax) / 0.24;
      const fdy = (ny - (ay + 0.03)) / 0.36;
      faceMask[idx] = 1 - smoothstep(0.45, 1.15, Math.hypot(fdx, fdy));
    }
  }
  const invMaxD = 1 / (maxD || 1);
  for (let i = 0; i < count; i++) dists[i] *= invMaxD;

  const COLOR_START_S = 0.9;
  const COLOR_DUR_S = 0.7;
  const FADE_START_S = 1.28;

  let srcData: Uint8ClampedArray | null = null;
  let lastVt = -1;
  let lastDraw = -999;
  const FRAME_MS = 42; // ~24 fps cinema cadence: indistinguishable on graphic Bayer dither, ~2.5× less CPU

  const sampleFrame = () => {
    srcCtx.imageSmoothingEnabled = true;
    srcCtx.drawImage(video, sx, sy, sWidth, sHeight, 0, 0, BW, BH);
    srcData = srcCtx.getImageData(0, 0, BW, BH).data;

    for (let i = 0, p4 = 0; i < count; i++, p4 += 4) {
      lumBuf[i] = (0.299 * srcData[p4] + 0.587 * srcData[p4 + 1] + 0.114 * srcData[p4 + 2]) * (1 / 255);
    }

    for (let y = 0; y < BH; y++) {
      const yU = y > 0 ? y - 1 : 0;
      const yD = y < BH - 1 ? y + 1 : BH - 1;
      const row = y * BW, rowU = yU * BW, rowD = yD * BW;
      for (let x = 0; x < BW; x++) {
        const xL = x > 0 ? x - 1 : 0;
        const xR = x < BW - 1 ? x + 1 : BW - 1;
        const idx = row + x;
        const c = lumBuf[idx];
        const avg = (lumBuf[row + xL] + lumBuf[row + xR] + lumBuf[rowU + x] + lumBuf[rowD + x]) * 0.25;
        const fm = faceMask[idx];

        let l = c + (c - avg) * (0.55 + fm * 0.55);
        l = (l - (0.49 - fm * 0.03)) * (1.24 + fm * 0.34) + 0.5;
        if (l < 0) l = 0; else if (l > 1) l = 1;
        if (fm > 0.01) {
          const sCurve = l * l * (3 - 2 * l);
          l += (sCurve - l) * (0.38 * fm);
        }
        sharpLum[idx] = l;
      }
    }
  };

  const render = (now: number) => {
    const vt = Math.max(video.currentTime, presentedTime());
    if (!fadeAnim && vt >= FADE_START_S) {
      startFade((FADE_START_S - vt) * 1000);
    }
    // Once GPU opacity is nearly invisible (< ~8%), let the compositor finish silently
    if (vt >= 1.88 && fadeAnim) return;
    if (srcData && now - lastDraw < FRAME_MS) return;

    const inColor = vt >= COLOR_START_S;
    if (!srcData || vt !== lastVt) {
      sampleFrame();
      lastVt = vt;
    } else if (!inColor) {
      return;
    }
    if (!srcData) return;
    lastDraw = now;

    const colorT = inColor ? easeSineInOut((vt - COLOR_START_S) / COLOR_DUR_S) : 0;
    const cScale = colorT * 1.45;

    for (let y = 0; y < BH; y++) {
      const rowOff = y * BW;
      const by = (y & 3) << 2;
      for (let x = 0; x < BW; x++) {
        const idx = rowOff + x;
        const p4 = idx << 2;
        const bayer = BAYER_4X4[by | (x & 3)];

        let v = sharpLum[idx] + bayer * BAYER_SPREAD;
        if (v < 0) v = 0; else if (v > 1) v = 1;
        const q = ((v * TONE_STEPS + 0.5) | 0) * (1 / TONE_STEPS);
        const inkT = dark ? q : 1 - q;
        const monoR = paperR + dR * inkT;
        const monoG = paperG + dG * inkT;
        const monoB = paperB + dB * inkT;

        if (!inColor) {
          outData[p4] = monoR;
          outData[p4 + 1] = monoG;
          outData[p4 + 2] = monoB;
          outData[p4 + 3] = 255;
        } else {
          let lt = (cScale - dists[idx] * 0.45) * (1 / 0.85);
          if (lt < 0) lt = 0; else if (lt > 1) lt = 1;
          const localColor = lt * lt * (3 - 2 * lt);
          const qBias = bayer * (1 - localColor * 0.85) * 28;
          let colR = srcData[p4] + qBias; if (colR < 0) colR = 0; else if (colR > 255) colR = 255;
          let colG = srcData[p4 + 1] + qBias; if (colG < 0) colG = 0; else if (colG > 255) colG = 255;
          let colB = srcData[p4 + 2] + qBias; if (colB < 0) colB = 0; else if (colB > 255) colB = 255;

          outData[p4] = monoR + (colR - monoR) * localColor;
          outData[p4 + 1] = monoG + (colG - monoG) * localColor;
          outData[p4 + 2] = monoB + (colB - monoB) * localColor;
          outData[p4 + 3] = 255;
        }
      }
    }

    ctx.putImageData(outImg, 0, 0);
  };

  render(performance.now());
  const tick = (now: number) => {
    if (stopped) return;
    render(now);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return cleanup;
}
