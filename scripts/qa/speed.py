# speed.py - per-move speed table from speed.mjs output: travel, peak (px/frame and view-heights/s), where the peak sits,
# number of speed peaks, re-accelerations, max change of speed. Flags moves that are not one smooth bell.
#
# usage: python3 speed.py FILE.json [TRACK [MOVE_INDEX]]
#   a move = a run of frames moving faster than 0.12 px/frame (or zooming > 0.02 octaves/s), gaps <= 4 frames merged
#   FLAGS: MULTI-PEAK (more than one speed peak above 25% of the top), WOBBLE (speeds up again after slowing),
#          JERK (speed changes by > 25% of the peak in one frame)
#   TRACK + MOVE_INDEX also prints that move's per-frame speeds.
# Camera track (speed.mjs --camera): speed of the world point at the view centre. Other tracks: their own centre.
import json, sys, math
if len(sys.argv) < 2: sys.exit(__doc__)
d = json.load(open(sys.argv[1])); W, H, R, names, fps = d['W'], d['H'], d['rows'], d['names'], d.get('fps', 60)
def col(i): return [(r[0], *r[1 + 5 * i:6 + 5 * i]) for r in R]       # t, x, y, w, h, opacity
def series(i):
    c, out = col(i), []
    for a, b in zip(c, c[1:]):
        if names[i] == d.get('camera'):                              # scene layer: flow of the point under the view centre
            ka, kb = a[3] / c[0][3], b[3] / c[0][3]
            px, py = (W / 2 - a[1]) / ka, (H / 2 - a[2]) / ka
            dx, dy = px * kb + b[1] - W / 2, py * kb + b[2] - H / 2
            out.append((b[0], math.hypot(dx, dy), abs(math.log2(kb / ka)) * fps))
        else:
            vis = a[5] > 0.02 or b[5] > 0.02
            dx, dy = (b[1] + b[3] / 2) - (a[1] + a[3] / 2), (b[2] + b[4] / 2) - (a[2] + a[4] / 2)
            z = abs(math.log2(b[3] / a[3])) * fps if a[3] > 0 and b[3] > 0 else 0
            out.append((b[0], math.hypot(dx, dy) if vis else 0, z if vis else 0))
    return out
def moves(sp, thr=0.12):
    ms, c = [], None
    for i, (t, v, z) in enumerate(sp):
        if v > thr or z > 0.02:
            if c is None: c = [i, i]
            c[1] = i
        elif c is not None and i - c[1] > 4: ms.append(c); c = None
    if c: ms.append(c)
    return ms
step = 1000 / fps; flagged = 0
print(f"{sys.argv[1].split('/')[-1]}: view {W:.0f}x{H:.0f}, loop {d['D']:.0f} ms, {len(R)} frames")
for i, name in enumerate(names):
    sp = series(i); ms = moves(sp)
    print(f"\n{name}{' (camera)' if name == d.get('camera') else ''}: {len(ms)} moves")
    if not ms: continue
    print("  start    end     dur   travel px (H)    mean H/s  peak px/f  peak H/s  at%  peaks  re-acc  max dv   flags")
    for k, (a, b) in enumerate(ms):
        s = sp[a:b + 1]; v = [x[1] for x in s]; pk = max(v) or 1e-9; ip = v.index(max(v)); tot = sum(v)
        acc = [v[j + 1] - v[j] for j in range(len(v) - 1)] or [0]
        peaks = sum(1 for j in range(1, len(v) - 1) if v[j] > v[j - 1] and v[j] >= v[j + 1] and v[j] > 0.25 * pk)
        reacc = sum(1 for j in range(len(acc) - 1) if acc[j] < -0.03 and acc[j + 1] > 0.03)
        dur = len(s) * step; mx = max(map(abs, acc))
        fl = [n for n, c in (('MULTI-PEAK', peaks > 1), ('WOBBLE', reacc > 0), ('JERK', mx > 0.25 * pk and pk > 1)) if c] if pk >= 0.3 else ['(drift, not judged)']   # < 0.3 px/frame is sub-pixel drift
        flagged += bool(fl) and pk >= 0.3
        print(f"  {s[0][0]-step:6.0f} {s[-1][0]:6.0f} {dur:6.0f}  {tot:8.1f} ({tot/H:4.2f})  {tot/(dur/1000)/H:7.2f}  {pk:8.2f}  {pk*fps/H:8.2f}  {100*ip/len(v):3.0f}  {peaks:5d}  {reacc:6d}  {mx:6.2f}   {' '.join(fl)}")
        if len(sys.argv) > 3 and sys.argv[2] == name and int(sys.argv[3]) == k: print('    per-frame px:', ' '.join(f'{x:.2f}' for x in v))
print(f"\n{flagged} move(s) flagged")
