#!/usr/bin/env python3
"""RETIRED at build 24 (R10 of docs/V33.0-E5C5-PLAN.md: "The street looks ridiculous with that single image looking like a
flat card throughout"): the street is built in code (b_world.js shopRow); this recipe and its picture stay in history.
v33.0 · THE FAR SIDE OF THE ROAD (the tracker's CP4.3, build 17): the night picture of the shophouses across the road
(props/PROMPTS.txt 12, read full size; kept on the working machine in src/props/refs) written for the game:
  CROPPED AT THE FAR KERB: the picture's own red and white kerb is its foot (row 1162 of 1280 in the source: under it was
  the road, which the world builds), so the plane stands on the road at the kerb's line;
  3072 wide (the plane is 43.6 m across: about 70 pixels a metre, more than a phone's at 25 m);
  A NIGHT SKY MADE OVER IT in the same file, as city.py makes the rooms' view: each column begins as the picture's own
  top row (no seam), blurs into the mean as it climbs, and darkens toward the street's own sky as the angle rises, with a
  faint slow cloud and a little grain against banding.
b_world.js's streetBand maps the picture to v SKY_K..1 and the sky to 0..SKY_K (printed), and lays the hotel's own side
from the shops' feet up (FOOT_V, printed: the row where the shopfronts meet the pavement), so its kerb is never drawn
against the hotel's frontage.
    python3 -I masters/v33.0/props/street.py"""
import os
import numpy as np
from PIL import Image
from scipy import ndimage
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
SRC = os.path.join(ROOT, 'masters/v33.0/src/props/refs/street-a1.png')
KERB = 1162            # the source's row under the kerb's painted face (measured: its white blocks end at 1154, the gutter starts at 1158)
FOOT = 1100            # the source's row where the shopfronts meet the pavement
W_OUT = 3072
SKY = 320              # rows of sky laid over it
PIC_H, SKY_M, R_M = 13.2, 30.0, 25.0   # the plane's metres (b_world.js streetBand) and the distance it is mostly seen from


def make_sky(top, W):
    mean = top.mean(0)
    target = np.array([30.0, 28.0, 42.0])                      # the street's sky above (a_head.js STREET: '#20243c'..'#12162c')
    rng = np.random.default_rng(55330)
    cloud = ndimage.gaussian_filter(rng.standard_normal((SKY // 4 + 8, W // 4 + 8)), (8, 30), mode='mirror')
    cloud = cloud / (np.abs(cloud).max() + 1e-6)
    cloud = np.asarray(Image.fromarray(((cloud + 1) * 127.5).astype(np.uint8)).resize((W, SKY), Image.BICUBIC)).astype(np.float32) / 127.5 - 1
    rows = np.zeros((SKY, W, 3), np.float32)
    for i in range(SKY):                                       # i 0 at the join (the sky's bottom), SKY-1 at its top
        t = i / (SKY - 1)
        el = np.degrees(np.arctan2(PIC_H * 0.0 + SKY_M * t, R_M))
        k = 1 - 1 / (1 + (el / 22.0) ** 2)                     # flat at the join, toward the sky above as it climbs
        sig = min(i * 1.8, 140.0)
        col = ndimage.gaussian_filter1d(top, sig, axis=0, mode='mirror') if sig > 0.3 else top
        km = min(1.0, i / 70.0)
        base = col * (1 - km) + mean * km
        c = base * (1 - k) + target * k
        cl = 1 + 0.06 * cloud[SKY - 1 - i] * min(1.0, i / 50.0)
        rows[SKY - 1 - i] = c * cl[:, None]
    rows += rng.uniform(-0.9, 0.9, rows.shape).astype(np.float32) * np.minimum(1.0, np.arange(SKY)[::-1] / 30.0)[:, None, None]
    return rows


im = Image.open(SRC).convert('RGB')
W0, H0 = im.size
crop = im.crop((0, 0, W0, KERB))
H_OUT = round(W_OUT * KERB / W0)
pic = np.asarray(crop.resize((W_OUT, H_OUT), Image.LANCZOS)).astype(np.float32)
sky = make_sky(pic[0], W_OUT)
full = np.concatenate([sky, pic], axis=0)
out = Image.fromarray(np.clip(full + 0.5, 0, 255).astype(np.uint8), 'RGB')
dst = os.path.join(ROOT, 'assets', 'w55street.webp')
tmp = dst + '.new'                                             # (a new file renamed over the old: LEARNINGS, the hard-linked copies)
out.save(tmp, 'WEBP', quality=88, method=6)
os.replace(tmp, dst)
HT = out.size[1]
print('w55street.webp', out.size, '%d KB' % (os.path.getsize(dst) // 1024),
      'SKY_K %.6f' % (SKY / HT), 'FOOT_V %.6f' % ((SKY + FOOT * H_OUT / KERB) / HT),
      'aspect (picture) %.4f' % (W0 / KERB), 'width m at %.1f m tall: %.2f' % (PIC_H, PIC_H * W0 / KERB))
