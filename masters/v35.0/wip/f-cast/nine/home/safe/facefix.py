# tools/face/facefix.py · SMALL FAULTS IN A GENERATED FACE'S PAINT, EACH MENDED BY MEASURE (23 Dec 2026, build 168; the finale's pictures read full size on a phone, R127, R160).
#   Nothing is invented: what is painted is worked out from the body's own shape and its own paint, in linear light, and laid back texel by texel by where each texel is on the
#   body, so a paint seam changes nothing. Five things, each asked for by name:
#     nostrils    "a pale drop at his nostril": the generator made his right nostril a notch 3 mm deep with a flat back wall painted as skin, a ball of flesh standing lit where a dark hollow
#                 should be, and a pale streak in the left one. A nostril is dark because it is ENCLOSED, so that is what is measured: for each place under the nose the share of the
#                 light from its own side that gets out of it (40 rays over the half sphere, the skin's own triangles in the way within 14 mm). Two ovals come out, his two nostrils, soft at
#                 their edges; what is open to less than half is painted as dark as the darkest paint already in them, what is open to four fifths not at all.
#     under[=k]   "a dark smudge under her eyes": the skin 3 to 15 mm under her lower lids was painted at 0.62 of her cheek's light (a real under-eye is about 0.8). The same way as delight.py
#                 (every thin dark thing closed over, so lashes, pores and lines keep their contrast; only the wide shade is lifted), under the lid's line alone, toward `k` (0.80) of the cheek.
#     corners     two dark flecks past each outer corner (what lidpaint.py left of the painted outer lashes): any dark thing under 2.6 mm wide out there closed over with the skin beside it.
#     fan[=k]     "a fan of streaks under the front of the eye": the generator painted lower lashes and creases as upright lines on the skin just under the lower lid. From in front they are faint;
#                 from the side the skin there turns in under the lid and they are drawn out down it, a fan. So the skin from the lid's own painted edge to 8 mm under it is read level by level
#                 (a level is a height under that edge) and each level is evened along the eye over 6 mm: the shade it had (or `k` of it: what it lacks of the skin 9 mm down), no line in it. The edge itself, and both corners, as they are.
#     mouth[=k]   "a dirty shade round the corners of her mouth" (24 Dec 2026, R180): the generator baked a grey-brown shadow into the skin beside both corners and over the outer thirds of the upper lip. Every thin dark thing closed over (the corner's
#                 own crease keeps its contrast), the wide shade that is left read against the clean cheek 15 mm further out at the same height, channel by channel, and `k` of it (0.5) taken away, from 1.5 mm round the corner to 13; the lips (told by their red) as they are.
#     collar      "the jagged edge where his neck meets the T-shirt": the shape has a clean collar standing out from the neck; the PAINT's border missed it by up to a millimetre, in
#                 saw teeth, and at the sides, under the cardigan, the generator had run the neck out in a ledge painted as skin. The cardigan is left out (its triangles told by their paint, averaged
#                 over 3.5 mm); round the neck's axis the neck's own line is carried down each quarter of a degree, and where the surface steps out from it is the collar's edge, eased along
#                 the neck: what lies on the neck above it is skin (its colour from the skin above, a soft shade where the cloth lies on it, deeper behind the edge), the collar's outside
#                 is cloth (its colour from the cloth below), and so, over a soft border, is the ledge at the sides (what faces up there or stands off the neck). The thin pale scratches over the edge are gone too.
#   facefix.py <mesh.npz> <lm3d.npy> <sheet in.png> <sheet out.png> <scale> <what,what=k,...> [pictures' prefix]
import os, sys, numpy as np, cv2
FIXCAP = float(os.environ.get('FIXCAP', '0.40'))       # (R166: how dark a nostril's texel may be that open skin elsewhere on the body reads too. 0.10 for a new face: on a sheet of small charts 0.40 drew a dark line across the skin under her nose)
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
def others(T):                                         # the texels near these triangles that some OTHER triangle of the body holds (the generator's charts lie flush: the texel past an edge is often another place's skin)
    A = uv * [W, H]; near = np.zeros((H, W), np.uint8)
    for q in A[ix[T]]: lo_ = np.maximum(np.floor(q.min(0) - 2).astype(int), 0); hi = np.ceil(q.max(0) + 2).astype(int); near[lo_[1]:hi[1], lo_[0]:hi[0]] = 1
    I = cv2.integral(near); q = A[ix]; lo_ = np.clip(np.floor(q.min(1)).astype(int), 0, [W, H]); hi = np.clip(np.ceil(q.max(1)).astype(int) + 1, 0, [W, H]); n = I[hi[:, 1], hi[:, 0]] - I[lo_[:, 1], hi[:, 0]] - I[hi[:, 1], lo_[:, 0]] + I[lo_[:, 1], lo_[:, 0]]; mine = np.zeros(len(ix), bool); mine[T] = True; o = np.zeros((H, W), bool)
    for t in np.where((n > 0) & ~mine & ((hi - lo_).max(1) < 400))[0]:
        b = bary(q[t], lo_[t], hi[t], 1e-6)
        if b is not None: o[lo_[t, 1]:hi[t, 1], lo_[t, 0]:hi[t, 0]] |= b[2]
    return o
def texels(T, facing=False):                                         # every texel these triangles paint: its row and column and its place on the body (a texel two triangles touch goes to the one it lies in; one past every edge of theirs, only if it is nobody else's)
    O = others(T)
    ys, xs, ps, ins, ns = [], [], [], [], []
    for t in T:
        p = P[ix[t]]; q = uv[ix[t]] * [W, H]; lo_ = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); hi = np.minimum(np.ceil(q.max(0) + 1).astype(int) + 1, [W, H])
        if (hi <= lo_).any() or (hi - lo_).max() > 400: continue
        b = bary(q, lo_, hi, 1.2)
        if b is None: continue
        u, v, k = b; yy, xx = np.nonzero(k)
        if not len(yy): continue
        uu, vv = u[k], v[k]; yy, xx = yy + lo_[1], xx + lo_[0]; i_ = (uu >= 0) & (vv >= 0) & (uu + vv <= 1); g = i_ | ~O[yy, xx]
        ys.append(yy[g]); xs.append(xx[g]); ps.append((p[0] + uu[:, None] * (p[1] - p[0]) + vv[:, None] * (p[2] - p[0]))[g]); ins.append(i_[g]); m_ = nor[ix[t]]; ns.append((m_[0] + uu[:, None] * (m_[1] - m_[0]) + vv[:, None] * (m_[2] - m_[0]))[g])
    y, x, q, s, m_ = np.concatenate(ys), np.concatenate(xs), np.concatenate(ps), np.concatenate(ins), np.concatenate(ns); o = np.argsort(~s, kind='stable'); y, x, q, m_ = y[o], x[o], q[o], m_[o]; _, i = np.unique(y.astype(np.int64) * W + x, return_index=True); return (y[i], x[i], q[i], m_[i] / np.maximum(np.linalg.norm(m_[i], axis=1, keepdims=True), 1e-9)) if facing else (y[i], x[i], q[i])
def lay(y, x, c): out[y, x] = c; touched[y, x] = True
def seamed(y, x, p, k, far=0.0012, drop=0.35, cap=FIXCAP):                    # a texel of the dark whose neighbour on the sheet is open skin somewhere else on the body: half as dark, or the bilinear reading of that skin takes a dark fleck from it
    M = np.full((H, W), -1, np.int32); M[y, x] = np.arange(len(y)); bad = np.zeros(len(y), bool)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            j = M[np.clip(y + dy, 0, H - 1), np.clip(x + dx, 0, W - 1)]; h = j >= 0; bad[h] |= (k[j[h]] < k[h] - drop) & (np.linalg.norm(p[j[h]] - p[h], axis=1) > far)
    return np.where(bad, np.minimum(k, cap), k), int(bad.sum())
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
    DP = 21.0 if os.environ.get('NOSEFILL') else 0.0      # (F-CAST, 24 Dec 2026, Desmond, at main's word: "two pearl studs beside his nose". The back wall of his nostrils lies deeper than this step looked: what was shut in was darkened round it, and it stayed a light ball in a black ring. NOSEFILL=1 looks two centimetres further in, by the same rule: only what is shut in is dark)
    c0 = LM[2]; q = (tri - c0) * 1000; near = (np.abs(q[:, :, 0]).min(1) < 19) & (np.abs(q[:, :, 1] - 4).min(1) < 13 + DP / 2) & (q[:, :, 2].max(1) > -14 - DP); T = np.where(near)[0]; V = q[near].astype(np.float32); vn = nor[ix[near]].mean(1)
    fn = np.cross(V[:, 1] - V[:, 0], V[:, 2] - V[:, 0]); fn /= np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-9); fn *= np.where((fn * vn).sum(1) < 0, -1, 1)[:, None]
    S, N = [], []                                      # places on the skin, no two further apart than about eight tenths of a millimetre
    for k in range(len(V)):
        n = int(np.clip(np.ceil(np.linalg.norm(V[k] - np.roll(V[k], 1, 0), axis=1).max() / 0.8), 1, 10)); g = [(i + 1 / 3, j + 1 / 3) for i in range(n) for j in range(n - i)]; b = np.array([(i / n, j / n) for i, j in g]); S.append(V[k, 0] + b[:, :1] * (V[k, 1] - V[k, 0]) + b[:, 1:] * (V[k, 2] - V[k, 0])); N.append(np.repeat(fn[k][None], len(b), 0))
    S = np.concatenate(S).astype(np.float32); N = np.concatenate(N).astype(np.float32); m = (np.abs(S[:, 0]) < 16) & (S[:, 1] > -3.5) & (S[:, 1] < 12 + DP / 2) & (S[:, 2] > -9 - DP) & (S[:, 2] < 8); S, N = S[m], N[m]; print('nostrils:', len(V), 'triangles near,', len(S), 'places read')
    n = 40; i = np.arange(n) + 0.5; r = np.sqrt(i / n); th = np.pi * (1 + 5 ** 0.5) * i; R = np.stack([r * np.cos(th), r * np.sin(th), np.sqrt(1 - i / n)], 1).astype(np.float32); a = np.where((np.abs(N[:, 1]) < 0.9)[:, None], np.array([0, 1, 0], np.float32), np.array([1, 0, 0], np.float32)); tt = np.cross(a, N); tt /= np.linalg.norm(tt, axis=1, keepdims=True); bb = np.cross(N, tt)
    e1, e2 = V[:, 1] - V[:, 0], V[:, 2] - V[:, 0]; hit = np.zeros((len(S), n), bool); O = S + N * 0.05
    for j in range(n):                                 # one ray of every place at a time, against every triangle near
        d = tt * R[j, 0] + bb * R[j, 1] + N * R[j, 2]
        for k in range(0, len(S), 256):
            dd, oo = d[k:k + 256, None], O[k:k + 256, None]; pv = np.cross(dd, e2[None]); det = (e1[None] * pv).sum(2); inv = 1 / np.where(np.abs(det) < 1e-12, 1e30, det); sv = oo - V[None, :, 0]; u = (sv * pv).sum(2) * inv; qv = np.cross(sv, e1[None]); v = (dd * qv).sum(2) * inv; w = (e2[None] * qv).sum(2) * inv
            hit[k:k + 256, j] = ((u >= 0) & (v >= 0) & (u + v <= 1) & (w > 1e-3) & (w < 14)).any(1)
    op = 1 - hit.mean(1); y, x, p = texels(T); pp = (p - c0) * 1000; dk, ik = cKDTree(S).query(pp, k=14); w = np.exp(-(dk / 0.7) ** 2) + 1e-9; o = (op[ik] * w).sum(1) / w.sum(1)
    box = (np.abs(pp[:, 0]) < 15) & (pp[:, 1] > -2.5) & (pp[:, 1] < 11 + DP / 2) & (pp[:, 2] > -8.5 - DP) & (pp[:, 2] < 6.5) & (np.abs(pp[:, 0]) > 1.6); k = np.where(box, 1 - smo(0.46, 0.80, o), 0.0); base = out[y, x]; L = base @ LUM
    if os.environ.get('NOSEUV'):                       # (F-CAST, 24 Dec 2026: "not one point of their paint changed ... prove it 0". Not a point of the sheet is painted: what is shut in inside the nostrils is given a dark place of the person's OWN sheet to wear, triangle by triangle; the sheet stays the file it was, to the byte)
        b_ = np.array([[1/3, 1/3, 1/3], [.6, .2, .2], [.2, .6, .2], [.2, .2, .6], [.45, .45, .1], [.45, .1, .45], [.1, .45, .45]]); q_ = np.einsum('kj,tjc->tkc', b_, V.astype(float)); dk, ik = cKDTree(S).query(q_.reshape(-1, 3), k=14); w = np.exp(-(dk / 0.7) ** 2) + 1e-9; o_ = (op[ik] * w).sum(1) / w.sum(1); r_ = q_.reshape(-1, 3)
        in_ = (np.abs(r_[:, 0]) < 15) & (r_[:, 1] > -2.5) & (r_[:, 1] < 11 + DP / 2) & (r_[:, 2] > -8.5 - DP) & (r_[:, 2] < 6.5) & (np.abs(r_[:, 0]) > 1.6); kt = np.where(in_, 1 - smo(0.46, 0.80, o_), 0.0).reshape(-1, 7).mean(1); on = kt > 0.5
        # its edge goes round the hole and not triangle by triangle: one that hangs on the dark by a single side is a spike on the rim and is let go, a notch with dark on two of its sides is filled
        wv = np.unique(np.round(V.reshape(-1, 3) * 1e6).astype(np.int64), axis=0, return_inverse=True)[1].reshape(-1, 3); ek = np.sort(np.stack([wv, np.roll(wv, -1, 1)], 2), 2).reshape(-1, 2); eu = np.unique(ek, axis=0, return_inverse=True)[1].reshape(-1); side = lambda: np.bincount(eu, weights=np.repeat(on, 3).astype(float))[eu].reshape(-1, 3) - on[:, None]
        for _ in range(6): on = on & ((side() > 0).sum(1) >= 2)
        for _ in range(4): on = on | (((side() > 0).sum(1) >= 2) & (kt > 0.12))
        go = T[on]
        B8 = tex[:H // 8 * 8, :W // 8 * 8].reshape(H // 8, 8, W // 8, 8, 3).transpose(0, 2, 1, 3, 4).reshape(H // 8, W // 8, 64, 3); m8, s8 = B8.mean(2), B8.std(2).max(2); d8 = np.abs(m8 - np.array([30.0, 33.0, 54.0])).max(2) + 3 * np.maximum(s8 - 2.0, 0); j = np.unravel_index(np.argmin(d8), d8.shape); at = np.array([(j[1] * 8 + 4) / W, (j[0] * 8 + 4) / H])
        n0 = len(D['pos']); o = {k_: D[k_] for k_ in D.files}; tv = ix[go].ravel(); u_, inv_ = np.unique(tv, return_inverse=True)
        for k_ in o:
            if getattr(o[k_], 'ndim', 0) >= 1 and len(o[k_]) == n0 and k_ != 'ix': o[k_] = np.concatenate([o[k_], o[k_][u_]])
        o['uv'][n0:] = at; ix2 = ix.copy(); ix2[go] = (n0 + inv_.reshape(-1, 3)).astype(ix.dtype); o['ix'] = ix2; np.savez(os.environ['NOSEUV'], **o); print('nostrils: %d triangles shut in there wear a dark place of the same sheet (at %d, %d: %s of 255, even to %.1f); %d points more; not a point of the sheet is touched' % (len(go), at[0] * W, at[1] * H, m8[j][::-1].round().astype(int).tolist(), s8[j], len(u_))); sys.exit(0)
    deep = k > 0.75; k, nb = seamed(y, x, p, k)
    dark = base[deep & (L <= np.percentile(L[deep], 12))].mean(0) * min(1.0, 0.016 / max(float(base[deep & (L <= np.percentile(L[deep], 12))].mean(0) @ LUM), 1e-6)); warm = np.array([0.045, 0.060, 0.170]); ch = k > 0.02; k1 = np.clip(k * 1.6, 0, 1)[ch, None]; k2 = np.clip(k * 1.6 - 0.6, 0, 1)[ch, None]; c_ = base[ch] * (1 - 0.80 * k1) + warm * 0.80 * k1; lay(y[ch], x[ch], c_ * (1 - 0.95 * k2) + dark * 0.95 * k2)
    for nm, s in (('right', pp[:, 0] < 0), ('left', pp[:, 0] > 0)):
        g = s & (k > 0.5); print('nostrils: his', nm, 'one: enclosed over', '%.1f by %.1f mm' % (np.ptp(pp[g, 0]), np.ptp(pp[g, 1])), 'about', pp[g].mean(0).round(1), '; its paint as light', round(float(L[g].mean()), 3), 'before,', round(float((out[y[g], x[g]] @ LUM).mean()), 3), 'after; most enclosed', round(float(o[g].min()), 2))
    print('   painted toward', (srgb(dark[::-1]) * 255).round().astype(int), 'over', int(ch.sum()), 'texels;', nb, 'of them beside open skin on the sheet, half as dark')
# ------------------------------------------------------------------------------------------------ under the eyes, and past their outer corners
if 'under' in WHAT or 'corners' in WHAT or 'fan' in WHAT:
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
    if 'fan' in WHAT:
        Lb = cv2.GaussianBlur(L.astype(np.float32), (0, 0), 0.00025 / PX); nl = int(0.0125 / PX); hs = np.arange(nl) * PX; tg = img.copy(); w = np.zeros((nh, nw)); was = []
        for up, lo, a, b in EY:
            q = LM[lo][np.argsort(LM[lo][:, 0])]; cx = (q[0, 0] + q[-1, 0]) / 2; hw = (q[-1, 0] - q[0, 0]) / 2; ci = np.where(np.abs(gx - cx) < 1.30 * hw)[0]; xi = gx[ci]; yl = np.interp(xi, q[:, 0], q[:, 1]); inner = np.sign(mx - cx)
            of_ = np.arange(-int(0.0014 / PX), int(0.0018 / PX) + 1); rows = np.clip(((Y1 - yl) / PX).astype(int)[None] + of_[:, None], 0, nh - 1); d_ = of_[np.argmin(Lb[rows, ci[None]] + 0.02 * np.abs(of_[:, None]) * PX / 0.001, 0)] * PX; sm = np.abs(xi - cx) < 0.80 * hw; d_ = np.where(sm, d_, np.median(d_[sm])); d_ = cv2.GaussianBlur(cv2.medianBlur(d_.astype(np.float32)[None], 5), (0, 0), 0.0025 / PX)[0]; ye = yl - d_      # (the painted lower edge: the dark line nearest the lid's own, column by column, evened)
            U_ = np.stack([map_coordinates(img[..., c].astype(float), [(Y1 - (ye[None] - hs[:, None])) / PX - 0.5, np.broadcast_to(ci, (nl, len(ci)))], order=1, mode='nearest') for c in range(3)], 2).astype(np.float32)      # (level by level: row 0 the edge)
            for c in range(3): U_[..., c] = cv2.GaussianBlur(cv2.medianBlur(U_[..., c], 5), (0, 0), sigmaX=0.0030 / PX, sigmaY=0.00035 / PX, borderType=cv2.BORDER_REPLICATE)
            if WHAT['fan']:
                rf = cv2.GaussianBlur(U_[int(0.0085 / PX):int(0.0105 / PX)].mean(0)[None], (0, 0), 0.004 / PX)[0]; q_ = (1 - smo(0.0060, 0.0090, hs))[:, None, None] * (1 - float(WHAT['fan'])); U_ = U_ * (1 - q_) + np.maximum(rf[None], U_) * q_
            h = ye[None] - GY[:, ci]; tg[:, ci] = np.where(((h >= 0) & (h < hs[-1]))[..., None], np.stack([map_coordinates(U_[..., c].astype(float), [np.clip(h / PX, 0, nl - 1), np.broadcast_to(np.arange(len(ci)), h.shape)], order=1, mode='nearest') for c in range(3)], 2), tg[:, ci])
            r_ = (xi - cx) / hw * inner; ends = (1 - smo(0.72, 1.00, r_)) * (1 - smo(0.95, 1.25, -r_)); w[:, ci] = np.maximum(w[:, ci], smo(0.0003, 0.0012, h) * (1 - smo(0.0065, 0.0105, h)) * ends[None]); was.append(float(np.median(-d_[sm])) * 1000)
        w = cv2.GaussianBlur(w.astype(np.float32), (0, 0), 0.0002 / PX); k, nb = seamed(y, x, p, at(w)[:, 0], drop=0.01, cap=0.0); t_ = at(tg); ch = k > 0.01; hp = lambda I: (I @ LUM) - cv2.GaussianBlur((I @ LUM).astype(np.float32), (0, 0), sigmaX=0.0016 / PX, sigmaY=0.0001 / PX); r0 = float(hp(img)[w > 0.6].std() / ref); lay(y[ch], x[ch], out[y[ch], x[ch]] * (1 - k[ch, None]) + t_[ch] * k[ch, None]); img = img * (1 - w[..., None]) + tg * w[..., None]; L = img @ LUM
        print('fan: the skin under the lower lids evened level by level; the painted edge lies', [round(q_, 2) for q_ in was], 'mm from the lid\'s line; its upright lines', round(r0, 3), 'of the cheek\'s light before,', round(float(hp(img)[w > 0.6].std() / ref), 3), 'after;', int(ch.sum()), 'texels (', nb, 'beside a seam left)')
    if 'under' in WHAT:
        TG, need = ([float(q) for q in (WHAT['under'] or '0.80').split(':')] + [0.0])[:2]; env = cv2.morphologyEx(L.astype(np.float32), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(0.007 / PX) | 1, int(0.006 / PX) | 1))); env = cv2.GaussianBlur(env, (0, 0), 0.0022 / PX) / ref; h = lower - GY
        w = smo(0.0006, 0.0034, h) * (1 - smo(0.014, 0.022, h)) * (1 - smo(1.35, 1.85, half)); G = 1 + w * (np.clip(TG / np.maximum(env, 0.05), 1, 1.6) - 1)
        # (24 Dec 2026, Darren's right eye: `under=0.80:0.76`. The shade is read closed over, lighter than the skin it lies in, so the darkest eyes came out at 0.63 of the cheek for a target of 0.80. Each eye is read again 4 to 8 mm under its lid, and one still short of the second number is lifted by what it lacks, once, and never past the same 1.6)
        for sd in ((GX < mx, GX >= mx) if need else ()):
            s_ = (np.abs(h - 0.006) < 0.002) & (half < 0.6) & sd; m_ = float(np.median((L / ref * G)[s_])) if s_.any() else 1.0
            if m_ < need: G = np.where(sd, 1 + w * (np.clip(TG * need / m_ / np.maximum(env, 0.05), 1, 1.6) - 1), G); print('under: one eye still at %.2f of the cheek, lifted by what it lacks of %.2f' % (m_, need))
        G = cv2.GaussianBlur(G.astype(np.float32), (0, 0), 0.0008 / PX); g = at(G)[:, 0]; ch = np.abs(g - 1) > 0.004; was = L / ref
        lay(y[ch], x[ch], out[y[ch], x[ch]] * g[ch, None]); rows = [(0.004, 'the lid\'s foot'), (0.007, '7 mm under'), (0.010, '10 mm under'), (0.014, '14 mm under')]
        for d, nm in rows: s_ = (np.abs(h - d) < 0.001) & (half < 0.7); print('under: %-15s %.2f of the cheek\'s light before, %.2f after' % (nm, np.median(was[s_]), np.median((was * G)[s_])))
        print('   lifted at most', round(float(G.max()), 2), 'over', int(ch.sum()), 'texels')
        if dbg: cv2.imwrite(dbg + '-under-before.png', np.clip(srgb(flat(T, X0, X1, Y0, Y1, PX)[0]) * 255, 0, 255).astype(np.uint8)); cv2.imwrite(dbg + '-under-after.png', np.clip(srgb(img * G[..., None]) * 255, 0, 255).astype(np.uint8))
# ------------------------------------------------------------------------------------------------ the shade beside the mouth's corners
if 'mouth' in WHAT:
    k_ = float(WHAT['mouth'] or 0.5); PX = 0.0002; cR, cL = LM[61], LM[291]; mx, my = (cR[0] + cL[0]) / 2, (cR[1] + cL[1]) / 2; X0, X1, Y0, Y1 = mx - 0.056, mx + 0.056, my - 0.034, my + 0.034; zf = min(cR[2], cL[2]) - 0.040
    T = np.where((tri[:, :, 0].max(1) > X0) & (tri[:, :, 0].min(1) < X1) & (tri[:, :, 1].max(1) > Y0) & (tri[:, :, 1].min(1) < Y1) & (tri[:, :, 2].min(1) > zf))[0]; img, zb = flat(T, X0, X1, Y0, Y1, PX); nh, nw = zb.shape; gx = X0 + (np.arange(nw) + 0.5) * PX; gy = Y1 - (np.arange(nh) + 0.5) * PX; GX, GY = np.meshgrid(gx, gy)
    kr = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(0.0034 / PX) | 1,) * 2); wide = np.stack([cv2.GaussianBlur(cv2.morphologyEx(img[..., c].astype(np.float32), cv2.MORPH_CLOSE, kr), (0, 0), 0.0014 / PX) for c in range(3)], 2); red = cv2.GaussianBlur((img[..., 2] / np.maximum(img[..., 1], 1e-3)).astype(np.float32), (0, 0), 0.0006 / PX); G = np.ones((nh, nw, 3), np.float32)
    for c_, sg in ((cR, -1), (cL, 1)):
        out_ = (GX - c_[0]) * sg; sk = (out_ > 0.014) & (out_ < 0.021); rows_ = np.stack([np.array([np.median(wide[j][sk[j]][:, c]) for j in range(nh)]) for c in range(3)], 1); rows_ = np.stack([cv2.GaussianBlur(rows_[:, c].astype(np.float32)[None], (0, 0), 0.004 / PX)[0] for c in range(3)], 1); base = float(np.median(red[sk])); lips = smo(1.10, 1.28, red / base)
        d = np.hypot(np.where(out_ < 0, out_ * 0.72, out_), (GY - c_[1])); w = smo(0.0012, 0.0036, d) * (1 - smo(0.0075, 0.0150, d)) * (1 - lips) * (out_ > -0.022); gn = np.clip(rows_[:, None, :] / np.maximum(wide, 1e-3), 1.0, 1.9) ** (k_ * w[..., None]); G = np.maximum(G, gn.astype(np.float32)); m_ = (w > 0.6); print('mouth: beside the corner at x %.0f mm the skin stands at %.2f of the clean cheek\'s light, %.2f after' % (c_[0] * 1000, float(np.median((wide @ LUM)[m_] / (rows_ @ LUM)[:, None].repeat(nw, 1)[m_])), float(np.median(((wide * gn) @ LUM)[m_] / (rows_ @ LUM)[:, None].repeat(nw, 1)[m_]))))
    G = np.stack([cv2.GaussianBlur(G[..., c], (0, 0), 0.0006 / PX) for c in range(3)], 2); y, x, p = texels(T); fr = p[:, 2] > map_coordinates(zb, [(Y1 - p[:, 1]) / PX - 0.5, (p[:, 0] - X0) / PX - 0.5], order=0, mode='nearest') - 0.0035; y, x, p = y[fr], x[fr], p[fr]; inn = (p[:, 0] > X0) & (p[:, 0] < X1) & (p[:, 1] > Y0) & (p[:, 1] < Y1); y, x, p = y[inn], x[inn], p[inn]
    g = np.stack([map_coordinates(G[..., c].astype(float), [(Y1 - p[:, 1]) / PX - 0.5, (p[:, 0] - X0) / PX - 0.5], order=1, mode='nearest') for c in range(3)], 1); ch = np.abs(g - 1).max(1) > 0.004; lay(y[ch], x[ch], out[y[ch], x[ch]] * g[ch]); print('   lifted at most %.2f, %d texels' % (float(G.max()), int(ch.sum())))
    if dbg: cv2.imwrite(dbg + '-mouth.png', np.vstack([np.clip(srgb(a_) * 255, 0, 255).astype(np.uint8) for a_ in (img, img * G)]))
# ------------------------------------------------------------------------------------------------ the neck and the collar
if 'collar' in WHAT:
    chin = LM[152]; ax, zc = chin[0], chin[2] - 0.115; TH = np.degrees(np.arctan2(P[:, 0] - ax, P[:, 2] - zc)); RR = np.hypot(P[:, 0] - ax, P[:, 2] - zc); y0, y1 = chin[1] - 0.125, chin[1] - 0.020; KT, KY = 4, 5000      # unrolled: a quarter of a degree and a fifth of a millimetre
    t3 = TH[ix]; T = np.where((tri[:, :, 1].min(1) < y1) & (tri[:, :, 1].max(1) > y0) & (np.abs(t3).max(1) < 85) & (np.ptp(t3, axis=1) < 40) & (np.abs(tri[:, :, 0] - ax).max(1) < 0.13))[0]
    src = lin(tex / 255).astype(np.float32); bb = np.array([(1 / 3, 1 / 3), (0.6, 0.2), (0.2, 0.6), (0.2, 0.2)]); fn = np.cross(tri[T][:, 1] - tri[T][:, 0], tri[T][:, 2] - tri[T][:, 0]); fn /= np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-12)
    pt = np.concatenate([tri[T][:, 0] * (1 - u - v) + tri[T][:, 1] * u + tri[T][:, 2] * v for u, v in bb]); q = uv[ix[T]]; tt = np.concatenate([q[:, 0] * (1 - u - v) + q[:, 1] * u + q[:, 2] * v for u, v in bb]); cc = src[np.clip((tt[:, 1] * H).astype(int), 0, H - 1), np.clip((tt[:, 0] * W).astype(int), 0, W - 1)]; n4 = np.tile(fn, (4, 1)); kd = cKDTree(pt); knit = np.zeros(len(T), bool); lt = cc @ LUM > 0.05; wm = cc[:, 2] > 1.5 * cc[:, 0]
    for i, j in enumerate(kd.query_ball_point(tri[T].mean(1), 0.0035)):      # the paint of the surface round a triangle: what is light in it is warm on skin, there is nothing light on the T-shirt, and light that is not warm is the cardigan's knit
        j = np.array(j); j = j[(n4[j] * fn[i]).sum(1) > 0.3]; knit[i] = lt[j].mean() > 0.12 and wm[j][lt[j]].mean() < 0.5
    Tall, T = T, T[~knit]; print('collar:', len(T), 'triangles of the neck and the T-shirt,', int(knit.sum()), 'of the cardigan left out')
    nw, nh = 140 * KT, int((y1 - y0) * KY); zb = np.zeros((nh, nw), np.float32); im = np.zeros((nh, nw, 3), np.float32)
    for t in T:                                        # the outermost surface: how far it stands from the neck's axis, and its paint
        q = np.stack([(TH[ix[t]] + 70) * KT, (y1 - P[ix[t], 1]) * KY], 1); lo_ = np.maximum(np.floor(q.min(0)).astype(int), 0); hi = np.minimum(np.ceil(q.max(0)).astype(int) + 1, [nw, nh])
        if (hi <= lo_).any(): continue
        b = bary(q, lo_, hi)
        if b is None or not b[2].any(): continue
        u, v, k = b; r_ = RR[ix[t]]; z = r_[0] + u * (r_[1] - r_[0]) + v * (r_[2] - r_[0]); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0])); k &= z > zb[sl]; tu = uv[ix[t]]; su = tu[0] + u[..., None] * (tu[1] - tu[0]) + v[..., None] * (tu[2] - tu[0])
        zb[sl] = np.where(k, z, zb[sl]); im[sl] = np.where(k[..., None], cv2.remap(src, (su[..., 0] * W - 0.5).astype(np.float32), (su[..., 1] * H - 0.5).astype(np.float32), cv2.INTER_LINEAR), im[sl])
    sk_ = (srgb(im).max(2) > 0.42) & (srgb(im)[..., 2] > srgb(im)[..., 0] * 1.12); ed, rn, sl_, rc = [np.full(nw, np.nan) for _ in range(4)]; w5 = KY // 1000
    cl_ = srgb(im).max(2) < 0.22
    for i in range(nw):                                # down each line of the neck: the first place the surface steps out by more than a millimetre and is cloth just under it; and the neck's own line there, fitted 1 to 10 mm over it
        z = zb[:, i]
        for j in range(12 * w5, nh - 8 * w5):
            if z[j] > 0 and z[j - 1] > 0 and z[j:j + 2 * w5].max() - z[j - 1] > 0.0011 and z[j] - z[j - 1] > 0.00025 and sk_[j - 8 * w5:j - 2 * w5, i].mean() > 0.6:
                if cl_[j + 2 * w5:j + 7 * w5, i].mean() > 0.75 and z[j:j + 2].max() - z[j - 1] < 0.016: up = np.arange(j - 10 * w5, j - 1 * w5); up = up[z[up] > 0]; f = np.polyfit(up / KY, z[up], 1); ed[i], rn[i], sl_[i], rc[i] = y1 - j / KY, np.polyval(f, j / KY), f[0], z[j + 1]
                break
    x_ = np.arange(nw); cen = nw // 2; med = lambda v, n: np.array([np.nanmedian(v[max(0, i - n):i + n + 1]) if (~np.isnan(v[max(0, i - n):i + n + 1])).any() else np.nan for i in range(len(v))]); ok = ~np.isnan(ed) & (np.abs(ed - med(ed, 14)) < 0.0012); run = np.where(ok)[0]; l_, r_ = cen, cen      # from the middle of the throat outward for as long as the edge goes on
    for q in run[run >= cen]: r_ = q if q - r_ <= 14 else r_
    for q in run[run <= cen][::-1]: l_ = q if l_ - q <= 14 else l_
    ok &= (x_ >= l_) & (x_ <= r_); g_ = np.exp(-0.5 * (np.arange(-14, 15) / 5.0) ** 2); g_ /= g_.sum(); ease = lambda v: np.convolve(np.pad(np.interp(x_, x_[ok], v[ok]), 14, mode='edge'), g_, 'valid'); E, Rn, Sl, Rc = (ease(v) for v in (ed, rn, sl_, rc)); a0, a1 = l_ / KT - 70, r_ / KT - 70
    print('collar: its edge found from', round(a0, 1), 'to', round(a1, 1), 'degrees round the neck (', int(ok.sum()), 'of', r_ - l_ + 1, 'lines ), standing', round(float(np.median((rc - rn)[ok])) * 1000, 1), 'mm out; the shape\'s edge eased by', round(float(np.abs(ed - E)[ok].max()) * 1000, 2), 'mm at the most')
    lvl = [int((y1 - (E[l_] if i < cen else E[r_]) - 0.010) * KY) for i in range(nw)]; Rs = np.array([np.median(zb[max(lvl[i] - 4 * w5, 0):lvl[i] + 4 * w5, i]) for i in range(nw)]); o_ = Rs > 0.03; Rs = np.interp(x_, x_[o_], Rs[o_])      # how far the neck itself stands from its axis, a centimetre over the edge's ends
    y, x, p, fc = texels(Tall, True); th = np.degrees(np.arctan2(p[:, 0] - ax, p[:, 2] - zc)); r = np.hypot(p[:, 0] - ax, p[:, 2] - zc); c = out[y, x].copy(); s = srgb(c); at = lambda F: np.interp((th + 70) * KT, x_, F); hy = p[:, 1] - at(E); neck_ = at(Rn) + at(Sl) * np.clip(-hy, -0.010, 0.006); up_ = fc[:, 1]
    inn = smo(a0 - 0.2, a0 + 1.0, th) * (1 - smo(a1 - 1.0, a1 + 0.2, th)); front = smo(-44.0, -37.0, th) * (1 - smo(37.0, 44.0, th)); skin = (s.max(1) > 0.42) & (s[:, 2] > s[:, 0] * 1.12); cloth = s.max(1) < 0.22; face_ = r > at(Rc) - 0.0014 + np.clip(-hy, 0, 0.004) * 0.6      # (`face_`: the collar's own outside)
    def tone(sel, wd):                                 # a surface's own colour at a place: the mean of what is truly it near there (fingers of six degrees and a few millimetres)
        cs = c[sel]; q = np.stack([th[sel] / 6.0, p[sel, 1] / wd], 1); kd = cKDTree(q)
        def f(m):
            d, i = kd.query(np.stack([th[m] / 6.0, p[m, 1] / wd], 1), k=60); w = np.exp(-d ** 2) + 1e-9; return (cs[i] * w[..., None]).sum(1) / w.sum(1)[:, None]
        return f
    warm = smo(0.02, 0.06, c @ LUM) * smo(1.25, 1.7, c[:, 2] / np.maximum(c[:, 0], 1e-4)); low_ = p[:, 1] < chin[1] - 0.040; ledge = np.maximum(smo(0.50, 0.90, up_), smo(0.0036, 0.0076, r - at(Rs)) * smo(0.25, 0.55, up_)) * low_ * (1 - front * smo(0.0002, 0.0012, hy)) * (np.abs(th) < 85)
    near_ = (r - neck_) < 0.0020; T_s = tone(near_ & ~face_ & skin & (hy > 0.0026) & (hy < 0.020) & (inn > 0.5), 0.006); T_c = tone(face_ & cloth & (hy < -0.0015) & (hy > -0.020) & (inn > 0.5) & (r < at(Rc) + 0.02), 0.006)
    # what is behind the edge in front: the neck, skin as far as it goes. From the edge to 2.4 mm over it the skin's own tone with its own fine grain, a little shade where the cloth lies on it, deeper and deeper down behind the edge (never cloth: a border of paint on this sheet is a
    # saw of half millimetre teeth, the shape's own edge is clean); above that, to 13 mm, only the thin pale scratches go (anything lighter than its skin by a twelfth)
    m = (inn > 0) & ~face_ & (hy > -0.0080) & (hy < 0.0150) & (r > neck_ - 0.0030) & (near_ | skin); print('   cloth painted on the neck:', int((m & cloth & (hy > 0)).sum()), 'texels, skin on the collar:', int(((inn > 0) & face_ & skin & (hy < 0) & (hy > -0.008)).sum()), ', skin on the ledge at the sides:', int((skin & (ledge > 0.5)).sum()))
    t_ = T_s(m); own = c[m]; q = (own @ LUM) / np.maximum(t_ @ LUM, 1e-4); lowk = 1 - smo(0.0022, 0.0034, hy[m]); pale = smo(1.05, 1.12, q) * (1 - smo(0.0110, 0.0140, hy[m])); k = np.maximum(lowk, pale) * inn[m] * (1 - ledge[m]); gr = np.where(skin[m], np.clip(q, 0.94, 1.04), 1.0); sh = (1 - 0.20 * (1 - smo(0.0, 0.0024, hy[m]))) * (1 - 0.80 * smo(0.0003, 0.0045, -hy[m])); c[m] = own * (1 - k[:, None]) + t_ * (gr * sh)[:, None] * k[:, None]; g0 = np.zeros(len(y), bool); g0[np.where(m)[0][k > 0.01]] = True
    # the collar's outside: cloth wherever its paint is lighter than cloth or warm; and at the sides the ledge the neck runs out in (what faces up, or stands off the neck), painted as skin: cloth, over a soft border
    m = ((inn > 0) & face_ & (hy > -0.0080) & (hy < 0.0012) & (r < at(Rc) + 0.010)) | ((ledge > 0.01) & (warm > 0)); t_ = T_c(m); own = c[m]; w = np.where(face_[m] & (hy[m] < 0.0012), inn[m] * (1 - smo(0.0060, 0.0080, -hy[m])), 0.0) * np.maximum(smo(1.7, 3.0, (own @ LUM) / np.maximum(t_ @ LUM, 1e-5)), smo(1.3, 1.8, own[:, 2] / np.maximum(own[:, 0], 1e-4))); k = np.maximum(w, ledge[m] * warm[m]); c[m] = own * (1 - k[:, None]) + t_ * k[:, None]; g1 = np.zeros(len(y), bool); g1[np.where(m)[0][k > 0.01]] = True
    ch = g0 | g1; lay(y[ch], x[ch], c[ch]); print('   laid again:', int(g0.sum()), 'texels of the neck,', int(g1.sum()), 'of the cloth')
# ------------------------------------------------------------------------------------------------ back on the sheet, with the fill between the charts beside what changed (a sheet drawn smaller mixes both)
cover = np.zeros((H, W), np.uint8)
for q in (uv[ix] * [W, H]).round().astype(np.int32): cv2.fillConvexPoly(cover, q, 1)
# (the fill of a texel goes with the NEAREST thing painted on the sheet: charts lie flush, and spread from what had changed alone it ran up to the next chart's edge too: the skin
#  under his lower lid came out on the white of his eye as a brown crack, along a seam of the white: 23 Dec 2026, seen in the first pictures of it)
solid = (cover > 0) | touched; di, near = distance_transform_edt(~solid, return_indices=True); pad = ~solid & (di < 7) & touched[near[0], near[1]]; out[pad] = out[near[0][pad], near[1][pad]]; have = touched | pad
res = tex.copy(); res[have] = np.clip(srgb(out[have]) * 255 + 0.5, 0, 255).astype(np.uint8); cv2.imwrite(sys.argv[4], res.astype(np.uint8)); print('facefix: texels painted', int(touched.sum()), 'of', W * H, '(', sys.argv[4], ')')
