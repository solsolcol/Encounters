#!/usr/bin/env python3
# tools/face/strands.py <mesh.npz> <lm3d.npy> <sheet in.png> <sheet out.png> <scale> [r,g,b] · LOOSE STRANDS OF HAIR PAINTED AS SKIN, GIVEN THE HAIR'S OWN COLOUR (HEADS2, 28 Dec 2026, Pim of episode 5 chapter 3).
#   The generator models the single locks that hang out of a head of hair as thin tubes, and its paint gives out along them: hair at the root, plain skin at the tip: pale threads beside her cheeks in every near picture. A strand is told by its shape: a point of the skin that has the other side of itself
#   within two and a half millimetres, facing away (an ear, a lip and a collar are thicker), in one piece of twenty such points or more over the chin. Of those only what hangs free (three and a half millimetres of air to the next skin, and more) and is painted lighter than hair is painted: toward the median of the dark half of the hair on this same head, its own light and dark along the strand
#   kept at a third, so it is a hair and not a wire. Every other texel is as it was, and a texel somebody else's skin also reads is left alone.
import sys, numpy as np, cv2
from scipy.spatial import cKDTree; from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
D = np.load(sys.argv[1], allow_pickle=True); L = np.load(sys.argv[2]) * 1000; tex = cv2.imread(sys.argv[3]); SC = float(sys.argv[5]); H, W = tex.shape[:2]
P = SC * (D['pos'].astype(float) + [0, 1, 0]) * 1000; N = D['nor'].astype(float); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9); ix = D['ix']; uv = D['uv'].astype(float)
hi = np.where(P[:, 1] > L[:, 1].min() - 60)[0]; Nh = N[hi]; thin = np.zeros(len(P), bool)
Ph = P[hi]
for i, q in enumerate(cKDTree(Ph).query_ball_point(Ph, 2.6)): thin[hi[i]] = ((Nh[q] @ Nh[i] < -0.6) & ((Ph[q] - Ph[i]) @ Nh[i] < -0.15)).mean() > 0.12      # (the other side of a thread lies behind a point; skin a lock lies on has the lock's back before it, and is skin)
w = np.unique(np.round(P * 100).astype(np.int64), axis=0, return_inverse=True)[1].reshape(-1); nw = w.max() + 1; e = np.concatenate([w[ix[:, [0, 1]]], w[ix[:, [1, 2]]], w[ix[:, [2, 0]]]]); tw = np.zeros(nw, bool); tw[w[thin]] = True
# (a tube's own last ring, and the place it grows out of: two rings more)
for _ in range(2): k = tw[e].any(1); g = np.zeros(nw, int); np.add.at(g, e[k].ravel(), 1); tw |= g >= 3
k = tw[e].all(1); lab = connected_components(coo_matrix((np.ones(k.sum()), (e[k, 0], e[k, 1])), shape=(nw, nw)), False)[1]; size = np.bincount(lab[tw], minlength=lab.max() + 1)
lin = lambda a: np.where(a > 0.04045, ((a + 0.055) / 1.055) ** 2.4, a / 12.92); srgb = lambda a: np.where(a > 0.0031308, 1.055 * np.maximum(a, 0) ** (1 / 2.4) - 0.055, a * 12.92)
c = tex[np.clip((uv[:, 1] * H).astype(int), 0, H - 1), np.clip((uv[:, 0] * W).astype(int), 0, W - 1)][:, ::-1] / 255.0; Y = lin(c) @ [0.2126, 0.7152, 0.0722]
hair = np.array([float(q) for q in sys.argv[6].split(',')]) / 255 if len(sys.argv) > 6 else np.median(c[hi][(Y[hi] < 0.035) & (P[hi][:, 2] > 0) & (P[hi][:, 1] > L[:, 1].max() - 20)], 0); hl = lin(hair); hy = float(hl @ [0.2126, 0.7152, 0.0722])
good = np.zeros(lab.max() + 1, bool); told = []; free = cKDTree(P[hi][~tw[w][hi]][::2])
for C in np.where(size >= 20)[0]:
    m = (lab[w] == C) & tw[w]
    if (Y[m] > 0.10).mean() < 0.08: continue                      # painted as hair from end to end
    b = np.ptp(P[m], 0); r = P[m] - P[m].mean(0); s = np.linalg.svd(r, full_matrices=False)[1] / np.sqrt(m.sum())
    if s[0] < 3.0 * s[2] or s[1] > 9 or np.abs(P[m][:, 0]).max() < 45: continue      # (long and narrow, and out at the side: no lid, no lip, no rim of an ear)
    if np.median(free.query(P[m])[0]) < 3.5: continue                        # (a lock that lies on the skin was painted on it, and fades into it: left as it is)
    good[C] = True; told.append('%d points %.0f mm long at x %.0f, y %.0f, z %.0f' % (m.sum(), np.linalg.norm(b), *P[m].mean(0)))
on = good[lab[w]] & tw[w]; T = np.where(on[ix].all(1))[0]; print('hair is', (hair * 255).round().astype(int).tolist(), '·', len(told), 'strands painted as skin:', '; '.join(told))
A = uv * [W, H]
def bary(q, lo, h2, r):
    gx, gy = np.meshgrid(np.arange(lo[0], h2[0]) + 0.5, np.arange(lo[1], h2[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
    if abs(d) < 1e-9: return None
    u = ((gx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (gy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (gy - q[0, 1]) - (gx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; rr = r / max(abs(d) ** 0.5, 1); return (u >= -rr) & (v >= -rr) & (u + v <= 1 + rr)
mine = np.zeros((H, W), bool); near = np.zeros((H, W), np.uint8)
for t in T:
    q = A[ix[t]]; lo = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); h2 = np.minimum(np.ceil(q.max(0) + 1).astype(int) + 1, [W, H]); b = bary(q, lo, h2, 1.2)
    if b is not None: mine[lo[1]:h2[1], lo[0]:h2[0]] |= b; near[lo[1]:h2[1], lo[0]:h2[0]] = 1
I = cv2.integral(near); q = A[ix]; lo = np.clip(np.floor(q.min(1)).astype(int), 0, [W, H]); h2 = np.clip(np.ceil(q.max(1)).astype(int) + 1, 0, [W, H]); n = I[h2[:, 1], h2[:, 0]] - I[lo[:, 1], h2[:, 0]] - I[h2[:, 1], lo[:, 0]] + I[lo[:, 1], lo[:, 0]]; own = np.zeros(len(ix), bool); own[T] = True; other = np.zeros((H, W), bool)
for t in np.where((n > 0) & ~own & ((h2 - lo).max(1) < 400))[0]:
    b = bary(q[t], lo[t], h2[t], 1e-6)
    if b is not None: other[lo[t, 1]:h2[t, 1], lo[t, 0]:h2[t, 0]] |= b
mine &= ~other; y, x = np.nonzero(mine); s = lin(tex[y, x][:, ::-1] / 255.0); sy = s @ [0.2126, 0.7152, 0.0722]; k = np.clip((sy - hy * 0.9) / (hy * 1.5), 0, 1)[:, None]
loc = cv2.GaussianBlur(lin(tex[:, :, ::-1] / 255.0).astype(np.float32) @ np.array([0.2126, 0.7152, 0.0722], np.float32), (0, 0), 3)[y, x]; vary = np.clip(sy / np.maximum(loc, 1e-4), 0.6, 1.5)[:, None] ** 0.33 * (0.92 + 0.16 * cv2.GaussianBlur(np.random.default_rng(53).random((H, W)).astype(np.float32), (0, 0), 1.1)[y, x] / 0.5)[:, None]
new = s * (1 - k) + hl * vary * k; out = tex.copy(); out[y, x] = (srgb(new) * 255).round().clip(0, 255).astype(np.uint8)[:, ::-1]; cv2.imwrite(sys.argv[4], out); print(int(mine.sum()), 'texels painted,', int((np.abs(out.astype(int) - tex.astype(int)).max(2) > 0).sum()), 'of them another colour than before;', int(other[near > 0].sum()), 'beside them somebody else\'s, left')
