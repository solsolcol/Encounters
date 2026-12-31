#!/usr/bin/env python3
"""hisown.py <his pictures> <the new ones> <the new ones with my whole light off: see.mjs K=0> [write] · WHICH OF HIS SHOTS ARE BEST LEFT IN HIS OWN LIGHT (31 Dec 2026, Chad's R360: "Some chapters look completely off from what i intended"). Some moments are lit by lamps that burn for that moment alone: no light worked out beforehand stands as he had it there, however often its strength is set again
   (hisfilm.py). A shot (his cut to his next) that is off by true.py's own limits with my light, holds without it, and is nearer to his by half: it goes on the list in src/place/filmgain.json (`own`), and the game draws it in his light alone. Nothing else does: a place he asked to have changed is off either way and stays as it is. Taken off the list again when a later round holds with my light."""
import sys, os, re, glob, json, numpy as np, cv2
A, B, C = sys.argv[1:4]; R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, R + '/tools/place'); from shotlist import shots; GF = R + '/src/place/filmgain.json'; G = json.load(open(GF)); NM = {'opening': 'intro', 'A': 'endA', 'B': 'endB', 'C': 'endC', 'D': 'endD', 'E': 'endE'}
def read(f):
    a = cv2.imread(f)
    if a is None: return None
    h = a.shape[0]; a = a[int(h * .11):int(h * .89)]; return cv2.cvtColor(cv2.resize(a, (98, 165), interpolation=cv2.INTER_AREA).astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
def far(p, q):      # (true.py's three limits, each as a share of itself: over one is off; and point by point a little, so that a pool in another place counts)
    m, n = p.reshape(-1, 3).mean(0), q.reshape(-1, 3).mean(0); s, t = np.hypot(p[..., 1], p[..., 2]).mean(), np.hypot(q[..., 1], q[..., 2]).mean(); r = t / max(.5, s); sat = 0 if abs(t - s) <= 5 else max(0, abs(np.log(r)) / .3); return max(abs(n[0] - m[0]) / 9, float(np.hypot(n[1] - m[1], n[2] - m[2])) / 7, sat), float(np.abs(p - q).mean(axis=(0, 1)) @ np.array([1, 1, 1])) / 30
tot = 0
for d in sorted(glob.glob(B + '/*/')):
    c = os.path.basename(d[:-1])
    try: S = {f: [(q['from'], q['to']) if i + 1 < len(Q) else (q['from'], 1e4) for i, q in enumerate(Q)] for f, Q in shots(c).items()}
    except Exception as e: continue
    by = {}
    for f in glob.glob(d + '*-phone-*-1.jpg'):
        b = os.path.basename(f)[:-6]; m = re.match(c + r'-(.+)-phone-([\d.]+)$', b)
        if not m or m[1] == 'play': continue
        p, q, o = read(f'{A}/{c}/{b}-1.jpg'), read(f), read(f'{C}/{c}/{b}-0.jpg'); film = NM.get(m[1], m[1]); t = float(m[2])
        if p is None or q is None or o is None or p[..., 0].mean() < 1.5: continue
        w = next((w for w in S.get(film, []) if w[0] <= t < w[1]), None)
        if w: by.setdefault((film, w), []).append((far(p, q), far(p, o), t))
    own = {}; said = []
    for (film, w), L in sorted(by.items()):
        n1, n0 = max(x[0][0] for x in L), max(x[1][0] for x in L); e1, e0 = np.mean([x[0][1] for x in L]), np.mean([x[1][1] for x in L])
        if min(w[1], L[-1][2] + 3) - w[0] > 20 and not all(x[0][0] > 1 for x in L) or w[1] > 9000 and len(L) < 3: continue      # (a film whose cuts nobody wrote down, or one long look with a single moment off, is not taken out of its light for that)
        if n1 > 1 and (n0 < .8 and n0 < .55 * n1 or n1 > 2 and n0 < .6 * n1) and e0 < .8 * e1: own.setdefault(film, []).append([round(w[0], 2), round(w[1], 2)]); said.append(f"{film} {w[0]:.1f}-{min(w[1], 999):.1f} ({n1:.1f} -> {n0:.1f})")
    was = G.setdefault(c, {}).get('own')
    if own: G[c]['own'] = own; tot += sum(len(v) for v in own.values()); print(c, '; '.join(said))
    elif was is not None: del G[c]['own']
print(tot, 'shots left in his own light')
if 'write' in sys.argv: json.dump(G, open(GF, 'w'), separators=(',', ':')); print('written')
