# teeth.py · REAL TEETH, GUMS AND A TONGUE BEHIND THE LIPS (R170, 24 Dec 2026). A mouth that really moves shows what is in it: the rows drawn by the face recipe (facerig.py teeth2) were flat grey blocks, fit for a mouth that
#   hardly opened. The shared face every head is laid against has its own, thirty-two of them with their roots, the gums they stand in and a tongue (ICT-FaceKit, MIT). Taken here: ten above and ten below, the gum they stand in and
#   the tongue, and of all that only what can be seen between open lips from anywhere a lens stands (`seen`: some 3,000 points); laid in a head where its own teeth stood; painted here, a colour a point: enamel warmer at the
#   neck and a breath bluer at the edge, wet gum, and how much of the light the lips and the cheeks let in at each place (measured by rays, the mouth a little open and half open).
#   lay(r, who): the head's `mouth` piece with these in the place of the old rows and tongue; `part` says what each point is (-1: a lining, the throat, a cheek: as they were), for rig.py mouth. TEETH=0: the old rows
import os
from ictlib import *; from scipy.spatial import cKDTree
UP = [(17607, 17730), (17730, 17895), (17895, 17991), (17991, 18067), (18067, 18143), (18143, 18219), (18219, 18295), (18295, 18391), (18391, 18556), (18556, 18679)]      # (the README's own table: second premolar to second premolar)
LO = [(19814, 19952), (19952, 20079), (20079, 20169), (20169, 20263), (20263, 20349), (20349, 20435), (20435, 20529), (20529, 20619), (20619, 20746), (20746, 20884)]; GT = (14062, 17039); PART = ['upper teeth', 'lower teeth', 'gum', 'tongue', 'bag']
smo_ = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def rigid(A, B): ma, mb = A.mean(0), B.mean(0); U, s, Vt = np.linalg.svd((B - mb).T @ (A - ma)); S = np.eye(3); S[2, 2] = np.sign(np.linalg.det(U @ Vt)); R = U @ S @ Vt; return R, mb - R @ ma
def tris(a, b): f = QUAD[((QUAD >= a) & (QUAD < b) | (QUAD < 0)).all(1)]; return np.vstack([f[:, :3], f[f[:, 3] >= 0][:, [0, 2, 3]]])
def seen(least=6):                                     # which triangles a lens can see between the lips: from 70 degrees either side, 28 under to 36 over, the jaw shut, a third and wide open; kept in ict/inside.npz
    p = F + '/ict/inside.npz'
    if os.path.exists(p): return np.load(p)['T']
    T = np.vstack([tris(a, b) for a, b in UP + LO + [GT]]).astype(np.int32); N = NEU * 0.01; E = EXP[EI['jawOpen']].astype(float) * 0.01; edge = N[[18067, 18143]].mean(0); lip = N[UP[4][0]:UP[5][1]]; line = lip[:, 1].min() + 0.001; zp = lip[:, 2].max() + 0.0065; mid = (N[UP[4][0]:UP[4][1], 0].mean() + N[UP[5][0]:UP[5][1], 0].mean()) / 2; C = np.array([mid, line - 0.008, lip[:, 2].max() - 0.012]); hit = np.zeros(len(T), int); K, W, H = 5.0, 420, 420
    for op in (0.0, 0.33, 0.7, 1.0):
        V = N + E * op; jaw = float(np.linalg.norm(E[LO[4][0]:LO[4][1]], axis=1).mean()) * op
        for yaw in np.radians(np.arange(-70, 71, 10)):
            for pit in np.radians((-28, -12, 4, 20, 36)):
                R = np.array([[1, 0, 0], [0, np.cos(pit), -np.sin(pit)], [0, np.sin(pit), np.cos(pit)]]) @ np.array([[np.cos(yaw), 0, np.sin(yaw)], [0, 1, 0], [-np.sin(yaw), 0, np.cos(yaw)]]); Q = ((V - C) @ R.T * 1000).astype(np.float32); Z = np.full(W * H, -1e9, np.float32); I = np.full(W * H, -1, np.int32); l0 = np.zeros(W * H, np.float32); l1 = l0.copy()
                FD.L_.ras(W, H, len(T), np.ascontiguousarray(T), (Q[:, 0] * K + W / 2).astype(np.float32), (-Q[:, 1] * K + H / 2).astype(np.float32), np.ascontiguousarray(Q[:, 2]), Z, I, l0, l1, 0); q = np.flatnonzero(I >= 0); x = ((q % W) + 0.5 - W / 2) / K / 1000; y = -((q // W) + 0.5 - H / 2) / K / 1000
                o = np.stack([x, y, 0 * x], 1) @ R + C; d = R[2]; s = (zp - o[:, 2]) / d[2]; X, Y = o[:, 0] + d[0] * s - mid, o[:, 1] + d[1] * s - line      # (where the line of sight crosses the lips' own plane)
                top, bot = 0.0095, -0.0095 - jaw; ok = (np.abs(X) < 0.030) & (((Y - (top + bot) / 2) / ((top - bot) / 2)) ** 2 + (X / 0.031) ** 2 < 1); np.add.at(hit, I[q[ok]], 1)
    T = T[hit >= least]; c = N[T].mean(1); tip = {}      # (a root's end showing under the gum's own edge, the gum far behind the last tooth taken, and high over the necks: never seen, or in the dark where a lining stands)
    ok = np.ones(len(T), bool)
    for k, (a, b) in enumerate(UP + LO): m = (T[:, 0] >= a) & (T[:, 0] < b); y = N[a:b, 1]; ok[m] = np.abs(c[m, 1] - (y.min() if k < 10 else y.max())) < (0.0155 if k < 10 else 0.0125)
    g = T[:, 0] < GT[1]; neck = (N[UP[4][0]:UP[4][1], 1].min() + 0.0165, N[LO[4][0]:LO[4][1], 1].max() - 0.0165); ok[g] = (np.abs(c[g, 0] - mid) < 0.0285) & (c[g, 2] > lip[:, 2].max() - 0.040) & (c[g, 1] < neck[0]) & (c[g, 1] > neck[1]); T = T[ok]; np.savez_compressed(p, T=T); return T
def normals(V, T): n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); N = np.zeros_like(V); [np.add.at(N, T[:, c], n) for c in range(3)]; return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
def rays(N, n=40):                                     # directions round each normal, more of them near it, the same ones always
    i = np.arange(n) + 0.5; z = np.sqrt(1 - i / n); a = i * 2.399963; L = np.stack([np.sqrt(1 - z * z) * np.cos(a), np.sqrt(1 - z * z) * np.sin(a), z], 1); u = np.where(np.abs(N[:, :1]) < 0.7, [[1.0, 0, 0]], [[0, 1.0, 0]]); X = np.cross(u, N); X /= np.linalg.norm(X, axis=1, keepdims=True); Y = np.cross(N, X); return (L[None, :, :1] * X[:, None] + L[None, :, 1:2] * Y[:, None] + L[None, :, 2:] * N[:, None]).astype(np.float32)
def lay(r, who):
    f = r.f; q = r.P['mouth']; SC = r.SC; V0 = q['pos'].astype(float) * SC; T0 = q['ix']; col0 = q['col']; jw = r.names.index('jaw'); from scipy.sparse import csr_matrix; from scipy.sparse.csgraph import connected_components
    e = np.vstack([T0[:, [0, 1]], T0[:, [1, 2]]]); _, lb = connected_components(csr_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(len(V0), len(V0))), directed=False); J0 = q['m'][:, jw].astype(float) * SC; yl, zl = f.L[13, 1], f.L[13, 2]; old = {}
    for c in range(lb.max() + 1): i = np.where(lb == c)[0]; P = V0[i]; red = col0[i].mean(0); old[c] = ('upper teeth' if np.abs(J0[i]).max() < 0.001 else 'lower teeth') if len(i) > 150 and red[2] / max(red[0], 1e-3) > 0.6 else 'lining' if P[:, 2].max() > zl - 0.0045 and len(i) > 150 else 'cheek' if np.ptp(P[:, 0]) < 0.002 else 'tongue' if np.ptp(P[:, 0]) < 0.036 and P[:, 1].max() < yl else 'throat'      # (rig.py mouth's own words)
    gone = [c for c in old if old[c] in ('upper teeth', 'lower teeth', 'tongue')]; keep = np.where(~np.isin(lb, gone))[0]; was = V0[lb == [c for c in old if old[c] == 'upper teeth'][0]]
    z = np.load(F + '/fit-%s.npz' % who); sc, R, t = float(z['s']), z['R'], z['t']; T = seen(); use = np.unique(T); A = sc * (NEU[use] * 0.01) @ R.T + t; Tn = np.searchsorted(use, T); E = EXP[EI['jawOpen']][use].astype(float) * 0.01 * sc @ R.T
    of = np.full(len(use), 2); toot = np.full(len(use), -1)
    for k, (a, b) in enumerate(UP): m = (use >= a) & (use < b); of[m] = 0; toot[m] = k
    for k, (a, b) in enumerate(LO): m = (use >= a) & (use < b); of[m] = 1; toot[m] = 10 + k
    # where the tongue is: of the one piece the gums and the tongue are, what lies inside the lower row, under the bite and nearer the middle than the gum's own ridge
    lo_ = A[of == 1]; up_ = A[of == 0]; mid = 0.5 * (A[toot == 4][:, 0].mean() + A[toot == 5][:, 0].mean()); g = of == 2; bite = up_[:, 1].min(); fr = np.interp(np.abs(A[:, 0] - mid), *np.array(sorted((abs(A[toot == k][:, 0].mean() - mid), A[toot == k][:, 2].min()) for k in range(10, 20))).T)
    of[g & (A[:, 1] < bite + 0.004) & (A[:, 2] < fr - 0.0015) & (np.abs(A[:, 0] - mid) < 0.021)] = 3
    # in the head's own mouth: the middle of the rows on the middle of the lips, the front two's edge just under the lip's line, their faces where the old ones stood
    XM = 0.5 * (f.ends[0] + f.ends[1]); cen = np.isin(toot, (4, 5)); show = float(os.environ.get('SHOW', 0.0014)); d = np.array([XM - mid, yl - show - A[cen][:, 1].min(), was[:, 2].max() - 0.0008 - A[cen][:, 2].max()]); A = A + d
    A[(of == 1) | (of == 3), 1] += float(os.environ.get('LIFT', 0.0010)); A[(of == 2) & (A[:, 1] < A[of == 1][:, 1].max() - 0.002), 1] += float(os.environ.get('LIFT', 0.0010)); N = normals(A, Tn)      # (the lower front teeth stand two millimetres and more behind the upper ones' edge, as a bite does)
    # THE PAINT
    MATT = 1.35      # (the game draws a mouth's paint at 0.46 of itself, for the old flat rows; a mouth with real teeth in it at 0.62, its file says so (`real`): the teeth brighter by that, the rest given back here)
    ENAM, NECK, EDGE = np.array([0.96, 0.85, 0.68]), np.array([0.86, 0.75, 0.60]), np.array([0.92, 0.96, 1.02]); C = np.zeros((len(use), 3)); each = [0.86, 0.90, 0.92, 0.985, 1.0, 1.0, 0.98, 0.915, 0.90, 0.86]
    for k in range(20):
        i = np.where(toot == k)[0]
        if not len(i): continue
        y = A[i, 1]; up = k < 10; tip = y.min() if up else y.max(); h = np.abs(y - tip); tall = 0.0098 if k in (4, 5) else 0.0088; c = ENAM * each[k % 10] * (1.0 if up else 0.97); C[i] = c * (1 + (NECK - 1) * smo_(0.35, 1.0, h / tall)[:, None]) * (1 + (EDGE - 1) * (1 - smo_(0.0, 0.0011, h))[:, None])
    i = of == 2; near = cKDTree(A[(of == 0) | (of == 1)]).query(A[i])[0]; C[i] = np.array([0.34, 0.115, 0.105]) / MATT * 1.1 * (1 + 0.28 * (1 - smo_(0.0005, 0.0035, near)))[:, None]; C[of == 3] = np.array([0.40, 0.135, 0.12]) / MATT * 1.1
    # THE LIGHT THE LIPS LET IN
    faceT = f.T; ring = np.where((np.abs(f.V[:, 0] - XM) < 0.045) & (np.abs(f.V[:, 1] - yl) < 0.050) & (f.V[:, 2] > zl - 0.060))[0]; mk = np.zeros(len(f.V), bool); mk[ring] = True; ST = faceT[mk[faceT].all(1)]; jo = r.X[r.new['jawOpen']]; sm = r.X[r.new['mouthSmile_L']] + r.X[r.new['mouthSmile_R']] + 0.8 * (r.X[r.new['mouthUpperUp_L']] + r.X[r.new['mouthUpperUp_R']]); full = E; lit = np.zeros(len(use)); sh = np.where(of == 0, 0.0, 1.0)
    for w, (a, b) in ((0.5, (0.22, 0.45)), (0.5, (0.62, 0.15))): S_ = f.V + jo * a + sm * b; M_ = A + full * a; NN = normals(M_, Tn); tri = np.concatenate([S_[ST].reshape(-1, 9), M_[Tn].reshape(-1, 9)]).astype(np.float32); D = rays(NN); out = np.zeros(len(M_), np.float32); FD.L_.shut(len(M_), np.ascontiguousarray((M_ + NN * 0.0002).astype(np.float32)), np.ascontiguousarray(D.reshape(-1, 3)), D.shape[1], len(tri), np.ascontiguousarray(tri), 0.05, out); lit += w * (1 - out)
    lit = lit / np.percentile(lit[cen], 90); lit = np.clip(lit, 0, 1.05); hw_ = 0.5 * (f.ends[1] - f.ends[0]); lit = lit * (1 - 0.72 * smo_(0.50, 1.05, np.abs(A[:, 0] - XM) / hw_)) * (1 - 0.70 * smo_(0.010, 0.034, A[cen][:, 2].max() - A[:, 2]))      # (and it goes into the mouth's own shade toward the corners and the throat)
    lit[of == 1] = np.minimum(lit[of == 1] * 1.6, 1.0)
    # (enamel lets light through it: the side a tooth turns to the next one takes two thirds of its own face's light, never a crack's black)
    for k in range(20):
        i = np.where(toot == k)[0]
        if len(i) < 8: continue
        fr_ = i[A[i, 2] > np.percentile(A[i, 2], 70)]; own_ = float(np.median(lit[fr_])); back = smo_(0.0, 0.0050, A[fr_][:, 2].max() - A[i, 2]); lit[i] = np.maximum(lit[i], own_ * (0.70 - 0.45 * back))
    C = C * (0.08 + 0.92 * lit ** 0.85)[:, None]; C[toot >= 0] *= 0.885      # (the face standard's own limit: no whiter than three fifths of white)
    # how much of the jaw's own turn each new point takes, by the shared face; said in the old rows' own measure of an open jaw, which is what the linings' shares are read against (rig.py mouth)
    Rn, tn = rigid(A[of == 1], (A + E)[of == 1]); own = A @ Rn.T + tn - A; part_ = np.clip((E * own).sum(1) / np.maximum((own * own).sum(1), 1e-12), 0, 1); part_[of == 0] = 0; part_[of == 1] = 1; ol = np.where(lb == [c for c in old if old[c] == 'lower teeth'][0])[0]; Ro, to = rigid(V0[ol], V0[ol] + J0[ol]); J1 = part_[:, None] * (A @ Ro.T + to - A)
    N[toot >= 0] += np.array([0, 0, 1.15]); N /= np.linalg.norm(N, axis=1, keepdims=True)      # (and light goes round in enamel: a tooth's side, turned from every lamp, was drawn black; its own shade is a third less than its face)
    # AND BEHIND THE GAPS BETWEEN THE TEETH, A BAND OF THEIR OWN COLOUR: a line of night between two teeth read as grout (his "Don't say that", nine seconds in)
    bA, bC, bT, bO = [], [], [], []
    for row, dr in ((range(10), 1), (range(10, 20), -1)):
        c_ = []
        for k in row:
            i = np.where(toot == k)[0]
            if len(i) < 8: continue
            p = A[i]; tip = p[:, 1].min() if dr > 0 else p[:, 1].max(); fz = p[:, 2].max(); hi_ = np.percentile(lit[i], 80); c_.append((0.5 * (p[:, 0].min() + p[:, 0].max()), tip, fz, C[i][lit[i] >= np.percentile(lit[i], 60)].mean(0)))
        c_.sort(key=lambda q: q[0]); base_ = len(bA)
        for n_, (x_, tip, fz, col_) in enumerate(c_):
            for up_, k_ in ((0.0016, 0.62), (0.0048, 0.58), (0.0082, 0.50)): bA.append([x_, tip + dr * up_, fz - 0.0021]); bC.append(col_ * k_); bO.append(0 if dr > 0 else 1)
            if n_:
                for j in range(2): a_, b_ = base_ + (n_ - 1) * 3 + j, base_ + n_ * 3 + j; bT += [[a_, b_, a_ + 1], [b_, b_ + 1, a_ + 1]] if dr > 0 else [[a_, a_ + 1, b_], [b_, a_ + 1, b_ + 1]]
    nb = len(A); bA = np.array(bA); pb = np.array(bO, float); A = np.vstack([A, bA]); Tn = np.vstack([Tn, np.array(bT) + nb]); C = np.vstack([C, np.array(bC)]); N = np.vstack([N, np.tile([0.0, 0.0, 1.0], (len(bA), 1))]); of = np.concatenate([of, np.array(bO)]); part_ = np.concatenate([part_, pb]); J1 = np.vstack([J1, pb[:, None] * (bA @ Ro.T + to - bA)]); lit = np.concatenate([lit, np.full(len(bA), 0.6)])
    # AND A DARK ROOM BEHIND IT ALL: from low at the side one looked past the gum's end, over the linings' own, at the inside of a cheek
    front = A[:len(cen)][cen][:, 2].max() - 0.016; ang = np.linspace(0, 2 * np.pi, 18, endpoint=False); rows = [(0.0, 0.0250, 0.0135, 0.0150), (0.010, 0.0235, 0.0130, 0.0150), (0.020, 0.0200, 0.0115, 0.0140), (0.030, 0.0140, 0.0075, 0.0100), (0.034, 0.0, 0.0, 0.0)]; B = np.concatenate([np.stack([XM + rx * np.cos(ang), yl + np.where(np.sin(ang) > 0, up_r, dn_r) * np.sin(ang), np.full(18, front - dz)], 1) for dz, rx, up_r, dn_r in rows]); bt = []
    for i in range(len(rows) - 1):
        for k in range(18): a_, b_, c_, d_ = i * 18 + k, i * 18 + (k + 1) % 18, (i + 1) * 18 + k, (i + 1) * 18 + (k + 1) % 18; bt += [[a_, b_, c_], [b_, d_, c_]]
    sb = smo_(0.0, 1.0, (yl - B[:, 1]) / 0.0150) * (1 - 0.4 * (front - B[:, 2]) / 0.034); nb = len(A); A = np.vstack([A, B]); Tn = np.vstack([Tn, np.array(bt) + nb]); C = np.vstack([C, np.tile(np.array([0.030, 0.009, 0.008]) / MATT, (len(B), 1))]); N = np.vstack([N, np.stack([(XM - B[:, 0]) * 20, (yl - B[:, 1]) * 20, np.full(len(B), 0.6)], 1)]); N /= np.linalg.norm(N, axis=1, keepdims=True); of = np.concatenate([of, np.full(len(B), 4)]); part_ = np.concatenate([part_, sb]); J1 = np.vstack([J1, sb[:, None] * (B @ Ro.T + to - B)]); use = np.arange(len(A)); lit = np.concatenate([lit, np.zeros(len(B))])
    n = len(keep); re = np.full(len(V0), -1); re[keep] = np.arange(n); kt = T0[(re[T0] >= 0).all(1)]; m = np.zeros((n + len(use),) + q['m'].shape[1:], np.float32); m[:n] = q['m'][keep]; m[n:, jw] = (J1 / SC).astype(np.float32); nor = np.vstack([q['nor'][keep], N]).astype(np.float32) if 'nor' in q else None
    o = dict(pos=np.vstack([q['pos'][keep], A / SC]).astype(np.float32), ix=np.ascontiguousarray(np.vstack([re[kt], Tn + n]).astype(np.int32)), col=np.vstack([col0[keep] / MATT, np.clip(C, 0, 1)]).astype(np.float32), nor=nor, m=m, mn=None, part=np.concatenate([np.full(n, -1), of]), first=n); o['lit'] = lit; r.teethinfo = dict(points=len(use), tris=len(Tn), moved=d * 1000, parts={PART[k]: (int((of == k).sum()), round(float(part_[of == k].mean()), 2)) for k in range(5)}); return o
