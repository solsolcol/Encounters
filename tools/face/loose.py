# tools/face/loose.py <folder of posedump.mjs, BIND> <out.json> --who her|him|clerk [--see]
# SINGLE LOOSE HAIRS for a generated head (26 Dec 2026; a blind judge of build 254: "a moulded shell: hard outline, no loose hairs, thick comb-like ends, a hard lip at the front sweep"; "his top spikes are rubbery clumps").
# A generated head of hair is one closed lump of shape. What a real one has and it lacks is grown here from its own surface: (1) at every end of a lock, a few hairs that run on out of it, the way the lock points; (2) over the crown and down the sides, single hairs that leave the surface by a millimetre or two and come back to it, or stand off it at their end; (3) along the edge of
# the hair on a forehead, fine ones that lie on the skin. The way they run is read from the strands in the paint (the least change of its lightness) and from the shape. Each is a line of points, a normal, a thickness and a lightness: tools/face/loosepack.mjs puts them on the body's own bones, and the game draws each as a ribbon that always faces the lens and is never thinner than a dot, only fainter
import sys, json, numpy as np, cv2
from scipy.spatial import cKDTree
A = sys.argv[1:]; D, OUT = A[0], A[1]; WHO = A[A.index('--who') + 1]; rng = np.random.default_rng(20261226 + len(WHO)); ease = lambda x: (lambda v: v * v * (3 - 2 * v))(np.clip(x, 0, 1)); unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
P = np.fromfile(D + '/pts.f32', np.float32).reshape(-1, 3).astype(np.float64); U = np.fromfile(D + '/uv.f32', np.float32).reshape(-1, 2); T = np.fromfile(D + '/tri.u32', np.uint32).reshape(-1, 3); PR = json.load(open(D + '/prims.json')); J = json.load(open(D + '/joints.json')); HJ = np.array(J['Head'])
raw = [open(D + '/' + p['tex'], 'rb').read() if p['tex'] else None for p in PR]; use = [i for i, b in enumerate(raw) if b is not None and b == raw[0]]; S0 = cv2.imdecode(np.frombuffer(raw[0], np.uint8), 1); h, w = S0.shape[:2]; allt = np.concatenate([np.arange(PR[i]['from'], PR[i]['to']) for i in use])
DOWN = 13.0 if WHO == 'her' else 3.0; t = T[allt]; t = t[P[t][:, :, 1].max(1) > HJ[1] - DOWN]; a, b, c = P[t[:, 0]], P[t[:, 1]], P[t[:, 2]]; fn = np.cross(b - a, c - a); ar = np.linalg.norm(fn, axis=1) / 2; ok = ar > 1e-7; t, a, b, c, fn, ar = t[ok], a[ok], b[ok], c[ok], fn[ok], ar[ok]; fn = fn / (2 * ar)[:, None]; hp = P[np.unique(t)]; hp = hp[hp[:, 1] > HJ[1] + 2]; nose = hp[np.argmax(hp[:, 2])]; EY = nose[1] + 4.4; SK = np.array([nose[0], HJ[1] + 9.0, HJ[2] + 2.0]); print('nose', nose.round(1), 'eyes at', round(EY, 1))
# ---- the surface, sampled, its paint and its normal
n = rng.poisson(ar * 260) + (rng.random(len(ar)) < 0.02); si = np.repeat(np.arange(len(t)), n); r = rng.random((len(si), 2)); s = np.sqrt(r[:, 0]); q = np.stack([1 - s, s * (1 - r[:, 1]), s * r[:, 1]], 1); Q = (P[t[si]] * q[:, :, None]).sum(1); uv = (U[t[si]] * q[:, :, None]).sum(1) % 1; C = S0[np.clip((uv[:, 1] * h).astype(int), 0, h - 1), np.clip((uv[:, 0] * w).astype(int), 0, w - 1)].astype(np.float64); L = C @ np.array([.114, .587, .299]); N0 = fn[si]
rad = np.linalg.norm(Q - SK, axis=1); warm = (C[:, 2] - C[:, 0]) / np.maximum(C.max(1), 1); dk = (L < 62) & (rad < (24 if WHO == 'her' else 17)) & ((Q[:, 1] > EY + 0.6) | (np.abs(Q[:, 0] - nose[0]) > 4.6) | (Q[:, 2] < nose[2] - 9))
dk &= Q[:, 1] > EY - (19 if WHO == 'her' else 8.5)
if WHO == 'her': dk &= (Q[:, 1] > HJ[1] - 11.5) & ((Q[:, 1] > HJ[1] - 1) | (warm > -0.05))
# one piece, the one the crown is in: a dark collar, a brow, a stripe of cloth are others
tr = cKDTree(Q[dk]); idx = np.nonzero(dk)[0]; QH = Q[dk]; lab = np.full(len(QH), -1); seed = int(np.argmax(QH[:, 1])); st = [seed]; lab[seed] = 0; nb = tr.query_ball_point(QH, 0.28, workers=-1)
while st:
    g = st.pop()
    for j in nb[g]:
        if lab[j] < 0: lab[j] = 0; st.append(j)
hair = np.zeros(len(Q), bool); hair[idx[lab == 0]] = True; H = Q[hair]; HL = L[hair]; HN = N0[hair]; ht = cKDTree(H); print('hair: %d of %d samples, %.0f cm2; from %.1f to %.1f over the eyes' % (hair.sum(), len(Q), hair.sum() / 260, H[:, 1].min() - EY, H[:, 1].max() - EY))
# ---- a few thousand places on it: the surface's own turn (a smoothed normal), which way the strands run, and how much of an END each is (how far it stands out from the middle of the hair round it)
pick = rng.permutation(len(H))[:min(len(H), 26000)]; X = H[pick]; _, nn = ht.query(X, k=140, workers=-1); Y = H[nn]; SN = unit(HN[nn].mean(1)); cen = Y[:, :].mean(1); d1, n1 = ht.query(X, k=1); rb = ht.query_ball_point(X, 1.0, workers=-1); CE = np.array([H[i].mean(0) for i in rb]); out = X - CE; tip = np.linalg.norm(out, axis=1); 
# the strands' way: of twenty-four ways round the normal, the one along which the paint's lightness changes least
e1 = unit(np.cross(SN, np.where(np.abs(SN[:, 1:2]) < 0.9, np.array([[0, 1, 0]]), np.array([[1, 0, 0]])))); e2 = np.cross(SN, e1); dY = Y - X[:, None]; yu, yv = (dY * e1[:, None]).sum(2), (dY * e2[:, None]).sum(2); ly = HL[nn]; best = np.full(len(X), 1e9); bw = np.zeros(len(X)); var = np.zeros((24, len(X))); near = (np.abs((dY * SN[:, None]).sum(2)) < 0.25)
for k in range(24):
    ph = np.pi * k / 24; wv = -yu * np.sin(ph) + yv * np.cos(ph); bi = np.clip(((wv + 0.5) / 0.05).astype(int), 0, 19); key = (np.arange(len(X))[:, None] * 20 + bi).ravel(); m = near.ravel(); ct = np.bincount(key[m], minlength=len(X) * 20).reshape(-1, 20); s1 = np.bincount(key[m], ly.ravel()[m], minlength=len(X) * 20).reshape(-1, 20); s2 = np.bincount(key[m], ly.ravel()[m] ** 2, minlength=len(X) * 20).reshape(-1, 20); var[k] = (s2 - s1 ** 2 / np.maximum(ct, 1)).sum(1) / np.maximum(ct.sum(1) - (ct > 0).sum(1), 1)
ph = np.pi * np.argmin(var, 0) / 24; conf = 1 - var.min(0) / np.maximum(var.mean(0), 1e-6); F = e1 * np.cos(ph)[:, None] + e2 * np.sin(ph)[:, None]
fall = unit(np.array([[0.0, -1.0, 0.0]]) - SN * (-SN[:, 1:2])) if WHO == 'her' else unit(out)      # (which end of the way is its end: hers fall; his and the clerk's stand out of the head)
fall = np.where(np.linalg.norm(fall, axis=1, keepdims=True) > 0.1, fall, F); xt = cKDTree(X); _, m8 = xt.query(X, k=24, workers=-1); sg = np.sign((F * fall).sum(1, keepdims=True)); F = F * np.where(sg == 0, 1, sg)
for _ in range(3): Fm = F[m8] * np.sign((F[m8] * F[:, None]).sum(2, keepdims=True) + 1e-9) * (0.15 + conf[m8][:, :, None]); F = Fm.mean(1) + 0.10 * fall; F = unit(F - SN * (F * SN).sum(1, keepdims=True))
print('strands told apart: %.2f (0 none, 1 all)' % conf.mean(), '; ends: %.0f in a hundred stand out over half a centimetre' % ((tip > 0.5).mean() * 100))
AT = cKDTree(Q)      # (all of the head's surface: a hair lies on a forehead as on hair)
lines = []
def add(pts, nrm, half, lum, kind): lines.append(dict(p=np.round(pts, 3).tolist(), n=np.round(unit(np.array(nrm)), 3).tolist(), w=round(float(half), 4), l=round(float(lum), 4), k=kind))
lumOf = lambda: float(np.clip(rng.lognormal(np.log(0.0075), 0.55), 0.002, 0.024))
def outside(p):      # how far a point stands out of the surface (+) or in it (-)
    d_, j_ = AT.query(p, k=6); return float(((p - Q[j_]) * N0[j_]).sum(1).mean()), Q[j_[0]], unit(N0[j_].mean(0))
# (1) THE ENDS. Hers: the bob's lower edge, seven in ten; his: every spike's point
thr = np.quantile(tip, 0.90 if WHO == 'her' else 0.86); E = np.nonzero(tip > thr)[0]
if WHO == 'her': E = E[(out[E][:, 1] / tip[E] < -0.35) & (X[E][:, 1] < EY + 1.5)]
else: E = E[(X[E][:, 1] > EY + 2.2) | (np.abs(X[E][:, 0] - nose[0]) > 6.0)]
want = {'her': 520, 'him': 430, 'clerk': 210}[WHO]; E = rng.permutation(E); used = []; kept = 0
for i in E:
    if kept >= want: break
    if used and np.min(np.linalg.norm(np.array(used) - X[i], axis=1)) < (0.07 if WHO == 'her' else 0.10): continue
    used.append(X[i]); ax = unit(out[i]); ax = unit(ax * 0.75 + F[i] * 0.55 + (np.array([0, -0.25, 0]) if WHO == 'her' else 0) + rng.normal(0, 0.16, 3)); LN = float(np.clip(rng.lognormal(np.log(0.80 if WHO == 'her' else 0.58), 0.5), 0.22, 2.1 if WHO == 'her' else 1.4)); m = 6; p = X[i] - unit(out[i]) * 0.30 - SN[i] * 0.05; pts = [p.copy()]; d = ax.copy(); bend = rng.normal(0, 0.10, 3)
    for k in range(m): d = unit(d + bend * 0.5 + (np.array([0, -0.05, 0]) if WHO == 'her' else np.array([0, -0.03, 0]))); p = p + d * (LN + 0.30) / m; pts.append(p.copy())
    add(np.array(pts), unit(SN[i] * 0.7 + rng.normal(0, 0.25, 3)), rng.uniform(0.0070, 0.0130), lumOf(), 1); kept += 1
print('ends:', kept)
# (2) OVER THE HAIR: along the strands, a little off the surface
def walk(i, LN, lift, free, kind):
    p = X[i].copy(); d = F[i].copy() * (1 if rng.random() < 0.9 else -1); m = max(6, int(LN / 0.55)); pts = [p - SN[i] * 0.06]; nr = [SN[i]]
    for k in range(1, m + 1):
        u = k / m; _, j = xt.query(p + d * 0.3, k=5); f = (F[j] * np.sign((F[j] * d).sum(1, keepdims=True) + 1e-9)).mean(0); d = unit(d * 0.55 + unit(f) * 0.45 + rng.normal(0, 0.035, 3)); p = p + d * LN / m; o_, s_, n_ = outside(p); H_ = lift * (np.sin(np.pi * u) ** 1.2 if not free else ease(np.array((u - 0.35) / 0.65)) * 1.0 + 0.12 * np.sin(np.pi * u))
        if o_ < 0.6: p = p - n_ * (o_ - 0.0)
        pts.append(p + n_ * float(H_) + (0 if free and u > 0.9 else 0)); nr.append(n_)
    pts = np.array(pts); 
    if not free: pts[-1] = pts[-1] - nr[-1] * 0.05
    return pts, np.mean(nr, 0)
want = {'her': 430, 'him': 190, 'clerk': 150}[WHO]; W_ = np.where(tip > thr, 0.0, 1.0) * (1.0 + 1.2 * ease((X[:, 1] - EY - 5) / 4)) * (0.4 + 0.6 * ease((nose[2] - 2 - X[:, 2]) / 4)); W_ /= W_.sum()
for i in rng.choice(len(X), want, replace=False, p=W_):
    free = rng.random() < 0.38; LN = float(np.clip(rng.lognormal(np.log(4.2 if WHO == 'her' else 2.0), 0.4), 1.2, 8.5 if WHO == 'her' else 3.8)); lift = float(np.clip(rng.lognormal(np.log(0.18 if not free else 0.42), 0.55), 0.06, 0.55 if not free else 1.15)); pts, nr = walk(i, LN, lift, free, 2); add(pts, nr, rng.uniform(0.0060, 0.0110), lumOf(), 2)
# (3) AT THE EDGE ON A FOREHEAD: from in the hair, out over the skin and nearly along the edge
sk = (~hair) & (L > 95) & (warm > 0.25); st_ = cKDTree(Q[sk]); dS, _ = st_.query(X, workers=-1); R = np.nonzero((dS < 0.35) & (X[:, 2] > nose[2] - 13) & (X[:, 1] > EY + (0.5 if WHO == 'her' else 2.6)) & (SN[:, 2] > -0.2))[0]; want = {'her': 170, 'him': 0, 'clerk': 90}[WHO]; kept = 0
for i in rng.permutation(R):
    if kept >= want: break
    _, j = st_.query(X[i], k=30); o2 = Q[sk][j].mean(0) - X[i]; o2 = unit(o2 - SN[i] * (o2 @ SN[i])); f = F[i] if F[i] @ o2 >= -0.2 else -F[i]; d = unit(f * 0.85 + o2 * rng.uniform(0.20, 0.65)); LN = float(np.clip(rng.lognormal(np.log(0.9), 0.5), 0.35, 2.4)); m = 6; p = X[i] - o2 * 0.18; pts = [p - SN[i] * 0.03]; nr = [SN[i]]; bend = rng.normal(0, 0.05, 3)
    for k in range(m):
        d = unit(d + bend * 0.4); p = p + d * LN / m; o_, s_, n_ = outside(p); p = p - n_ * (o_ - 0.035); d = unit(d - n_ * (d @ n_)); pts.append(p.copy()); nr.append(n_)
    add(np.array(pts), np.mean(nr, 0), rng.uniform(0.0042, 0.0072), lumOf() * 1.3, 3); kept += 1
print('over the hair: %d; on the forehead: %d' % (sum(l['k'] == 2 for l in lines), kept)); al = np.array([np.linalg.norm(np.diff(np.array(l['p']), axis=0), axis=1).sum() for l in lines]); off = np.array([max(outside(np.array(p))[0] for p in l['p']) for l in lines]); print('all: %d hairs, %d points; long %.1f to %.1f cm (middle %.1f); off the surface at most: middle %.2f, nine in ten under %.2f, the furthest %.2f cm' % (len(lines), sum(len(l['p']) for l in lines), al.min(), al.max(), np.median(al), np.median(off), np.quantile(off, 0.9), off.max()))
json.dump(dict(who=WHO, hairs=lines), open(OUT, 'w'))
