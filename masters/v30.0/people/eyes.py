#!/usr/bin/env python3
"""v30.0 · masters/v30.0/people/eyes.py · DARREN'S EYES ROLLED UP: a second copy of a body's sheet with each iris and pupil
painted out to the white of his own eye, a faint red at the rims, nothing else changed (plan §5 beat 1: "his eyes roll up
(the whites)"; the half-conscious stretch). Read from the body as drawn, not guessed on the sheet:
  1. the body's surface at its bind (eyedump.mjs: points skinned at rest, metres, his front +z) is drawn from straight in
     front, orthographic, over each eye (0.04 mm a pixel), every pixel knowing the triangle and the place in it it shows;
  2. each eye's opening is found in that picture: its white (light, little colour) and, between the white on the left and
     the white on the right of each row, the iris and pupil (dark);
  3. every sheet texel those iris pixels land on is painted the median colour of that eye's own white, lifted a little
     toward the white's lighter half; the white's outer band against the lids (0.5 mm) is warmed a little toward red;
     the sheet is written beside the body's own, the same size, and the two are compared: every texel changed is counted
     and must lie in the two eyes' patches of the sheet.
  <python with numpy and PIL> -I masters/v30.0/people/eyes.py <dumpdir> <out.webp> [<check.png>]"""
import sys, os, numpy as np
from PIL import Image

# (24 Dec 2026) KNOWN=<the face recipe's eyes.npz>: a face made by tools/face/newface.sh has each iris and both edges of its opening on record, so nothing is guessed from the colours (his left iris was found 7 mm too high, and most of it left)
KNOWN = [dict(e) for e in np.load(os.environ['KNOWN'], allow_pickle=True)['eyes']] if os.environ.get('KNOWN') else None
D, OUT = sys.argv[1], sys.argv[2]; CHECK = sys.argv[3] if len(sys.argv) > 3 else None
pos = np.fromfile(D + '/pos.f32', np.float32).reshape(-1, 3)
uv = np.fromfile(D + '/uv.f32', np.float32).reshape(-1, 2)
idx = np.fromfile(D + '/idx.u32', np.uint32).reshape(-1, 3)
base = [f for f in os.listdir(D) if f.startswith('base.')][0]
sheet = np.asarray(Image.open(os.path.join(D, base)).convert('RGB')).astype(np.float32); SH, SW = sheet.shape[:2]
RES = 0.00004
# the face: the highest points' front; the eyes stand about 0.125 m under the top of the head (measured below, not assumed)
top = float(open(D + '/top.txt').read()) if os.path.exists(D + '/top.txt') else pos[:, 1].max()
win = (-0.075, 0.075, top - 0.20, top - 0.08)                       # x0, x1, y0, y1 in metres
W = int((win[1] - win[0]) / RES); H = int((win[3] - win[2]) / RES)
tri = pos[idx]                                                       # T x 3 x 3
cz = tri[:, :, 2].mean(1)
sel = np.where((tri[:, :, 0].max(1) > win[0]) & (tri[:, :, 0].min(1) < win[1]) & (tri[:, :, 1].max(1) > win[2]) & (tri[:, :, 1].min(1) < win[3]) & (cz > 0.0))[0]
zbuf = np.full((H, W), -1e9, np.float32); tid = np.full((H, W), -1, np.int64); bary = np.zeros((H, W, 3), np.float32)
for t in sel:
    a, b, c = tri[t]
    # front-facing only (seen from +z)
    if (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) <= 0: continue
    px = (tri[t][:, 0] - win[0]) / RES; py = (win[3] - tri[t][:, 1]) / RES
    x0, x1 = int(max(0, np.floor(px.min()))), int(min(W - 1, np.ceil(px.max()))); y0, y1 = int(max(0, np.floor(py.min()))), int(min(H - 1, np.ceil(py.max())))
    if x1 < x0 or y1 < y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1 + 1) + 0.5, np.arange(y0, y1 + 1) + 0.5)
    d = (py[1] - py[2]) * (px[0] - px[2]) + (px[2] - px[1]) * (py[0] - py[2])
    if abs(d) < 1e-12: continue
    l0 = ((py[1] - py[2]) * (gx - px[2]) + (px[2] - px[1]) * (gy - py[2])) / d
    l1 = ((py[2] - py[0]) * (gx - px[2]) + (px[0] - px[2]) * (gy - py[2])) / d
    l2 = 1 - l0 - l1
    ins = (l0 >= -1e-6) & (l1 >= -1e-6) & (l2 >= -1e-6)
    z = l0 * tri[t][0, 2] + l1 * tri[t][1, 2] + l2 * tri[t][2, 2]
    zb = zbuf[y0:y1 + 1, x0:x1 + 1]; upd = ins & (z > zb)
    zb[upd] = z[upd]; tid[y0:y1 + 1, x0:x1 + 1][upd] = t
    bb = bary[y0:y1 + 1, x0:x1 + 1]; bb[upd] = np.stack([l0, l1, l2], -1)[upd]
hit = tid >= 0
U = np.zeros((H, W, 2), np.float32)
U[hit] = (uv[idx[tid[hit]]] * bary[hit][:, :, None]).sum(1)
tx = np.clip((U[..., 0] * SW).astype(int), 0, SW - 1); ty = np.clip((U[..., 1] * SH).astype(int), 0, SH - 1)
img = np.where(hit[..., None], sheet[ty, tx], 90.0)
if CHECK: Image.fromarray(img.astype(np.uint8)).save(CHECK.replace('.png', '-face.png'))
# the eyes: light, low-colour pixels (the whites) in the two halves of the face's upper middle
L = img.mean(-1); C = img.max(-1) - img.min(-1)
white = hit & (L > 150) & (C < 55)
out = sheet.copy(); report = []
for side, (xa, xb) in (('his left', (0.008, 0.06)), ('his right', (-0.06, -0.008))):
    # (he faces +z: +x is his left, drawn on the picture's right)
    ca, cb = int((xa - win[0]) / RES), int((xb - win[0]) / RES)
    wm = np.zeros_like(white); wm[:, ca:cb] = white[:, ca:cb]
    rows = np.where(wm.sum(1) > 6)[0]
    if not len(rows): report.append((side, 'NO WHITE FOUND')); continue
    # keep the largest band of rows (the opening), not a stray light fleck on a brow
    groups = np.split(rows, np.where(np.diff(rows) > 8)[0] + 1); band = max(groups, key=lambda g: wm[g].sum())
    r0, r1 = band[0], band[-1]
    iris = np.zeros_like(white); opening = np.zeros_like(white); pts = []
    for r in range(r0, r1 + 1):
        cs = np.where(wm[r])[0]
        if len(cs) < 2: continue
        a, b = cs.min(), cs.max(); opening[r, a:b + 1] = True
        # a dark gap with white on both sides: the iris's chord on this row (its two ends lie on the iris's circle)
        gaps = np.where(np.diff(cs) > 20)[0]
        if len(gaps): g = gaps[np.argmax(np.diff(cs)[gaps])]; pts += [(cs[g] + 1, r), (cs[g + 1] - 1, r)]
    # THE IRIS IS A CIRCLE, most of it under the upper lid: fitted to the chords' ends (least squares), then every pixel of
    # the disc that is not lid skin is the iris, except a band 0.3 mm deep under the skin of the lid (its lash line)
    P_ = np.array(pts, float)
    if len(P_) >= 6:
        A = np.c_[2 * P_[:, 0], 2 * P_[:, 1], np.ones(len(P_))]; bb_ = (P_ ** 2).sum(1)
        cx, cy, k = np.linalg.lstsq(A, bb_, rcond=None)[0]; rad = np.sqrt(k + cx * cx + cy * cy)
    else:
        cx, cy, rad = P_[:, 0].mean(), P_[:, 1].mean(), (P_[:, 0].max() - P_[:, 0].min()) / 2
    # the radius is held to the widest chord seen (the fit can run large where only the lower arc is open)
    half = max((abs(P_[i + 1, 0] - P_[i, 0]) / 2 for i in range(0, len(P_) - 1, 2)), default=rad)
    rad = min(rad, half * 1.05) * 1.03
    kn = next((e for e in KNOWN if (e['s'] > 0) == (xa > 0)), None) if KNOWN else None
    if kn: cx, cy, rad = (kn['xi'] - win[0]) / RES, (win[3] - kn['yi']) / RES, (kn['ir'] + 0.0013) / RES
    yy_, xx_ = np.mgrid[0:H, 0:W]
    disc = (xx_ - cx) ** 2 + (yy_ - cy) ** 2 <= rad * rad
    # the upper lid's line: in each column of the disc, the first near-black pixel from the top (the lashes); the iris
    # shows from LASH under it. A column with no lash line in it is not in the opening, and is left as it is
    lash = np.ones_like(white); LASH = int(0.00035 / RES)
    for c in range(int(cx - rad), int(cx + rad) + 1):
        if c < 0 or c >= W: continue
        col = np.where(disc[:, c])[0]
        if not len(col): continue
        dk = [y for y in col if L[y, c] < 75]
        if not dk: continue
        lash[dk[0] + LASH:, c] = False
    if kn:
        gx_ = win[0] + (np.arange(W) + 0.5) * RES; up_ = np.interp(gx_, kn['ex'], kn['ey']); lo_ = np.interp(gx_, kn['bx'], kn['by']); gy_ = (win[3] - (np.arange(H) + 0.5) * RES)[:, None]; lash = ~((gy_ < up_[None] - 0.0001) & (gy_ > lo_[None] + 0.0001) & (gx_[None] > kn['xa'] - 0.004) & (gx_[None] < kn['xb'] + 0.004))
    gapm = np.zeros_like(white)                            # every dark run between white on its left and its right
    for r in range(r0, r1 + 1):
        cs = np.where(wm[r])[0]
        if len(cs) < 2: continue
        for i_ in np.where(np.diff(cs) > 4)[0]: gapm[r, cs[i_] + 1:cs[i_ + 1]] = True
    gapm &= (L < 165) & (not kn)
    iris = (disc | gapm) & hit & ~lash & ~(wm & (L > 185))
    if not kn: iris[:max(0, r0 - int(0.0008 / RES))] = False          # never above the lid: no higher than 0.8 mm over the white's top
    opening |= disc & ~lash
    # grow by 2 pixels inside the disc so no dark rim is left for the sheet's filtering to draw
    g = iris.copy()
    for _ in range(2): g = (g | np.roll(g, 1, 0) | np.roll(g, -1, 0) | np.roll(g, 1, 1) | np.roll(g, -1, 1))
    iris = g & (disc | gapm) & ~lash
    q75 = np.percentile(L[wm], 70); ww_ = wm & (L >= q75); print(side, "white L percentiles", np.percentile(L[wm], [10, 50, 70, 90]).round(), "C", np.percentile(C[wm], [10, 50, 90]).round()); wcol = np.median(img[ww_], axis=0); hi = np.percentile(img[ww_], 80, axis=0)
    paint = 0.6 * wcol + 0.4 * hi
    # the rims: the opening's white within 0.5 mm of its top or bottom edge
    edge = opening & ~(np.roll(opening, 12, 0) & np.roll(opening, -12, 0))
    red = np.array([200, 96, 92], np.float32)
    # THE WHITE CARRIED ACROSS: each row of the iris filled from the white beside it, left to right (the sclera's own
    # shading kept); a row with white on one side only, or none, takes the nearest row that has both, lifted toward the
    # lighter white by a fifth
    fill = np.zeros((H, W, 3), np.float32); good = {}
    for r in range(H):
        cs = np.where(iris[r])[0]
        if not len(cs): continue
        a, b = cs.min(), cs.max()
        lw = np.where(wm[r, max(0, a - 60):a])[0]; rw = np.where(wm[r, b + 1:b + 61])[0]
        if len(lw) and len(rw):
            cl = img[r, max(0, a - 60) + lw[-4:]].mean(0); cr = img[r, b + 1 + rw[:4]].mean(0); good[r] = (cl, cr)
    rows_good = np.array(sorted(good)) if good else None
    # (R19, 4 Dec 2026: "The rolled up eye colour is not even done properly": the first fill gave rows without white on both
    #  sides the nearest good row's colours, so the patch came out one flat grey-lilac with a hard edge. Now a row's two whites
    #  are read off the rows above and below it, eased between them; the white is shaded as a real eye's is, darkest under
    #  the upper lid, a little toward the lower; a thin crescent of the iris's lower edge is left showing under the upper
    #  lid, the eye rolled up and not painted blank; and the whole patch is feathered into the eye over two pixels)
    def whites_at(r):
        if rows_good is None: return paint, paint
        if r in good: return good[r]
        up = rows_good[rows_good < r]; dn = rows_good[rows_good > r]
        if len(up) and len(dn):
            ra, rb = up[-1], dn[0]; k = (r - ra) / (rb - ra)
            return tuple((1 - k) * np.array(good[ra][i]) + k * np.array(good[rb][i]) for i in range(2))
        rr = (up[-1] if len(up) else dn[0]); return good[rr]
    for r in range(H):
        cs = np.where(iris[r])[0]
        if not len(cs): continue
        a, b = cs.min(), cs.max(); cl, cr = whites_at(r)
        t_ = np.linspace(0, 1, b - a + 1)[:, None]
        fill[r, a:b + 1] = (1 - t_) * cl + t_ * cr
    fill = 0.88 * fill + 0.12 * hi
    # THE SHADING, column by column over the PAINTED white itself (its first row is where the upper lid's shadow lies, its
    # last the lower lid): darkest under the upper lid, a little toward the lower (the opening's own top lies 2 to 3 mm
    # higher, under the lashes, so a shading read from it left the white flat: R19)
    shade = np.ones((H, W), np.float32)
    sm = lambda e0, e1, x: np.clip((x - e0) / (e1 - e0), 0, 1) ** 2 * (3 - 2 * np.clip((x - e0) / (e1 - e0), 0, 1))
    for c in range(W):
        rr2 = np.where(iris[:, c])[0]
        if len(rr2) < 3: continue
        t0, t1 = rr2.min(), rr2.max(); s_ = (np.arange(H) - t0) / max(1, t1 - t0)
        shade[:, c] = 1 - 0.40 * (1 - sm(0.0, 0.6, s_)) - 0.06 * sm(0.8, 1.0, s_)
    fill = fill * shade[..., None]
    # THE IRIS'S LOWER EDGE, rolled up under the lid: its own circle lifted until SLIV of it shows under the top of the painted
    # white at its middle column (a thin dark crescent: the eye rolled up, not painted blank)
    SLIV = int(0.00050 / RES)
    cxi = int(round(cx)); col = np.where(iris[:, cxi])[0] if 0 <= cxi < W else np.array([], int)
    dk_ = disc & hit & ~lash & (L < 120)
    irisCol = np.median(img[dk_], axis=0) if dk_.any() else np.array([70, 50, 40], np.float32)
    ink = np.zeros((H, W), np.float32); lidY = None
    if len(col):
        lidY = col.min(); cy2 = lidY + SLIV - rad
        d2 = np.sqrt((xx_ - cx) ** 2 + (yy_ - cy2) ** 2) - rad      # < 0 inside the lifted circle
        ink = np.clip(0.5 - d2 / 3.0, 0, 1) * iris                    # a soft edge three pixels wide
        fill = fill * (1 - ink[..., None]) + irisCol * ink[..., None]
    rr = col
    # feathered into the eye: the patch's own edge blended over two pixels with what was there
    inner = iris.copy()
    for _ in range(2): inner = inner & np.roll(inner, 1, 0) & np.roll(inner, -1, 0) & np.roll(inner, 1, 1) & np.roll(inner, -1, 1)
    alpha = np.where(inner, 1.0, 0.6)[..., None]
    fill = alpha * fill + (1 - alpha) * img
    acc = {}
    ys, xs = np.where(iris); n_iris = len(ys)
    for (yy, xx) in zip(ys, xs):
        k_ = (ty[yy, xx], tx[yy, xx]); acc.setdefault(k_, []).append(fill[yy, xx])
    for k_, v_ in acc.items(): out[k_] = np.mean(v_, 0)
    ys, xs = np.where(edge & ~iris & wm)
    for (yy, xx) in zip(ys, xs):
        out[ty[yy, xx], tx[yy, xx]] = 0.8 * sheet[ty[yy, xx], tx[yy, xx]] + 0.2 * red
    # the texels the iris pixels landed on, and their neighbours that were iris-dark too (the sheet's filtering reaches one
    # texel round): a texel next to a painted one, darker than the white by half, inside the eye's sheet patch, is painted
    tys, txs = ty[iris], tx[iris]
    y0p, y1p, x0p, x1p = tys.min() - 2, tys.max() + 3, txs.min() - 2, txs.max() + 3
    patch = out[y0p:y1p, x0p:x1p]; orig = sheet[y0p:y1p, x0p:x1p]; painted = np.zeros(patch.shape[:2], bool)
    painted[tys - y0p, txs - x0p] = True
    near = painted.copy()
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1): near |= np.roll(np.roll(painted, dy, 0), dx, 1)
    dark = orig.mean(-1) < 0.5 * paint.mean()
    nb = np.argwhere(near & ~painted & dark)
    for (py_, px_) in nb:                                  # each takes its painted neighbours' mean
        y0_, x0_ = max(0, py_ - 1), max(0, px_ - 1); m_ = painted[y0_:py_ + 2, x0_:px_ + 2]
        patch[py_, px_] = patch[y0_:py_ + 2, x0_:px_ + 2][m_].mean(0) if m_.any() else paint
    report.append((side, 'iris circle r %.1f mm at (%.0f, %.0f), %d chord ends; opening rows %d..%d (%.1f mm tall), iris %d pixels -> %d texels painted %s, white %s' % (
        rad * RES * 1000, cx, cy, len(pts), r0, r1, (r1 - r0) * RES * 1000, n_iris, int(painted.sum() + (near & ~painted & dark).sum()), paint.astype(int).tolist(), wcol.astype(int).tolist())))
    if CHECK:
        img2 = img.copy(); img2[iris] = [255, 0, 255]; img2[edge & wm & ~iris] = [255, 255, 0]
        Image.fromarray(img2.astype(np.uint8)).save(CHECK.replace('.png', '-%s.png' % side.replace(' ', '')))
for r in report: print(*r)
changed = np.any(np.abs(out - sheet) > 0.5, -1); ys, xs = np.where(changed)
print('texels changed: %d, inside the sheet box x %d..%d y %d..%d' % (changed.sum(), xs.min(), xs.max(), ys.min(), ys.max()))
Image.fromarray(np.clip(np.rint(out), 0, 255).astype(np.uint8)).save(OUT, 'WEBP', quality=95, method=6)
if CHECK:
    # the face again through the new sheet
    img3 = np.where(hit[..., None], out[ty, tx], 90.0); Image.fromarray(img3.astype(np.uint8)).save(CHECK)
