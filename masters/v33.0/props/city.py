#!/usr/bin/env python3
"""v33.0 · THE FAR CITY THROUGH THE WINDOWS (the tracker's CP4.4; made again at R125 to R127, 23 Dec 2026: "the street view from
the room window looks fake still ... more depth than just a flat cutout. Upscale the resolution of that image").

Each floor's night picture (props/PROMPTS.txt 8 and 9; kept on the working machine in src/props/refs) was a band 62 m outside the
windows with everything in it, the railway and the roofs under the window included: a photograph hung outside, and at 2560 px
across 110 degrees softer than a phone draws. SINCE R125 the street itself is drawn below the rooms (b_world.js: gLs under gUp),
so the picture is kept for what is FAR, where a picture is right (nothing far moves against anything else as he walks):

  * made from the picture SHARPENED TWICE OVER (Topaz, High Fidelity V3, on the picture's own first generation: src/props/refs/
    city9-a1-x2.png and city12-a1-x2.png, 7168 x 3072; its 9 px dark border patched from the original), written 4096 wide (a
    window shows its 110 degrees at 37 px a degree: a phone draws 27; 4096 is every phone's largest texture);
  * only its rows down to VC of its height (the skyline, the towers, the blocks before them); about FADE0 it begins to dissolve into
    the picture's own haze (its sky's colour low over the roofs), unevenly, as mist does, with wisps before the houses above
    that, and by VC it is haze alone, so its foot is haze where the street's own far end and the mist before it meet it; everything nearer in the picture (the railway, the road, the roofs under the camera) is not in the file;
  * the sky above the picture laid over it in the same file as before (SKY rows: build 14), from the picture's own top row.

b_world.js's cityBand hangs it round the LENS (it follows it: a far thing), drawn before everything else; its red aircraft lamps
blink where the picture has them (their places read off the first generation, printed as [u, v] of the WHOLE picture).
Printed for b_world.js's CITYFAR and CITY: SKY_K (the sky's share of the file's height), VC, each picture's haze as the game
draws it (linear, times the band's 0xd2 grey).
    python3 -I masters/v33.0/props/city.py"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
W_OUT = 4096                   # the file's width
SKY = 160                      # rows of sky laid over the picture (smooth: a few rows are enough)
VC, FADE0 = 0.53, 0.47         # the picture is kept down to VC of its height, dissolving into its haze from FADE0 (its horizon is 0.45 down it)
BORDER = 12                    # the sharpened picture's dark border, patched from the original
R_M, HB_M, TOP_M, SKY_M = 62.0, 62.0 * 1.92 / (3584 / 1536), 62.0 * 1.92 / (3584 / 1536) * 0.45, 200.0   # b_world.js cityBand's numbers

def make_sky(pic, W):
    """SKY rows, the last (bottom) one the picture's own top row; each row up a height h over the picture's top. Its numbers were
    written for 512 rows at 2560 across (build 14): f and wk carry them to this file's"""
    f, wk = 512.0 / SKY, W / 2560.0
    top = pic[0]                                             # (W, 3)
    mean = top.mean(0)
    rng = np.random.default_rng(55020)
    cloud = ndimage.gaussian_filter(rng.standard_normal((SKY // 4 + 8, W // 4 + 8)), (10 / f, 34 * wk), mode='mirror')
    cloud = cloud / (np.abs(cloud).max() + 1e-6)
    cloud = np.asarray(Image.fromarray(((cloud + 1) * 127.5).astype(np.uint8)).resize((W, SKY), Image.BICUBIC)).astype(np.float32) / 127.5 - 1
    rows = np.zeros((SKY, W, 3), np.float32)
    for i in range(SKY):                                     # i 0 at the join (the bottom of the sky), SKY-1 at its top
        t = i / (SKY - 1)
        h = TOP_M + SKY_M * t                                # metres over the eye at the band's distance
        el = np.degrees(np.arctan2(h, R_M)); el0 = np.degrees(np.arctan2(TOP_M, R_M))
        dark = 0.36 + 0.64 / (1 + ((el - el0) / 20.0) ** 2)  # the lit haze thins as the eye climbs (flat at the join, as the picture's own sky is)
        sig = min(i * f * 1.6, 160.0) * wk
        col = ndimage.gaussian_filter1d(top, sig, axis=0, mode='mirror') if sig > 0.3 else top
        k = min(1.0, i * f / 90.0)
        base = col * (1 - k) + mean * k
        cl = 1 + 0.07 * cloud[SKY - 1 - i] * min(1.0, i * f / 60.0)
        rows[SKY - 1 - i] = base * dark * cl[:, None]
    rows += rng.uniform(-0.9, 0.9, rows.shape).astype(np.float32) * np.minimum(1.0, np.arange(SKY)[::-1] * f / 40.0)[:, None, None]
    return rows

def lin(c): c = np.asarray(c, np.float64) / 255.0; return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)

SRC = os.path.join(ROOT, 'masters/v33.0/src/props/refs')
OUT, HAZE = {}, {}
for name, key in (('city9-a1', 'w55city9'), ('city12-a1', 'w55city12')):
    im = Image.open(os.path.join(SRC, name + '.png')).convert('RGB')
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
    pts = [(round(px / W, 4), round(py / H, 4)) for px, py, n in pts if n >= 2 and py / H < FADE0]
    OUT[key] = pts
    # the sharpened picture, its border patched
    big = Image.open(os.path.join(SRC, name + '-x2.png')).convert('RGB')
    W2, H2 = big.size
    assert (W2, H2) == (W * 2, H * 2), (big.size, im.size)
    b2 = np.asarray(big).astype(np.float32).copy()
    up = np.asarray(im.resize((W2, H2), Image.BICUBIC)).astype(np.float32)
    edge = np.ones((H2, W2), np.float32)
    edge[BORDER:H2 - BORDER, BORDER:W2 - BORDER] = 0
    edge = np.clip(ndimage.gaussian_filter(edge, 3.0) * 3.0, 0, 1)
    edge[:BORDER] = 1; edge[H2 - BORDER:] = 1; edge[:, :BORDER] = 1; edge[:, W2 - BORDER:] = 1
    b2 = b2 * (1 - edge[..., None]) + up * edge[..., None]
    # its rows down to VC, at the file's width
    rows = int(round(H2 * VC))
    Hp = int(round(W_OUT * rows / W2))
    pic = np.asarray(Image.fromarray(np.clip(b2[:rows] + 0.5, 0, 255).astype(np.uint8), 'RGB').resize((W_OUT, Hp), Image.LANCZOS)).astype(np.float32)
    # the picture's haze: its sky's colour low over the roofs (the median of the sky's own pixels, rows 0.05 to 0.25 of the whole
    # picture: the towers that reach into them are few), a little of each column's own colour left in it
    skyrows = a[int(H * 0.05):int(H * 0.25)]
    haze = np.median(skyrows.reshape(-1, 3), axis=0)
    HAZE[key] = [round(float(v), 5) for v in (lin(haze) * float(lin([0xd2])[0]))]
    v = (np.arange(Hp) + 0.5) / Hp * VC                      # each row's place in the whole picture
    # (R125.4, 23 Dec 2026: "some mist, atmospheric effects") THE FOOT IS MIST, NOT A LINE. It dissolved over one straight band of rows, and through a window
    # the old town's houses ended on a ruled line with flat haze under them: a photograph laid on a fog bank. Now where it starts to give way WANDERS
    # along the picture (a slow swell and a finer one: each column begins between 0.40 and 0.475 of the picture's height), it always ends at VC (the
    # foot rows are haze alone, as the band's skirt needs), and WISPS of the same haze stand before the houses for a tenth of the height above that, long
    # and low, thinning upward. Seeded: the same file every time
    rm = np.random.default_rng(55021 + len(OUT))
    def n1(n, sig):
        x = ndimage.gaussian_filter1d(rm.standard_normal(n), sig, mode='wrap'); return x / (np.abs(x).max() + 1e-6)
    start = FADE0 - 0.032 + 0.030 * n1(W_OUT, 230) + 0.013 * n1(W_OUT, 48)        # per column, in shares of the whole picture's height
    start = np.minimum(start, VC - 0.035)
    k = np.clip((v[:, None] - start[None, :]) / (VC - start[None, :]), 0, 1); k = k * k * (3 - 2 * k)
    wisp = ndimage.gaussian_filter(rm.standard_normal((Hp // 2 + 4, W_OUT // 2)), (5.0, 46.0), mode=('nearest', 'wrap'))
    wisp = wisp / (np.abs(wisp).max() + 1e-6)
    wisp = np.asarray(Image.fromarray(((wisp + 1) * 127.5).astype(np.uint8)).resize((W_OUT, Hp), Image.BICUBIC)).astype(np.float32) / 127.5 - 1
    up = np.clip((v - (FADE0 - 0.115)) / 0.125, 0, 1); up = up * up * (3 - 2 * up)   # nothing of it above 0.115 over the old line, all of it at the line
    w = np.clip((wisp + 0.08) * 2.4, 0, 1) * 0.62 * up[:, None]
    k = 1 - (1 - k) * (1 - w)
    k[-2:] = 1.0                                             # (the foot rows are haze alone: the band's skirt under them repeats the last)
    pic = pic * (1 - k[..., None]) + haze[None, None, :] * k[..., None]
    sky = make_sky(pic, W_OUT)
    full = np.concatenate([sky, pic], axis=0)
    out = Image.fromarray(np.clip(full + 0.5, 0, 255).astype(np.uint8), 'RGB')
    dst = os.path.join(ROOT, 'assets', key + '.webp')
    tmp = dst + '.new'                       # (a new file renamed over the old: a build's snapshot made with ENC_DISTLINK shares
    out.save(tmp, 'WEBP', quality=90, method=6)   # the old one's inode, and a save in place would change it under a probe)
    os.replace(tmp, dst)
    print(key, out.size, '%d KB' % (os.path.getsize(dst) // 1024), 'lamps', len(pts), 'SKY_K %.6f' % (SKY / out.size[1]), 'VC', VC, 'haze sRGB', haze.round(1).tolist(), 'as drawn (linear)', HAZE[key])
print(json.dumps(OUT))
print(json.dumps(HAZE))
