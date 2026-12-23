# tools/face/facefix.py · SMALL FAULTS IN A GENERATED FACE'S PAINT, EACH MENDED BY MEASURE (23 Dec 2026, build 168; the finale's pictures read full size on a phone, R127, R160).
#   Nothing is invented: what is painted is worked out from the body's own shape and its own paint, in linear light, and laid back texel by texel by where each texel is on the
#   body, so a paint seam changes nothing. Four things, each asked for by name:
#     nostrils    "a pale drop at his nostril": the generator made his right nostril a notch 3 mm deep with a flat back wall painted as skin, a ball of flesh standing lit where a dark hollow
#                 should be, and a pale streak in the left one. A nostril is dark because it is ENCLOSED, so that is what is measured: for each place under the nose the share of the
#                 light from its own side that gets out of it (40 rays over the half sphere, the skin's own triangles in the way within 14 mm). Two ovals come out, his two nostrils, soft at
#                 their edges; what is open to less than half is painted as dark as the darkest paint already in them, what is open to four fifths not at all.
#     under[=k]   "a dark smudge under her eyes": the skin 3 to 15 mm under her lower lids was painted at 0.62 of her cheek's light (a real under-eye is about 0.8). The same way as delight.py
#                 (every thin dark thing closed over, so lashes, pores and lines keep their contrast; only the wide shade is lifted), under the lid's line alone, toward `k` (0.80) of the cheek.
#     corners     two dark flecks past each outer corner (what lidpaint.py left of the painted outer lashes): any dark thing under 2.6 mm wide out there closed over with the skin beside it.
#     collar      "the jagged edge where his neck meets the T-shirt": the shape has a clean collar standing out from the neck; the PAINT's border missed it by up to a millimetre, in
#                 saw teeth. Round the neck's axis the collar's edge is read from the shape (where the distance from the axis steps out), smoothed; every texel of the neck above it is skin
#                 (drawn from the skin above), every texel of the collar is cloth (drawn from the cloth below), with a soft shade on the skin where the cloth lies on it.
#   facefix.py <mesh.npz> <lm3d.npy> <sheet in.png> <sheet out.png> <scale> <what,what=k,...> [pictures' prefix]
import sys, numpy as np, cv2
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates, distance_transform_edt
D = np.load(sys.argv[1], allow_pickle=True); LM = np.load(sys.argv[2]); tex = cv2.imread(sys.argv[3]).astype(np.float32); SC = float(sys.argv[5]); WHAT = dict((w.split('=') + [None])[:2] for w in sys.argv[6].split(',')); dbg = sys.argv[7] if len(sys.argv) > 7 else None
P = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); ix = D['ix']; uv = D['uv'].astype(float); nor = D['nor'].astype(float); H, W = tex.shape[:2]
lin = lambda a: np.where(a > 0.04045, ((np.maximum(a, 0) + 0.055) / 1.055) ** 2.4, a / 12.92); srgb = lambda a: np.where(a > 0.0031308, 1.055 * np.maximum(a, 0) ** (1 / 2.4) - 0.055, a * 12.92)
smo = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); LUM = np.array([0.0722, 0.7152, 0.2126])      # (cv2's order: blue, green, red)
out = lin(tex / 255); touched = np.zeros((H, W), bool)
def bary(q, lo_, hi, r=1e-3):                          # a triangle's own coordinates over a box of pixels' middles (as delight.py)
    gx, gy = np.meshgrid(np.arange(lo_[0], hi[0]) + 0.5, np.arange(lo_[1], hi[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
    if abs(d) < 1e-9: return None
    u = ((gx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (gy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (gy - q[0, 1]) - (gx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; rr = r if r < 1 else r / max(abs(d) ** 0.5, 1)
    return u, v, (u >= -rr) & (v >= -rr) & (u + v <= 1 + rr)
def texels(T):                                         # every texel these triangles paint: its row and column and its place on the body (a texel two triangles touch goes to the one it lies in)
    ys, xs, ps, ins = [], [], [], []
    for t in T:
        p = P[ix[t]]; q = uv[ix[t]] * [W, H]; lo_ = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); hi = np.minimum(np.ceil(q.max(0) + 1).astype(int) + 1, [W, H])
        if (hi <= lo_).any() or (hi - lo_).max() > 400: continue
        b = bary(q, lo_, hi, 1.2)
        if b is None: continue
        u, v, k = b; yy, xx = np.nonzero(k)
        if not len(yy): continue
        uu, vv = u[k], v[k]; ys.append(yy + lo_[1]); xs.append(xx + lo_[0]); ps.append(p[0] + uu[:, None] * (p[1] - p[0]) + vv[:, None] * (p[2] - p[0])); ins.append((uu >= 0) & (vv >= 0) & (uu + vv <= 1))
    y, x, q, s = np.concatenate(ys), np.concatenate(xs), np.concatenate(ps), np.concatenate(ins); o = np.argsort(~s, kind='stable'); y, x, q = y[o], x[o], q[o]; _, i = np.unique(y.astype(np.int64) * W + x, return_index=True); return y[i], x[i], q[i]
def lay(y, x, c): out[y, x] = c; touched[y, x] = True
def flat(T, X0, X1, Y0, Y1, PX):                       # the paint straight on: each pixel the paint of the foremost skin (linear light), and which pixels are seen
    nw, nh = int(round((X1 - X0) / PX)), int(round((Y1 - Y0) / PX)); img = np.zeros((nh, nw, 3), np.float32); zb = np.full((nh, nw), -9.0); src = lin(tex / 255).astype(np.float32)
    for t in T:
        p = P[ix[t]]; q = np.stack([(p[:, 0] - X0) / PX, (Y1 - p[:, 1]) / PX], 1); lo_ = np.maximum(np.floor(q.min(0)).astype(int), 0); hi = np.minimum(np.ceil(q.max(0)).astype(int) + 1, [nw, nh])
        if (hi <= lo_).any(): continue
        b = bary(q, lo_, hi)
        if b is None: continue
        u, v, k = b
        if not k.any(): continue
        z = p[0, 2] + u * (p[1, 2] - p[0, 2]) + v * (p[2, 2] - p[0, 2]); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0])); k &= z > zb[sl]; tu = uv[ix[t]]; su = tu[0] + u[..., None] * (tu[1] - tu[0]) + v[..., None] * (tu[2] - tu[0])
        s = cv2.remap(src, (su[..., 0] * W - 0.5).astype(np.float32), (su[..., 1] * H - 0.5).astype(np.float32), cv2.INTER_LINEAR); zb[sl] = np.where(k, z, zb[sl]); img[sl] = np.where(k[..., None], s, img[sl])
    seen = zb > -8
    if not seen.all():                                 # (a hairline between two triangles: the paint beside it)
        ii = distance_transform_edt(~seen, return_distances=False, return_indices=True); img = img[tuple(ii)]; zb = zb[tuple(ii)]
    return img, zb
tri = P[ix]
# ------------------------------------------------------------------------------------------------ the nostrils
if 'nostrils' in WHAT:
    c0 = LM[2]; q = (tri - c0) * 1000; near = (np.abs(q[:, :, 0]).min(1) < 19) & (np.abs(q[:, :, 1] - 4).min(1) < 13) & (q[:, :, 2].max(1) > -14); T = np.where(near)[0]; V = q[near].astype(np.float32); vn = nor[ix[near]].mean(1)
    fn = np.cross(V[:, 1] - V[:, 0], V[:, 2] - V[:, 0]); fn /= np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-9); fn *= np.where((fn * vn).sum(1) < 0, -1, 1)[:, None]
    S, N = [], []                                      # places on the skin, no two further apart than about eight tenths of a millimetre
    for k in range(len(V)):
        n = int(np.clip(np.ceil(np.linalg.norm(V[k] - np.roll(V[k], 1, 0), axis=1).max() / 0.8), 1, 10)); g = [(i + 1 / 3, j + 1 / 3) for i in range(n) for j in range(n - i)]; b = np.array([(i / n, j / n) for i, j in g]); S.append(V[k, 0] + b[:, :1] * (V[k, 1] - V[k, 0]) + b[:, 1:] * (V[k, 2] - V[k, 0])); N.append(np.repeat(fn[k][None], len(b), 0))
    S = np.concatenate(S).astype(np.float32); N = np.concatenate(N).astype(np.float32); m = (np.abs(S[:, 0]) < 16) & (S[:, 1] > -3.5) & (S[:, 1] < 12) & (S[:, 2] > -9) & (S[:, 2] < 8); S, N = S[m], N[m]; print('nostrils:', len(V), 'triangles near,', len(S), 'places read')
    n = 40; i = np.arange(n) + 0.5; r = np.sqrt(i / n); th = np.pi * (1 + 5 ** 0.5) * i; R = np.stack([r * np.cos(th), r * np.sin(th), np.sqrt(1 - i / n)], 1).astype(np.float32); a = np.where((np.abs(N[:, 1]) < 0.9)[:, None], np.array([0, 1, 0], np.float32), np.array([1, 0, 0], np.float32)); tt = np.cross(a, N); tt /= np.linalg.norm(tt, axis=1, keepdims=True); bb = np.cross(N, tt)
    e1, e2 = V[:, 1] - V[:, 0], V[:, 2] - V[:, 0]; hit = np.zeros((len(S), n), bool); O = S + N * 0.05
    for j in range(n):                                 # one ray of every place at a time, against every triangle near
        d = tt * R[j, 0] + bb * R[j, 1] + N * R[j, 2]
        for k in range(0, len(S), 256):
            dd, oo = d[k:k + 256, None], O[k:k + 256, None]; pv = np.cross(dd, e2[None]); det = (e1[None] * pv).sum(2); inv = 1 / np.where(np.abs(det) < 1e-12, 1e30, det); sv = oo - V[None, :, 0]; u = (sv * pv).sum(2) * inv; qv = np.cross(sv, e1[None]); v = (dd * qv).sum(2) * inv; w = (e2[None] * qv).sum(2) * inv
            hit[k:k + 256, j] = ((u >= 0) & (v >= 0) & (u + v <= 1) & (w > 1e-3) & (w < 14)).any(1)
    op = 1 - hit.mean(1); y, x, p = texels(T); pp = (p - c0) * 1000; dk, ik = cKDTree(S).query(pp, k=14); w = np.exp(-(dk / 0.7) ** 2) + 1e-9; o = (op[ik] * w).sum(1) / w.sum(1)
    box = (np.abs(pp[:, 0]) < 15) & (pp[:, 1] > -2.5) & (pp[:, 1] < 11) & (pp[:, 2] > -8.5) & (pp[:, 2] < 6.5) & (np.abs(pp[:, 0]) > 1.6); k = np.where(box, 1 - smo(0.50, 0.80, o), 0.0); base = out[y, x]; L = base @ LUM; deep = k > 0.75
    dark = base[deep & (L <= np.percentile(L[deep], 12))].mean(0) * min(1.0, 0.016 / max(float(base[deep & (L <= np.percentile(L[deep], 12))].mean(0) @ LUM), 1e-6)); ch = k > 0.02; lay(y[ch], x[ch], base[ch] * (1 - 0.97 * k[ch, None]) + dark * 0.97 * k[ch, None])
    for nm, s in (('right', pp[:, 0] < 0), ('left', pp[:, 0] > 0)):
        g = s & (k > 0.5); print('nostrils: his', nm, 'one: enclosed over', '%.1f by %.1f mm' % (np.ptp(pp[g, 0]), np.ptp(pp[g, 1])), 'about', pp[g].mean(0).round(1), '; its paint as light', round(float(L[g].mean()), 3), 'before,', round(float((out[y[g], x[g]] @ LUM).mean()), 3), 'after; most enclosed', round(float(o[g].min()), 2))
    print('   painted toward', (srgb(dark[::-1]) * 255).round().astype(int), 'over', int(ch.sum()), 'texels')
# ------------------------------------------------------------------------------------------------ under the eyes, and past their outer corners
if 'under' in WHAT or 'corners' in WHAT:
    EY = [([33, 246, 161, 160, 159, 158, 157, 173, 133], [33, 7, 163, 144, 145, 153, 154, 155, 133], 33, 133), ([362, 398, 384, 385, 386, 387, 388, 466, 263], [362, 382, 381, 380, 374, 373, 390, 249, 263], 263, 362)]; PX = 0.0002
    ce = np.array([[(LM[a][0] + LM[b][0]) / 2, LM[up + lo][:, 1].mean()] for up, lo, a, b in EY]); mx, cy = ce[:, 0].mean(), ce[:, 1].mean(); ex = abs(ce[0, 0] - ce[1, 0]) / 2; X0, X1, Y0, Y1 = mx - ex - 0.055, mx + ex + 0.055, cy - 0.055, cy + 0.045; zf = min(LM[up + lo][:, 2].min() for up, lo, _, _ in EY) - 0.035
    T = np.where((tri[:, :, 0].max(1) > X0) & (tri[:, :, 0].min(1) < X1) & (tri[:, :, 1].max(1) > Y0) & (tri[:, :, 1].min(1) < Y1) & (tri[:, :, 2].min(1) > zf))[0]; img, zb = flat(T, X0, X1, Y0, Y1, PX); nh, nw = zb.shape; L = img @ LUM
    gx = X0 + (np.arange(nw) + 0.5) * PX; gy = Y1 - (np.arange(nh) + 0.5) * PX; GX, GY = np.meshgrid(gx, gy); px = lambda xm, ym: (int((mx + xm - X0) / PX), int((Y1 - (cy + ym)) / PX)); med = lambda xm, ym, r=0.005: float(np.median(L[px(xm, ym)[1] - int(r / PX):px(xm, ym)[1] + int(r / PX), px(xm, ym)[0] - int(r / PX):px(xm, ym)[0] + int(r / PX)]))
    ref = float(np.median([med(s * ex, -0.028) for s in (-1, 1)] + [med(s * (ex + 0.006), -0.034) for s in (-1, 1)])); y, x, p = texels(T); fr = p[:, 2] > map_coordinates(zb, [(Y1 - p[:, 1]) / PX - 0.5, (p[:, 0] - X0) / PX - 0.5], order=0, mode='nearest') - 0.0035; y, x, p = y[fr], x[fr], p[fr]
    at = lambda F: np.stack([map_coordinates(q_.astype(float), [(Y1 - p[:, 1]) / PX - 0.5, (p[:, 0] - X0) / PX - 0.5], order=1, mode='nearest') for q_ in (np.moveaxis(F, 2, 0) if F.ndim == 3 else [F])], 1)
    lower = np.full((nh, nw), -9.0); half = np.zeros((nh, nw))
    for up, lo, a, b in EY:                            # the lower lid's own line, carried level past both corners; and how far along the eye a place is
        q = LM[lo][np.argsort(LM[lo][:, 0])]; mine = (GX < mx) == (q[:, 0].mean() < mx); lower = np.where(mine, np.interp(GX, q[:, 0], q[:, 1]), lower); cx = (q[0, 0] + q[-1, 0]) / 2; hw = (q[-1, 0] - q[0, 0]) / 2; half = np.where(mine, np.abs(GX - cx) / hw, half)
    if 'corners' in WHAT:                              # (first: what the wide shade is read from should not hold them)
        hi_ = smo(0.0025, 0.0040, GY - lower); zone = (smo(1.02, 1.14, half) * (1 - hi_) + smo(0.93, 1.00, half) * hi_) * (1 - smo(1.75, 1.95, half)) * (1 - smo(0.0060, 0.0085, np.abs(GY - lower - 0.001))) * (1 - smo(1.45, 1.6, np.where(np.abs(GX - mx) < ex, 9.0, half)))
        kr = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(0.0026 / PX) | 1,) * 2); cl = np.stack([cv2.GaussianBlur(cv2.morphologyEx(img[..., c].astype(np.float32), cv2.MORPH_CLOSE, kr), (0, 0), 0.0005 / PX) for c in range(3)], 2); lack = np.clip(1 - L / np.maximum(cl @ LUM, 1e-4), 0, 1); kz = cv2.GaussianBlur((zone * smo(0.05, 0.14, lack)).astype(np.float32), (0, 0), 0.00035 / PX)
        k = np.clip(at(kz)[:, 0] * 1.25, 0, 1); tgt = at(cl); ch = k > 0.02; lay(y[ch], x[ch], out[y[ch], x[ch]] * (1 - k[ch, None]) + tgt[ch] * k[ch, None]); img = img * (1 - np.clip(kz[..., None] * 1.25, 0, 1)) + cl * np.clip(kz[..., None] * 1.25, 0, 1); L = img @ LUM; print('corners: dark flecks past the outer corners closed over,', int(ch.sum()), 'texels; the darkest was', round(float(lack[zone > 0.5].max()), 2), 'of its skin\'s light short')
    if 'under' in WHAT:
        TG = float(WHAT['under'] or 0.80); env = cv2.morphologyEx(L.astype(np.float32), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(0.007 / PX) | 1, int(0.006 / PX) | 1))); env = cv2.GaussianBlur(env, (0, 0), 0.0022 / PX) / ref; h = lower - GY
        w = smo(0.0006, 0.0034, h) * (1 - smo(0.014, 0.022, h)) * (1 - smo(1.35, 1.85, half)); G = 1 + w * (np.clip(TG / np.maximum(env, 0.05), 1, 1.6) - 1); G = cv2.GaussianBlur(G.astype(np.float32), (0, 0), 0.0008 / PX); g = at(G)[:, 0]; ch = np.abs(g - 1) > 0.004; was = L / ref
        lay(y[ch], x[ch], out[y[ch], x[ch]] * g[ch, None]); rows = [(0.004, 'the lid\'s foot'), (0.007, '7 mm under'), (0.010, '10 mm under'), (0.014, '14 mm under')]
        for d, nm in rows: s_ = (np.abs(h - d) < 0.001) & (half < 0.7); print('under: %-15s %.2f of the cheek\'s light before, %.2f after' % (nm, np.median(was[s_]), np.median((was * G)[s_])))
        print('   lifted at most', round(float(G.max()), 2), 'over', int(ch.sum()), 'texels')
        if dbg: cv2.imwrite(dbg + '-under-before.png', np.clip(srgb(flat(T, X0, X1, Y0, Y1, PX)[0]) * 255, 0, 255).astype(np.uint8)); cv2.imwrite(dbg + '-under-after.png', np.clip(srgb(img * G[..., None]) * 255, 0, 255).astype(np.uint8))
# ------------------------------------------------------------------------------------------------ the neck and the collar
if 'collar' in WHAT:
    chin = LM[152]; ax, zc = chin[0], chin[2] - 0.115; TH = np.degrees(np.arctan2(P[:, 0] - ax, P[:, 2] - zc)); RR = np.hypot(P[:, 0] - ax, P[:, 2] - zc); y0, y1 = chin[1] - 0.125, chin[1] - 0.020
    t3 = TH[ix]; T = np.where((tri[:, :, 1].min(1) < y1) & (tri[:, :, 1].max(1) > y0) & (np.abs(t3).max(1) < 62) & (np.ptp(t3, axis=1) < 30) & (np.abs(tri[:, :, 0] - ax).max(1) < 0.10))[0]; y, x, p = texels(T); th = np.degrees(np.arctan2(p[:, 0] - ax, p[:, 2] - zc)); r = np.hypot(p[:, 0] - ax, p[:, 2] - zc); c = out[y, x]; s = srgb(c)
    skin = (s.max(1) > 0.42) & (s[:, 2] > s[:, 0] * 1.12); cloth = s.max(1) < 0.20                    # (cv2's order: red is the last)
    st = np.arange(-60, 60.01, 0.5); ed, rn, rc = [np.full(len(st), np.nan) for _ in range(3)]
    for i, a in enumerate(st):                         # each half degree: going down the neck, the first height where cloth stands out from it
        m = np.abs(th - a) < 0.5; yy, rr = p[m, 1], r[m]; o = np.argsort(-yy); yy, rr, sk, cl_ = yy[o], rr[o], skin[m][o], cloth[m][o]
        if sk.sum() < 40 or cl_.sum() < 40: continue
        best = None
        for h in np.arange(yy[sk].max(), yy.min() + 0.004, -0.00025):
            up = (yy > h + 0.0004) & (yy < h + 0.0030); dn = (yy < h - 0.0002) & (yy > h - 0.0022)
            if up.sum() < 6 or dn.sum() < 6 or sk[up].mean() < 0.55: continue
            jump = np.percentile(rr[dn], 85) - np.percentile(rr[up], 80); near_ = cl_[dn & (rr > np.percentile(rr[dn], 60))].mean() if dn.any() else 0
            if near_ > 0.45 and jump > 0.0006: best = (h, np.percentile(rr[up], 80), np.percentile(rr[dn], 85)); break
        if best: ed[i], rn[i], rc[i] = best
    ok = ~np.isnan(ed); a0, a1 = st[ok].min(), st[ok].max(); fill = lambda v: np.interp(st, st[ok], v[ok]); med = lambda v, n: np.array([np.median(v[max(0, i - n):i + n + 1]) for i in range(len(v))]); g_ = np.exp(-0.5 * (np.arange(-8, 9) / 3.0) ** 2); g_ /= g_.sum(); ease = lambda v: np.convolve(np.pad(med(fill(v), 4), 8, mode='edge'), g_, 'valid'); E, Rn, Rc = ease(ed), ease(rn), ease(rc)
    print('collar: its edge found from', a0, 'to', a1, 'degrees round the neck (', int(ok.sum()), 'of', len(st), 'places ), it stands', round(float(np.median((rc - rn)[ok])) * 1000, 1), 'mm out; the shape\'s edge smoothed by', round(float(np.abs(fill(ed) - E)[ok].max()) * 1000, 2), 'mm at the most')
    e, n_, c_ = (np.interp(th, st, v) for v in (E, Rn, Rc)); hy = p[:, 1] - e; inn = smo(a0 - 0.5, a0 + 2.0, th) * (1 - smo(a1 - 2.0, a1 + 0.5, th)); collar = r > n_ + np.clip(0.35 * (c_ - n_), 0.0003, 0.0010)
    # the skin's own colour just above, and the cloth's just below, each from what is truly it, smoothed along the neck
    def tone(sel, wd):
        q = np.stack([th[sel] / 6.0, p[sel, 1] / wd], 1); kd = cKDTree(q); return lambda m: (lambda d, i: (c[sel][i] * (np.exp(-d ** 2) + 1e-9)[..., None]).sum(1) / (np.exp(-d ** 2) + 1e-9).sum(1)[:, None])(*kd.query(np.stack([th[m] / 6.0, p[m, 1] / wd], 1), k=60))
    sk_ = tone(skin & (hy > 0.0024) & (hy < 0.012), 0.006); cl_ = tone(cloth & (hy < -0.0015) & (hy > -0.014), 0.006); isneck = ~collar & (hy > -0.0040) & (hy < 0.0036); iscl = collar & (hy < 0.0008) & (hy > -0.0052); bad_n = isneck & (inn > 0); bad_c = iscl & (inn > 0)
    wrong0 = int((bad_n & ~skin & (hy > 0.0002)).sum()); wrong1 = int((bad_c & skin).sum())
    if bad_n.any():                                    # the neck: every texel from the edge to 2.4 mm over it takes the skin's own tone with its own fine grain; laid in over the next millimetre; a little shade where the cloth lies on it
        t_ = sk_(bad_n); own = c[bad_n]; gr = np.where(skin[bad_n][:, None], np.clip((own @ LUM) / np.maximum(t_ @ LUM, 1e-4), 0.93, 1.07)[:, None], 1.0); k = (1 - smo(0.0024, 0.0036, hy[bad_n])) * inn[bad_n]; sh = 1 - 0.22 * (1 - smo(0.0, 0.0026, hy[bad_n])); lay(y[bad_n], x[bad_n], own * (1 - k[:, None]) + t_ * gr * sh[:, None] * k[:, None])
    if bad_c.any():                                    # the collar: whatever is not cloth on it is cloth (pale flecks too)
        t_ = cl_(bad_c); own = c[bad_c]; pale = smo(1.5, 2.6, (own @ LUM) / np.maximum(t_ @ LUM, 1e-5)); k = np.maximum(pale, 1 - smo(-0.0012, -0.0004, -hy[bad_c] - 0.0) * 0) * (1 - smo(0.0040, 0.0052, -hy[bad_c])) * inn[bad_c]; k = np.where(pale > 0.01, k, 0); lay(y[bad_c], x[bad_c], own * (1 - k[:, None]) + t_ * k[:, None])
    print('   cloth painted on the neck:', wrong0, 'texels, skin on the collar:', wrong1, '; laid again', int(bad_n.sum() + bad_c.sum()))
# ------------------------------------------------------------------------------------------------ back on the sheet, with the fill between the charts beside what changed (a sheet drawn smaller mixes both)
cover = np.zeros((H, W), np.uint8)
for q in (uv[ix] * [W, H]).round().astype(np.int32): cv2.fillConvexPoly(cover, q, 1)
have = touched.copy(); free = (cover == 0) & ~touched
for _ in range(6):
    new = free & ~have & (cv2.dilate(have.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0)
    if not new.any(): break
    s = cv2.blur((out * have[..., None]).astype(np.float32), (3, 3)); n = cv2.blur(have.astype(np.float32), (3, 3)); out[new] = (s / np.maximum(n, 1e-6)[..., None])[new]; have |= new
res = tex.copy(); res[have] = np.clip(srgb(out[have]) * 255 + 0.5, 0, 255).astype(np.uint8); cv2.imwrite(sys.argv[4], res.astype(np.uint8)); print('facefix: texels painted', int(touched.sum()), 'of', W * H, '(', sys.argv[4], ')')
