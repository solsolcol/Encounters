# R69 scratch: the glasses' frame as ONE connected structure: the flagged triangles (any view) inside the glasses' band of the
# head, joined where they share a welded point; the big connected pieces kept (the rims, bridge and arms), the scattered small
# ones (eyelids, nostrils, folds, the ears) dropped. Writes {m}-frameC.npy and reports the pieces.
import numpy as np, sys, json
W, m = sys.argv[1], sys.argv[2]; KEEP = int(sys.argv[3]) if len(sys.argv) > 3 else 400
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
fl = np.load(f'{W}/{m}-frame2.npy')
C = (P[I[:, 0]] + P[I[:, 1]] + P[I[:, 2]]) / 3
band = (C[:, 1] > 1.50) & (C[:, 1] < 1.64) & (C[:, 2] > -0.10)
cand = np.where(fl & band)[0]
key = np.round(P * 20000).astype(np.int64); _, rep = np.unique(key, axis=0, return_inverse=True); rep = rep.ravel()
par = {}
def find(a):
    r = a
    while par.get(r, r) != r: r = par[r]
    while par.get(a, a) != r: nx = par[a]; par[a] = r; a = nx
    return r
for t in cand:
    a, b, c = rep[I[t]]
    ra, rb, rc = find(a), find(b), find(c)
    par[ra] = rc; par[rb] = rc
lab = np.array([find(rep[I[t, 0]]) for t in cand])
ids, cnt = np.unique(lab, return_counts=True); order = np.argsort(-cnt)
out = []
for k in order[:12]:
    T = cand[lab == ids[k]]; Q = C[T]
    out.append(dict(tris=int(cnt[k]), x=[round(float(Q[:, 0].min()), 3), round(float(Q[:, 0].max()), 3)], y=[round(float(Q[:, 1].min()), 3), round(float(Q[:, 1].max()), 3)], z=[round(float(Q[:, 2].min()), 3), round(float(Q[:, 2].max()), 3)]))
print(json.dumps(out))
keep = np.zeros(len(I), bool)
for k in order:
    if cnt[k] >= KEEP: keep[cand[lab == ids[k]]] = True
# the nose pads (under the bridge, on the nose's sides) are skin to the eye: clear pads; never dark
PAD = (np.abs(C[:, 0]) < 0.0095) & (C[:, 1] < 1.5600) & (C[:, 1] > 1.535) & (C[:, 2] > 0.06)
keep &= ~PAD
# grow by up to GROW rings: a neighbour (a shared welded point) whose face turns across the head's outward line (a rim's
# side, an arm's edge) joins the frame, never inside the eyes' zones or the pads
GROW = int(sys.argv[4]) if len(sys.argv) > 4 else 3
N = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); N /= (np.linalg.norm(N, axis=1)[:, None] + 1e-30)
out_ = C - np.array([0.0, 1.56, -0.01]); out_ /= (np.linalg.norm(out_, axis=1)[:, None] + 1e-30)
dotn = np.abs((N * out_).sum(1))
EYE = np.zeros(len(I), bool)
for ex in (-0.033, 0.031): EYE |= (((C[:, 0] - ex) / 0.016) ** 2 + ((C[:, 1] - 1.565) / 0.0085) ** 2 < 1.0) & (C[:, 2] > 0.04)
NOSE = (np.abs(C[:, 0]) < 0.03) & (C[:, 1] < 1.549) & (C[:, 2] > 0.06)
okg = band & ~PAD & ~EYE & ~NOSE & (dotn < 0.6)
from collections import defaultdict
vt = defaultdict(list)
for t in np.where(band)[0]:
    for v in rep[I[t]]: vt[v].append(t)
grown = 0
for _ in range(GROW):
    add = set()
    for t in np.where(keep)[0]:
        for v in rep[I[t]]:
            for u in vt.get(v, ()):
                if not keep[u] and okg[u]: add.add(u)
    if not add: break
    keep[list(add)] = True; grown += len(add)
# (R70) the faces the flags and the growth both miss (an arm's top near the hinge, a rim's outer side at a corner): every
# triangle of the band whose middle lies within DIL of the frame's own points (never in the eyes, on the nose or the pads)
from scipy.spatial import cKDTree
DIL = float(sys.argv[5]) if len(sys.argv) > 5 else 0.0012
tree = cKDTree(P[np.unique(I[keep].ravel())])
cand2 = np.where(band & ~PAD & ~EYE & ~NOSE & ~keep)[0]
dd, _ = tree.query(C[cand2], k=1)
addd = cand2[dd < DIL]; keep[addd] = True
print('dilated by', DIL, 'm:', len(addd))
np.save(f'{W}/{m}-pad.npy', PAD)
print('grown', grown, 'pads', int((PAD & band).sum()))
np.save(f'{W}/{m}-frameC.npy', keep); print('kept', int(keep.sum()), 'of', len(cand), 'band-flagged')
