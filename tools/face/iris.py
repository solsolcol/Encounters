# tools/face/iris.py <the recipe's work folder> <head .glb> · WHERE EACH PAINTED IRIS STANDS, FOR eyewhole.py (FACES, 28 Dec 2026): its middle from what the look carries most and its radius, millimetres, read off the 478 points (468 to 477 are the two irises) instead of by hand. Prints the row eyewhole.py takes; exits 1 where the points are no iris
import sys, os, re, json, numpy as np; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rv')); from rv import Head
W, G = sys.argv[1:3]; L = np.load(W + '/lm3d.npy').astype(float); log = open(W + '/headdata.log').read(); SC = float(re.search(r'scale ([\d.]+)', log)[1]); P = L / SC - np.array([0, 1, 0]); h = Head(G); o = {}
rows = [(P[468], P[469:473]), (P[473], P[474:478])]; rows.sort(key=lambda r: r[0][0])
for (c, ring), e, k in zip(rows, h.eyes, ('right', 'left')):
    r = float(np.median(np.linalg.norm((ring - c)[:, :2], axis=1)) * h.mm); d = (c - e) * h.mm; print(k, 'middle', d.round(2), 'radius', round(r, 2), file=sys.stderr)
    if not (3.8 < r < 7.2 and abs(d[0]) < 3.5 and abs(d[1]) < 3.5): sys.exit(k + ': no iris there')
    o[k] = [round(float(d[0]), 2), round(float(d[1]), 2), round(float(np.clip(r, 4.8, 6.1)), 2)]
print(json.dumps(o))
