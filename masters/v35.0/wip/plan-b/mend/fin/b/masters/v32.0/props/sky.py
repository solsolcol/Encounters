#!/usr/bin/env python3
# v32.0 · THE CHAPTER'S NIGHT SKY (the tracker's CP5.4; his R6, "Do you see how incomplete your road and outdoor
# environment looks like": one flat gradient, no cloud, nothing lit from below). A picture made for it (PROMPTS.txt:
# the night over the north-east coast, nothing but sky; kept on the working machine under src/sky, never committed) is
# TONED here for the game's night and written as assets/w54sky.webp:
#   - the glow along its foot is a city's sodium haze, not a sunset: pulled down and toward amber-brown, most where it
#     is brightest, so the clouds' undersides are lit and the sky's foot is no brighter than a lamp's pool;
#   - the clear sky between the clouds goes to blue-black, its stars kept;
#   - the picture's two ends are left as they are: the game lays it twice round, the second time mirrored, so each
#     join meets itself (b_zzsky.js).
# The numbers are printed so the picture's levels are a measure, not a look: the mean of its foot, middle and top.
#   python3 -I masters/v32.0/props/sky.py [src] [out]
import sys
import numpy as np
from PIL import Image

src = sys.argv[1] if len(sys.argv) > 1 else 'masters/v32.0/src/sky/sky-a2.png'
out = sys.argv[2] if len(sys.argv) > 2 else 'assets/w54sky.webp'
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float64) / 255.0
lin = np.where(im <= 0.04045, im / 12.92, ((im + 0.055) / 1.055) ** 2.4)
H, W, _ = lin.shape
lum = 0.2126 * lin[..., 0] + 0.7152 * lin[..., 1] + 0.0722 * lin[..., 2]
# how orange a pixel is (red over blue), and how far down the picture it stands
warm = np.clip((lin[..., 0] - lin[..., 2]) / np.maximum(1e-4, lin[..., 0] + lin[..., 2]), 0, 1)
row = (np.arange(H) / (H - 1))[:, None]                     # 0 at the top, 1 at the foot
# the whole picture down to a night's level; the foot's glow further, by how warm and how low it is
k = 0.62 - 0.30 * np.clip((row - 0.55) / 0.45, 0, 1) * (0.35 + 0.65 * warm)
tone = lin * k[..., None]
# the glow's colour toward a sodium haze (less pink): a share of each warm pixel's own light moved to an amber
amber = np.array([1.0, 0.62, 0.30]); amber = amber / (0.2126 * amber[0] + 0.7152 * amber[1] + 0.0722 * amber[2])
l2 = 0.2126 * tone[..., 0] + 0.7152 * tone[..., 1] + 0.0722 * tone[..., 2]
share = (0.45 * warm)[..., None]
tone = tone * (1 - share) + (l2[..., None] * amber) * share
# the clear sky cooler and darker: where a pixel is not warm and not bright, a little toward blue-black
cool = (1 - warm) * np.clip(1 - l2 / 0.05, 0, 1)
tone = tone * (1 - 0.25 * cool[..., None]) + np.array([0.006, 0.008, 0.016]) * (0.25 * cool[..., None])
srgb = np.where(tone <= 0.0031308, tone * 12.92, 1.055 * np.clip(tone, 0, 1) ** (1 / 2.4) - 0.055)
res = (np.clip(srgb, 0, 1) * 255 + 0.5).astype(np.uint8)
Image.fromarray(res).save(out, 'WEBP', quality=92, method=6)
def mean(a, b): return (res[int(H * a):int(H * b)].reshape(-1, 3).mean(0)).round(1).tolist()
print('wrote', out, res.shape[1], 'x', res.shape[0], '| top tenth', mean(0, 0.1), '| middle', mean(0.45, 0.55), '| foot tenth', mean(0.9, 1.0), '| top row', res[0].mean(0).round(1).tolist())
