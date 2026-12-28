# browgap.py <full.npz> <lm.npy> <sheet in> <sheet out> <scale> [debug prefix]
# PLAIN SKIN BETWEEN THE TWO BROWS (24 Dec 2026, Chad, R179 of docs/V33.0-E5C5-PLAN.md, of Master Zavier: "I didnt ask for zavier's brows to be connected, i only asked for it to be slightly longer").
#   WHY THEY READ AS ONE: each brow had been drawn 2.5 mm further in at his word (browin.py); the generator's own paint has faint strokes of hair and a grey cast all the way across between them, and since
#   his face frowns (build 173) the two ends come 3 to 6 mm nearer over that paint. MEASURED FIRST, every run: straight on, the darkness summed down each column between the two heads.
#   WHAT IT DOES: each brow keeps its own end and its own soft last hairs (GAPSOFT mm past its head); from there to the other's, over the brows' rows and GAPROW mm above and below, the paint becomes the skin's own:
#   its colour run straight down from the clean forehead above to the clean root of the nose below (each column between its own two ends, smoothed sideways), its fine grain the grain of the forehead just above.
#   Nothing of the brows, the lids or the forehead is touched outside that; no point moves.  Works on any body's sheet with its own points (the far body too).
#   env: GAPSOFT mm (2.2: how far past a head its last hairs run) GAPMORE mm (1.0: how much further in the whole end of a brow stands) GAPCAST mm (6: over how much its grey cast leaves) GAPROW mm (3.5) GAPMEASURE=1 (measure and stop)
import sys, os, numpy as np, cv2
from scipy import ndimage as ndi
SOFT, ROW = float(os.environ.get('GAPSOFT', '2.2')) / 1000, float(os.environ.get('GAPROW', '3.5')) / 1000; ONLY = bool(os.environ.get('GAPMEASURE')); dbg = sys.argv[6] if len(sys.argv) > 6 else None
D = np.load(sys.argv[1], allow_pickle=True); LM = np.load(sys.argv[2]); tex = cv2.imread(sys.argv[3]).astype(np.float32); SC = float(sys.argv[5])
P = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); ix = D['ix']; uv = D['uv'].astype(float); H, W = tex.shape[:2]; PX = 0.00006; mm = lambda v: round(float(v) * 1000, 2); smo = lambda u: (lambda c: c * c * (3 - 2 * c))(np.clip(u, 0, 1))
UP, LO = [[70, 63, 105, 66, 107], [300, 293, 334, 296, 336]], [[46, 53, 52, 65, 55], [276, 283, 282, 295, 285]]; XM = float(LM[[133, 362], 0].mean())
hx = [float(LM[[UP[e][-1], LO[e][-1]], 0].mean()) for e in (0, 1)]; ty = [float(LM[UP[e][-1], 1]) for e in (0, 1)]; by = [float(LM[LO[e][-1], 1]) for e in (0, 1)]
X0, X1 = min(hx) - 0.024, max(hx) + 0.024; Y0, Y1 = min(by) - 0.012, max(ty) + 0.018; nw, nh = int((X1 - X0) / PX), int((Y1 - Y0) / PX)
c = P[ix]; zf = float(LM[[107, 336, 55, 285], 2].min()) - 0.02; T = np.where((c[:, :, 0].max(1) > X0) & (c[:, :, 0].min(1) < X1) & (c[:, :, 1].max(1) > Y0) & (c[:, :, 1].min(1) < Y1) & (c[:, :, 2].min(1) > zf))[0]
img = np.zeros((nh, nw, 3), np.float32); zb = np.full((nh, nw), -9.0)
for t in T:
    p = P[ix[t]]; q = np.stack([(p[:, 0] - X0) / PX, (Y1 - p[:, 1]) / PX], 1); lo_ = np.maximum(np.floor(q.min(0)).astype(int), 0); hi = np.minimum(np.ceil(q.max(0)).astype(int) + 1, [nw, nh])
    if (hi <= lo_).any(): continue
    gx, gy = np.meshgrid(np.arange(lo_[0], hi[0]) + 0.5, np.arange(lo_[1], hi[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
    if abs(d) < 1e-9: continue
    u = ((gx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (gy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (gy - q[0, 1]) - (gx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; k = (u >= -1e-3) & (v >= -1e-3) & (u + v <= 1.001)
    if not k.any(): continue
    z = p[0, 2] + u * (p[1, 2] - p[0, 2]) + v * (p[2, 2] - p[0, 2]); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0])); k &= z > zb[sl]
    tu = uv[ix[t]]; su = tu[0] + u[..., None] * (tu[1] - tu[0]) + v[..., None] * (tu[2] - tu[0]); sm_ = cv2.remap(tex, (su[..., 0] * W - 0.5).astype(np.float32), (su[..., 1] * H - 0.5).astype(np.float32), cv2.INTER_LINEAR)
    zb[sl] = np.where(k, z, zb[sl]); img[sl] = np.where(k[..., None], sm_, img[sl])
seen = zb > -8; gxs = X0 + (np.arange(nw) + 0.5) * PX; gys = Y1 - (np.arange(nh) + 0.5) * PX; GX, GY = np.meshgrid(gxs, gys); px = lambda m_: m_ / 1000 / PX; L_ = lambda a: (0.114 * a[..., 0] + 0.587 * a[..., 1] + 0.299 * a[..., 2]) / 255.0
# the brows' rows between the two heads: from one's own two rows across to the other's
xa, xb = hx; lin = lambda a, b: a + (b - a) * np.clip((gxs - xa) / (xb - xa), 0, 1); top, bot = lin(ty[0], ty[1]) + 0.0045, lin(by[0], by[1]) - 0.0035; band = (GY < top[None]) & (GY > bot[None]) & seen
def dark(a):
    l = L_(a); e = cv2.GaussianBlur(ndi.grey_closing(ndi.median_filter(l, size=int(px(0.5)) | 1), size=(int(px(12)) | 1, int(px(4)) | 1)), (0, 0), px(1.5)); return np.clip(1 - l / np.maximum(e, 1e-4), 0, 1) * seen
def prof(a): return ndi.gaussian_filter1d((dark(a) * band).sum(0) * PX, px(0.6))
p0 = prof(img); body = [float(np.median(p0[(gxs < xa - 0.006) & (gxs > xa - 0.016)])), float(np.median(p0[(gxs > xb + 0.006) & (gxs < xb + 0.016)]))]
def head(pr, e, frac):                                   # where a brow, followed toward the nose, has fallen to a share of its own body
    s = 1 if e == 0 else -1; i = np.where((gxs - (hx[e] - s * 0.010)) * s > 0)[0]; i = i if s > 0 else i[::-1]; b = np.where(pr[i] < frac * body[e])[0]; return float(gxs[i[b[0]]]) if len(b) else float(XM)
def say(tag, a):
    pr = prof(a); h = [head(pr, 0, 0.40), head(pr, 1, 0.40)]; g = (gxs > h[0] + SOFT) & (gxs < h[1] - SOFT); print('%s: the two heads (two fifths of each brow\'s own darkness) stand %.1f mm apart; between them, %.1f mm of the middle, the skin is as dark as %.0f %% of a brow at its darkest and %.0f %% on the whole' % (tag, (h[1] - h[0]) * 1000, g.sum() * PX * 1000, 100 * pr[g].max() / np.mean(body), 100 * pr[g].mean() / np.mean(body))); return h, pr
h, _ = say('as it is', img)
if ONLY: sys.exit(0)
past = lambda e: (gxs - h[0]) if e == 0 else (h[1] - gxs)                  # metres past a head toward the nose
y1, y0 = top + ROW, bot - ROW * smo((np.minimum(past(0), past(1)) + 0.0010) / 0.005)      # the clean skin above and below, column by column (under a brow itself no lower than the brow: the lid's own shade and crease lie there)
# each column's colour run down from the forehead over it to the root of the nose under it; both ends the middle value of 3 mm of skin, hairs left out, smoothed 4 mm sideways
def end(yc, up):
    w = (GY > yc[None]) & (GY < yc[None] + 0.003) if up else (GY < yc[None]) & (GY > yc[None] - 0.0015 - 0.0015 * smo((np.minimum(past(0), past(1)) + 0.001) / 0.005)[None]); a = np.where((w & seen)[..., None], img, np.nan); e = np.nanpercentile(a, 60, axis=0); return np.stack([ndi.gaussian_filter1d(np.nan_to_num(e[:, k], nan=float(np.nanmedian(e[:, k]))), px(4.0)) for k in range(3)], 1)
A, B = end(y1, True), end(y0, False); s_ = np.clip((y1[None] - GY) / (y1 - y0)[None], 0, 1)[..., None]; base = A[None] * (1 - s_) + B[None] * s_
# its grain: the forehead's own, from just above, mirrored down over the gap (strokes of hair left out: nothing darker than the grain's own spread)
low = cv2.GaussianBlur(img, (0, 0), px(1.2)); fine = img - low; jt = (GY > y1[None]) & (GY < Y1 - 0.001) & (GX > XM - 0.010) & (GX < XM + 0.010) & seen; sd = float(np.std(L_(fine)[jt])) * 255; row1 = int(np.clip((Y1 - float(np.interp(XM, gxs, y1))) / PX, 4, nh - 1))
src = np.abs((np.arange(nh) - row1)) % (2 * row1); src = np.where(src >= row1, 2 * row1 - 1 - src, src); grain = fine[np.clip(row1 - 1 - src, 0, nh - 1)]; lg = L_(grain) * 255; grain = grain * np.clip(1.6 * sd / np.maximum(np.abs(lg), 1e-3), 0, 1)[..., None]
# A BROW ENDS IN HAIRS, NEVER AT AN EDGE (the first cut stopped each at a straight upright line, like a cut-out: seen in its picture). What the brow lays on the skin is taken apart: its grey cast (wide, soft) and its strokes
# (fine). The cast leaves first, over CAST mm up to the head; the strokes run on and leave one by one, each row of hair at a place of its own, the last GAPSOFT past the head.
CAST, FAN = float(os.environ.get('GAPCAST', '6.0')) / 1000, float(os.environ.get('GAPFAN', '3.6')) / 1000; MORE = float(os.environ.get('GAPMORE', '1.0')) / 1000; rng = np.random.RandomState(7)
ratio = np.clip(img, 1, None) / np.clip(base, 1, None); wide = np.stack([cv2.GaussianBlur(ratio[..., k], (0, 0), px(1.1)) for k in range(3)], 2); strokes = np.clip(ratio / np.maximum(wide, 1e-3), 0.3, 1.25)
jit = [ndi.gaussian_filter1d(rng.randn(nh + 40), px(0.16))[20:20 + nh] for _ in (0, 1)]; jit = [np.clip(j / max(np.std(j), 1e-9), -1.6, 1.6) * 0.0011 for j in jit]
mid_ = [0.5 * (float(np.interp(h[e], gxs, top)) + float(np.interp(h[e], gxs, bot))) for e in (0, 1)]; tall = 0.0042                     # a brow's head is rounded: its middle rows reach furthest
round_ = [np.clip(((gys - mid_[e]) / tall) ** 2, 0, 1.6) * 0.0030 for e in (0, 1)]
cast = [1 - smo((past(e)[None] + round_[e][:, None] + CAST - 0.0040 - MORE) / CAST) for e in (0, 1)]; hair = [1 - smo((past(e)[None] + round_[e][:, None] + jit[e][:, None] + FAN - SOFT - 0.0012 - MORE) / FAN) for e in (0, 1)]
side = GX < 0.5 * (h[0] + h[1]); kc, kh = np.where(side, cast[0], cast[1])[..., None], np.where(side, hair[0], hair[1])[..., None]
new = np.clip(base * np.maximum(wide, 0.2) ** kc * strokes ** kh + grain * (1 - kh), 0, 255)
wy = smo((GY - (y0 - 0.0005 - 0.0015 * smo((np.minimum(past(0), past(1)) + 0.001) / 0.005))[None]) / 0.004) * smo(((y1 + 0.002)[None] - GY) / 0.004); wx = smo((past(0) + CAST + 0.004) / 0.004) * smo((past(1) + CAST + 0.004) / 0.004); w = (wx[None] * wy * seen)[..., None]; out = img * (1 - w) + new * w; say('made', out)
if dbg: z3 = lambda a: cv2.resize(np.clip(a, 0, 255).astype(np.uint8), None, fx=1.6, fy=1.6, interpolation=cv2.INTER_CUBIC); cv2.imwrite(dbg + 'gap.png', np.vstack([z3(img), z3(out)]))
# back onto the sheet, texel by texel
mod = tex.copy(); touched = np.zeros((H, W), np.float32); w1 = w[..., 0].astype(np.float32); o32 = out.astype(np.float32); z32 = zb.astype(np.float32)
for t in T:
    p = P[ix[t]]; q = uv[ix[t]] * [W, H]; lo_ = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); hi = np.minimum(np.ceil(q.max(0) + 1).astype(int) + 1, [W, H])
    if (hi <= lo_).any() or (hi - lo_).max() > 400: continue
    hxx, hyy = np.meshgrid(np.arange(lo_[0], hi[0]) + 0.5, np.arange(lo_[1], hi[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
    if abs(d) < 1e-9: continue
    u = ((hxx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (hyy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (hyy - q[0, 1]) - (hxx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; r = 1.2 / max(abs(d) ** 0.5, 1); kk = (u >= -r) & (v >= -r) & (u + v <= 1 + r)
    if not kk.any(): continue
    w3 = p[0] + u[..., None] * (p[1] - p[0]) + v[..., None] * (p[2] - p[0]); mx, my = ((w3[..., 0] - X0) / PX - 0.5).astype(np.float32), ((Y1 - w3[..., 1]) / PX - 0.5).astype(np.float32)
    ww = cv2.remap(w1, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0); zz = cv2.remap(z32, mx, my, cv2.INTER_NEAREST, borderMode=cv2.BORDER_CONSTANT, borderValue=-9); kk &= (ww > 1e-3) & (w3[..., 2] > zz - 0.0015)
    if not kk.any(): continue
    col = cv2.remap(o32, mx, my, cv2.INTER_LINEAR); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0])); al = np.where(kk, np.clip(ww * 3, 0, 1), 0); b = al > touched[sl]; mod[sl] = np.where(b[..., None], tex[sl] * (1 - al[..., None]) + col * al[..., None], mod[sl]); touched[sl] = np.where(b, al, touched[sl])
cv2.imwrite(sys.argv[4], np.clip(np.round(mod), 0, 255).astype(np.uint8)); print('   the sheet:', int((touched > 0).sum()), 'texels of', H * W)
