# R76 scratch: more views of the head for the clean-up, orthographic at 0.2 mm a pixel like layer2.py's, here from ABOVE (the
# bridge's top, the frame's top bars, the nose's root behind the bridge: surfaces none of the five level views sees). Writes
# {m}-v-{v}-all.npz for each; a second body takes the first's frames (a views json) so one set of numbers serves both.
import numpy as np, json, sys, os
W, m = sys.argv[1], sys.argv[2]; ref = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else None
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64); U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
RES = 0.0002
def pitch(th):
    c, s = np.cos(th), np.sin(th); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]], float)
def yaw(ph):
    c, s = np.cos(ph), np.sin(ph); return np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]], float)
VIEWS = {'down': pitch(np.radians(40)), 'downl': pitch(np.radians(35)) @ yaw(np.radians(45)), 'downr': pitch(np.radians(35)) @ yaw(np.radians(-45))}
A0, B0, C0 = P[I[:, 0]], P[I[:, 1]], P[I[:, 2]]
sel = np.load(f'{W}/{m}-headsel.npy')
def raster(A, B, C, tris, X0, Y1, W_, H_, res):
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
        out_b.append(np.stack([l0[ins], l1[ins], l2[ins]], 1))
    return np.concatenate(out_t), np.concatenate(out_p), np.concatenate(out_z), np.concatenate(out_b)
info = {}
for v, R in VIEWS.items():
    A, B, C = A0 @ R.T, B0 @ R.T, C0 @ R.T
    if ref: X0, Y1, W_, H_ = ref[v]['X0'], ref[v]['Y1'], ref[v]['W'], ref[v]['H']
    else:
        hs = np.concatenate([A[sel], B[sel], C[sel]])
        X0, X1 = hs[:, 0].min() - 0.002, hs[:, 0].max() + 0.002; Y0, Y1 = hs[:, 1].min() - 0.002, hs[:, 1].max() + 0.002
        W_, H_ = int(np.ceil((X1 - X0) / RES)), int(np.ceil((Y1 - Y0) / RES))
    info[v] = dict(X0=float(X0), Y1=float(Y1), W=int(W_), H=int(H_))
    t, p, z, bry = raster(A, B, C, sel, X0, Y1, W_, H_, RES)
    o = np.lexsort((-z, p)); t, p, z, bry = t[o], p[o], z[o], bry[o]
    first = np.r_[True, p[1:] != p[:-1]]; t, p, z, bry = t[first], p[first], z[first], bry[first]
    uv = bry[:, :1] * U[I[t, 0]] + bry[:, 1:2] * U[I[t, 1]] + bry[:, 2:3] * U[I[t, 2]]
    np.savez_compressed(f'{W}/{m}-v-{v}-all.npz', p=p, z=z, t=t, uv=uv.astype(np.float32), W=W_, H=H_, X0=X0, Y1=Y1, R=R)
    print(v, W_, 'x', H_, flush=True)
json.dump(info, open(f'{W}/{m}-views2.json', 'w'))
