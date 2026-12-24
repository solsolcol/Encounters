# tables.py <who> <out.npz> · A FINISHED HEAD (shapes.py) AS THE TABLES THE GAME DRAWS IT FROM (R170): every movement's way AND the turn of the skin's light at every point it touches, in the head file's own units; the lips that
#   meet as five small shapes across the mouth, with how much each movement parts or closes the lips there (so the phone can tell crossing lips by arithmetic and part them); the inner mouth's own movements and its pairs'
#   corrections; and where each new point of the finer skin stands among the shipped file's points (for its bones). Read by toglb.mjs. FACERIG: the folder of shapes.py
import os, sys, numpy as np
F = os.environ.get('FACERIG') or os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, F)
from shapes import *; from scipy.spatial import cKDTree
who, out = sys.argv[1], sys.argv[2]; r = Full(who); f = r.f; SC = r.SC; V = f.V; n = len(V); N0 = f.N / np.maximum(np.linalg.norm(f.N, axis=1, keepdims=True), 1e-9); O = dict(who=who, SC=SC, pos=(V / SC).astype(np.float32), nor=N0.astype(np.float32), ix=f.T.astype(np.uint32), uv=f.uv.astype(np.float32), uv1=f.uv1.astype(np.float32))
names = [k for k in r.names2 if not k.startswith(('eyeLook', 'eyeBlink'))]
def turned(d): N = f.N + (r.gn(V + d) - r.g0); N = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); return N - N0
def put(k, d, nd):                                     # only the points a movement touches: where it goes (file units) and how its light turns
    i = np.where((np.linalg.norm(d, axis=1) > 4e-5) | (np.linalg.norm(nd, axis=1) > 0.03))[0]; O['fi_' + k] = i.astype(np.uint32); O['fd_' + k] = (d[i] / SC).astype(np.float32); O['fn_' + k] = nd[i].astype(np.float32); return len(i)
old = list(r.old); z = np.zeros((n, 3)); tot = 0
for k in ('blink', 'lookX', 'lookY'): d = f.M[:, old.index(k)].astype(float); tot += put(k, d, (f.mn if k == 'blink' and f.mn is not None else z).astype(float))
for k in names: d = r.X[r.new[k]]; tot += put(k, d, turned(d))
# THE LIPS THAT MEET (shapes.py lipmeet), as five shapes across the mouth, each a millimetre of parting there
pr = f.pairs; x = V[pr[:, 0], 0]; XL, XR = f.ends; cx = np.linspace(XL, XR, 7)[1:-1]; w = cx[1] - cx[0]; hat = lambda q: np.stack([np.clip(1 - np.abs(q - c) / w, 0, 1) for c in cx]); o_ = np.argsort(x)
near = np.where((np.abs(f.hv) < 0.014) & (np.abs(V[:, 2] - np.interp(V[:, 0], f.line[0], f.line[2])) < 0.012) & (V[:, 0] > XL - 0.003) & (V[:, 0] < XR + 0.003))[0]; sd = np.where(f.tw[near], np.where(f.lowtw[near], -1, 1), np.where(f.hv[near] >= 0, 1, -1)); H = hat(V[near, 0]); meet = []
for j in range(5): d = np.zeros((n, 3)); d[near, 1] = 0.5 * 0.001 * sd * H[j] * np.exp(-(np.abs(f.hv[near]) / 0.006) ** 2); meet.append(d); tot += put('lipMeet%d' % j, d, turned(d))
h = hat(x); h = h / np.maximum(h.sum(1, keepdims=True), 1e-9); G = {k: (h @ (r.X[r.new[k]][pr[:, 0], 1] - r.X[r.new[k]][pr[:, 1], 1])) * 1000 for k in names}; O['gap0'] = (h @ (V[pr[:, 0], 1] - V[pr[:, 1], 1])) * 1000; O['gapNames'] = np.array(names); O['gap'] = np.stack([G[k] for k in names]).astype(np.float32); O['gapX'] = cx
# (and how far the lower lip comes to stand BEHIND the upper there: a lip rolled in passes behind the other, and is not two lips crossing)
E = {k: (h @ (r.X[r.new[k]][pr[:, 0], 2] - r.X[r.new[k]][pr[:, 1], 2])) * 1000 for k in names}; O['dep0'] = (h @ (V[pr[:, 0], 2] - V[pr[:, 1], 2])) * 1000; O['dep'] = np.stack([E[k] for k in names]).astype(np.float32)
# THE INNER MOUTH: worked out on the processor (it is small): each movement's own, the linings that go with lips that meet, the pairs' corrections (depth only)
nm = len(r.P['mouth']['pos']); Q_ = r.P['mouth']
if 'part' in Q_: O['mpos'] = Q_['pos'].astype(np.float32); O['mnor'] = Q_['nor'].astype(np.float32); O['mcol'] = Q_['col'].astype(np.float32); O['mix'] = Q_['ix'].astype(np.uint32)      # (teeth.py: a mouth of its own, not the shipped one's points)
for k in names: d = r.Xm[r.new[k]] if r.new[k] < len(r.Xm) else np.zeros((nm, 3)); i = np.where(np.linalg.norm(d, axis=1) > 4e-5)[0]; O['mi_' + k] = i.astype(np.uint16); O['md_' + k] = (d[i] / SC).astype(np.float32)
for j in range(5): d = r.mlink[1][:, None] * meet[j][r.mlink[0]]; i = np.where(np.linalg.norm(d, axis=1) > 1e-6)[0]; O['mi_lipMeet%d' % j] = i.astype(np.uint16); O['md_lipMeet%d' % j] = (d[i] / SC).astype(np.float32)
for (a, b), c in r.cm.items(): i = np.where(c < -3e-5)[0]; O['ci_%s+%s' % (a, b)] = i.astype(np.uint16); O['cd_%s+%s' % (a, b)] = (c[i] / SC).astype(np.float32)
# WHERE EACH POINT STANDS AMONG THE SHIPPED FILE'S: its own point, or the two or three round it
P0 = f.h.P['face']['pos'].astype(float); D, I = cKDTree(P0).query(V / SC, k=3); W = 1 / np.maximum(D, 1e-7); W[D[:, 0] < 2e-6] = [1, 0, 0]; W /= W.sum(1, keepdims=True); O['src'] = I.astype(np.uint32); O['srcw'] = W.astype(np.float32); O['shipped'] = P0.astype(np.float32)

if getattr(r, 'lashup', None) is not None: O['lashUp'] = r.lashup.astype(np.float32)
O['names'] = np.array(['blink', 'lookX', 'lookY'] + names + ['lipMeet%d' % j for j in range(5)]); np.savez_compressed(out, **O); print('%s: %d points, %d triangles, %d shapes, %.1f entries a point, %d corrections; %.2f MB' % (who, n, len(f.T), len(O['names']), tot / n, len(r.cm), os.path.getsize(out) / 1e6))
