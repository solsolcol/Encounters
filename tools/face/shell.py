# tools/face/shell.py <full.npz> <lm3d.npy> <scale> · A SECOND SKIN NOBODY CAN SEE, LET GO (F-CAST, 24 Dec 2026, Ravi of episode 5 chapter 4). The generator left a whole second skin a hair behind the first, turned inward: as
#   delivered not a crumb of it shows. The moment the first is shaped for a lid, a brow or a word it came through in dark flakes, and when the jaw opened it stood there still, a brown bowl under his lip. So: every triangle of the
#   face is looked for from sixty-five sides; what none of them sees is taken piece by piece, as it hangs together; a piece as large as a face (over 80 square centimetres and 4,000 triangles) is that second skin and is let go
#   whole. Smaller ones are the undersides of folds and the insides of a nose: left. Told each run what it did.
#   (SHELLTRIS: how many triangles such a skin has at the least, for a body with few of them: Grandmaster Pho's whole face has 4,000 and the skin behind it, 419 square centimetres, 2,300.)
import sys, os, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import facedraw as F
from scipy.sparse import csr_matrix; from scipy.sparse.csgraph import connected_components
def seen(Q0, T, K=7.0, W=1400, H=1484):                # which of these triangles any of sixty-five sides sees (Q0: millimetres round the face's middle)
    T = np.ascontiguousarray(np.asarray(T).astype(np.int32)); s = np.zeros(len(T), bool)
    for yaw in range(-90, 91, 15):
        for pitch in (-44, -22, 0, 22, 44):
            a, b = np.radians(yaw), np.radians(pitch); R = np.array([[1, 0, 0], [0, np.cos(b), -np.sin(b)], [0, np.sin(b), np.cos(b)]]) @ np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]]); Q = (Q0 @ R.T).astype(np.float32); Z = np.full(W * H, -1e9, np.float32); I = np.full(W * H, -1, np.int32); l0 = np.zeros(W * H, np.float32)
            F.L_.ras(W, H, len(T), T, np.ascontiguousarray(Q[:, 0] * K + W / 2).astype(np.float32), np.ascontiguousarray(-Q[:, 1] * K + H / 2).astype(np.float32), np.ascontiguousarray(Q[:, 2]), Z, I, l0, l0.copy(), 0); u = np.unique(I); s[u[u >= 0]] = True
    return s
if __name__ == '__main__':
    f, lm, sc = sys.argv[1], np.load(sys.argv[2]), float(sys.argv[3]); D = dict(np.load(f, allow_pickle=True)); P = sc * (D['pos'].astype(float) + [0, 1, 0]); ix = D['ix'].astype(np.int64); mid = (lm[33] + lm[263]) / 2; c = P[ix].mean(1)
    near = np.where((np.abs(c[:, 0] - mid[0]) < 0.095) & (c[:, 1] - mid[1] > -0.128) & (c[:, 1] - mid[1] < 0.074) & (c[:, 2] > mid[2] - 0.075))[0]; T = ix[near]; hid = np.where(~seen((P - mid + [0, 0.027, 0]) * 1000, T))[0]
    w = np.unique(np.round(P * 1e5).astype(np.int64), axis=0, return_inverse=True)[1].reshape(-1); t = w[T[hid]]; n = w.max() + 1; lb = connected_components(csr_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), shape=(n, n)), directed=False)[1][t[:, 0]] if len(t) else np.zeros(0, int)
    area = np.linalg.norm(np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]), axis=1)[hid] * 0.5e6; u, k = np.unique(lb, return_counts=True); A = np.array([area[lb == q].sum() for q in u]); j = int(np.argmax(A)) if len(A) else -1
    if j < 0 or A[j] < 8000 or k[j] < int(os.environ.get('SHELLTRIS', 4000)): print('NO SECOND SKIN (%d hidden triangles in %d pieces, the largest %.0f sq mm: the undersides of folds, left)' % (len(hid), len(u), A[j] if j >= 0 else 0)); sys.exit(0)
    keep = np.ones(len(ix), bool); keep[near[hid[lb == u[j]]]] = False; D['ix'] = D['ix'][keep]; np.savez(f, **D); print('a second skin, seen from none of 65 sides, let go whole: %d triangles, %.0f sq cm (%d there; %d hidden in %d smaller pieces left)' % (k[j], A[j] / 100, len(T), len(hid) - k[j], len(u) - 1))
