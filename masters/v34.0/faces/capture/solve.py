# solve.py: 478 tracked points of every frame -> who the face is (once), where the head is, and the 53 ICT weights (0..1), by bounded least squares. No network but MediaPipe's own points.
import numpy as np, sys, os, glob
import ictdraw as D
LT, LW = D.LT, D.LW
L0 = (D.NEU[LT] * LW[..., None]).sum(1); LE = (D.EXP[:, LT] * LW[None, ..., None]).sum(2); NI = 60; LI = (D.IDM[:NI, LT] * LW[None, ..., None]).sum(2)   # 478x3, 53x478x3, NIx478x3
OVAL = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109]
EYES = [33, 7, 163, 144, 145, 153, 154, 155, 133, 173, 157, 158, 159, 160, 161, 246, 263, 249, 390, 373, 374, 380, 381, 382, 362, 398, 384, 385, 386, 387, 388, 466]
LIPS = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146, 78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95]
BROWS = [70, 63, 105, 66, 107, 55, 65, 52, 53, 46, 300, 293, 334, 296, 336, 285, 295, 282, 283, 276]
W = np.ones(478); W[OVAL] = 0.15; W[EYES] = 4.0; W[LIPS] = 4.0; W[BROWS] = 3.0; W[468:478] = 24.0; W = W * D.USE
RIG = [i for i in range(468) if D.USE[i] and i not in OVAL and i not in LIPS and i not in EYES and i not in BROWS and L0[i, 1] > -4.5]   # nose, cheeks' top, forehead: hardly move
E = D.EXPN; NE = len(E)
def rotv(v):
    th = np.linalg.norm(v)
    if th < 1e-9: return np.eye(3)
    k = v / th; K = np.array([[0, -k[2], k[1]], [k[2], 0, -k[0]], [-k[1], k[0], 0]]); return np.eye(3) + np.sin(th) * K + (1 - np.cos(th)) * K @ K
def pose(X3, x2, w, R0=None, s0=None, it=12):
    # weak perspective: x2 = s * (R X3)[:2] + t (x2 already y-up)
    R = np.eye(3) if R0 is None else R0; ws = w / w.sum()
    for _ in range(it):
        P = X3 @ R.T; c3 = ws @ P[:, :2]; c2 = ws @ x2; A = P[:, :2] - c3; B = x2 - c2; s = (ws[:, None] * A * B).sum() / (ws[:, None] * A * A).sum(); r = (B - s * A)
        J = np.zeros((len(X3), 2, 3)); J[:, 0, 1] = P[:, 2]; J[:, 0, 2] = -P[:, 1]; J[:, 1, 0] = -P[:, 2]; J[:, 1, 2] = P[:, 0]; J *= s; J = J - (ws[:, None, None] * J).sum(0)
        q = np.sqrt(ws)[:, None]; Jm = (q[..., None] * J).reshape(-1, 3); d = np.linalg.solve(Jm.T @ Jm + 1e-6 * np.eye(3) * np.trace(Jm.T @ Jm), Jm.T @ (q * r).reshape(-1)); R = rotv(d) @ R
        if np.linalg.norm(d) < 1e-6: break
    P = X3 @ R.T; c3 = ws @ P[:, :2]; c2 = ws @ x2; A = P[:, :2] - c3; B = x2 - c2; s = (ws[:, None] * A * B).sum() / (ws[:, None] * A * A).sum(); return R, s, c2 - s * c3
def bounded(H, g, x, lo=0.0, hi=1.0, it=60):   # min 1/2 x'Hx - g'x, lo <= x <= hi, coordinate by coordinate
    x = x.copy(); d = np.diag(H)
    for _ in range(it):
        m = 0
        for i in range(len(x)):
            n = min(hi, max(lo, x[i] + (g[i] - H[i] @ x) / d[i])); m = max(m, abs(n - x[i])); x[i] = n
        if m < 1e-4: break
    return x
def prep(z):
    x = z['x'][:, :, :2].copy(); x[:, :, 1] = -x[:, :, 1]; ok = ~np.isnan(x[:, 0, 0]); return x, ok
REG = 0.05; L2 = np.full(NE, 0.02 * REG); L1 = np.full(NE, 0.004 * REG)
for n, k in (('mouthClose', 6), ('jawForward', 6), ('cheekPuff_L', 4), ('cheekPuff_R', 4), ('mouthShrugLower', 2), ('mouthShrugUpper', 2), ('mouthRollLower', 2), ('mouthRollUpper', 2)): L2[E.index(n)] *= k; L1[E.index(n)] *= k
# the same muscle on two sides moves together unless the points insist
PAIR = [(E.index(n), E.index(n[:-1] + 'R')) for n in E if n.endswith('_L') and 'eyeLook' not in n]; LS = 0.03 * REG
# two shapes that undo each other may not both be on: a price on their product
EXCL = [(E.index(p), E.index(q)) for p, q in [('jawLeft', 'jawRight'), ('mouthLeft', 'mouthRight')] + [(p + '_' + k, q + '_' + k) for k in 'LR' for p, q in [('eyeLookUp', 'eyeLookDown'), ('eyeLookIn', 'eyeLookOut'), ('eyeWide', 'eyeBlink'), ('eyeWide', 'eyeSquint'), ('mouthSmile', 'mouthFrown'), ('browOuterUp', 'browDown')]] + [('mouthFunnel', 'mouthRollLower'), ('mouthFunnel', 'mouthRollUpper'), ('mouthPucker', 'mouthStretch_L'), ('mouthPucker', 'mouthStretch_R')]]; LX = 0.5
def expr(x2, R, s, t, base, w0, wt=0.0, wprev=None):
    U = np.linalg.norm(base[263] - base[33]) * s   # eye to eye in pixels: the ruler
    r = (x2 - t - s * (base @ R.T)[:, :2]) / U; B = s * np.einsum('kij,lj->kil', LE, R)[:, :, :2] / U; q = np.sqrt(W / W.sum())[None, :, None]
    A = (B * q).reshape(NE, -1); b = (r[None] * q).reshape(-1); sc = 1.0 / 0.0009   # 3 % of the eyes' distance is one unit of error
    H = A @ A.T * sc + np.diag(L2); g = A @ b * sc - L1
    for i, j in PAIR: H[i, i] += LS; H[j, j] += LS; H[i, j] -= LS; H[j, i] -= LS
    for i, j in EXCL: H[i, j] += LX; H[j, i] += LX
    if wprev is not None and wt > 0: H += np.eye(NE) * wt; g = g + wt * wprev
    return bounded(H, g, w0)
def identity(xs, poses, ws, reg=0.30):
    H = np.eye(NI) * reg; g = np.zeros(NI)
    for x2, (R, s, t), w in zip(xs, poses, ws):
        b0 = L0 + np.tensordot(w, LE, 1); U = np.linalg.norm(L0[263] - L0[33]) * s; r = (x2 - t - s * (b0 @ R.T)[:, :2]) / U; B = s * np.einsum('kij,lj->kil', LI, R)[:, :, :2] / U; q = np.sqrt(W / W.sum())[None, :, None]
        A = (B * q).reshape(NI, -1); b = (r[None] * q).reshape(-1); H += A @ A.T * (1 / 0.0009) / len(xs) * 6; g += A @ b * (1 / 0.0009) / len(xs) * 6
    return np.linalg.solve(H, g)
def solve(files, rounds=5, nid=36, neutral=None):
    Z = [np.load(f) for f in files]; X = [prep(z) for z in Z]; al = [(i, k) for i, (x, ok) in enumerate(X) for k in np.where(ok)[0]]; rs = np.random.RandomState(1)
    pick = [al[j] for j in np.linspace(0, len(al) - 1, min(nid, len(al))).astype(int)]
    if neutral is not None: pick += [(neutral, k) for k in np.where(X[neutral][1])[0][::6]]
    a = np.zeros(NI); P = {}; Ws = {p: np.zeros(NE) for p in pick}; wr = np.zeros(478); wr[RIG] = 1; wr[[33, 133, 362, 263]] = 6
    for r in range(rounds):
        base = L0 + np.tensordot(a, LI, 1)
        for p in pick:
            x2 = X[p[0]][0][p[1]]; b1 = base + np.tensordot(Ws[p], LE, 1); P[p] = pose(b1, x2, wr, P[p][0] if p in P else None); Ws[p] = expr(x2, *P[p], base, Ws[p])
        a = identity([X[p[0]][0][p[1]] for p in pick], [P[p] for p in pick], [Ws[p] for p in pick])
    base = L0 + np.tensordot(a, LI, 1); out = []
    for i, (x, ok) in enumerate(X):
        w = np.full((len(x), NE), np.nan); Rm = np.full((len(x), 3, 3), np.nan); st = np.full((len(x), 3), np.nan); er = np.full(len(x), np.nan); w0 = np.zeros(NE); R = None
        for k in np.where(ok)[0]:
            for _ in range(3): b1 = base + np.tensordot(w0, LE, 1); R, s, t = pose(b1, x[k], wr, R); w0 = expr(x[k], R, s, t, base, w0)
            w[k] = w0; Rm[k] = R; st[k] = [s, *t]; q = s * ((base + np.tensordot(w0, LE, 1)) @ R.T)[:, :2] + t; U = np.linalg.norm(base[263] - base[33]) * s; I = [j for j in range(468) if j not in OVAL and D.USE[j]]; er[k] = np.mean(np.linalg.norm(q[I] - x[k][I], axis=1)) / U
        out.append(dict(w=w, R=Rm, st=st, err=er, t=Z[i]['t'], fps=float(Z[i]['fps']), file=files[i]))
    return a, out
if __name__ == '__main__':
    out = sys.argv[1]; files = sys.argv[2:]; neu = next((i for i, f in enumerate(files) if 'NEU' in f), None); a, O = solve(files, neutral=neu)
    np.savez_compressed(out, a=a, n=len(O), **{f'w{i}': o['w'] for i, o in enumerate(O)}, **{f'R{i}': o['R'] for i, o in enumerate(O)}, **{f'st{i}': o['st'] for i, o in enumerate(O)}, **{f't{i}': o['t'] for i, o in enumerate(O)}, fps=np.array([o['fps'] for o in O]), files=np.array(files))
    for o in O: print(os.path.basename(o['file']), 'frames', len(o['w']), 'mean point error, share of the eyes\' distance: %.4f' % np.nanmean(o['err']), 'worst %.4f' % np.nanmax(o['err']))
    print('identity, largest', np.round(np.sort(np.abs(a))[-6:], 2))
