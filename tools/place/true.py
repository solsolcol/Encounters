#!/usr/bin/env python3
"""true.py <his pictures> <the new ones> [<sheet.jpg>] · IS EACH SCENE STILL THE SCENE HE MADE (Chad's R360, 30 Dec 2026: "Now you are trying way too hard with these weird lighting and colour. Some chapters look completely off from what i intended").
Every photographed moment of every film beside the same moment of his live game: how bright the whole picture stands, which way its colour leans, how much colour is in it, and how far the darkest and the brightest parts lie. A scene's new light is refused where it has left what he gave it:
  bright   the picture's mean lightness (Lab L) within 9 of his        colour   its mean colour (a, b) within 7 of his        sat   its mean strength of colour between 0.75 and 1.35 of his, or within 5
A line a chapter: how many moments hold, the mean way it has moved, and the worst ones by name.
   CAL=<tools/place/gaffer/own.json>: and what each hour of each place still lacks of his, red, green and blue, by the middle of all its moments, laid over what the file holds: filmpack.py multiplies the hour's light by it (where.txt, written by see.mjs, says which hour a moment stood in)"""
import sys, os, re, glob, numpy as np, cv2
A, B = sys.argv[1:3]; LIM = (9, 7, .75, 1.35, 5)
def read(f):
    a = cv2.imread(f); 
    if a is None: return None
    h = a.shape[0]; a = a[int(h * .11):int(h * .89)]; a = cv2.resize(a, (98, 165), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; L = cv2.cvtColor(a, cv2.COLOR_BGR2LAB); return L
rows = {}; bad = {}
for d in sorted(glob.glob(B + '/*/')):
    c = os.path.basename(d[:-1])
    for f in sorted(glob.glob(d + '*-phone-*-1.jpg')):
        g = f'{A}/{c}/{os.path.basename(f)}'; g = g if os.path.exists(g) else next(iter(glob.glob(f"{A}/{c}/{os.path.basename(f)[:-6]}*.jpg")), None)
        if not g: continue
        p, q = read(g), read(f)
        if p is None or q is None or p[..., 0].mean() < 1.5: continue
        m, n = p.reshape(-1, 3).mean(0), q.reshape(-1, 3).mean(0); s, t = np.hypot(p[..., 1], p[..., 2]).mean(), np.hypot(q[..., 1], q[..., 2]).mean(); dl, dc, r = n[0] - m[0], float(np.hypot(n[1] - m[1], n[2] - m[2])), t / max(.5, s); ok = abs(dl) <= LIM[0] and dc <= LIM[1] and (LIM[2] <= r <= LIM[3] or abs(t - s) <= LIM[4])
        name = os.path.basename(f).replace(c + '-', '').replace('-phone-', ' ').replace('-1.jpg', ''); rows.setdefault(c, []).append((ok, dl, n[1] - m[1], n[2] - m[2], r, name, dc, m[0], n[0]))
if os.environ.get('CAL'):
    import json; F9 = os.environ['CAL']; J9 = json.load(open(F9)) if os.path.exists(F9) else {}; lin = lambda f: (lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4))(cv2.resize(cv2.imread(f), (98, 212), interpolation=cv2.INTER_AREA).astype(np.float32)[23:189] / 255)[..., ::-1]
    for d in sorted(glob.glob(B + '/*/where.txt')):
        c = d.split('/')[-2]; by = {}
        for l in open(d):
            q = l.split()
            if len(q) < 4 or q[3] == '-' or '@' in q[3]: continue
            f = f'{B}/{c}/{q[0]}-1.jpg'; g = f'{A}/{c}/{q[0]}-1.jpg'; g = g if os.path.exists(g) else next(iter(glob.glob(f'{A}/{c}/{q[0]}*.jpg')), None)
            if not g or not os.path.exists(f): continue
            a, b = lin(g).reshape(-1, 3), lin(f).reshape(-1, 3)
            if a.mean() < .002: continue
            by.setdefault(q[3], []).append(np.log((a.mean(0) + 1e-3) / (b.mean(0) + 1e-3)))
        for k, v in by.items(): r = np.exp(np.clip(np.median(np.array(v), 0) * 1.15, -.7, .7)); o = np.array(J9.get(c, {}).get(k, [1, 1, 1]), float) * r; J9.setdefault(c, {})[k] = [round(float(x), 3) for x in np.clip(o, .3, 3.2)]
    json.dump(J9, open(F9, 'w'), indent=0, sort_keys=True); print('what each hour lacked of his, written:', sum(len(v) for v in J9.values()))
T = K = 0
for c, v in rows.items():
    a = np.array([[*q[1:5], q[6]] for q in v]); k = sum(q[0] for q in v); T += len(v); K += k; w = sorted((q for q in v if not q[0]), key=lambda q: -(abs(q[1]) / LIM[0] + q[6] / LIM[1]))[:5]
    print(f"{c:5} {k:3} of {len(v):3} hold | lighter by {a[:,0].mean():+5.1f}, red {a[:,1].mean():+5.1f}, yellow {a[:,2].mean():+5.1f}, colour x{a[:,3].mean():.2f} |", '; '.join(f'{q[5]} ({q[7]:.0f}->{q[8]:.0f}, {q[2]:+.0f} {q[3]:+.0f})' for q in w))
print(f'TRUE {K} of {T} moments are still as he gave them')
