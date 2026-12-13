# R63 scratch: fill the stroke mask in the front picture from the skin round it (a smooth fill plus nearby grain),
# then repaint ONLY the texels of skin triangles that are the front skin at a masked place; gutters next to them follow.
import numpy as np, json, sys
from PIL import Image
from scipy import ndimage as nd
from scipy.sparse import lil_matrix
from scipy.sparse.linalg import spsolve
W, m, maskp, out = sys.argv[1:5]
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64); U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
frame = np.load(f'{W}/{m}-frame.npy'); sel = np.load(f'{W}/{m}-headsel.npy')
tex0 = np.asarray(Image.open(f'{W}/{m}-p0-tex.webp').convert('RGB')); TH, TW = tex0.shape[:2]; tex = tex0.astype(np.float32).copy()
X0, Y1, RES = -0.115, 1.71, 0.0002
im = np.asarray(Image.open(f'{W}/{m}-front-skin.png').convert('RGB')).astype(np.float32); H_, W_ = im.shape[:2]
bg = (im[..., 0] == 0) & (im[..., 1] == 0) & (im[..., 2] == 60)
mask = np.load(maskp)
unk = nd.binary_dilation(mask, iterations=1) & ~bg
# 1. the smooth fill (Laplace, the known skin round it as the edge; no-triangle pixels are not an edge)
ys, xs = np.nonzero(unk); n = len(ys); idx = -np.ones((H_, W_), np.int64); idx[ys, xs] = np.arange(n)
A = lil_matrix((n, n)); bR = np.zeros((n, 3))
for k in range(n):
    y, x = ys[k], xs[k]; deg = 0
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        yy, xx = y + dy, x + dx
        if yy < 0 or yy >= H_ or xx < 0 or xx >= W_ or bg[yy, xx]: continue
        deg += 1
        if unk[yy, xx]: A[k, idx[yy, xx]] = -1
        else: bR[k] += im[yy, xx]
    A[k, k] = max(deg, 1)
A = A.tocsr(); fill = np.stack([spsolve(A, bR[:, c]) for c in range(3)], 1)
smooth = im.copy(); smooth[ys, xs] = fill
# 2. the skin's grain, taken from the nearest unmasked skin a stroke's width away, at 0.8 strength
hp = im - nd.gaussian_filter(im, sigma=(1.2, 1.2, 0))
okk = ~unk & ~bg; grain = np.zeros((n, 3), np.float32); got = 0
for k in range(n):
    y, x = ys[k], xs[k]
    for d in range(9, 24, 2):
        hit = False
        for dy, dx in ((-d, 0), (d, 0), (0, -d), (0, d)):
            yy, xx = y + dy, x + dx
            if 0 <= yy < H_ and 0 <= xx < W_ and okk[yy, xx]: grain[k] = hp[yy, xx]; hit = True; got += 1; break
        if hit: break
clean = smooth.copy(); clean[ys, xs] = np.clip(fill + 0.8 * grain, 0, 255)
Image.fromarray(clean.astype(np.uint8)).save(f'{out}-front-clean.png')
print('front pixels filled', n, 'with grain', got)
# 3. the front skin's depth at each picture pixel (the same raster as the pictures)
A3, B3, C3 = P[I[:, 0]], P[I[:, 1]], P[I[:, 2]]
skin = sel[~frame[sel]]
zbuf = np.full(H_ * W_, -9.0)
for t in skin:
    a, b, c = A3[t], B3[t], C3[t]
    xs3 = (np.array([a[0], b[0], c[0]]) - X0) / RES - 0.5; ys3 = (Y1 - np.array([a[1], b[1], c[1]])) / RES - 0.5
    x0, x1 = max(int(np.floor(xs3.min())), 0), min(int(np.ceil(xs3.max())), W_ - 1); y0, y1 = max(int(np.floor(ys3.min())), 0), min(int(np.ceil(ys3.max())), H_ - 1)
    if x1 < x0 or y1 < y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); gx = gx.ravel(); gy = gy.ravel()
    d = (ys3[1] - ys3[2]) * (xs3[0] - xs3[2]) + (xs3[2] - xs3[1]) * (ys3[0] - ys3[2])
    if abs(d) < 1e-12: continue
    l0 = ((ys3[1] - ys3[2]) * (gx - xs3[2]) + (xs3[2] - xs3[1]) * (gy - ys3[2])) / d; l1 = ((ys3[2] - ys3[0]) * (gx - xs3[2]) + (xs3[0] - xs3[2]) * (gy - ys3[2])) / d; l2 = 1 - l0 - l1
    ins = (l0 >= -1e-9) & (l1 >= -1e-9) & (l2 >= -1e-9)
    if not ins.any(): continue
    pp = gy[ins] * W_ + gx[ins]; z = l0[ins] * a[2] + l1[ins] * b[2] + l2[ins] * c[2]
    np.maximum.at(zbuf, pp, z)
zbuf = zbuf.reshape(H_, W_)
# 4. texels: every skin triangle of the head whose front picture touches the mask
big = nd.binary_dilation(unk, iterations=3)
def bil(img, fx, fy):
    x0 = np.clip(np.floor(fx).astype(int), 0, W_ - 2); y0 = np.clip(np.floor(fy).astype(int), 0, H_ - 2); ax = np.clip(fx - x0, 0, 1)[:, None]; ay = np.clip(fy - y0, 0, 1)[:, None]
    return img[y0, x0] * (1 - ax) * (1 - ay) + img[y0, x0 + 1] * ax * (1 - ay) + img[y0 + 1, x0] * (1 - ax) * ay + img[y0 + 1, x0 + 1] * ax * ay
changed = np.zeros((TH, TW), bool); nt = 0
for t in skin:
    a, b, c = A3[t], B3[t], C3[t]
    fxs = (np.array([a[0], b[0], c[0]]) - X0) / RES - 0.5; fys = (Y1 - np.array([a[1], b[1], c[1]])) / RES - 0.5
    fx0, fx1 = max(int(np.floor(fxs.min())) - 1, 0), min(int(np.ceil(fxs.max())) + 1, W_ - 1); fy0, fy1 = max(int(np.floor(fys.min())) - 1, 0), min(int(np.ceil(fys.max())) + 1, H_ - 1)
    if fx1 < fx0 or fy1 < fy0 or not big[fy0:fy1 + 1, fx0:fx1 + 1].any(): continue
    nt += 1
    ua, ub, uc = U[I[t, 0]] * [TW, TH], U[I[t, 1]] * [TW, TH], U[I[t, 2]] * [TW, TH]
    us = np.array([ua[0], ub[0], uc[0]]) - 0.5; vs = np.array([ua[1], ub[1], uc[1]]) - 0.5
    i0, i1 = max(int(np.floor(us.min())), 0), min(int(np.ceil(us.max())), TW - 1); j0, j1 = max(int(np.floor(vs.min())), 0), min(int(np.ceil(vs.max())), TH - 1)
    gi, gj = np.meshgrid(np.arange(i0, i1 + 1), np.arange(j0, j1 + 1)); gi = gi.ravel(); gj = gj.ravel()
    d = (vs[1] - vs[2]) * (us[0] - us[2]) + (us[2] - us[1]) * (vs[0] - vs[2])
    if abs(d) < 1e-12: continue
    l0 = ((vs[1] - vs[2]) * (gi - us[2]) + (us[2] - us[1]) * (gj - vs[2])) / d; l1 = ((vs[2] - vs[0]) * (gi - us[2]) + (us[0] - us[2]) * (gj - vs[2])) / d; l2 = 1 - l0 - l1
    ins = (l0 >= -0.05) & (l1 >= -0.05) & (l2 >= -0.05)
    if not ins.any(): continue
    gi, gj, l0, l1, l2 = gi[ins], gj[ins], l0[ins], l1[ins], l2[ins]
    X = l0[:, None] * a + l1[:, None] * b + l2[:, None] * c
    fx = (X[:, 0] - X0) / RES - 0.5; fy = (Y1 - X[:, 1]) / RES - 0.5
    rx = np.clip(np.round(fx).astype(int), 0, W_ - 1); ry = np.clip(np.round(fy).astype(int), 0, H_ - 1)
    on = unk[ry, rx] & (X[:, 2] >= zbuf[ry, rx] - 0.0015)
    if not on.any(): continue
    tex[gj[on], gi[on]] = bil(clean, fx[on], fy[on]); changed[gj[on], gi[on]] = True
print('skin triangles touched', nt, 'texels repainted', int(changed.sum()))
# 5. gutters: an uncovered texel whose nearest covered texel was repainted takes that texel's new colour
ys2, xs2 = np.nonzero(changed); bb = (max(ys2.min() - 8, 0), min(ys2.max() + 9, TH), max(xs2.min() - 8, 0), min(xs2.max() + 9, TW))
cov = np.zeros((TH, TW), bool)
Ui = U * [TW, TH]
uvmin = np.minimum(np.minimum(Ui[I[:, 0]], Ui[I[:, 1]]), Ui[I[:, 2]]); uvmax = np.maximum(np.maximum(Ui[I[:, 0]], Ui[I[:, 1]]), Ui[I[:, 2]])
near = np.where((uvmax[:, 0] >= bb[2] - 1) & (uvmin[:, 0] <= bb[3] + 1) & (uvmax[:, 1] >= bb[0] - 1) & (uvmin[:, 1] <= bb[1] + 1))[0]
for t in near:
    us = np.array([Ui[I[t, 0], 0], Ui[I[t, 1], 0], Ui[I[t, 2], 0]]) - 0.5; vs = np.array([Ui[I[t, 0], 1], Ui[I[t, 1], 1], Ui[I[t, 2], 1]]) - 0.5
    i0, i1 = max(int(np.floor(us.min())), 0), min(int(np.ceil(us.max())), TW - 1); j0, j1 = max(int(np.floor(vs.min())), 0), min(int(np.ceil(vs.max())), TH - 1)
    gi, gj = np.meshgrid(np.arange(i0, i1 + 1), np.arange(j0, j1 + 1)); gi = gi.ravel(); gj = gj.ravel()
    d = (vs[1] - vs[2]) * (us[0] - us[2]) + (us[2] - us[1]) * (vs[0] - vs[2])
    if abs(d) < 1e-12: continue
    l0 = ((vs[1] - vs[2]) * (gi - us[2]) + (us[2] - us[1]) * (gj - vs[2])) / d; l1 = ((vs[2] - vs[0]) * (gi - us[2]) + (us[0] - us[2]) * (gj - vs[2])) / d; l2 = 1 - l0 - l1
    ins = (l0 >= -0.05) & (l1 >= -0.05) & (l2 >= -0.05)
    cov[gj[ins], gi[ins]] = True
sub = cov[bb[0]:bb[1], bb[2]:bb[3]]
dist, (iy, ix) = nd.distance_transform_edt(~sub, return_indices=True)
ch = changed[bb[0]:bb[1], bb[2]:bb[3]]
gut = (~sub) & (dist <= 4) & ch[iy, ix]
gy, gx = np.nonzero(gut)
tex[bb[0] + gy, bb[2] + gx] = tex[bb[0] + iy[gy, gx], bb[2] + ix[gy, gx]]
changed2 = changed.copy(); changed2[bb[0] + gy, bb[2] + gx] = True
print('gutter texels following', len(gy))
new = np.clip(np.round(tex), 0, 255).astype(np.uint8)
Image.fromarray(new).save(f'{out}-tex-clean.png'); np.save(f'{out}-changed.npy', changed2)
diff = np.abs(new.astype(int) - tex0.astype(int)).max(2)
print('texels differing from the sheet', int((diff > 0).sum()), 'all inside the repainted set:', bool(((diff > 0) & ~changed2).sum() == 0))
