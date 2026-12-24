# skinsheet.py <lm.npy (478 landmarks, the maker's metres)> <scale> <out.webp> [depth=1] [glab=1] [glen=1] [seed=3]: A HEAD'S OWN SHEET OF LINES FOR THE GAME, from its landmarks alone, and the few numbers that go with it
#   (R180, 24 Dec 2026; the study: docs/research/V34.0-FACES-SURFACE.md, sheet.py beside this one, whose lines these are). 512 x 512, three numbers a place, no picture and no alpha (a browser may multiply by alpha when it opens one):
#     R, G  how the skin leans there, across and up the face (mm a mm, +-SL), when the muscle under it works at full; so ONE read a pixel does what three did, and its smaller copies are the true mean lean
#     B     how deep in a furrow the place lies (0..1): the furrow's own shade
#   Which muscle a place answers to is worked out a point of the skin (src/faces/surface.mjs), not read.   depth: how deeply this person's skin folds (30 and smooth 0.8; 40 and lived in 1.15); glab, glen: the lines between the brows, how deep and how tall
#   (Master Zavier's are light and short, well clear of both brows: R179, "I didnt ask for zavier's brows to be connected").
#   Prints the numbers as one line of JSON, for the chapter's `skin`: at (the file's own place -> the sheet's), mm (the sheet's size), k, and `y`: brow, wing of the nose, lips, and the patches `e` [x, y, rx, ry, shine, blood] and the lips' outline.
import sys, json, io, numpy as np; from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter1d, gaussian_filter; from scipy.interpolate import PchipInterpolator as PI; from PIL import Image
N, SL = 512, 0.9; LMF, SC, OUT = sys.argv[1], float(sys.argv[2]), sys.argv[3]; a = dict(q.split('=') for q in sys.argv[4:]); depth, glab, glen = float(a.get('depth', 1)), float(a.get('glab', 1)), float(a.get('glen', 1)); rng = np.random.default_rng(int(a.get('seed', 3)))
LM = np.load(LMF).astype(float); o = (LM[468, :2] + LM[473, :2]) / 2; ex = LM[473, :2] - LM[468, :2]; ipd = np.linalg.norm(ex) * 1000; ex = ex / np.linalg.norm(ex); ey = np.array([-ex[1], ex[0]]); k = ipd / 60.0
L = {i: np.array([(LM[i, :2] - o) @ ex, (LM[i, :2] - o) @ ey]) * 1000 for i in range(478)}; x0, x1 = -75 * k, 75 * k; y0, y1 = L[152][1] - 6 * k, L[10][1] + 12 * k
gx = x0 + (np.arange(N) + .5) / N * (x1 - x0); gy = y1 - (np.arange(N) + .5) / N * (y1 - y0); X, Y = np.meshgrid(gx, gy); Q = np.stack([X.ravel(), Y.ravel()], 1); H = np.zeros((N, N))
def curve(pts, n=240, wob=0.0):
    p = np.array(pts, float); s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]); u = np.linspace(0, s[-1], n); c = gaussian_filter1d(np.stack([PI(s, p[:, 0])(u), PI(s, p[:, 1])(u)], 1), n * 0.03, axis=0, mode='nearest')
    if wob: c[:, 1] += gaussian_filter1d(rng.normal(0, 1, n), n * 0.05) * wob * np.sqrt(n * 0.05) * 1.9
    return c, u / s[-1]
def dist(c): d, j = cKDTree(c).query(Q, distance_upper_bound=26 * k); far = ~np.isfinite(d); return np.where(far, 99, d).reshape(N, N), np.where(far, 0, j).reshape(N, N)
def soft(c, val, tau=1.6):                 # (a line's strength at a place is shared by ALL the points of the curve, the near ones most: the nearest alone, or the nearest few, jump at a bend, at an end and half way between two ends: a crack in the sheet)
    c = np.concatenate([c[0] + (c[0] - c[6]) * np.linspace(3, 0.2, 40)[:, None], c, c[-1] + (c[-1] - c[-7]) * np.linspace(0.2, 3, 40)[:, None]]); val = np.concatenate([np.zeros(40), val, np.zeros(40)]); d = cKDTree(c).query(Q)[0]; out = np.zeros(N * N); near = np.flatnonzero(d < 26 * k)
    for z in np.array_split(near, max(1, len(near) // 20000)): d2 = ((Q[z][:, None] - c[None]) ** 2).sum(2); w = np.exp(-(d2 - d[z][:, None] ** 2) / (2 * (tau * k) ** 2 + 0.10 * d[z][:, None] ** 2)); out[z] = (w * val[None]).sum(1) / w.sum(1)
    return out.reshape(N, N), d.reshape(N, N)
def line(pts, D, sig, taper=(0.18, 0.18), wob=0.35, shoulder=0.42, vary=0.22):       # a furrow: a narrow valley between two low rolls
    global H
    c, u = curve(pts, wob=wob * k); t = np.clip(u / taper[0], 0, 1) * np.clip((1 - u) / taper[1], 0, 1); t = t * t * (3 - 2 * t); t = t * (1 + vary * gaussian_filter1d(rng.normal(0, 1, len(u)), 14) * 5.2); t, d = soft(c, np.clip(t, 0, 1.25)); s = sig * k; H = H + depth * D * t * (-np.exp(-d * d / (2 * s * s)) + shoulder * np.exp(-((d - 2.7 * s) ** 2) / (2 * (1.35 * s) ** 2)))
# the forehead: three lines from the brows' tops to the hair, each following the brows, lower in the middle
bl = [L[i] for i in (70, 63, 105, 66, 107)]; br = [L[i] for i in (336, 296, 334, 293, 300)]; bx = np.array([p[0] for p in bl + br]); by = np.array([p[1] for p in bl + br]); hi = (54, 103, 67, 109, 10, 338, 297, 332, 284); hx = np.array([L[i][0] for i in hi]); hy = np.array([L[i][1] for i in hi]); top = lambda x: np.interp(x, bx, by); hair = lambda x: np.interp(x, hx, hy); xs = np.linspace(-40, 40, 17) * k
for t, D, w in ((0.26, 0.50, 0.90), (0.53, 0.56, 1.0), (0.80, 0.42, 0.84)): sh = rng.normal(0, 1.2); line([(x + sh, top(x) * (1 - t) + hair(x) * t - (1.5 * np.exp(-(x / (9 * k)) ** 2)) * k) for x in xs * w], D, 1.10, wob=0.45)
# between the brows: two upright lines, never two alike, the skin bunched beside them, the line across the root of the nose
yb = (L[107][1] + L[336][1]) / 2
for sg, bt, lo, m, ln, ofs in ((-1, L[107], L[55], 1.0, 1.0, 0.0), (1, L[336], L[285], 0.80, 0.80, 1.1)):
    xt = bt[0] - sg * (7.6 - ofs) * k; xb = xt * 0.70 + (lo[0] - sg * 6.0 * k) * 0.30; ym = (bt[1] + lo[1]) / 2 - 1.2 * k; hl = 9.5 * ln * glen * k; line([(xt + sg * 1.2 * k, ym + hl), (xt + sg * 0.3 * k, ym + hl * 0.45), (xt * 0.6 + xb * 0.4 - sg * 0.3 * k, ym - hl * 0.15), (xb, ym - hl * 0.62), (xb - sg * 0.9 * k, ym - hl)], 0.74 * m * glab, 1.65, taper=(0.50, 0.42), wob=0.40, shoulder=0.45, vary=0.25)
    if glab > 0.75: line([(xt + sg * 4.4 * k, ym + hl * 0.50), (xt + sg * 3.2 * k, ym + hl * 0.05), (xt + sg * 3.0 * k, ym - hl * 0.45)], 0.16 * m, 1.2, taper=(0.5, 0.5), wob=0.3)
    c0 = np.array([bt[0] + sg * 1.5 * k, (bt[1] + lo[1]) / 2 + 1.0 * k]); H += depth * 0.40 * m * glab * np.exp(-(((X - c0[0]) / (5.6 * k)) ** 2 + ((Y - c0[1]) / (6.0 * k)) ** 2) / 2)
c0 = (L[107] + L[336] + L[55] + L[285]) / 4; H += depth * 0.36 * glab * np.exp(-(((X - c0[0]) / (3.4 * k)) ** 2 + ((Y - c0[1]) / (8.0 * k)) ** 2) / 2); n8 = L[168]; line([(n8[0] - 8.0 * k, n8[1] + 3.2 * k), (n8[0], n8[1] + 1.8 * k), (n8[0] + 8.0 * k, n8[1] + 3.2 * k)], 0.30 * glab, 1.35, taper=(0.5, 0.5), wob=0.2)
# beside the eyes, and the crease under them
for sg, c in ((-1, L[33]), (1, L[263])):
    for an, l, D in ((24, 13, 0.22), (4, 16, 0.30), (-17, 15, 0.26), (-36, 11, 0.18)): r = np.radians(an); u = np.array([sg * np.cos(r), np.sin(r)]); s0 = c + u * 6.0 * k; line([s0, s0 + u * l * 0.5 * k + np.array([0, 0.5 * np.sign(an)]) * k, s0 + u * l * k], D, 0.75, taper=(0.25, 0.45), wob=0.12)
    lo_ = [L[i] for i in ((133, 145, 33) if sg < 0 else (362, 374, 263))]; line([(lo_[0][0] + sg * 1.5 * k, lo_[0][1] - 6.0 * k), (lo_[1][0], lo_[1][1] - 9.0 * k), (lo_[2][0] - sg * 1.0 * k, lo_[2][1] - 6.5 * k)], 0.32, 1.10, taper=(0.3, 0.35), wob=0.15)
# the folds from nose to mouth: the cheek stands over the lip: a step, steepest at the crease, dying out 13 mm into the cheek
for sg, al, mc in ((-1, L[129], L[61]), (1, L[358], L[291])):
    c, u = curve([(al[0] + sg * 1.6 * k, al[1] + 7.0 * k), (al[0] + sg * 4.6 * k, al[1] - 0.5 * k), (al[0] * 0.35 + mc[0] * 0.65 + sg * 9.0 * k, al[1] * 0.55 + mc[1] * 0.45), (mc[0] + sg * 9.6 * k, mc[1] + 4.0 * k), (mc[0] + sg * 9.0 * k, mc[1] - 6.5 * k)]); d, j = dist(c); tg = np.gradient(c, axis=0); tg /= np.linalg.norm(tg, axis=1, keepdims=True); rel = np.stack([X - c[j, 0], Y - c[j, 1]], -1); side = (rel[..., 0] * tg[j, 1] - rel[..., 1] * tg[j, 0]) * (-sg); s = np.where(side > 0, d, -d)
    t = np.clip(u / 0.30, 0, 1) * np.clip((1 - u) / 0.50, 0, 1); t = soft(c, t * t * (3 - 2 * t), 3.5)[0]; st = 1.9 * k; H += depth * t * (1.30 * (0.5 + 0.5 * np.tanh((s - 0.4 * k) / st)) * np.exp(-np.maximum(s, 0) / (9.5 * k)) * np.clip(1 - (d / (25 * k)) ** 2, 0, 1) ** 2 - 0.72 * np.exp(-((s + 0.3 * k) ** 2) / (2 * (1.75 * k) ** 2)))
# the crease under the lower lip, and the chin's own dimpling when it is pushed up (the skin of a chin goes like an orange's)
c18 = L[18]; line([(c18[0] - 13 * k, c18[1] + 1.2 * k), (c18[0], c18[1] - 0.4 * k), (c18[0] + 13 * k, c18[1] + 1.2 * k)], 0.62, 2.5, taper=(0.5, 0.5), wob=0.1, vary=0.05)
c199 = L[199]; P = []
while len(P) < 20:
    q = c199 + rng.normal(0, 1, 2) * np.array([7.5, 4.6]) * k
    if all(np.hypot(*(q - p)) > 3.4 * k for p in P): P.append(q)
for q in P: r = rng.uniform(1.15, 1.7) * k; d2 = (X - q[0]) ** 2 + ((Y - q[1]) / 0.85) ** 2; H += depth * rng.uniform(0.14, 0.24) * (-np.exp(-d2 / (2 * r * r)) + 0.35 * np.exp(-(np.sqrt(d2) - 2.4 * r) ** 2 / (2 * r * r)))
mx, my = (x1 - x0) / N, (y1 - y0) / N; gyy, gxx = np.gradient(H); sx, sy = gxx / mx, -gyy / my; dp = 1 - np.exp(-np.clip(-H - 0.03, 0, None) * 2.0)
fade = np.minimum.reduce([X - x0, x1 - X, Y - y0, y1 - Y]) / (4 * k); fade = np.clip(fade, 0, 1); q8 = lambda v: np.clip(np.round(v / SL * 127 * fade), -127, 127) + 128
img = np.clip(np.stack([q8(sx), q8(sy), np.round(dp * fade * 255)], -1), 0, 255).astype(np.uint8); b = io.BytesIO(); Image.fromarray(img, 'RGB').save(b, 'WEBP', lossless=True, quality=100, method=6)
if len(b.getvalue()) > 50000: b = io.BytesIO(); Image.fromarray(img, 'RGB').save(b, 'WEBP', quality=93, method=6)
open(OUT, 'wb').write(b.getvalue())
# the numbers: the file's own place p (its feet at -1, its own units: metres / scale - 1 up) to the sheet's (u, v) = (at[0] p.x + at[1] p.y + at[2], at[3] p.x + at[4] p.y + at[5])
S = SC * 1000; w_, h_ = x1 - x0, y1 - y0; ox, oy = o; cx = (-(ox * ex[0] + (oy - SC) * ex[1]) * 1000 - x0) / w_; cy = (y1 + (ox * ey[0] + (oy - SC) * ey[1]) * 1000) / h_; at = [S * ex[0] / w_, S * ex[1] / w_, cx, -S * ey[0] / h_, -S * ey[1] / h_, cy]
r1 = lambda v: [round(float(q), 1) for q in v]; E = []
for c, rx, ry, sh, bl_ in ((L[151] + [0, 2 * k], 24, 13, 0.75, 0.10), (L[9], 9, 9, 0.35, 0.16), (L[6], 5, 11, 0.85, 0.10), (L[4] + [0, 2 * k], 8.5, 7.5, 1.0, 0.85), (L[50] + [2 * k, 1 * k], 13, 8, 0.45, 0.0), (L[280] - [2 * k, -1 * k], 13, 8, 0.45, 0.0), (L[205] + [0, 6 * k], 15, 12, 0.10, 0.5), (L[425] + [0, 6 * k], 15, 12, 0.10, 0.5), (L[0] + [0, 5 * k], 10, 4, 0.30, 0.15), (L[199], 9, 6, 0.40, 0.10), (L[27] + [0, 2 * k], 11, 4, 0.35, 0.0), (L[257] + [0, 2 * k], 11, 4, 0.35, 0.0)): E.append(r1(c) + [round(rx * k, 1), round(ry * k, 1), sh, bl_])
lips = [r1(L[i]) for i in (61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146)]
brows = [r1(L[i]) for i in (70, 63, 105, 66, 107, 336, 296, 334, 293, 300)]
print(json.dumps(dict(at=[round(float(v), 5) for v in at], mm=[round(w_, 2), round(h_, 2)], x0=round(x0, 2), y1=round(y1, 2), k=round(k, 4), ex=[round(float(ex[0]), 5), round(float(ex[1]), 5)], y=r1([yb, (L[129][1] + L[358][1]) / 2, L[13][1]]), e=E, lips=lips, brows=brows), separators=(',', ':')))
print('sheet', len(b.getvalue()), 'bytes; steepest lean', round(float(np.hypot(sx, sy).max()), 2), 'of', SL, '; clipped', int((np.hypot(sx, sy) > SL).sum()), 'places', file=sys.stderr)
if a.get('view'): Image.fromarray(img).save(a['view'])
