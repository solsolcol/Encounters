# browin.py <full.npz> <lm.npy> <sheet in> <sheet out> <scale> [debug prefix]
# A BROW'S END BY THE NOSE CARRIED A LITTLE FURTHER TOWARD THE NOSE (23 Dec 2026, Chad, R152 of docs/V33.0-E5C5-PLAN.md, of Master Zavier in build 165's pictures: "Shade his
# brows more inwards towards his nose, but just by a little more").
#   WHY IT WAS ASKED: his eyes had just been drawn out toward the nose (eyetall.py TALLWIDEIN, 2.1 mm at each inner corner); his brows stayed where the generator painted
#   them, so each began further out over its eye than it had. MEASURED FIRST, every run: where each brow's paint ends by the nose against its eye's inner corner. A brow
#   here has no edge: its darkness, summed down its width, runs down evenly over its last 12 mm (2.3 mm of full dark in its body, 0.5 where it is gone, and 0.5 is what
#   the root of the nose has of its own shade: the FLOOR, read 3 to 10 mm past the corner). Its head is where it stands a third of the way from that floor to its body,
#   its last trace a tenth. As painted both brows' last traces lay about 2 mm OUT from the tool's inner corner.
#   WHAT IT DOES: straight on, the brow's own paint is DRAWN OUT SIDEWAYS toward the nose, as eyetall.py draws an eye out: nothing moves at BROWFROM mm back along the brow
#   from its head, its last trace goes BROWIN mm further in, the skin past it runs on smoothly over at least 4 mm; only the rows of the brow itself and BROWFALL mm above and
#   below it (it never reaches the lid's own shade: asserted). No paint is invented: the brow's head keeps its own hairs and its own softness. No geometry and no point moves.
#   With BROWIN 0 (or unset) the sheet is written as it came, byte for byte.
#   env: BROWIN mm (0: none) BROWFROM mm (14) BROWFALL mm (3.0) BROWCHECK=1 (more of the measures) BROWMEASURE=1 (measure and stop)
import sys, os, shutil, numpy as np, cv2
from scipy import ndimage as ndi
IN = float(os.environ.get('BROWIN', '0')) / 1000; FROM = float(os.environ.get('BROWFROM', '14')) / 1000; FALL = float(os.environ.get('BROWFALL', '3.0')) / 1000
CHK = bool(os.environ.get('BROWCHECK')); ONLY = bool(os.environ.get('BROWMEASURE')); dbg = sys.argv[6] if len(sys.argv) > 6 else None
INS = [float(v_) / 1000 for v_ in os.environ['BROWINS'].split(',')] if os.environ.get('BROWINS') else [IN, IN]; IN = max(INS)          # (R166: BROWINS=right,left where a face's two brows are not alike)
if IN <= 0 and not ONLY:
    if os.path.abspath(sys.argv[3]) != os.path.abspath(sys.argv[4]): shutil.copyfile(sys.argv[3], sys.argv[4])
    print('browin: nothing asked, the sheet as it came'); sys.exit(0)
D = np.load(sys.argv[1], allow_pickle=True); LM = np.load(sys.argv[2]); tex = cv2.imread(sys.argv[3]).astype(np.float32); SC = float(sys.argv[5])
P = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); ix = D['ix']; uv = D['uv'].astype(float); H, W = tex.shape[:2]; PX = 0.00006
smo = lambda u: (lambda c: c * c * (3 - 2 * c))(np.clip(u, 0, 1)); mm = lambda v: round(float(v) * 1000, 2)
# the tool's own points (MediaPipe's face mesh): each brow's upper and lower row from its tail to its head, its eye's upper lid, the eye's inner corner; inner: which way the nose is
BR = [dict(up=[70, 63, 105, 66, 107], lo=[46, 53, 52, 65, 55], lid=[33, 246, 161, 160, 159, 158, 157, 173, 133], corner=133, inner=1),        # his right brow: the nose is toward larger x
      dict(up=[300, 293, 334, 296, 336], lo=[276, 283, 282, 295, 285], lid=[362, 398, 384, 385, 386, 387, 388, 466, 263], corner=362, inner=-1)]
mod = tex.copy(); touched = np.zeros((H, W), np.float32); XMID = float(LM[[133, 362], 0].mean())            # the face's middle: between the two eyes' inner corners
for e, E in enumerate(BR):
    s = E['inner']; pts = LM[E['up'] + E['lo']]; hx = float(LM[[E['up'][-1], E['lo'][-1]], 0].mean()); tx = float(LM[[E['up'][0], E['lo'][0]], 0].mean())
    X0, X1 = min(tx, hx) - 0.006 - (0.016 if s < 0 else 0), max(tx, hx) + 0.006 + (0.016 if s > 0 else 0); Y0, Y1 = float(pts[:, 1].min()) - 0.011, float(pts[:, 1].max()) + 0.010
    nw, nh = int((X1 - X0) / PX), int((Y1 - Y0) / PX)
    c = P[ix]; zf = float(pts[:, 2].min()) - 0.02; m = (c[:, :, 0].max(1) > X0) & (c[:, :, 0].min(1) < X1) & (c[:, :, 1].max(1) > Y0) & (c[:, :, 1].min(1) < Y1) & (c[:, :, 2].min(1) > zf); T = np.where(m)[0]
    # the front view: each pixel the paint of the foremost skin there (as eyetall.py's)
    img = np.zeros((nh, nw, 3), np.float32); zb = np.full((nh, nw), -9.0)
    for t in T:
        p = P[ix[t]]; q = np.stack([(p[:, 0] - X0) / PX, (Y1 - p[:, 1]) / PX], 1); lo_ = np.maximum(np.floor(q.min(0)).astype(int), 0); hi = np.minimum(np.ceil(q.max(0)).astype(int) + 1, [nw, nh])
        if (hi <= lo_).any(): continue
        gx, gy = np.meshgrid(np.arange(lo_[0], hi[0]) + 0.5, np.arange(lo_[1], hi[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
        if abs(d) < 1e-9: continue
        u = ((gx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (gy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (gy - q[0, 1]) - (gx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; k = (u >= -1e-3) & (v >= -1e-3) & (u + v <= 1.001)
        if not k.any(): continue
        z = p[0, 2] + u * (p[1, 2] - p[0, 2]) + v * (p[2, 2] - p[0, 2]); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0])); k &= z > zb[sl]
        tu = uv[ix[t]]; su = tu[0] + u[..., None] * (tu[1] - tu[0]) + v[..., None] * (tu[2] - tu[0]); sm_ = cv2.remap(mod, (su[..., 0] * W - 0.5).astype(np.float32), (su[..., 1] * H - 0.5).astype(np.float32), cv2.INTER_LINEAR)
        zb[sl] = np.where(k, z, zb[sl]); img[sl] = np.where(k[..., None], sm_, img[sl])
    seen = zb > -8; gxs = X0 + (np.arange(nw) + 0.5) * PX; gys = Y1 - (np.arange(nh) + 0.5) * PX; GX, GY = np.meshgrid(gxs, gys)
    lum = (0.114 * img[..., 0] + 0.587 * img[..., 1] + 0.299 * img[..., 2]) / 255.0
    # the skin's own brightness with the brow closed over (everything darker and under 9 mm tall), smoothed; the brow's darkness against it
    kpx = lambda mm_: max(3, int(round(mm_ / 1000 / PX)) | 1); env = cv2.GaussianBlur(ndi.grey_closing(ndi.median_filter(lum, size=kpx(0.5)), size=(kpx(9.0), kpx(4.0))), (0, 0), 0.0012 / PX)
    dark = np.clip(1 - lum / np.maximum(env, 1e-4), 0, 1) * seen
    # the band the brow lies in: between the tool's two rows, a little below and above them, carried on level past its two ends
    o = np.argsort(LM[E['up'], 0]); ux, uy = LM[E['up'], 0][o], LM[E['up'], 1][o]; o = np.argsort(LM[E['lo'], 0]); lx, ly = LM[E['lo'], 0][o], LM[E['lo'], 1][o]
    top = np.interp(gxs, ux, uy) + 0.0045; bot = np.interp(gxs, lx, ly) - 0.0035; band = (GY < top[None]) & (GY > bot[None]) & seen
    lidx = LM[E['lid'], 0]; lidy = LM[E['lid'], 1]; o = np.argsort(lidx); lidTop = np.interp(gxs, lidx[o], lidy[o])                       # the eye's upper lid by the tool's line (the painted edge lies about a millimetre under it)
    prof = ndi.gaussian_filter1d((dark * band).sum(0) * PX, 0.0006 / PX)                    # the brow's darkness summed down each column: metres of full dark
    mid = 0.5 * (tx + hx); half = (gxs - mid) * s; body = float(np.median(prof[(half > 0) & (half < abs(hx - mid) - 0.003)]))
    cols = np.where(half > 0)[0]; cols = cols[np.argsort(half[cols])]                       # from the brow's middle toward the nose
    def falls(frac):
        below = np.where(prof[cols] < frac * body)[0]
        return float(gxs[cols[below[0]]]) if len(below) else float(gxs[cols[-1]])
    cx = float(LM[E['corner'], 0]); past = ((gxs - cx) * s > 0.003) & ((gxs - cx) * s < 0.010) & ((XMID - gxs) * s > 0.001); floor = float(np.median(prof[past])) if past.any() else 0.0
    body0 = body; body = body - floor; prof = prof - floor; xh, xe = falls(0.35), falls(0.10)
    if CHK: print('brow', e, ': its darkness down a column, mm, every millimetre from', mm((cx - gxs[cols[0]]) * s), 'mm out from the corner toward the nose:', ' '.join('%.2f' % (prof[cols[k_]] * 1000) for k_ in range(0, len(cols), int(round(0.001 / PX)))))
    jh = np.where((np.abs(gxs - xh) < 0.0015)[None] & band & (dark > 0.10)); yb0, yb1 = (float(GY[jh].min()), float(GY[jh].max())) if len(jh[0]) else (float(bot[np.argmin(np.abs(gxs - xh))]), float(top[np.argmin(np.abs(gxs - xh))]))
    print('brow', e, ': its body', mm(body0), 'mm of dark down a column over a floor of', mm(floor), '; its head (a third of the way up from the floor) ends', mm((cx - xh) * s), 'mm short of its eye\'s inner corner by the tool (+: further out than the corner), its last trace', mm((cx - xe) * s), '; at its head it stands from', mm(yb0 - float(np.interp(xh, gxs, lidTop))), 'to', mm(yb1 - float(np.interp(xh, gxs, lidTop))), 'mm over the lid\'s line')
    if dbg:
        i0, i1 = sorted((int(np.argmin(np.abs(gxs - (xh - s * 0.018)))), int(np.argmin(np.abs(gxs - (xh + s * 0.016))))))            # (the inner part: 18 mm of the brow, 16 past its head)
        z3 = lambda a_: cv2.resize(np.clip(a_[:, i0:i1], 0, 255).astype(np.uint8), None, fx=3, fy=3, interpolation=cv2.INTER_CUBIC); cv2.imwrite(dbg + f'{e}-before.png', z3(img))
    IN = INS[e]
    if ONLY or IN <= 0: continue
    # THE BROW DRAWN OUT TOWARD THE NOSE. sd: metres toward the nose from the still place (FROM back along the brow from its head); the last trace, at c, goes IN further
    # (the skin past its end is run out before the face's middle: the other brow's side is never moved)
    xa = xh - s * FROM; c_ = (xe - xa) * s; room = (XMID - xa) * s; run = min(max(0.004, 5 * IN), room - c_ - 0.0007); assert run > 1.6 * IN, ('no room between the brow\'s end and the face\'s middle to run the skin out', mm(room - c_))
    def one(sd):
        t_ = np.clip(sd / c_, 0, 1)
        return IN * np.where(sd <= 0, 0.0, np.where(sd <= c_, t_ ** 1.25, np.where(sd <= c_ + 0.0005, 1.0, 1 - smo((sd - c_ - 0.0005) / run))))
    dispx = lambda x_: s * one((np.asarray(x_, float) - xa) * s)
    # the rows it moves: the brow's own at its inner part, and FALL above and below; never as low as the lid's own shade (3 mm over the tool's line and it is nothing)
    inner = (half > (xa - mid) * s) & (half < (xe - mid) * s + 0.001); jb = np.where(inner[None] & band & (dark > 0.10)); yLo, yHi = float(GY[jb].min()) - 0.0008, float(GY[jb].max()) + 0.0008
    lidHi = float(lidTop[inner].max()); fall = min(FALL, yLo - (lidHi + 0.0030)); assert fall > 0.0012, ('the brow lies too near the lid to move without it', mm(yLo - lidHi))
    rowk = lambda y_: smo((np.asarray(y_, float) - (yLo - fall)) / fall) * smo(((yHi + FALL) - np.asarray(y_, float)) / FALL)
    Dx = dispx(gxs); wy = rowk(gys); mapx = np.empty((nh, nw), np.float32)
    for j in range(nh):
        xp = gxs + Dx * wy[j]; assert (np.diff(xp) > 0).all(), 'the stretch folds the paint over itself'
        mapx[j] = (np.interp(gxs, xp, gxs) - X0) / PX - 0.5
    mapy = np.broadcast_to(np.arange(nh, dtype=np.float32)[:, None], (nh, nw)).copy()
    out = cv2.remap(img, mapx, mapy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); out = np.where(seen[..., None], out, img)
    # where the sheet takes it back: wherever the paint moved more than a tenth of a millimetre, feathered half a millimetre
    moved = (np.abs(Dx)[None] * wy[:, None]) > 0.0001; soft = cv2.GaussianBlur(ndi.binary_dilation(moved, iterations=int(0.0006 / PX)).astype(np.float32), (0, 0), 0.0003 / PX) * seen
    # what it did, read on the brow's OWN rows alone (the rows that move whole: over the whole band the still shade under the brow is summed in, and the end read jumps)
    lum2 = (0.114 * out[..., 0] + 0.587 * out[..., 1] + 0.299 * out[..., 2]) / 255.0; dark2 = np.clip(1 - lum2 / np.maximum(env, 1e-4), 0, 1) * seen; own = band & (GY > yLo) & (GY < yHi)
    def ends(dk):
        pr = ndi.gaussian_filter1d((dk * own).sum(0) * PX, 0.0006 / PX); fl = float(np.median(pr[past])) if past.any() else 0.0; bd = float(np.median(pr[(half > 0) & (half < abs(hx - mid) - 0.003)])) - fl; pr = pr - fl
        def f_(frac):
            below = np.where(pr[cols] < frac * bd)[0]
            return float(gxs[cols[below[0]]]) if len(below) else float(gxs[cols[-1]])
        return f_(0.35), f_(0.10)
    (h0, e0), (h1, e1) = ends(dark), ends(dark2)
    if CHK: print('   the paint itself goes', mm(abs(float(dispx(h0)))), 'mm at its head and', mm(abs(float(dispx(e0)))), 'at its last trace (the ends read above are where a soft, uneven fade crosses a level: rougher than this)')
    print('   drawn', mm(IN), 'mm toward the nose from', mm(FROM), 'mm back along it: on its own rows its head went from', mm((cx - h0) * s), 'to', mm((cx - h1) * s), 'mm short of the corner, its last trace from', mm((cx - e0) * s), 'to', mm((cx - e1) * s), '; rows', mm(yLo - lidHi), 'to', mm(yHi - lidHi), 'mm over the lid\'s line, run out', mm(fall), 'below and', mm(FALL), 'above; the skin past it over', mm(run), 'mm')
    if dbg: cv2.imwrite(dbg + f'{e}-after.png', z3(out))
    # back onto the sheet, texel by texel (as eyetall.py's)
    for t in T:
        p = P[ix[t]]; q = uv[ix[t]] * [W, H]; lo_ = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); hi = np.minimum(np.ceil(q.max(0) + 1).astype(int) + 1, [W, H])
        if (hi <= lo_).any() or (hi - lo_).max() > 400: continue
        hxx, hyy = np.meshgrid(np.arange(lo_[0], hi[0]) + 0.5, np.arange(lo_[1], hi[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
        if abs(d) < 1e-9: continue
        u = ((hxx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (hyy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (hyy - q[0, 1]) - (hxx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d
        r = 1.2 / max(abs(d) ** 0.5, 1); kk = (u >= -r) & (v >= -r) & (u + v <= 1 + r)
        if not kk.any(): continue
        X = p[0, 0] + u * (p[1, 0] - p[0, 0]) + v * (p[2, 0] - p[0, 0]); Y = p[0, 1] + u * (p[1, 1] - p[0, 1]) + v * (p[2, 1] - p[0, 1]); mxx, myy = ((X - X0) / PX - 0.5).astype(np.float32), ((Y1 - Y) / PX - 0.5).astype(np.float32)
        sm_ = cv2.remap(out.astype(np.float32), mxx, myy, cv2.INTER_LINEAR); a_ = cv2.remap(soft, mxx, myy, cv2.INTER_LINEAR); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0]))
        # (only skin that faces the front view takes it: a texel of a triangle the view did not see keeps its paint)
        zt = p[0, 2] + u * (p[1, 2] - p[0, 2]) + v * (p[2, 2] - p[0, 2]); zs = cv2.remap(zb.astype(np.float32), mxx, myy, cv2.INTER_NEAREST); g_ = kk & (a_ > 0.02) & (zt > zs - 0.0015)
        mod[sl] = np.where(g_[..., None], mod[sl] * (1 - a_[..., None]) + sm_ * a_[..., None], mod[sl]); touched[sl] = np.maximum(touched[sl], g_)
if ONLY or max(INS) <= 0: sys.exit(0)
cv2.imwrite(sys.argv[4], np.clip(mod, 0, 255).astype(np.uint8)); print('browin: texels touched', int(touched.sum()))
