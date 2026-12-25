# R65 scratch: the head seen orthographically from three sides (front: from +z; left: from +x; right: from -x), each at 0.2 mm
# a pixel. The glasses (fused to the skin) told by depth in EVERY view: a triangle with a surface facing that view 1.5..30 mm
# behind it is frame (front: the rims; the sides: the temple arms). For each view: its z-buffer of skin only, and the map of
# each skin pixel to its triangle (the texel is looked up per texture). Saved for mask/clean.
import numpy as np, json, sys
W, m = sys.argv[1], sys.argv[2]
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64); U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
RES = 0.0002
VIEWS = {  # view space = R @ world: +z toward the camera; screen x right, y up
  'front': np.array([[1, 0, 0], [0, 1, 0], [0, 0, 1]], float),
  'left':  np.array([[0, 0, -1], [0, 1, 0], [1, 0, 0]], float),
  'right': np.array([[0, 0, 1], [0, 1, 0], [-1, 0, 0]], float),
  'qleft': np.array([[0.70710678, 0, -0.70710678], [0, 1, 0], [0.70710678, 0, 0.70710678]], float),
  'qright': np.array([[0.70710678, 0, 0.70710678], [0, 1, 0], [-0.70710678, 0, 0.70710678]], float) }
A0, B0, C0 = P[I[:, 0]], P[I[:, 1]], P[I[:, 2]]
sel = np.where((np.minimum(np.minimum(A0[:, 1], B0[:, 1]), C0[:, 1]) > 1.38))[0]
print('head triangles', len(sel))
def raster(A, B, C, tris, X0, Y1, W_, H_, res, want=False):
    out_t, out_p, out_z, out_b = [], [], [], []
    for t in tris:
        a, b, c = A[t], B[t], C[t]
        xs = (np.array([a[0], b[0], c[0]]) - X0) / res - 0.5; ys = (Y1 - np.array([a[1], b[1], c[1]])) / res - 0.5
        x0, x1 = max(int(np.floor(xs.min())), 0), min(int(np.ceil(xs.max())), W_ - 1); y0, y1 = max(int(np.floor(ys.min())), 0), min(int(np.ceil(ys.max())), H_ - 1)
        if x1 < x0 or y1 < y0: continue
        gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); gx = gx.ravel(); gy = gy.ravel()
        d = (ys[1] - ys[2]) * (xs[0] - xs[2]) + (xs[2] - xs[1]) * (ys[0] - ys[2])
        if abs(d) < 1e-12: continue
        l0 = ((ys[1] - ys[2]) * (gx - xs[2]) + (xs[2] - xs[1]) * (gy - ys[2])) / d; l1 = ((ys[2] - ys[0]) * (gx - xs[2]) + (xs[0] - xs[2]) * (gy - ys[2])) / d; l2 = 1 - l0 - l1
        ins = (l0 >= -1e-9) & (l1 >= -1e-9) & (l2 >= -1e-9)
        if not ins.any(): continue
        out_t.append(np.full(int(ins.sum()), t)); out_p.append(gy[ins] * W_ + gx[ins]); out_z.append(l0[ins] * a[2] + l1[ins] * b[2] + l2[ins] * c[2])
        if want: out_b.append(np.stack([l0[ins], l1[ins], l2[ins]], 1))
    return np.concatenate(out_t), np.concatenate(out_p), np.concatenate(out_z), (np.concatenate(out_b) if want else None)
frame = np.zeros(len(I), bool); info = {}
geo = {}
for v, R in VIEWS.items():
    A, B, C = A0 @ R.T, B0 @ R.T, C0 @ R.T
    N = np.cross(B - A, C - A); Nz = N[:, 2] / (np.linalg.norm(N, axis=1) + 1e-30)
    hs = np.concatenate([A[sel], B[sel], C[sel]])
    X0, X1 = hs[:, 0].min() - 0.002, hs[:, 0].max() + 0.002; Y0, Y1 = 1.38, hs[:, 1].max() + 0.002
    if len(sys.argv) > 3:   # (the same frames as another body's views, so one set of regions serves both)
        ref = json.load(open(sys.argv[3]))[v]; X0, Y1 = ref['X0'], ref['Y1']; X1 = X0 + ref['W'] * RES; Y0 = Y1 - ref['H'] * RES
    # layers at 0.5 mm (only the half of the head facing this view matters: z within 6 cm of the nearest)
    W5, H5 = int(np.ceil((X1 - X0) / 0.0005)), int(np.ceil((Y1 - Y0) / 0.0005))
    t1, p1, z1, _ = raster(A, B, C, sel, X0, Y1, W5, H5, 0.0005)
    front = Nz[t1] > 0.25
    zq = np.round((z1 + 0.5) * 10000).astype(np.int64)
    F = np.sort(p1[front] * 20000 + zq[front])
    flag = (np.searchsorted(F, p1 * 20000 + zq - 15, 'right') - np.searchsorted(F, p1 * 20000 + zq - 300, 'left')) > 0
    cnt = np.bincount(t1, minlength=len(I)); fl = np.bincount(t1, weights=flag, minlength=len(I))
    fr = np.zeros(len(I), bool); has = cnt > 0; fr[has] = fl[has] / cnt[has] >= 0.5
    # small triangles with no pixel at 0.5 mm: their centroid
    none = np.setdiff1d(sel, np.where(has)[0])
    if len(none):
        cen = (A[none] + B[none] + C[none]) / 3
        px = np.clip(((cen[:, 0] - X0) / 0.0005).astype(np.int64), 0, W5 - 1); py = np.clip(((Y1 - cen[:, 1]) / 0.0005).astype(np.int64), 0, H5 - 1)
        pp = py * W5 + px; zz = np.round((cen[:, 2] + 0.5) * 10000).astype(np.int64)
        fr[none] = (np.searchsorted(F, pp * 20000 + zz - 15, 'right') - np.searchsorted(F, pp * 20000 + zz - 300, 'left')) > 0
    # only triangles facing this view count (a back-facing one seen from this side is judged by the other views)
    fr &= Nz > 0.0
    # (R69) from three-quarters, the nose stands in front of the cheek: the nose's sides read as 'standing off'. A three-quarter
    # view only speaks for the sides of the head (the hinges and the arms, |x| over 4.5 cm)
    if v in ('qleft', 'qright'):
        Cq = (A0 + B0 + C0) / 3; fr &= np.abs(Cq[:, 0]) > 0.045
    frame |= fr
    info[v] = dict(X0=float(X0), Y1=float(Y1), W=int(np.ceil((X1 - X0) / RES)), H=int(np.ceil((Y1 - Y0) / RES)), flagged=int(fr[sel].sum()))
    geo[v] = (A, B, C, Nz)
# (R69) the nose under the bridge, which the generator fused into the frame: skin, never the frame (in the original paint it
# is the nose's own skin; painted dark it read as blobs on his nose)
Cc = (A0 + B0 + C0) / 3
PAD = (np.abs(Cc[:, 0]) < 0.0095) & (Cc[:, 1] < 1.5600) & (Cc[:, 1] > 1.535) & (Cc[:, 2] > 0.06)
frame &= ~PAD
print('frame triangles', int(frame[sel].sum()), 'of', len(sel), info, 'pads unflagged', int(PAD.sum()))
np.save(f'{W}/{m}-frame2.npy', frame); np.save(f'{W}/{m}-headsel.npy', sel)
for v, R in VIEWS.items():
    A, B, C, Nz = geo[v]; d = info[v]
    for name, tris in (('all', sel), ('skin', sel[~frame[sel]])):
        t, p, z, bry = raster(A, B, C, tris, d['X0'], d['Y1'], d['W'], d['H'], RES, True)
        o = np.lexsort((-z, p)); t, p, z, bry = t[o], p[o], z[o], bry[o]
        first = np.r_[True, p[1:] != p[:-1]]
        t, p, z, bry = t[first], p[first], z[first], bry[first]
        uv = bry[:, :1] * U[I[t, 0]] + bry[:, 1:2] * U[I[t, 1]] + bry[:, 2:3] * U[I[t, 2]]
        np.savez_compressed(f'{W}/{m}-v-{v}-{name}.npz', p=p, z=z, t=t, uv=uv.astype(np.float32), W=d['W'], H=d['H'], X0=d['X0'], Y1=d['Y1'], R=R)
    print(v, d['W'], 'x', d['H'])
json.dump(info, open(f'{W}/{m}-views.json', 'w'))
