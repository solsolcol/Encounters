# tools/face/worn.py · WHAT IS WORN ON A FACE, TAKEN OFF IT BEFORE THE FACE IS MADE AND GIVEN BACK STILL (F-CAST, 24 Dec 2026: Desmond's glasses).
#   A generator makes glasses as one skin with the face: read as skin they are a fold hanging 22 mm before the lid, a brow raised bends their frame, and a lid closes onto them. So the frame's own
#   triangles are found (dark, in one connected piece that crosses both eyes, standing off the skin behind it), put aside, and laid back at the end into the part of the head that never bends.
#   worn.py <full.npz> <lm3d.npy> <tex.png> <scale> <out: the face without it .npz> <out: the thing itself .npz>      prints NOTHING WORN when there is none
import sys, numpy as np, scipy.sparse as sp
from scipy.sparse.csgraph import connected_components as cc
from scipy.spatial import cKDTree
from PIL import Image
src, lmf, tx, SC, o1, o2 = sys.argv[1:7]; SC = float(SC); D = dict(np.load(src, allow_pickle=True)); LM = np.load(lmf); T = np.asarray(Image.open(tx).convert('RGB'), np.float32) / 255; h, w = T.shape[:2]
P = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); ix = D['ix']; uv = D['uv'].astype(float); c = P[ix].mean(1); eL, eR = LM[468], LM[473]; mid = (eL + eR) / 2; ew = abs(eR[0] - eL[0])
box = (np.abs(c[:, 0] - mid[0]) < 0.098) & (np.abs(c[:, 1] - mid[1]) < 0.042) & (c[:, 2] > mid[2] - 0.135); B = np.where(box)[0]
b = np.array([[1/3, 1/3, 1/3], [.6, .2, .2], [.2, .6, .2], [.2, .2, .6]]); q = np.einsum('kj,tjc->tkc', b, uv[ix[B]]); col = T[np.clip((q[..., 1] % 1 * h).astype(int), 0, h - 1), np.clip((q[..., 0] % 1 * w).astype(int), 0, w - 1)].mean(1); mx = col.max(1)
dark = mx < 0.27
k = np.round(P / 2e-6).astype(np.int64); _, inv = np.unique(k, axis=0, return_inverse=True); inv = inv.reshape(-1); n = inv.max() + 1
def comps(sel):                                        # connected pieces among these triangles (by shared places)
    t = inv[ix[sel]]; g = sp.csr_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), shape=(n, n)); return cc(g, directed=False)[1][t[:, 0]]
cand = B[dark]; lb = comps(cand); best = None
for l in np.unique(lb):
    m = cand[lb == l]
    if len(m) < 150: continue
    q = c[m]; wide = np.ptp(q[:, 0]); front = (q[:, 2] > mid[2] - 0.02); across = (np.abs(q[:, 0] - eL[0]) < 0.012).any() and (np.abs(q[:, 0] - eR[0]) < 0.012).any() and (np.abs(q[front, 0] - mid[0]) < 0.004).any()
    if across and wide > 1.5 * ew and (best is None or len(m) > len(best)): best = m
if best is None: print('NOTHING WORN'); sys.exit(0)
W = np.zeros(len(ix), bool); W[best] = True
# its lighter edges (a frame's rim catching light, a paint seam): any triangle touching it that stands off the skin and is not itself skin: spread ring by ring while it is dark enough or stands clear of the bare skin behind
skin = B[(mx > 0.45) & (col[:, 0] > col[:, 2] * 1.12)]; tree = cKDTree(c[skin][:, :2]); zs = c[skin][:, 2]
def off(i):                                            # how far a triangle stands before the skin's hindmost height round it
    d, j = tree.query(c[i][:, :2], k=24); return c[i][:, 2] - np.where(d < 0.006, zs[j], 9).min(1)
cb = np.full(len(ix), 9.0); cb[B] = mx
for r in range(5):
    v = np.zeros(n, bool); v[inv[ix[W]].ravel()] = True; ring = B[(v[inv[ix[B]]].sum(1) >= 2) & ~W[B]]
    if not len(ring): break
    add = ring[(cb[ring] < 0.36) | ((off(ring) > 0.0028) & (cb[ring] < 0.62))]
    if not len(add): break
    W[add] = True
# holes in it (a bright speck inside the frame) and crumbs
rest = B[~W[B]]; lb = comps(rest); sz = np.bincount(lb); small = rest[sz[lb] < 60]; v = np.zeros(n, bool); v[inv[ix[W]].ravel()] = True
sm = small[v[inv[ix[small]]].any(1)]; W[sm] = True
# behind the rims only the frame's two arms: the hair they run into is dark too, and joined to them
arm = W & (np.abs(c[:, 0] - mid[0]) > 0.85 * ew) & (c[:, 2] < mid[2] - 0.004) & (c[:, 2] > mid[2] - 0.040)
if arm.sum() > 60: f_ = np.polyfit(c[arm, 2], c[arm, 1], 1); W &= ~((c[:, 2] < mid[2] - 0.008) & (np.abs(c[:, 1] - np.polyval(f_, c[:, 2])) > 0.0058))
q = P[ix[W]].reshape(-1, 3) * 1000; print('worn: %d triangles, x %.0f to %.0f, y %.0f to %.0f, z %.0f to %.0f mm (eyes at y %.0f, z %.0f)' % (W.sum(), q[:, 0].min(), q[:, 0].max(), q[:, 1].min(), q[:, 1].max(), q[:, 2].min(), q[:, 2].max(), mid[1] * 1000, mid[2] * 1000))
A = dict(D); A['ix'] = ix[~W]; np.savez(o1, **A)
# WHAT IT LEFT PAINTED ON THE SKIN BEHIND IT (seen near: as he frowned a black streak slid out from under the glasses' arm: the scan had painted the arm's lower edge on his temple). The points of the skin so painted are told, and held still with it
stain = np.zeros((0, 3))
if arm.sum() > 60:
    ts = np.where(~W & (np.abs(c[:, 0] - mid[0]) > 0.60 * ew) & (c[:, 2] < mid[2] + 0.004) & (c[:, 2] > mid[2] - 0.045) & (np.abs(c[:, 1] - np.polyval(f_, c[:, 2])) < 0.024))[0]; r_ = np.random.default_rng(1).dirichlet((1, 1, 1), 40)      # (read inside each triangle: the streak is a millimetre wide, the triangles two)
    q_ = np.einsum('kj,tjc->tkc', r_, uv[ix[ts]]); p_ = np.einsum('kj,tjc->tkc', r_, P[ix[ts]]); g_ = p_[..., 1] - np.polyval(f_, p_[..., 2]); L_ = T[np.clip((q_[..., 1] % 1 * h).astype(int), 0, h - 1), np.clip((q_[..., 0] % 1 * w).astype(int), 0, w - 1)] @ np.array([0.3, 0.6, 0.1])
    below = (g_ < -0.008) & (g_ > -0.022); lit = np.median(L_[below]) if below.sum() > 20 else 0.5; st = ((g_ > -0.0075) & (g_ < 0.0035) & (L_ < 0.62 * lit)).any(1); stain = D['pos'][np.unique(ix[ts[st]])]; print('painted on the skin behind it: %d triangles of %d there, darker than %.2f of the skin under it (%.2f): %d points held' % (int(st.sum()), len(ts), 0.62, lit, len(stain)))
u, i = np.unique(ix[W].ravel(), return_inverse=True); np.savez(o2, ix=i.reshape(-1, 3), stain=stain, **{k: D[k][u] for k in ('pos', 'nor', 'uv', 'jo', 'we')})
e = np.vstack([inv[ix[W]][:, [0, 1]], inv[ix[W]][:, [1, 2]], inv[ix[W]][:, [2, 0]]]); f = np.vstack([inv[ix[~W]][:, [0, 1]], inv[ix[~W]][:, [1, 2]], inv[ix[~W]][:, [2, 0]]]); key = lambda a: np.sort(a, 1)[:, 0].astype(np.int64) * n + np.sort(a, 1)[:, 1]; join = np.unique(np.intersect1d(key(e), key(f))); print('it is joined to the skin along', len(join), 'edges, at y', np.round(np.percentile(np.stack([P[np.unique(inv, return_index=True)[1]][join // n, 1], P[np.unique(inv, return_index=True)[1]][join % n, 1]]).mean(0) * 1000, [0, 50, 100]), 0))
