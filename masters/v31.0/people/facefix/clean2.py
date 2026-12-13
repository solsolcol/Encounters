# R63/R65 scratch: the clean-up from any of the views dfacelayer2.py made (front, left, right, qleft, qright), in order,
# each view's regions masked (pixels darker than the skin round each region), filled from the skin round them (Laplace + grain)
# and ONLY the texels of skin triangles that are the near skin at a masked place of THAT view repainted; gutters follow at the end.
import numpy as np, json, sys
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.sparse import lil_matrix
from scipy.sparse.linalg import spsolve
W, m, polyp, texin, out = sys.argv[1:6]
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64); U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
frame = np.load(f'{W}/{m}-frame2.npy'); sel = np.load(f'{W}/{m}-headsel.npy'); skin = sel[~frame[sel]]
tex0 = np.asarray(Image.open(texin).convert('RGB')); TH, TW = tex0.shape[:2]; tex = tex0.astype(np.float32).copy()
POLYS = json.load(open(polyp)); RES = 0.0002
changed = np.zeros((TH, TW), bool); report = {}
for view, regions in POLYS.items():
    M = np.load(f'{W}/{m}-v-{view}-skin.npz'); W_, H_, X0, Y1, R = int(M['W']), int(M['H']), float(M['X0']), float(M['Y1']), M['R']
    tx = np.clip((M['uv'][:, 0] * TW).astype(np.int64), 0, TW - 1); ty = np.clip((M['uv'][:, 1] * TH).astype(np.int64), 0, TH - 1)
    im = np.zeros((H_ * W_, 3), np.float32); bg = np.ones(H_ * W_, bool); im[M['p']] = tex[ty, tx]; bg[M['p']] = False
    zb = np.full(H_ * W_, -9.0); zb[M['p']] = M['z']; im = im.reshape(H_, W_, 3); bg = bg.reshape(H_, W_); zb = zb.reshape(H_, W_)
    L = im @ np.array([0.299, 0.587, 0.114], np.float32)
    mask = np.zeros((H_, W_), bool)
    for name, Rg in regions.items():
        pm = Image.new('L', (W_, H_), 0); ImageDraw.Draw(pm).polygon([tuple(p) for p in Rg['pts']], fill=1); pm = np.asarray(pm).astype(bool)
        ring = nd.binary_dilation(pm, iterations=7) & ~nd.binary_dilation(pm, iterations=2) & ~bg
        rl = L[ring]; med = float(np.median(rl[rl > 70])) if (rl > 70).any() else float(np.median(rl))
        core = pm & ~bg & (L < med - Rg['core']); fr = pm & ~bg & (L < med - Rg['fringe']); grow = core.copy()
        for _ in range(3): grow = (nd.binary_dilation(grow) & fr) | grow
        if Rg.get('all'): grow = pm & ~bg
        mask |= grow; report[view + ':' + name] = dict(med=round(med, 1), core=int(core.sum()), grown=int(grow.sum()))
    o = im.copy(); o[mask] = o[mask] * 0.35 + np.array([0, 255, 255]) * 0.65; Image.fromarray(o.astype(np.uint8)).save(f'{out}-{view}-maskview.png')
    unk = nd.binary_dilation(mask, iterations=1) & ~bg
    ys, xs = np.nonzero(unk); n = len(ys)
    if not n: continue
    idx = -np.ones((H_, W_), np.int64); idx[ys, xs] = np.arange(n)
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
    hp = im - nd.gaussian_filter(im, sigma=(1.2, 1.2, 0)); okk = ~unk & ~bg; grain = np.zeros((n, 3), np.float32)
    for k in range(n):
        y, x = ys[k], xs[k]; hit = False
        for d in range(9, 24, 2):
            for dy, dx in ((-d, 0), (d, 0), (0, -d), (0, d)):
                yy, xx = y + dy, x + dx
                if 0 <= yy < H_ and 0 <= xx < W_ and okk[yy, xx]: grain[k] = hp[yy, xx]; hit = True; break
            if hit: break
    clean = im.copy(); clean[ys, xs] = np.clip(fill + 0.8 * grain, 0, 255)
    Image.fromarray(clean.astype(np.uint8)).save(f'{out}-{view}-clean.png')
    big = nd.binary_dilation(unk, iterations=3)
    A3, B3, C3 = P[I[:, 0]] @ R.T, P[I[:, 1]] @ R.T, P[I[:, 2]] @ R.T
    def bil(img, fx, fy):
        x0 = np.clip(np.floor(fx).astype(int), 0, W_ - 2); y0 = np.clip(np.floor(fy).astype(int), 0, H_ - 2); ax = np.clip(fx - x0, 0, 1)[:, None]; ay = np.clip(fy - y0, 0, 1)[:, None]
        return img[y0, x0] * (1 - ax) * (1 - ay) + img[y0, x0 + 1] * ax * (1 - ay) + img[y0 + 1, x0] * (1 - ax) * ay + img[y0 + 1, x0 + 1] * ax * ay
    nt = nv = 0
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
        on = unk[ry, rx] & (X[:, 2] >= zb[ry, rx] - 0.0015)
        if not on.any(): continue
        tex[gj[on], gi[on]] = bil(clean, fx[on], fy[on]); changed[gj[on], gi[on]] = True; nv += int(on.sum())
    report[view] = dict(pixels=n, triangles=nt, texels=nv)
# gutters: an uncovered texel whose nearest covered texel was repainted takes its new colour
ys2, xs2 = np.nonzero(changed); bb = (max(ys2.min() - 8, 0), min(ys2.max() + 9, TH), max(xs2.min() - 8, 0), min(xs2.max() + 9, TW))
cov = np.zeros((TH, TW), bool); Ui = U * [TW, TH]
uvmin = np.minimum(np.minimum(Ui[I[:, 0]], Ui[I[:, 1]]), Ui[I[:, 2]]); uvmax = np.maximum(np.maximum(Ui[I[:, 0]], Ui[I[:, 1]]), Ui[I[:, 2]])
near = np.where((uvmax[:, 0] >= bb[2] - 1) & (uvmin[:, 0] <= bb[3] + 1) & (uvmax[:, 1] >= bb[0] - 1) & (uvmin[:, 1] <= bb[1] + 1))[0]
for t in near:
    us = np.array([Ui[I[t, 0], 0], Ui[I[t, 1], 0], Ui[I[t, 2], 0]]) - 0.5; vs = np.array([Ui[I[t, 0], 1], Ui[I[t, 1], 1], Ui[I[t, 2], 1]]) - 0.5
    i0, i1 = max(int(np.floor(us.min())), 0), min(int(np.ceil(us.max())), TW - 1); j0, j1 = max(int(np.floor(vs.min())), 0), min(int(np.ceil(vs.max())), TH - 1)
    gi, gj = np.meshgrid(np.arange(i0, i1 + 1), np.arange(j0, j1 + 1)); gi = gi.ravel(); gj = gj.ravel()
    d = (vs[1] - vs[2]) * (us[0] - us[2]) + (us[2] - us[1]) * (vs[0] - vs[2])
    if abs(d) < 1e-12: continue
    l0 = ((vs[1] - vs[2]) * (gi - us[2]) + (us[2] - us[1]) * (gj - vs[2])) / d; l1 = ((vs[2] - vs[0]) * (gi - us[2]) + (us[0] - us[2]) * (gj - vs[2])) / d; l2 = 1 - l0 - l1
    ins = (l0 >= -0.05) & (l1 >= -0.05) & (l2 >= -0.05); cov[gj[ins], gi[ins]] = True
sub = cov[bb[0]:bb[1], bb[2]:bb[3]]; dist, (iy, ix) = nd.distance_transform_edt(~sub, return_indices=True); ch = changed[bb[0]:bb[1], bb[2]:bb[3]]
gut = (~sub) & (dist <= 4) & ch[iy, ix]; gy, gx = np.nonzero(gut)
tex[bb[0] + gy, bb[2] + gx] = tex[bb[0] + iy[gy, gx], bb[2] + ix[gy, gx]]; changed[bb[0] + gy, bb[2] + gx] = True
new = np.clip(np.round(tex), 0, 255).astype(np.uint8); Image.fromarray(new).save(f'{out}-tex-clean.png'); np.save(f'{out}-changed.npy', changed)
diff = np.abs(new.astype(int) - tex0.astype(int)).max(2)
report['gutter'] = len(gy); report['differing'] = int((diff > 0).sum()); report['all inside'] = bool(((diff > 0) & ~changed).sum() == 0)
print(json.dumps(report))
