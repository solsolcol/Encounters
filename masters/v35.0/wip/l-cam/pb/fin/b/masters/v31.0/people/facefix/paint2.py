# R69 scratch: the glasses' frame (the triangles of {m}-frameC.npy) painted dark: each texel a dark charcoal by its own
# shading (the generator's paint kept only as light and shade, 16 levels of it), the gutters by the frame's own charts follow
import numpy as np, sys, json, os
from PIL import Image
from scipy import ndimage as nd
W, m, texin, out = sys.argv[1:5]
U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
fr = np.load(f'{W}/{m}-' + os.environ.get('FRAMEFILE', 'frameC') + '.npy'); T = np.where(fr)[0]
tex0 = np.asarray(Image.open(texin).convert('RGB')); TH, TW = tex0.shape[:2]; tex = tex0.astype(np.float32).copy()
Ui = U * [TW, TH]
def cover(tris, eps):
    cov = np.zeros((TH, TW), bool)
    for t in tris:
        us = Ui[I[t], 0] - 0.5; vs = Ui[I[t], 1] - 0.5
        i0, i1 = max(int(np.floor(us.min())), 0), min(int(np.ceil(us.max())), TW - 1); j0, j1 = max(int(np.floor(vs.min())), 0), min(int(np.ceil(vs.max())), TH - 1)
        gi, gj = np.meshgrid(np.arange(i0, i1 + 1), np.arange(j0, j1 + 1)); gi = gi.ravel(); gj = gj.ravel()
        d = (vs[1] - vs[2]) * (us[0] - us[2]) + (us[2] - us[1]) * (vs[0] - vs[2])
        if abs(d) < 1e-12: continue
        l0 = ((vs[1] - vs[2]) * (gi - us[2]) + (us[2] - us[1]) * (gj - vs[2])) / d; l1 = ((vs[2] - vs[0]) * (gi - us[2]) + (us[0] - us[2]) * (gj - vs[2])) / d; l2 = 1 - l0 - l1
        ins = (l0 >= -eps) & (l1 >= -eps) & (l2 >= -eps); cov[gj[ins], gi[ins]] = True
    return cov
fcov = cover(T, 0.05)
# (R74-R76) by the nose the rim's inner faces are fused onto it: painted whole, their triangles made jagged dark notches; left,
# they were pale gaps in the rim. Texel by texel instead: a texel there is the frame where the front view shows the frame
# (its silhouette, smoothed) and it lies within DZ of the frame's front surface; the rim's edge then follows a smooth line.
DZ = float(os.environ.get('FRAMEDZ', '0.005'))
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64)
Cc = (P[I[:, 0]] + P[I[:, 1]] + P[I[:, 2]]) / 3
sel = np.load(f'{W}/{m}-headsel.npy'); insel = np.zeros(len(I), bool); insel[sel] = True
zone = insel & ~fr & (np.abs(Cc[:, 0]) < 0.03) & (Cc[:, 1] > 1.53) & (Cc[:, 1] < 1.60) & (Cc[:, 2] > 0.06)
FV = np.load(f'{W}/{m}-v-front-all.npz'); FW, FH = int(FV['W']), int(FV['H']); FX0, FY1 = float(FV['X0']), float(FV['Y1'])
FT = np.full(FH * FW, -1, np.int64); FT[FV['p']] = FV['t']; FT = FT.reshape(FH, FW); FZ = np.full(FH * FW, -9.0); FZ[FV['p']] = FV['z']; FZ = FZ.reshape(FH, FW)
FPf = np.zeros((FH, FW), bool); FPf[FT >= 0] = fr[FT[FT >= 0]]
FM = nd.binary_opening(nd.binary_closing(FPf, iterations=4), iterations=3)
_, (iy, ix) = nd.distance_transform_edt(~FPf, return_indices=True); ZF = FZ[iy, ix]
FMd = nd.binary_dilation(FM, structure=np.ones((1, 17), bool))   # (R76) the rim's nose-side faces just beyond what the front view shows as frame
DZ2 = float(os.environ.get('FRAMEDZ2', '0.0015'))
nz = 0; zcov = np.zeros_like(fcov)
for t in np.where(zone)[0]:
    us = Ui[I[t], 0] - 0.5; vs = Ui[I[t], 1] - 0.5
    i0, i1 = max(int(np.floor(us.min())), 0), min(int(np.ceil(us.max())), TW - 1); j0, j1 = max(int(np.floor(vs.min())), 0), min(int(np.ceil(vs.max())), TH - 1)
    gi, gj = np.meshgrid(np.arange(i0, i1 + 1), np.arange(j0, j1 + 1)); gi = gi.ravel(); gj = gj.ravel()
    d = (vs[1] - vs[2]) * (us[0] - us[2]) + (us[2] - us[1]) * (vs[0] - vs[2])
    if abs(d) < 1e-12: continue
    l0 = ((vs[1] - vs[2]) * (gi - us[2]) + (us[2] - us[1]) * (gj - vs[2])) / d; l1 = ((vs[2] - vs[0]) * (gi - us[2]) + (us[0] - us[2]) * (gj - vs[2])) / d; l2 = 1 - l0 - l1
    ins = (l0 >= -0.05) & (l1 >= -0.05) & (l2 >= -0.05)
    if not ins.any(): continue
    gi, gj, l0, l1, l2 = gi[ins], gj[ins], l0[ins], l1[ins], l2[ins]
    X = l0[:, None] * P[I[t, 0]] + l1[:, None] * P[I[t, 1]] + l2[:, None] * P[I[t, 2]]
    px = np.round((X[:, 0] - FX0) / 0.0002 - 0.5).astype(int); py = np.round((FY1 - X[:, 1]) / 0.0002 - 0.5).astype(int)
    ok = (px >= 0) & (px < FW) & (py >= 0) & (py < FH)
    on = np.zeros(len(X), bool); dzv = ZF[py[ok], px[ok]] - X[ok, 2]
    on[ok] = (FM[py[ok], px[ok]] & (dzv <= DZ) & (dzv >= -0.0005)) | (FMd[py[ok], px[ok]] & (np.abs(X[ok, 0]) >= 0.008) & (X[ok, 1] > 1.547) & (dzv <= DZ2) & (dzv >= -0.0005))
    fcov[gj[on], gi[on]] = True; zcov[gj[on], gi[on]] = True; nz += int(on.sum())
print('zone texels painted as frame', nz)
# (R76) seen from the front, a thin dark tendril of those texels (under 5 px wide) running down the nose is not the rim: taken back
VV = np.load(f'{W}/{m}-v-front-all.npz'); VW, VH = int(VV['W']), int(VV['H'])
tx = np.clip((VV['uv'][:, 0] * TW).astype(np.int64), 0, TW - 1); ty = np.clip((VV['uv'][:, 1] * TH).astype(np.int64), 0, TH - 1)
D = np.zeros(VH * VW, bool); D[VV['p']] = fcov[ty, tx]; D = D.reshape(VH, VW)
thin = (D & ~nd.binary_opening(D, iterations=2)).ravel()[VV['p']] & zcov[ty, tx] & False   # (off: the rim's nose-side faces ARE thin from the front; the bars' rule stops above their bottom corners instead)
fcov[ty[thin], tx[thin]] = False; print('thin tendril texels taken back', int(thin.sum()))
# (R76) a few texels a view shows as a speck of skin wholly inside the dark frame (under 80 px): the frame's, in every view
nh = 0
for v in ('front', 'qleft', 'qright', 'left', 'right'):   # (never the views from above: a lens there is a thin slit, and cheek seen through it is no speck)
    VV = np.load(f'{W}/{m}-v-{v}-all.npz'); VW, VH = int(VV['W']), int(VV['H'])
    tx = np.clip((VV['uv'][:, 0] * TW).astype(np.int64), 0, TW - 1); ty = np.clip((VV['uv'][:, 1] * TH).astype(np.int64), 0, TH - 1)
    D = np.zeros(VH * VW, bool); D[VV['p']] = fcov[ty, tx]; D = D.reshape(VH, VW)
    bgv = np.ones(VH * VW, bool); bgv[VV['p']] = False; bgv = bgv.reshape(VH, VW)
    holes = nd.binary_fill_holes(D) & ~D & ~bgv
    lab, n = nd.label(holes)
    if not n: continue
    sz = np.bincount(lab.ravel())
    small = (sz <= 80); small[0] = False
    pick = small[lab]
    pidx = np.zeros(VH * VW, bool); pidx[VV['p']] = True
    flat = pick.ravel()[VV['p']]
    fcov[ty[flat], tx[flat]] = True; nh += int(flat.sum())
print('specks inside the frame painted', nh)
# (R76) a thin strip of the rim's own surface left between two painted parts of it (from his side: a pale line along the bar),
# up to 2.6 mm across, lying at the rim's own depth (within 2 mm of the frame round it, never skin deeper behind): the frame's
ng = 0
for v in ('front', 'qleft', 'qright', 'left', 'right'):
    VV = np.load(f'{W}/{m}-v-{v}-all.npz'); VW, VH = int(VV['W']), int(VV['H'])
    tx = np.clip((VV['uv'][:, 0] * TW).astype(np.int64), 0, TW - 1); ty = np.clip((VV['uv'][:, 1] * TH).astype(np.int64), 0, TH - 1)
    D = np.zeros(VH * VW, bool); D[VV['p']] = fcov[ty, tx]; D = D.reshape(VH, VW)
    bgv = np.ones(VH * VW, bool); bgv[VV['p']] = False; bgv = bgv.reshape(VH, VW)
    Zv = np.full(VH * VW, -9.0); Zv[VV['p']] = VV['z']; Zv = Zv.reshape(VH, VW)
    closed = nd.binary_closing(D, structure=np.ones((1, 13), bool)) | nd.binary_closing(D, structure=np.ones((13, 1), bool))
    gap = closed & ~D & ~bgv
    zf = nd.maximum_filter(np.where(D, Zv, -9.0), size=9)
    gap &= Zv >= zf - 0.002
    flat = gap.ravel()[VV['p']]
    fcov[ty[flat], tx[flat]] = True; ng += int(flat.sum())
print('thin gaps in the frame painted', ng)
L = tex0.astype(np.float32) @ np.array([0.299, 0.587, 0.114], np.float32)
base = np.array([36, 34, 35], np.float32)
shade = (L / 255.0 - 0.5) * 16.0
dark = np.clip(base[None, None, :] + shade[..., None], 14, 60)
tex[fcov] = dark[fcov]
# the gutters: an uncovered texel (no triangle of the whole body) whose nearest covered texel is the frame's
ys, xs = np.nonzero(fcov); bb = (max(ys.min() - 8, 0), min(ys.max() + 9, TH), max(xs.min() - 8, 0), min(xs.max() + 9, TW))
uvmin = np.minimum(np.minimum(Ui[I[:, 0]], Ui[I[:, 1]]), Ui[I[:, 2]]); uvmax = np.maximum(np.maximum(Ui[I[:, 0]], Ui[I[:, 1]]), Ui[I[:, 2]])
near = np.where((uvmax[:, 0] >= bb[2] - 1) & (uvmin[:, 0] <= bb[3] + 1) & (uvmax[:, 1] >= bb[0] - 1) & (uvmin[:, 1] <= bb[1] + 1))[0]
allc = cover(near, 0.05)[bb[0]:bb[1], bb[2]:bb[3]]
dist, (iy, ix) = nd.distance_transform_edt(~allc, return_indices=True); fsub = fcov[bb[0]:bb[1], bb[2]:bb[3]]
gut = (~allc) & (dist <= 4) & fsub[iy, ix]; gy, gx = np.nonzero(gut)
tex[bb[0] + gy, bb[2] + gx] = tex[bb[0] + iy[gy, gx], bb[2] + ix[gy, gx]]
new = np.clip(np.round(tex), 0, 255).astype(np.uint8); Image.fromarray(new).save(f'{out}-tex-clean.png')
ch = np.load(f'{out}-changed.npy') if False else None
print(json.dumps(dict(frame_tris=int(len(T)), frame_texels=int(fcov.sum()), gutter=int(len(gy)))))
