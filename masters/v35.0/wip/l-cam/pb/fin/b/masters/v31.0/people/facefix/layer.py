# R63 scratch: which triangles of the head are the glasses frame (a surface standing off a front-facing one by 1.5..30 mm),
# and a front orthographic picture of the face (all, and skin only) with each pixel's texel known.
import numpy as np, json, sys
from PIL import Image
W, m = sys.argv[1], sys.argv[2]
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64); U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
tex = np.asarray(Image.open(f'{W}/{m}-p0-tex.webp').convert('RGB')).astype(np.float32); TH, TW = tex.shape[:2]
X0, X1, Y0, Y1 = -0.115, 0.115, 1.38, 1.71
A, B, C = P[I[:, 0]], P[I[:, 1]], P[I[:, 2]]
sel = np.where((np.minimum(np.minimum(A[:, 1], B[:, 1]), C[:, 1]) > Y0) & (np.abs(A[:, 0]) < X1) & (A[:, 2] > -0.02))[0]
print('head triangles', len(sel))
N = np.cross(B - A, C - A); nl = np.linalg.norm(N, axis=1) + 1e-30; Nz = N[:, 2] / nl
def raster(tris, res, want):
    """yield (tri, px, py, z, bary) for each pixel centre inside each triangle (orthographic along -z)."""
    W_ = int(round((X1 - X0) / res)); H_ = int(round((Y1 - Y0) / res))
    out_t, out_p, out_z, out_b = [], [], [], []
    for t in tris:
        a, b, c = A[t], B[t], C[t]
        xs = (np.array([a[0], b[0], c[0]]) - X0) / res - 0.5; ys = (Y1 - np.array([a[1], b[1], c[1]])) / res - 0.5
        x0, x1 = int(np.floor(xs.min())), int(np.ceil(xs.max())); y0, y1 = int(np.floor(ys.min())), int(np.ceil(ys.max()))
        x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, W_ - 1), min(y1, H_ - 1)
        if x1 < x0 or y1 < y0: continue
        gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); gx = gx.ravel(); gy = gy.ravel()
        d = (ys[1] - ys[2]) * (xs[0] - xs[2]) + (xs[2] - xs[1]) * (ys[0] - ys[2])
        if abs(d) < 1e-12: continue
        l0 = ((ys[1] - ys[2]) * (gx - xs[2]) + (xs[2] - xs[1]) * (gy - ys[2])) / d
        l1 = ((ys[2] - ys[0]) * (gx - xs[2]) + (xs[0] - xs[2]) * (gy - ys[2])) / d
        l2 = 1 - l0 - l1
        ins = (l0 >= -1e-9) & (l1 >= -1e-9) & (l2 >= -1e-9)
        if not ins.any(): continue
        l0, l1, l2, gx, gy = l0[ins], l1[ins], l2[ins], gx[ins], gy[ins]
        out_t.append(np.full(len(gx), t)); out_p.append(gy * W_ + gx); out_z.append(l0 * a[2] + l1 * b[2] + l2 * c[2])
        if want: out_b.append(np.stack([l0, l1, l2], 1))
    r = (np.concatenate(out_t), np.concatenate(out_p), np.concatenate(out_z), np.concatenate(out_b) if want else None, W_, H_)
    return r
# 1. layers at 0.5 mm: front-facing surfaces anywhere
t1, p1, z1, _, W1, H1 = raster(sel, 0.0005, False)
front = Nz[t1] > 0.25
zq = np.round((z1 + 0.5) * 10000).astype(np.int64)
F = np.sort(p1[front] * 20000 + zq[front])
lo = p1 * 20000 + (zq - 300); hi = p1 * 20000 + (zq - 15)
flag = (np.searchsorted(F, hi, 'right') - np.searchsorted(F, lo, 'left')) > 0
cnt = np.bincount(t1, minlength=len(I)); fl = np.bincount(t1, weights=flag, minlength=len(I))
frame = np.zeros(len(I), bool); has = cnt > 0
frame[has] = fl[has] / cnt[has] >= 0.5
# tiny triangles with no pixel: test their centroid against F
none = np.setdiff1d(sel, np.where(has)[0])
if len(none):
    cen = (A[none] + B[none] + C[none]) / 3
    px = np.clip(((cen[:, 0] - X0) / 0.0005).astype(np.int64), 0, W1 - 1); py = np.clip(((Y1 - cen[:, 1]) / 0.0005).astype(np.int64), 0, H1 - 1)
    pp = py * W1 + px; zz = np.round((cen[:, 2] + 0.5) * 10000).astype(np.int64)
    frame[none] = (np.searchsorted(F, pp * 20000 + zz - 15, 'right') - np.searchsorted(F, pp * 20000 + zz - 300, 'left')) > 0
print('frame triangles', int(frame[sel].sum()), 'of', len(sel), '; tiny tested by centroid', len(none))
np.save(f'{W}/{m}-frame.npy', frame); np.save(f'{W}/{m}-headsel.npy', sel)
# 2. front pictures at 0.2 mm: all, and skin only, each pixel's texel
def picture(tris, name):
    t, p, z, bry, W_, H_ = raster(tris, 0.0002, True)
    o = np.lexsort((-z, p)); t, p, z, bry = t[o], p[o], z[o], bry[o]
    first = np.r_[True, p[1:] != p[:-1]]
    t, p, bry = t[first], p[first], bry[first]
    uv = bry[:, :1] * U[I[t, 0]] + bry[:, 1:2] * U[I[t, 1]] + bry[:, 2:3] * U[I[t, 2]]
    tx = np.clip((uv[:, 0] * TW).astype(np.int64), 0, TW - 1); ty = np.clip((uv[:, 1] * TH).astype(np.int64), 0, TH - 1)
    img = np.zeros((H_ * W_, 3), np.uint8); img[:] = (0, 0, 60); img[p] = tex[ty, tx].astype(np.uint8)
    Image.fromarray(img.reshape(H_, W_, 3)).save(f'{W}/{m}-front-{name}.png')
    np.savez_compressed(f'{W}/{m}-front-{name}-map.npz', p=p, tx=tx, ty=ty, t=t, W=W_, H=H_)
    print(name, W_, 'x', H_)
picture(sel, 'all'); picture(sel[~frame[sel]], 'skin')
