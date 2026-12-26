# tools/face/locktips.py <in.glb> <out.glb> [--tips 0: a head with no fringe of locks: its hair line and its shade] [--shade 0.5] [--see <folder for the numbers' pictures>]
# ONE HEAD OF HAIR, ONE COLOUR, TO THE TIP OF EVERY LOCK, AND ITS SHADE WITH ITS OWN EDGE (R275, R277, R278; 25 Dec 2026, Chad: "why does the tip of zavier's hair look like skin colour?"; of the first try: "The colour is not even the same and you did such a sloppy ass work"; "this bangs shadow that look like a straight line")
# A generated head has its fringe's locks as SHAPE, two to four millimetres off the forehead, while its paint was laid from in front: the last centimetre of every lock has the forehead's colour, its sides all of it, and the hair above them is ginger with skin mixed in. The first try told a lock by how it looks from three sides, filled it with one flat brown and left its sides: refused.
# (1) WHAT IS HAIR IS TOLD BY SHAPE: the forehead under the fringe is fitted from the skin one sees between the locks (round the head's own axis, the lowest there is), and whatever stands more than half a millimetre off it is hair, front, sides and tip alike.
# (2) ITS COLOUR IS THE HEAD'S OWN HAIR'S, and its strands stay its own: each point's lightness against what is round it is kept, brought to the spread, and the whole to the colour, that the crown has (a copy of hair from further up, the second try, left blocks and a hard edge at the ear). The crown and the back are not touched.
# (3) THE SKIN UNDER AND BETWEEN THE LOCKS IS DARKER BY HOW NEAR THE HAIR IS, in space: a shade with the fringe's own edge, never a level band.
# (4) A HEAD WITHOUT A FRINGE (--tips 0: Cheryl's): what is hair is told by its paint; and where hair thins out over a forehead and at a parting, the generator had mixed black with skin into GREY, a pale torn edge in every light (a letter map of her: four to eight millimetres of it all along, sixteen at the parting). Skin seen between strands is skin, darker: the same lightness, in the skin's own colour.
# (6) ... AND THAT LINE A LINE (26 Dec 2026, a blind judge of the next build: "a flat grey torn patch runs from the parting along the hairline", "a skin-brown notch with ticks at the parting"). The grey had only been given the skin's colour: a smear eight to twenty millimetres wide between hair and skin, which no head has. Each point of it is hair or skin now, by how
# much of it was hair, looked at a couple of millimetres round so the line runs smooth, its own strands kept: hair to an edge three millimetres soft, and clean skin below it. HER PARTING is one smooth curve given to the tool (--parting <along>:<aside>:<width>,... in cm: along = 0.7071 of (how high over the eyes + how far back from the nose's tip); traced by the
# lightest there is between hair and hair, printed on every run), a line of scalp all the way down to a small mouth at the forehead
# All in the paint: nothing is worked out as the game runs. Packed once more as webp 96. It prints what it did in numbers, and fails if the colour it laid is not the hair's
import sys, json, struct, subprocess, os, tempfile, numpy as np, cv2
from scipy.spatial import cKDTree
A = sys.argv[1:]; opt = lambda k, d: (A.pop(A.index(k) + 1), A.remove(k))[0] if k in A else d
SHADE = float(opt('--shade', '0.50')); EDGE = tuple(map(float, opt('--edge', '0.30:0.24').split(':'))); SCALP = float(opt('--scalp', '0.66')); TIPS = opt('--tips', '1') != '0'; SEE = opt('--see', ''); PARTING = [tuple(map(float, q_.split(':'))) for q_ in opt('--parting', '').split(',') if q_]; SEE and os.makedirs(SEE, exist_ok=True); IN, OUT = A; HERE = os.path.dirname(os.path.abspath(__file__)); K = 40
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
    hd = cKDTree(TP[HM > 0.5]).query(TP, distance_upper_bound=2.0, workers=-1)[0]; hd = np.where(np.isfinite(hd), hd, 9.0); sat = (TC[:, 2] - TC[:, 0]) / np.maximum(TC.max(1), 1); sk = np.nonzero((TL > 128) & (sat > 0.35) & (hy > 0.5))[0]; sk = sk[rng.permutation(len(sk))[:60000]]; sd_, sj_ = cKDTree(TP[sk]).query(TP, k=40, workers=-1); S_ = TC[sk][sj_].mean(1); band = (HM < 0.5) * (hd < 1.1) * ease((hy - 2.3) / 0.6) * ease((TL - 26) / 14) * ease((156 - TL) / 44); gr = np.clip((0.52 - sat) / 0.14, 0, 1) * band * ease((1.1 - hd) / 0.4)
    warm = S_ * ((1 - 0.14 * band) * TL / lum(S_))[:, None]; new = TC * (1 - gr[:, None]) + warm * gr[:, None]; print('the hair line: %d points of grey made the skin\'s own colour; how far from grey they are now %.2f (they were %.2f, bare skin %.2f)' % ((gr > 0.5).sum(), ((new[:, 2] - new[:, 0]) / np.maximum(new.max(1), 1))[gr > 0.5].mean(), sat[gr > 0.5].mean(), sat[sk].mean()))
    # (each point of the smear is hair or skin: 6)
    HC0 = np.median(TC[mass], 0); Ls = lum(S_); al_ = 0.7071 * (hy + nose[2] - TP[:, 2]); as_ = TP[:, 0] - nose[0]; cv_ = np.clip((0.95 * Ls - TL) / (0.95 * Ls - lum(HC0)), 0, 1); rg6 = np.nonzero((hd < 1.7) & (hy > 2.4) & (TP[:, 2] > EAR - 1.0))[0]; k6 = rg6[rng.permutation(len(rg6))[:140000]]; d6, j6 = cKDTree(TP[k6]).query(TP[rg6], k=64, distance_upper_bound=0.26, workers=-1); ok6 = np.isfinite(d6); w6 = np.where(ok6, np.exp(-(d6 / 0.15) ** 2), 0) + 1e-9; w6[:, 1:] *= ok6[:, 1:]; jj = np.where(ok6, j6, 0); cs = (cv_[k6][jj] * w6).sum(1) / w6.sum(1); Lc = (TL[k6][jj] * w6).sum(1) / w6.sum(1)
    hf = ease((cs + 0.45 * (cv_[rg6] - cs) - EDGE[0]) / EDGE[1]) * ease((hy[rg6] - 2.4) / 0.8) * ease((1.7 - hd[rg6]) / 0.4); par = np.zeros(len(rg6))
    if PARTING:
        pv, px_, pw = np.array(PARTING).T; al6, as6 = al_[rg6], as_[rg6]; xc = np.interp(al6, pv, px_); wd = np.interp(al6, pv, pw, left=0, right=0); off6 = np.abs(as6 - xc) * 0.95; par = np.where(wd > 0.01, ease((wd / 2 + 0.035 - off6) / 0.07), 0) * (hy[rg6] > 5.0); hf = np.maximum(hf, ease((1.15 - off6) / 0.3) * ease((al6 - pv[0] - 0.02) / 0.22) * ease((pv[-1] + 0.6 - al6) / 0.4) * (hy[rg6] > 5.0)) * (1 - par)
    stn = np.clip(1 + 0.8 * (TL[rg6] / np.maximum(Lc, 4) - 1), 0.55, 1.6)[:, None]; clean = S_[rg6] * (np.where(par > 0.5, SCALP, np.clip(TL[rg6] / Ls[rg6] * 0.35 + 0.62, 0.70, 1.0)))[:, None]; near6 = (ease((1.7 - hd[rg6]) / 0.5) * ease((hy[rg6] - 2.4) / 0.8) * ease((TL[rg6] - 30) / 30) * ease((170 - TL[rg6]) / 30))[:, None]; near6 = np.maximum(near6, par[:, None])
    new[rg6] = (new[rg6] * (1 - near6) + clean * near6) * (1 - hf[:, None]) + (HC0[None] * stn) * hf[:, None] * (HM[rg6] < 0.5)[:, None] + new[rg6] * (hf * (HM[rg6] >= 0.5))[:, None]; HM[rg6] = np.where(par > 0.5, 0.0, np.maximum(HM[rg6], hf)); print('each point hair or skin: %d of the smear made hair, %d made skin, %d on the parting\'s line' % (((hf > 0.5) & (TL[rg6] > 60)).sum(), ((hf < 0.5) & (near6[:, 0] > 0.5)).sum(), (par > 0.5).sum()))
# (loose dark dashes drawn flat on the forehead under the tips, strands the generator painted and never shaped: a blind judge marked them down in every version. Skin there is skin: each takes the colour of the clean skin round it, its own fine grain kept)
if TIPS:
    fz = (HM < 0.5) & (tha < 0.95) & (hy > np.maximum(low, 2.45) + 0.05) & (hy < 7.6) & (TP[:, 2] > EAR + 3.5); ix = np.nonzero(fz)[0]; tot = 0
    for rad_, pc_, few in ((0.75, 72, 7500), (1.15, 80, 3500)):      # (twice, the second wider; and among so FEW points that the nearest two hundred really reach that far: asked of all of them they reached a millimetre and a half, so a patch of the generator's own shade lost its edges and kept its middle, a hard mark half a centimetre long on his temple that a judge saw)
        sb = rng.permutation(len(ix))[:few]; tk = cKDTree(TP[ix][sb]); nl = lum(new[ix]); d_, j_ = tk.query(TP[ix], k=200, distance_upper_bound=rad_, workers=-1); ok_ = np.isfinite(d_); jj = np.where(ok_, j_, 0); ln = np.where(ok_, nl[sb][jj], np.nan); hi_ = np.nanpercentile(ln, pc_, axis=1); cl = ok_ & (ln > 0.90 * hi_[:, None]); wc = cl / np.maximum(cl.sum(1), 1)[:, None]; sk_ = (new[ix][sb][jj] * wc[..., None]).sum(1)
        dash = ease((0.90 * hi_ - nl) / (0.10 * hi_)) * (hi_ > 72) * (cl.sum(1) > 3); new[ix] = new[ix] * (1 - dash[:, None]) + sk_ * dash[:, None]; tot += int((dash > 0.5).sum())
    print('dashes on the forehead made skin: %d points' % tot)
# ---- (5) FINE HAIRS (two blind judges, 26 Dec 2026: "a saw-tooth fringe", "no fine hairs grow out of the skin at the hairline", "a hard, saw-toothed cut"). Along every edge of the hair, seen from in front and from above, single hairs run on out of it, the way the strands beside them run, each thinner to its end, no two of a length: they are drawn on the skin, in the hair's own colour
def fine(uv, pt, ok_, lens, step, box, what, keep):      # uv: a point's place on a flat map, in cm; pt: which of all samples are the outermost there
    R_ = 100; u0, u1, v0, v1 = box; W_, H_ = int((u1 - u0) * R_), int((v1 - v0) * R_); g = np.zeros((H_, W_), np.float32); lm = np.full((H_, W_), -1, np.float32); q = np.nonzero(ok_)[0]; x = ((uv[q, 0] - u0) * R_).astype(int); y = ((v1 - uv[q, 1]) * R_).astype(int); i = (x >= 0) & (x < W_) & (y >= 0) & (y < H_); q, x, y = q[i], x[i], y[i]; o = np.argsort(pt[q], kind='stable'); lm[y[o], x[o]] = lum(QN)[q[o]]; g[y[o], x[o]] = QH[q[o]]
    miss_ = lm < 0; lm = np.where(miss_, cv2.dilate(lm, np.ones((5, 5), np.uint8)), lm); g = np.where(miss_, cv2.dilate(g, np.ones((5, 5), np.uint8)), g); lm = cv2.medianBlur(np.maximum(lm, 0), 3); m = (cv2.GaussianBlur(g, (0, 0), 1.2) > 0.5).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); seen = cv2.morphologyEx((lm > 0).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    gx, gy = cv2.Sobel(cv2.GaussianBlur(lm, (0, 0), 1.5), cv2.CV_32F, 1, 0), cv2.Sobel(cv2.GaussianBlur(lm, (0, 0), 1.5), cv2.CV_32F, 0, 1); wm = cv2.erode(m, np.ones((9, 9), np.uint8)).astype(np.float32); B_ = lambda a: cv2.GaussianBlur(a * wm, (0, 0), 0.14 * R_); jxx, jyy, jxy = B_(gx * gx), B_(gy * gy), B_(gx * gy); ang = 0.5 * np.arctan2(2 * jxy, jxx - jyy) + np.pi / 2      # (along the strands: across the steepest change)
    out_ = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 0.05 * R_); ox, oy = -cv2.Sobel(out_, cv2.CV_32F, 1, 0), -cv2.Sobel(out_, cv2.CV_32F, 0, 1); A_ = np.zeros((H_, W_), np.float32); cnt, _ = cv2.findContours(m, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE); made = 0; rg_ = np.random.default_rng(11)
    for c_ in cnt:
        if len(c_) < 40: continue
        for k_ in range(0, len(c_), step):
            if rg_.random() > 0.72: continue
            x_, y_ = c_[k_][0] + rg_.normal(0, 1.2, 2); xi, yi = int(np.clip(x_, 3, W_ - 4)), int(np.clip(y_, 3, H_ - 4)); u_, v_ = u0 + x_ / R_, v1 - y_ / R_
            lim = keep(u_, v_)
            if lim <= 0 or not seen[max(0, yi - 6):yi + 7, max(0, xi - 6):xi + 7].all(): continue
            nn_ = np.array([ox[yi, xi], oy[yi, xi]]); ln_ = np.hypot(*nn_)
            if ln_ < 1e-4: continue
            nn_ /= ln_; bx, by = int(np.clip(x_ - nn_[0] * 9, 0, W_ - 1)), int(np.clip(y_ - nn_[1] * 9, 0, H_ - 1)); a__ = ang[by, bx] + rg_.normal(0, 0.10); t_ = np.array([np.cos(a__), np.sin(a__)]); t_ = t_ if t_ @ nn_ >= 0 else -t_; al = t_ @ nn_
            if al < 0.42: s_ = t_ - al * nn_; s_ /= max(np.hypot(*s_), 1e-6); t_ = 0.42 * nn_ + 0.9075 * s_
            L_ = min(lim, lens * float(np.clip(rg_.lognormal(-0.25, 0.55), 0.25, 2.6))) * R_; th_ = rg_.uniform(1.1, 2.0); al_ = rg_.uniform(0.50, 0.92); bend = rg_.normal(0, 0.010) + 0.006 * (1 if t_[0] > 0 else -1); q_ = np.array([x_, y_]) - t_ * 4; n_ = max(6, int((L_ + 4) / 1.5))
            for i_ in range(n_):
                f_ = i_ / n_; r_ = q_ + t_ * (L_ + 4) / n_; c__, s__ = np.cos(bend), np.sin(bend); t_ = np.array([t_[0] * c__ - t_[1] * s__, t_[0] * s__ + t_[1] * c__]); w_ = th_ * (1 - 0.75 * f_); a_v = al_ * (1 - f_ ** 2.2); px0, px1 = int(min(q_[0], r_[0]) - 3), int(max(q_[0], r_[0]) + 4); py0, py1 = int(min(q_[1], r_[1]) - 3), int(max(q_[1], r_[1]) + 4)
                if px0 < 0 or py0 < 0 or px1 >= W_ or py1 >= H_: break
                Xg, Yg = np.meshgrid(np.arange(px0, px1) + 0.5, np.arange(py0, py1) + 0.5); d_v = r_ - q_; k__ = np.clip(((Xg - q_[0]) * d_v[0] + (Yg - q_[1]) * d_v[1]) / max(d_v @ d_v, 1e-6), 0, 1); dd_ = np.hypot(Xg - q_[0] - k__ * d_v[0], Yg - q_[1] - k__ * d_v[1]); A_[py0:py1, px0:px1] = np.maximum(A_[py0:py1, px0:px1], a_v * np.clip(w_ / 2 + 0.5 - dd_, 0, 1)); q_ = r_
            made += 1
    # (a parting is a line of skin two or three millimetres wide. Hers was painted as a pale band of up to sixteen, forked: in the lift "a small grey fork at the parting". Seen from above: skin with hair on both sides of it, all of it hair but what lies on its own middle)
    din = cv2.distanceTransform((((m == 0) & (seen > 0)).astype(np.uint8)), cv2.DIST_L2, 5) / R_; dm = cv2.dilate(din, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(1.1 * R_) | 1,) * 2)); keep_ = ease((0.17 - (dm - din)) / 0.10) * ease((dm - 0.10) / 0.10); part = (1 - keep_) * (din > 0) * ease((0.95 - dm) / 0.25)
    print('fine hairs drawn %s: %d' % (what, made)); return A_, (u0, v1, R_), part.astype(np.float32)
MOUTH = (lambda u_, v_: 1.0) if not PARTING else (lambda u_, v_: 0.0 if abs(u_ * 0.95 - PARTING[0][1]) < 1.5 and v_ > 5.5 else 1.0)      # (no painted fine hairs round a parting's mouth: there they read as stray marks; the loose ones that stand there do it)
near_ = (Q[:, 1] > EY - 1.6) & (Q[:, 2] > EAR - 1.0); QN = QC.copy(); QH = np.zeros(len(Q)); kk = np.nonzero(near_)[0]; pj = np.full((h, w), -1, np.int64); pj[ty, tx] = np.arange(len(TP)); hit = pj[np.clip((quv[kk, 1] * h).astype(int), 0, h - 1), np.clip((quv[kk, 0] * w).astype(int), 0, w - 1)]; g_ = hit >= 0; QN[kk[g_]] = new[hit[g_]]; QH[kk[g_]] = HM[hit[g_]] if TIPS else (HM[hit[g_]] > 0.5); QH[kk[~g_]] = lum(QC[kk[~g_]]) < 60; HC = np.median(new[HM > 0.9], 0) if TIPS else np.median(TC[mass], 0); print("the hair's own colour, laid in them (b g r): %.0f %.0f %.0f" % tuple(HC))
qa, qy, qr = cyl(Q); browy = lambda u_: np.interp(abs(u_), [0, 4.4 / 1.0, 5.6, 7.0, 9.5], [2.75, 2.75, 2.4, 0.2, -0.6]); front = (np.abs(qa) < 1.42) & (qy > -1.2) & (qy < 8.0) & near_
A1, M1, _ = fine(np.stack([qa * 8.5, qy], 1), qr, front, 0.20 if TIPS else 0.26, 3, (-12.2, 12.2, -1.2, 8.0), 'from in front', lambda u_, v_: min(0.6, max(0.0, v_ - browy(u_)) * 0.8) * MOUTH(u_, v_) if abs(u_) < 10.6 else 0)
ta_, ty_, tr_ = cyl(TP); A2 = None
if not TIPS: up_ = near_ & (Q[:, 1] - EY > 5.0); A2, M2, PT = fine(np.stack([Q[:, 0] - nose[0], Q[:, 2] - ax[2]], 1), Q[:, 1], up_, 0.30, 3, (-9.5, 9.5, -4.0, 11.5), 'from above', lambda u_, v_: 0.0 if PARTING else 0.6)
rel = np.zeros(len(TP)); ff_ = np.abs(ta_) < 1.42; rel[ff_] = bil(A1, (ta_[ff_] * 8.5 - M1[0]) * M1[2] - 0.5, (M1[1] - ty_[ff_]) * M1[2] - 0.5) * ease((7.9 - ty_[ff_]) / 0.6)
if A2 is not None: uu_ = ty_ > 5.4; fnY = np.abs(fn[ti][:, 1]); rel[uu_] = np.maximum(rel[uu_] * ease((7.4 - ty_[uu_]) / 1.0), bil(A2, (TP[uu_, 0] - nose[0] - M2[0]) * M2[2] - 0.5, (M2[1] - (TP[uu_, 2] - ax[2])) * M2[2] - 0.5) * ease((fnY[uu_] - 0.45) / 0.2))
PTc = np.zeros(len(TP))
if A2 is not None: ut_ = (ty_ > 5.0) & (TP[:, 2] < nose[2] - 3.2); PTc[ut_] = bil(PT, (TP[ut_, 0] - nose[0] - M2[0]) * M2[2] - 0.5, (M2[1] - (TP[ut_, 2] - ax[2])) * M2[2] - 0.5) * ease((np.abs(fn[ti][ut_, 1]) - 0.45) / 0.2) * (1 - HM[ut_]) * ease((TL[ut_] - 40) / 20) * (0.0 if PARTING else 1.0)
dh_ = cKDTree(TP[HM > 0.6]).query(TP, distance_upper_bound=0.6, workers=-1)[0]; FA = rel * (1 - HM) * fwd * (TL > 40) * ease((0.40 - np.where(np.isfinite(dh_), dh_, 9.0)) / 0.18)      # (only where the hair lies near the skin: under a lock that stands off it they would be loose marks on a forehead)
# ---- (3) its shade on the skin
hk = cKDTree(TP[HM > 0.6]); d, _ = hk.query(TP, distance_upper_bound=2.5, workers=-1); d = np.where(np.isfinite(d), d, 9.0); SH = SHADE * (0.55 * np.exp(-(d / 0.30) ** 2) + 0.45 * np.exp(-(d / 1.10) ** 2)) * (1 - HM) * (ease((hy - np.where(ab < 5.0, 2.2, 0.2)) / 0.6) if TIPS else ease((hy - 1.2) / 2.2)) * fwd * (TL > 60) * ease((TP[:, 2] - EAR - 1.2) / 0.6); new *= (1 - SH)[:, None]; new = new * (1 - FA)[:, None] + HC[None, :] * FA[:, None]; gr_ = 0.80 + 0.40 * np.random.default_rng(3).random(len(TP)); new = new * (1 - 0.88 * PTc)[:, None] + (HC[None, :] * gr_[:, None] * 1.25) * (0.88 * PTc)[:, None]; print('the parting: %d points of its band made hair, %d left as its line' % ((PTc > 0.5).sum(), ((PTc < 0.2) & (HM < 0.3) & (ty_ > 6.0) & (dh_ < 0.4)).sum()) if A2 is not None else '', end='\n' if A2 is not None else ''); print('skin under fine hairs: %d texels' % (FA > 0.2).sum()); print('shaded: %d texels, the deepest by %.0f in a hundred' % ((SH > 0.03).sum(), SH.max() * 100))
br = (ab > 1.0) & (ab < 6.0) & (hy > 1.35) & (hy < 2.45) & (TP[:, 2] > EAR + 4.0); earz = (ab > 7.0) & (TP[:, 2] < EAR + 0.9) & (hy < 1.0) & (TL > 60); mv = np.abs(new - TC).max(1); print('left as they were: of the brows %.2f in a hundred points moved, of the ears %.2f' % ((mv[br] > 8).mean() * 100, (mv[earz] > 8).mean() * 100 if earz.any() else 0))
if SEE: np.savez_compressed(os.path.join(SEE, 'pts.npz'), TP=TP.astype(np.float32), TC=TC.astype(np.float32), new=new.astype(np.float32), HM=HM, SH=SH, OV=OV, RR=RR, hy=hy, ab=ab, EAR=EAR, nose=nose, EY=EY, W=W2, FA=FA)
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
