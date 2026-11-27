# imgdiff.py - pixel comparisons for frames from the other tools.   Requires Pillow + numpy.
#
#   python3 imgdiff.py pair A.png B.png [HEAT.png]      mean diff, % of pixels changed (> 24/255), bbox of the change; optional heat map
#   python3 imgdiff.py series DIR [MARK_INDEX]          change % between consecutive frames (sorted names): median, max and where;
#                                                          MARK_INDEX prints the values around that frame (e.g. the loop seam)
#   python3 imgdiff.py shift A.png B.png [x0 y0 x1 y1]  sub-pixel translation of B vs A (phase correlation) - hand-over alignment
#   python3 imgdiff.py film DIR                         load.mjs output: frames whose clip changed > 0.3% vs the previous one,
#                                                          with the page state at that time; writes DIR/sheet.png
# "pair"/"series" exit 1 on a size mismatch.
import sys, os, json
import numpy as np
from PIL import Image
def load(f): return np.asarray(Image.open(f).convert('RGB')).astype(int)
def pct(a, b, thr=24): return 100 * ((np.abs(a - b).max(axis=2)) > thr).mean()
if len(sys.argv) < 3: sys.exit(__doc__)
cmd = sys.argv[1]
if cmd == 'pair':
    a, b = load(sys.argv[2]), load(sys.argv[3])
    if a.shape != b.shape: print('SHAPE MISMATCH', a.shape, b.shape); sys.exit(1)
    d = np.abs(a - b).max(axis=2); m = d > 24; ys, xs = np.nonzero(m)
    bb = (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())) if len(xs) else None
    print(f'mean={d.mean():.3f} pct>24={100*m.mean():.3f}% max={d.max()} bbox={bb}')
    if len(sys.argv) > 4 and len(xs): Image.fromarray((m * 255).astype('uint8')).save(sys.argv[4])
elif cmd == 'series':
    d = sys.argv[2]; fs = sorted(f for f in os.listdir(d) if f.endswith('.png') and f != 'sheet.png')
    if any(load(f'{d}/{fs[0]}').shape != load(f'{d}/{f}').shape for f in fs[1:2]): print('SHAPE MISMATCH'); sys.exit(1)
    v = np.array([pct(load(f'{d}/{x}'), load(f'{d}/{y}')) for x, y in zip(fs, fs[1:])])
    i = int(v.argmax()); print(f'{len(fs)} frames; change per frame: median {np.median(v):.2f}%  max {v.max():.2f}% ({fs[i]} -> {fs[i+1]})')
    if len(sys.argv) > 3:
        m = int(sys.argv[3]); print(f'around frame {m}:', ' '.join(f'{x:.2f}' for x in v[max(0, m - 4):m + 4]))
elif cmd == 'shift':
    a = np.asarray(Image.open(sys.argv[2]).convert('L')).astype(float); b = np.asarray(Image.open(sys.argv[3]).convert('L')).astype(float)
    if len(sys.argv) > 7: x0, y0, x1, y1 = map(int, sys.argv[4:8]); a, b = a[y0:y1, x0:x1], b[y0:y1, x0:x1]
    U = 8 if a.size <= 250_000 else 4 if a.size <= 1_000_000 else 2   # upsample for a sub-pixel peak (crop to a region for the best precision)
    up = lambda m: np.asarray(Image.fromarray(m.astype('uint8')).resize((m.shape[1] * U, m.shape[0] * U), Image.BICUBIC)).astype(float)
    a, b = up(a), up(b); R = np.fft.fft2(a - a.mean()) * np.conj(np.fft.fft2(b - b.mean())); R /= np.abs(R) + 1e-9
    r = np.real(np.fft.ifft2(R)); y, x = np.unravel_index(np.argmax(r), r.shape)
    if y > a.shape[0] / 2: y -= a.shape[0]
    if x > a.shape[1] / 2: x -= a.shape[1]
    print(f'shift(a->b) = dx {-x / U:.2f} dy {-y / U:.2f} px, peak {r.max():.3f}')
elif cmd == 'film':
    d = sys.argv[2]; m = json.load(open(d + '/meta.json')); x, y, w, h = m['clip']
    fs = sorted(f for f in os.listdir(d) if f.startswith('f') and f.endswith('.png'))
    state = lambda t: next((v for tt, v in reversed(m['st']) if tt <= t), '?')
    prev, keep = None, []
    for i, f in enumerate(fs):
        c = np.asarray(Image.open(f'{d}/{f}').convert('RGB').crop((x, y, x + w, y + h))).astype(int)
        if prev is not None and prev.shape == c.shape:
            p = pct(c, prev)
            if p > 0.3: keep.append(i); print(f"{f} t={m['fr'][i]}ms change={p:.2f}% state={state(m['fr'][i])}")
        prev = c
    sel = [0] + keep[:11]; ims = [Image.open(f'{d}/{fs[i]}').convert('RGB').crop((x, y, x + w, y + h)) for i in sel]
    s = min(1, 400 / w); tw, th = int(w * s), int(h * s); cols = 4; rows = (len(ims) + cols - 1) // cols
    o = Image.new('RGB', (cols * (tw + 6), rows * (th + 6)), 'red')
    for j, im in enumerate(ims): o.paste(im.resize((tw, th)), ((j % cols) * (tw + 6), (j // cols) * (th + 6)))
    o.save(d + '/sheet.png'); print(f'{len(fs)} frames, {len(keep)} changed; sheet.png of', [fs[i] for i in sel])
else: sys.exit(__doc__)
