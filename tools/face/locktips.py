# tools/face/locktips.py <in.glb> <out.glb> [--tips 0: a head with no fringe of locks: its hair line and its shade] [--shade 0.5] [--see <folder for the numbers' pictures>]
# ONE HEAD OF HAIR, ONE COLOUR, TO THE TIP OF EVERY LOCK, AND ITS SHADE WITH ITS OWN EDGE (R275, R277, R278; 25 Dec 2026, Chad: "why does the tip of zavier's hair look like skin colour?"; of the first try: "The colour is not even the same and you did such a sloppy ass work"; "this bangs shadow that look like a straight line")
# A generated head has its fringe's locks as SHAPE, two to four millimetres off the forehead, while its paint was laid from in front: the last centimetre of every lock has the forehead's colour, its sides all of it, and the hair above them is ginger with skin mixed in. The first try told a lock by how it looks from three sides, filled it with one flat brown and left its sides: refused.
# (1) WHAT IS HAIR IS TOLD BY SHAPE: the forehead under the fringe is fitted from the skin one sees between the locks (round the head's own axis, the lowest there is), and whatever stands more than half a millimetre off it is hair, front, sides and tip alike.
# (2) ITS COLOUR IS THE HEAD'S OWN HAIR'S, and its strands stay its own: each point's lightness against what is round it is kept, brought to the spread, and the whole to the colour, that the crown has (a copy of hair from further up, the second try, left blocks and a hard edge at the ear). The crown and the back are not touched.
# (3) THE SKIN UNDER AND BETWEEN THE LOCKS IS DARKER BY HOW NEAR THE HAIR IS, in space: a shade with the fringe's own edge, never a level band.
# (4) A HEAD WITHOUT A FRINGE (--tips 0: Cheryl's): what is hair is told by its paint; and where hair thins out over a forehead and at a parting, the generator had mixed black with skin into GREY, a pale torn edge in every light (a letter map of her: four to eight millimetres of it all along, sixteen at the parting). Skin seen between strands is skin, darker: the same lightness, in the skin's own colour.
# All in the paint: nothing is worked out as the game runs. Packed once more as webp 96. It prints what it did in numbers, and fails if the colour it laid is not the hair's
import sys, json, struct, subprocess, os, tempfile, numpy as np, cv2
from scipy.spatial import cKDTree
A = sys.argv[1:]; opt = lambda k, d: (A.pop(A.index(k) + 1), A.remove(k))[0] if k in A else d
SHADE = float(opt('--shade', '0.50')); TIPS = opt('--tips', '1') != '0'; SEE = opt('--see', ''); SEE and os.makedirs(SEE, exist_ok=True); IN, OUT = A; HERE = os.path.dirname(os.path.abspath(__file__)); K = 40
tmp = tempfile.mkdtemp(dir=os.path.dirname(os.path.abspath(OUT))); subprocess.run(['node', os.path.join(HERE, '..', 'posedump.mjs'), IN, 'BIND', '0', tmp], check=True, stdout=subprocess.DEVNULL)
P = np.fromfile(tmp + '/pts.f32', np.float32).reshape(-1, 3).astype(np.float64); U = np.fromfile(tmp + '/uv.f32', np.float32).reshape(-1, 2); T = np.fromfile(tmp + '/tri.u32', np.uint32).reshape(-1, 3); PR = json.load(open(tmp + '/prims.json')); HJ = json.load(open(tmp + '/joints.json'))['Head']
raw = [open(tmp + '/' + p['tex'], 'rb').read() if p['tex'] else None for p in PR]; use = [i for i, b in enumerate(raw) if b is not None and b == raw[0]]; sheet = cv2.imdecode(np.frombuffer(raw[0], np.uint8), 1); h, w = sheet.shape[:2]; S0 = sheet.astype(np.float32); subprocess.run(['rm', '-r', tmp])
lum = lambda c: c @ np.array([.114, .587, .299], np.float32); ease = lambda x: (lambda v: v * v * (3 - 2 * v))(np.clip(x, 0, 1))
allt = np.concatenate([np.arange(PR[i]['from'], PR[i]['to']) for i in use]); y3 = P[T[allt]][:, :, 1]; tri = allt[y3.max(1) > HJ[1] - 1]; t = T[tri]; hp = P[np.unique(t)]; nose = hp[np.argmax(hp[:, 2])]; EY = nose[1] + 4.4; top = P[:, 1].max()      # (the nose's tip is the furthest point forward; the eyes 4.4 cm over it on these heads)
q_ = hp[(hp[:, 1] > EY - 4.5) & (hp[:, 1] < EY + 0.2)]; EAR = np.median(q_[np.argsort(-np.abs(q_[:, 0] - nose[0]))[:200], 2]) + 1.7; ax = np.array([nose[0], 0, HJ[2] + 2.0]); rng = np.random.default_rng(7)
a, b, c = P[t[:, 0]], P[t[:, 1]], P[t[:, 2]]; fn = np.cross(b - a, c - a); ar = np.linalg.norm(fn, axis=1) / 2; fn /= np.maximum(2 * ar, 1e-12)[:, None]
# ---- the head as one sees it, from in front and from both sides: what is outermost, its place and its paint
n = np.ceil(ar * K * K * 7 + 4).astype(int); si = np.repeat(np.arange(len(t)), n); r = rng.random((len(si), 2)); s = np.sqrt(r[:, 0]); q = np.stack([1 - s, s * (1 - r[:, 1]), s * r[:, 1]], 1); Q = (P[t[si]] * q[:, :, None]).sum(1); quv = (U[t[si]] * q[:, :, None]).sum(1) % 1; QC = S0[np.clip((quv[:, 1] * h).astype(int), 0, h - 1), np.clip((quv[:, 0] * w).astype(int), 0, w - 1)]
VP, VC, VV = [], [], []
for deg in (0, 55, -55, 180):
    g = np.radians(deg); R = np.array([[np.cos(g), 0, -np.sin(g)], [0, 1, 0], [np.sin(g), 0, np.cos(g)]]); V = (Q - ax) @ R.T; X0, X1, Y0, Y1 = -12.5, 12.5, HJ[1] - 1, top + 0.6; W, H = int((X1 - X0) * K), int((Y1 - Y0) * K); x = ((V[:, 0] - X0) * K).astype(int); yy = ((Y1 - V[:, 1]) * K).astype(int); o = np.nonzero((x >= 0) & (x < W) & (yy >= 0) & (yy < H))[0]; o = o[np.argsort(V[o, 2], kind='stable')]; I = np.full((H, W), -1, np.int64); I[yy[o], x[o]] = o; k = I[I >= 0]; VP.append(Q[k]); VC.append(QC[k]); VV.append(np.full(len(k), deg))
VP, VC, VV = np.concatenate(VP), np.concatenate(VC), np.concatenate(VV); VL = lum(VC)
# ---- (1) the forehead under the fringe
cyl = lambda p: (np.arctan2(p[:, 0] - ax[0], p[:, 2] - ax[2]), p[:, 1] - EY, np.hypot(p[:, 0] - ax[0], p[:, 2] - ax[2])); th, yv, rr = cyl(VP); isk = (VL > 88) & (VC[:, 2] > VC[:, 0] * 1.25); vx = VP[:, 0] - nose[0]
class Skin:      # the bare skin under the hair of one place: a smooth surface through the lowest there is, and its own small unevenness
    def __init__(S, m, y0, ys, n, what):
        u = np.nonzero(isk & m)[0]; u = u[rng.permutation(len(u))[:60000]]; S.y0, S.ys, S.n = y0, ys, n; B = S.basis(th[u], yv[u]); wt = np.ones(len(u))
        for _ in range(25): S.k = np.linalg.lstsq(B * wt[:, None], rr[u] * wt, rcond=None)[0]; e = rr[u] - B @ S.k; wt = 1 / (1 + (np.maximum(e, 0) / 0.03) ** 2)      # (what stands over it counts for nothing)
        on = np.abs(e) < 0.05; S.tr = cKDTree(np.stack([th[u][on] * 8.5, yv[u][on]], 1)); S.er = e[on]; print('the skin of the %s: %d of %d points on it, to %.2f mm; %d stand off it' % (what, on.sum(), len(u), 10 * np.std(e[on]), (e > 0.07).sum()))
    def basis(S, t_, y_): u_, v_ = t_ / 1.3, (y_ - S.y0) / S.ys; return np.stack([u_ ** i * v_ ** j for i in range(S.n + 1) for j in range(S.n + 1 - i)], 1)
    def over(S, p, far=0.9):      # how far a point stands off it, in cm; -9 where no skin was seen near enough to say
        a_, y_, r_ = cyl(p); d_, j_ = S.tr.query(np.stack([a_ * 8.5, y_], 1), k=24, workers=-1); g_ = np.exp(-(d_ / 0.35) ** 2) + 1e-9; return np.where(d_[:, 0] < far, r_ - S.basis(a_, y_) @ S.k - (S.er[j_] * g_).sum(1) / (g_.sum(1) + 0.3), -9.0)
FH = Skin((np.abs(th) < 1.30) & (yv > 1.3) & (yv < 7.5) & (VP[:, 2] > EAR + 0.6), 4, 3.2, 5, 'forehead'); TM = {sd: Skin((vx * sd > 5.1) & (yv > -2.4) & (yv < 3.2) & (VP[:, 2] > EAR + 1.6), 0.5, 2.8, 3, 'temple on his ' + ('left' if sd > 0 else 'right')) for sd in (-1, 1)}
# at the temples, where a brow's end, a cheek and an ear bend it, by what is narrow and raised: the head unrolled round its axis, and every ridge narrower than a lock's root taken off
KM = 40; WM, HM_ = int(3.0 * 8.5 * KM), int(11.0 * KM); a_, y_, r_ = cyl(Q); ok_ = (np.abs(a_) < 1.49) & (y_ > -2.4) & (y_ < 8.5); mp_ = np.full((HM_, WM), -1.0, np.float32); np.maximum.at(mp_, (((8.5 - y_[ok_]) * KM).astype(int).clip(0, HM_ - 1), ((a_[ok_] * 8.5 + 12.75) * KM).astype(int).clip(0, WM - 1)), r_[ok_].astype(np.float32))
hol = mp_ < 0; mp_ = np.where(hol, cv2.dilate(mp_, np.ones((5, 5), np.uint8)), mp_); mp_ = cv2.medianBlur(mp_, 5); EL = lambda d: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(d * KM) | 1,) * 2); base_ = cv2.GaussianBlur(cv2.morphologyEx(mp_, cv2.MORPH_OPEN, EL(1.5)), (0, 0), 0.12 * KM); ridge = mp_ - base_
def bil(im, fx, fy):
    H, W = im.shape[:2]; fx = np.clip(fx, 0, W - 1.001); fy = np.clip(fy, 0, H - 1.001); x = fx.astype(int); y = fy.astype(int); u, v = fx - x, fy - y; return im[y, x] * (1 - u) * (1 - v) + im[y, x + 1] * u * (1 - v) + im[y + 1, x] * (1 - u) * v + im[y + 1, x + 1] * u * v
def ridgeAt(p): a_, y_, r_ = cyl(p); fx, fy = (a_ * 8.5 + 12.75) * KM - 0.5, (8.5 - y_) * KM - 0.5; return np.where((np.abs(a_) < 1.45) & (y_ > -2.2) & (y_ < 8.3), r_ - bil(base_, fx, fy), -9.0), bil(ridge, fx, fy)
# ---- every texel of the head from the eyes up, its place in space
sel = np.nonzero((P[t][:, :, 1].max(1) > EY - 1.6) & (P[t][:, :, 2].max(1) > EAR - 1.0))[0]; uvp = U[t] % 1 * [w, h]; out = []
for i in sel:
    q = uvp[i]; x0, y0 = np.floor(q.min(0) - 1).astype(int); x1, y1 = np.ceil(q.max(0) + 1).astype(int)
    if x1 - x0 > 200 or y1 - y0 > 200: continue
    xs, ys = np.meshgrid(np.arange(max(x0, 0), min(x1, w - 1) + 1), np.arange(max(y0, 0), min(y1, h - 1) + 1)); xs, ys = xs.ravel(), ys.ravel(); d = (q[1][1] - q[2][1]) * (q[0][0] - q[2][0]) + (q[2][0] - q[1][0]) * (q[0][1] - q[2][1])
    if abs(d) < 1e-9: continue
    px, py = xs + 0.5, ys + 0.5; l0 = ((q[1][1] - q[2][1]) * (px - q[2][0]) + (q[2][0] - q[1][0]) * (py - q[2][1])) / d; l1 = ((q[2][1] - q[0][1]) * (px - q[2][0]) + (q[0][0] - q[2][0]) * (py - q[2][1])) / d; l2 = 1 - l0 - l1; e_ = 0.9 / max(1.0, np.sqrt(abs(d))); ok = (l0 > -e_) & (l1 > -e_) & (l2 > -e_)
    if ok.any(): out.append(np.stack([np.full(ok.sum(), i), xs[ok], ys[ok], l0[ok], l1[ok]], 1))
TX = np.concatenate(out); ti = TX[:, 0].astype(int); tx, ty = TX[:, 1].astype(int), TX[:, 2].astype(int); l0, l1 = TX[:, 3:4], TX[:, 4:5]; TP = a[ti] * l0 + b[ti] * l1 + c[ti] * (1 - l0 - l1); TC = S0[ty, tx]; TL = lum(TC); hy = TP[:, 1] - EY; ab = np.abs(TP[:, 0] - nose[0]); fwd = ease((TP[:, 2] - EAR) / 0.6)
OV = FH.over(TP, 3.0); tha = np.abs(cyl(TP)[0]); RD, RR = ridgeAt(TP); low = np.where(ab < 2.4, 2.75, np.where(ab < 4.6, 2.5, np.interp(ab, [4.6, 5.4], [2.5, -3.2])))      # (never a brow, a lash or a lid: over the brows in the middle, down past the eyes at the temples)
OT = np.full(len(TP), -9.0)
for sd in (-1, 1): m = ((TP[:, 0] - nose[0]) * sd > 5.0) & (hy < 3.2) & (TP[:, 2] > EAR + 1.6); OT[m] = TM[sd].over(TP[m])
hi = ease((hy - 1.5) / 0.7); OV = np.where((OV > -8) & (tha < 1.25), OV, 0) * hi + np.where(OT > -8, OT, 0) * (1 - hi); fwd = ease((TP[:, 2] - EAR) / 0.6)
OV = np.where((ab > 3.8) & (ab < 6.2) & (hy < 2.9) & (RR < 0.05), np.minimum(OV, 0.0), OV);      # (a brow's own end stands on the bone, never narrow: not a lock)
fwd = ease((TP[:, 2] - EAR) / 0.6); rg = ease((hy - low) / 0.35) * fwd; HM = ease((OV - 0.035) / 0.05) * rg
LB = cv2.cvtColor((np.clip(TC, 0, 255) / 255).astype(np.float32).reshape(-1, 1, 3), cv2.COLOR_BGR2LAB).reshape(-1, 3); dark = ease((104 - TL) / 44) * (LB[:, 1] < 17) * (hy > low) * (TP[:, 2] > EAR - 1.0) * np.where((ab > 3.8) & (ab < 6.4) & (hy < 2.9) & (TP[:, 2] > EAR + 4.0), 0.0, 1.0); print('the ears end %.1f cm forward of the head\'s own joint, the nose %.1f' % (EAR - 1.7 - HJ[2], nose[2] - HJ[2])); fr_ = (tha < 0.80) & (hy < 7.5) & (TP[:, 2] > EAR); hd, _ = cKDTree(TP[HM > 0.8]).query(TP, distance_upper_bound=0.25, workers=-1); HM = np.maximum(HM, dark * np.where(fr_, np.isfinite(hd) * 1.0, 1.0))      # (dark paint that lies flat on the forehead, a thin strand drawn there, stays as it was painted)
if not TIPS:
    d0 = (TL < 60) & (LB[:, 1] < 15); far_ = (hy > 2.9) | (ab > 6.2); mass = d0 & far_; tk = cKDTree(TP[mass]); nn = tk.query(TP, k=12, distance_upper_bound=0.30, workers=-1)[0]; HM = (np.isfinite(nn).sum(1) >= 6) * d0 * 1.0; HM *= far_
# ---- (2) its colour
SH = np.zeros(len(TP)); new = TC.copy(); W2 = np.zeros(len(TP))
if TIPS:
    crown = (VL < 60) & ((VP[:, 1] - EY > 5.2) | (VP[:, 2] < EAR - 1.5)); lab = lambda c: cv2.cvtColor((np.clip(c, 0, 255) / 255).astype(np.float32).reshape(-1, 1, 3), cv2.COLOR_BGR2LAB).reshape(-1, 3); CL = lab(VC[crown]); m0, s0 = CL.mean(0), CL.std(0); print("the hair's own colour (L a b): %.1f %.1f %.1f, its spread %.1f %.1f %.1f, from %d points" % (*m0, *s0, crown.sum()))
    hx = np.nonzero(HM > 0.02)[0]; tl = LB[hx]; kab = [np.polyfit(CL[:, 0], CL[:, k_], 1)[0] for k_ in (1, 2)]
    # what is off the hair's own colour, looked at a few millimetres round; only toward the face: the crown and the back are not touched
    off = np.clip(np.maximum(np.abs(tl[:, 0] - m0[0]) / s0[0] - 1.8, np.maximum(np.abs(tl[:, 1] - m0[1]) / max(s0[1], 1.0), np.abs(tl[:, 2] - m0[2]) / max(s0[2], 1.4)) - 1.6), 0, 1); sub = rng.permutation(len(hx))[:90000]; wh = HM[hx][sub]; tk = cKDTree(TP[hx][sub])
    def loc(val_, rad, k=48): d_, j_ = tk.query(TP[hx], k=k, distance_upper_bound=rad, workers=-1); ok_ = np.isfinite(d_); jj = np.where(ok_, j_, 0); g_ = np.where(ok_, np.exp(-(d_ / (0.55 * rad)) ** 2), 0) * wh[jj] + 1e-9; return [(v[sub][jj] * g_).sum(1) / g_.sum(1) for v in val_]
    mo, mL, mQ = loc([off, tl[:, 0], tl[:, 0] ** 2], 0.42); W_ = np.maximum(ease((mo - 0.04) / 0.20), ease(off / 0.4)) * ease((9.0 - hy[hx]) / 1.5) * ease((TP[hx, 2] - EAR + 0.6) / 1.2); sdL = np.sqrt(np.maximum(mQ - mL ** 2, 0))
    # HIS OWN STRANDS, in the hair's own colour: how much lighter or darker each is than what is round it, brought to the spread the rest of the head has
    nL = np.clip(m0[0] + (tl[:, 0] - mL) * np.clip(s0[0] / np.maximum(sdL, 1.5), 0.12, 1.2), 1.5, m0[0] + 2.6 * s0[0]); rec = np.stack([nL, m0[1] + kab[0] * (nL - m0[0]), m0[2] + kab[1] * (nL - m0[0])], 1); src = np.clip(cv2.cvtColor(rec.astype(np.float32).reshape(-1, 1, 3), cv2.COLOR_LAB2BGR).reshape(-1, 3) * 255, 0, 255)
    new[hx] = TC[hx] * (1 - W_[:, None]) + src * W_[:, None]; W2[hx] = W_
    # the edge of a lock: half hair, half skin where the shape leaves the skin
    hm = HM[:, None]; new = new * hm + TC * (1 - hm); fr = hx[(HM[hx] > 0.9) & (hy[hx] < 6.0) & (hy[hx] > 1.5) & (TP[hx, 2] > EAR + 0.5)]; a0, a1 = lab(TC[fr]).mean(0), lab(new[fr]).mean(0); de = np.linalg.norm(a1 - m0); print("the fringe's colour: %.1f %.1f %.1f as it was, %.1f from the hair's; now %.1f %.1f %.1f, %.1f from it" % (*a0, np.linalg.norm(a0 - m0), *a1, de)); odd = (lum(new[fr]) > 74).mean() * 100; print('points of the fringe still as light as skin: %.2f in a hundred (they were %.2f)' % (odd, (lum(TC[fr]) > 74).mean() * 100)); assert de < 4 and odd < 1.0, "the fringe is not the hair's own colour"
if not TIPS:      # (its hair line, and its parting)
    hd = cKDTree(TP[HM > 0.5]).query(TP, distance_upper_bound=2.0, workers=-1)[0]; hd = np.where(np.isfinite(hd), hd, 9.0); sat = (TC[:, 2] - TC[:, 0]) / np.maximum(TC.max(1), 1); sk = np.nonzero((TL > 128) & (sat > 0.35) & (hy > 0.5))[0]; sk = sk[rng.permutation(len(sk))[:60000]]; sd_, sj_ = cKDTree(TP[sk]).query(TP, k=40, workers=-1); S_ = TC[sk][sj_].mean(1); band = (HM < 0.5) & (hd < 1.1) & (hy > 2.6) & (TL > 34) & (TL < 124); gr = np.clip((0.52 - sat) / 0.14, 0, 1) * band * ease((1.1 - hd) / 0.4)
    warm = S_ * (0.70 * TL / lum(S_))[:, None]; new = TC * (1 - gr[:, None]) + warm * gr[:, None]; print('the hair line: %d points of grey made the skin\'s own colour; how far from grey they are now %.2f (they were %.2f, bare skin %.2f)' % ((gr > 0.5).sum(), ((new[:, 2] - new[:, 0]) / np.maximum(new.max(1), 1))[gr > 0.5].mean(), sat[gr > 0.5].mean(), sat[sk].mean()))
# (loose dark dashes drawn flat on the forehead under the tips, strands the generator painted and never shaped: a blind judge marked them down in every version. Skin there is skin: each takes the colour of the clean skin round it, its own fine grain kept)
if TIPS:
    fz = (HM < 0.5) & (tha < 0.95) & (hy > np.maximum(low, 2.45) + 0.05) & (hy < 7.5) & (TP[:, 2] > EAR + 3.5); ix = np.nonzero(fz)[0]; tk = cKDTree(TP[ix]); d_, j_ = tk.query(TP[ix], k=160, distance_upper_bound=0.75, workers=-1); ok_ = np.isfinite(d_); ln = np.where(ok_, TL[ix][np.where(ok_, j_, 0)], np.nan); hi_ = np.nanpercentile(ln, 72, axis=1); cl = ok_ & (ln > 0.93 * hi_[:, None]); wc = cl / np.maximum(cl.sum(1), 1)[:, None]; sk_ = (TC[ix][np.where(ok_, j_, 0)] * wc[..., None]).sum(1); dash = ease((0.90 * hi_ - TL[ix]) / (0.10 * hi_)) * (hi_ > 110); new[ix] = new[ix] * (1 - dash[:, None]) + sk_ * dash[:, None]; print('dashes on the forehead made skin: %d points' % (dash > 0.5).sum())
# ---- (3) its shade on the skin
hk = cKDTree(TP[HM > 0.6]); d, _ = hk.query(TP, distance_upper_bound=2.5, workers=-1); d = np.where(np.isfinite(d), d, 9.0); SH = SHADE * (0.62 * np.exp(-(d / 0.30) ** 2) + 0.38 * np.exp(-(d / 0.95) ** 2)) * (1 - HM) * (ease((hy - np.where(ab < 5.0, 2.2, 0.2)) / 0.6) if TIPS else ease((hy - 1.2) / 2.2)) * fwd * (TL > 60) * ease((TP[:, 2] - EAR - 1.2) / 0.6); new *= (1 - SH)[:, None]; print('shaded: %d texels, the deepest by %.0f in a hundred' % ((SH > 0.03).sum(), SH.max() * 100))
br = (ab > 1.0) & (ab < 6.0) & (hy > 1.35) & (hy < 2.45) & (TP[:, 2] > EAR + 4.0); earz = (ab > 7.0) & (TP[:, 2] < EAR + 0.9) & (hy < 1.0) & (TL > 60); mv = np.abs(new - TC).max(1); print('left as they were: of the brows %.2f in a hundred points moved, of the ears %.2f' % ((mv[br] > 8).mean() * 100, (mv[earz] > 8).mean() * 100 if earz.any() else 0))
if SEE: np.savez_compressed(os.path.join(SEE, 'pts.npz'), TP=TP.astype(np.float32), TC=TC.astype(np.float32), new=new.astype(np.float32), HM=HM, SH=SH, OV=OV, RR=RR, hy=hy, ab=ab, EAR=EAR, nose=nose, EY=EY, W=W2)
# ---- into the sheet, and round every island's edge (what a far picture reads)
S1 = S0.copy(); wt = np.zeros((h, w), np.float32); ac = np.zeros((h, w, 3), np.float32); np.add.at(wt, (ty, tx), 1); np.add.at(ac, (ty, tx), new); m = wt > 0; ch = np.zeros((h, w), bool); ch[ty, tx] = True; dif = np.zeros((h, w), np.float32); np.maximum.at(dif, (ty, tx), np.abs(new - TC).max(1)); up = m & (dif > 0.6); S1[up] = ac[up] / wt[up][:, None]
cover = np.zeros((h, w), np.uint8); cv2.fillPoly(cover, list(np.round((U[T[allt]] % 1 * [w, h]) * 16).astype(np.int32)), 1, lineType=8, shift=4); un = (cover == 0) & ~up; dd, L2 = cv2.distanceTransformWithLabels((~up).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); lut = np.zeros((L2.max() + 1, 3), np.float32); hr = np.nonzero(up); lut[L2[hr]] = S1[hr]; gut = un & (dd < 5); S1[gut] = lut[L2[gut]]; print('texels changed %d, round the islands %d' % (up.sum(), gut.sum()))
new = np.clip(S1 + 0.5, 0, 255).astype(np.uint8)
ok, enc = cv2.imencode('.webp', new, [cv2.IMWRITE_WEBP_QUALITY, 96]); enc = enc.tobytes()
# ---- the file, with that one sheet in its place; the old sheet's bytes taken out, every later piece moved down by as much
f = open(IN, 'rb').read(); n0 = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + n0]); B = bytearray(f[20 + n0 + 8:]); done = 0
for im in j['images']:
    bv = j['bufferViews'][im['bufferView']]; o = bv.get('byteOffset', 0)
    if bytes(B[o:o + bv['byteLength']]) == raw[0]:
        if not done:
            while len(B) % 4: B.append(0)
            at = len(B); B += enc
        old = (o, len(raw[0])); bv['byteOffset'] = at; bv['byteLength'] = len(enc); im['mimeType'] = 'image/webp'; done += 1
assert done, 'the sheet was not found in the file'
cutn = old[1] // 4 * 4; o0 = old[0]; B = B[:o0] + B[o0 + cutn:]
for bv in j['bufferViews']:
    if bv.get('buffer', 0) == 0 and bv.get('byteOffset', 0) > o0: bv['byteOffset'] -= cutn
    e = (bv.get('extensions') or {}).get('EXT_meshopt_compression')
    if e and e.get('buffer', 0) == 0 and e.get('byteOffset', 0) > o0: e['byteOffset'] -= cutn
while len(B) % 4: B.append(0)
j['buffers'][0]['byteLength'] = len(B); js = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode(); js += b' ' * (-len(js) % 4); open(OUT, 'wb').write(struct.pack('<4sII', b'glTF', 2, 12 + 8 + len(js) + 8 + len(B)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(B), b'BIN\0') + bytes(B)); print(os.path.basename(IN), len(f), 'to', os.path.getsize(OUT), 'bytes')
