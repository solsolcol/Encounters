#!/usr/bin/env python3
"""v33.0 · THE CITY THROUGH THE WINDOWS (the tracker's CP4.4): each floor's night picture (props/PROMPTS.txt 8 and 9; kept on
the working machine in src/props/refs) written for the game at 2560 wide (a window shows its 110 degrees at about twice
a phone's own pixels a degree), and the places of its red aircraft lamps read off the picture (bright, saturated red
specks above the roofs), printed as [u, v] (0..1 from the picture's left and top) for b_world.js's CITY table to blink.
SINCE BUILD 14: the sky ABOVE the picture is made here and laid over it in the same file (SKY rows on top), so a window
looked up through from close shows night sky where the picture's top edge and the background behind it had shown: each
column begins as the picture's own top row (no seam), blurs into the mean as it climbs, and darkens with the angle above
the horizon as a city's lit haze does; a faint slow cloud and a little grain against banding. b_world.js's cityBand maps
the picture to v SKY_K..1 and the sky to 0..SKY_K (SKY_K printed).
    python3 -I masters/v33.0/props/city.py"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
SKY = 512                      # rows of sky laid over the picture
R_M, HB_M, TOP_M, SKY_M = 62.0, 62.0 * 1.92 / (3584 / 1536), 62.0 * 1.92 / (3584 / 1536) * 0.45, 200.0   # b_world.js cityBand's numbers

def make_sky(pic, W, H):
    """SKY rows, the last (bottom) one the picture's own top row; each row up a height h over the picture's top"""
    top = pic[0]                                             # (W, 3)
    mean = top.mean(0)
    rng = np.random.default_rng(55020)
    cloud = ndimage.gaussian_filter(rng.standard_normal((SKY // 4 + 8, W // 4 + 8)), (10, 34), mode='mirror')
    cloud = cloud / (np.abs(cloud).max() + 1e-6)
    cloud = np.asarray(Image.fromarray(((cloud + 1) * 127.5).astype(np.uint8)).resize((W, SKY), Image.BICUBIC)).astype(np.float32) / 127.5 - 1
    rows = np.zeros((SKY, W, 3), np.float32)
    for i in range(SKY):                                     # i 0 at the join (the bottom of the sky), SKY-1 at its top
        t = i / (SKY - 1)
        h = TOP_M + SKY_M * t                                # metres over the eye at the band's distance
        el = np.degrees(np.arctan2(h, R_M)); el0 = np.degrees(np.arctan2(TOP_M, R_M))
        dark = 0.36 + 0.64 / (1 + ((el - el0) / 20.0) ** 2)  # the lit haze thins as the eye climbs (flat at the join, as the picture's own sky is)
        sig = min(i * 1.6, 160.0)
        col = ndimage.gaussian_filter1d(top, sig, axis=0, mode='mirror') if sig > 0.3 else top
        k = min(1.0, i / 90.0)
        base = col * (1 - k) + mean * k
        cl = 1 + 0.07 * cloud[SKY - 1 - i] * min(1.0, i / 60.0)
        rows[SKY - 1 - i] = base * dark * cl[:, None]
    rows += rng.uniform(-0.9, 0.9, rows.shape).astype(np.float32) * np.minimum(1.0, np.arange(SKY)[::-1] / 40.0)[:, None, None]
    return rows
SRC = os.path.join(ROOT, 'masters/v33.0/src/props/refs')
OUT = {}
for name, key in (('city9-a1.png', 'w55city9'), ('city12-a1.png', 'w55city12')):
    im = Image.open(os.path.join(SRC, name)).convert('RGB')
    W, H = im.size
    a = np.asarray(im).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    red = (r > 175) & (g < 110) & (b < 110) & (r - g > 90)
    red[int(H * 0.62):, :] = False                       # (above the roofs only: street lamps and tail lights are not lamps on towers)
    ys, xs = np.nonzero(red)
    pts = []
    for y, x in sorted(zip(ys.tolist(), xs.tolist())):
        if any(abs(x - px) < 9 and abs(y - py) < 9 for px, py, _ in pts):
            for i, (px, py, n) in enumerate(pts):
                if abs(x - px) < 9 and abs(y - py) < 9: pts[i] = ((px * n + x) / (n + 1), (py * n + y) / (n + 1), n + 1); break
        else: pts.append((x, y, 1))
    pts = [(round(px / W, 4), round(py / H, 4)) for px, py, n in pts if n >= 2]
    OUT[key] = pts
    small = im.resize((2560, round(2560 * H / W)), Image.LANCZOS)
    pic = np.asarray(small).astype(np.float32)
    Wp, Hp = small.size
    sky = make_sky(pic, Wp, Hp)
    full = np.concatenate([sky, pic], axis=0)
    out = Image.fromarray(np.clip(full + 0.5, 0, 255).astype(np.uint8), 'RGB')
    dst = os.path.join(ROOT, 'assets', key + '.webp')
    tmp = dst + '.new'                       # (a new file renamed over the old: a build's snapshot made with ENC_DISTLINK shares
    out.save(tmp, 'WEBP', quality=88, method=6)   # the old one's inode, and a save in place would change it under a probe)
    os.replace(tmp, dst)
    print(key, out.size, '%d KB' % (os.path.getsize(dst) // 1024), 'lamps', len(pts), 'SKY_K %.6f' % (SKY / out.size[1]))
print(json.dumps(OUT))
