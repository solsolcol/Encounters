# R69 scratch: the glasses' frame (the triangles of {m}-frameC.npy) painted dark: each texel a dark charcoal by its own
# shading (the generator's paint kept only as light and shade, 16 levels of it), the gutters by the frame's own charts follow
import numpy as np, sys, json
from PIL import Image
from scipy import ndimage as nd
W, m, texin, out = sys.argv[1:5]
U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
fr = np.load(f'{W}/{m}-frameC.npy'); T = np.where(fr)[0]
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
