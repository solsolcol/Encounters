# R63 scratch: the stroke mask in the front picture (skin only): per region, pixels darker than the skin round it.
import numpy as np, json, sys
from PIL import Image, ImageDraw
from scipy import ndimage as nd
W, m, polys, out = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3])), sys.argv[4]
im = np.asarray(Image.open(f'{W}/{m}-front-skin.png').convert('RGB')).astype(np.float32); H_, W_ = im.shape[:2]
bg = (im[..., 0] == 0) & (im[..., 1] == 0) & (im[..., 2] == 60)
L = im @ np.array([0.299, 0.587, 0.114], np.float32)
mask = np.zeros((H_, W_), bool); rep = {}
for name, R in polys.items():
    pm = Image.new('L', (W_, H_), 0); ImageDraw.Draw(pm).polygon([tuple(p) for p in R['pts']], fill=1); pm = np.asarray(pm).astype(bool)
    ring = nd.binary_dilation(pm, iterations=7) & ~nd.binary_dilation(pm, iterations=2) & ~bg
    rl = L[ring]; med = float(np.median(rl[rl > 70])) if (rl > 70).any() else float(np.median(rl))
    core = pm & ~bg & (L < med - R['core'])
    core = nd.binary_opening(core, iterations=0) if False else core
    fr = pm & ~bg & (L < med - R['fringe'])
    grow = core.copy()
    for _ in range(3): grow = (nd.binary_dilation(grow) & fr) | grow
    mask |= grow
    rep[name] = dict(ring_med=round(med, 1), core=int(core.sum()), grown=int(grow.sum()), poly=int(pm.sum()), Lmin=round(float(L[pm & ~bg].min()), 1))
print(json.dumps(rep))
np.save(f'{out}-mask.npy', mask)
o = im.copy(); o[mask] = o[mask] * 0.35 + np.array([0, 255, 255]) * 0.65
Image.fromarray(o.astype(np.uint8)).save(f'{out}-maskview.png')
