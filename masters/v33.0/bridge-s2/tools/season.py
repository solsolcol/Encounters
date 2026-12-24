#!/usr/bin/env python3
"""season.py (the bridge into Season 2): the season's twenty-five panes as ONE file. Each chapter's picture and depth (shots.mjs: <OUT>/<ch>-<n>.png, .z16, .json) -> one webp of 2560 x 2160:
   five by five pictures of 512 x 288 on top; under them, five by five of 256 x 144, how far each thing in it stood (grey: 1 the nearest, 0 the farthest kept, evenly in 1 / metres; written so that an
   sRGB picture reads back straight) ; beside those, five by five of 256 x 144, WHAT STANDS BEHIND the things in it (behind(): the panes have depth, and an eye passing one sees past a man's shoulder to
   what no picture ever showed: painted here from what stands beside him) ; and the table SEASON55 in parts/c_zzbridge.js: [chapter, nearest m, farthest m, tan of half its lens, its middle colour in light].
   picks.json: {"ch1": "f3", ...} says which moment; a chapter with no picture yet takes a stand-in (named in STAND), and the script says so.   python3 -I season.py <shots dir> <out.webp> [--write <part file>]"""
import sys, os, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
SH, OUT = sys.argv[1], sys.argv[2]; PART = sys.argv[sys.argv.index('--write') + 1] if '--write' in sys.argv else None
ORDER = ['e5c5','e5c4','e5c3','e5c2','e5c1','e4c5','e4c4','e4c3','e4c2','e4c1','e3c5','e3c4','e3c3','e3c2','e3c1','e2c5','e2c4','e2c3','e2c2','e2c1','ch5','ch4','ch3','ch2','ch1']
PK = {}
p = os.path.join(SH, 'picks.json')
if os.path.exists(p): PK = json.load(open(p))
CW, CH, DW, DH = 512, 288, 256, 144
def lin(c): c = np.asarray(c, np.float32) / 255; return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def srgb(v): v = np.clip(v, 0, 1); return np.where(v <= 0.0031308, v * 12.92, 1.055 * v ** (1 / 2.4) - 0.055)
JT = 0.045                                          # (a jump in depth: the shader's own number)
def shifts(a, fill):
    """the eight neighbours of every place"""
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)):
        b = np.full_like(a, fill); H, W = a.shape[:2]
        b[max(0, dy):H + min(0, dy), max(0, dx):W + min(0, dx)] = a[max(0, -dy):H + min(0, -dy), max(0, -dx):W + min(0, -dx)]; yield b
def behind(c, v, r=46):
    """c the picture in light, v its depth (1 near): on each thing, in from its edges, the colours of what stands past it carried in behind it; everything else as it is"""
    far = 9.0; g = np.zeros(v.shape, np.int32)
    for q in shifts(v, far): g[(v - q > JT)] = 1
    for n in range(2, r + 1):
        add = np.zeros(v.shape, bool)
        for q, gq in zip(shifts(v, far), shifts(g, 0)): add |= (g == 0) & (gq == n - 1) & (np.abs(q - v) < JT)
        g[add] = n
    M = g > 0; F = c.copy(); done = ~M
    for n in range(1, r + 1):
        me = g == n; num = np.zeros_like(c); den = np.zeros(v.shape)
        for q, cq, fq, gq in zip(shifts(v, far), shifts(c, 0), shifts(F, 0), shifts(g, 0)):
            past = (v - q > JT); w = past * 1.0; num += cq * w[..., None]; den += w                                    # (straight across the edge: the thing that stands past it, as the picture shows it)
            same = (gq > 0) & (gq < n) & (np.abs(q - v) < JT); w = same * 1.0; num += fq * w[..., None]; den += w      # (further in: what was carried in so far)
        ok = me & (den > 0); F[ok] = (num / np.maximum(den, 1e-6)[..., None])[ok]; done |= ok
    for _ in range(60):                                                                                                 # (and evened out, its edges held)
        num = np.zeros_like(c); den = np.zeros(v.shape)
        for q, cq, fq, gq in zip(shifts(v, far), shifts(c, 0), shifts(F, 0), shifts(g, 0)):
            w = (v - q > JT) * 1.0; num += cq * w[..., None]; den += w; w = ((gq > 0) & (np.abs(q - v) < JT)) * 1.0; num += fq * w[..., None]; den += w
        ok = M & (den > 0); F[ok] = (num / np.maximum(den, 1e-6)[..., None])[ok]
    return F
have = {}
for k in ORDER:
    n = PK.get(k)
    c = [n] if n else ['f3', 'f2', 'f4', 'f1', 'f5', 'f0', 'p0']
    for q in c:
        if os.path.exists('%s/%s-%s.png' % (SH, k, q)) and os.path.exists('%s/%s-%s.z16' % (SH, k, q)): have[k] = q; break
A = np.zeros((1440 + 5 * DH, 5 * CW, 3), np.uint8); T = []; miss = []
for i, k in enumerate(ORDER):
    src = k
    if k not in have:
        near = [j for j in ORDER if j in have]
        st = (PK.get('stand') or {}).get(k)                                         # (a chapter not taken yet: another's picture, named in picks.json, no two neighbours the same)
        if st: src = st.rsplit('-', 1)[0]; miss.append('%s<-%s' % (k, st))
        elif near: src = min(near, key=lambda j: abs(ORDER.index(j) - i)); miss.append('%s<-%s' % (k, src))
        else: miss.append(k + '<-none')
    cx, cy = i % 5, i // 5
    if src in have:
        w = have[src] if src == k or not (PK.get('stand') or {}).get(k) else PK['stand'][k].rsplit('-', 1)[1]; f = '%s/%s-%s' % (SH, src, w); J = json.load(open(f + '.json'))
        im = Image.open(f + '.png').convert('RGB'); W, H = im.size
        z = np.fromfile(f + '.z16', np.uint16).reshape(180, 320).astype(np.float32) / 256
        # (R173: a ghost one sees through leaves no depth of its own, nor does a mark drawn on the glass: cut out here by hand, each a depth in metres, or a place whose depth it takes, its feet, and an
        #  outline, on a picture 640 by 360)
        for dm, pts in (PK.get('cut') or {}).get(k, []):
            if isinstance(dm, list): dm = float(z[min(179, int(dm[1] / 2)), min(319, int(dm[0] / 2))])
            mk = Image.new('L', (320, 180), 0); ImageDraw.Draw(mk).polygon([(a / 2, b / 2) for a, b in pts], fill=255); z[np.asarray(mk) > 0] = dm
        bar = [0.1075, 0.1085, 0.8925, 0.8925] if w[0] == 'f' else None       # (a film's bars, 11 % at its top and its foot, are in its picture: the 16 by 9 of it between them)
        crop = (PK.get('crop') or {}).get(k, bar)
        if crop:                                       # (a tighter picture: x0, y0, x1, y1 as shares; its lens narrows with it, about the same middle)
            x0, y0, x1, y1 = crop; im = im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H))); z = z[int(y0 * 180):int(y1 * 180), int(x0 * 320):int(x1 * 320)]; J['fov'] = 2 * np.degrees(np.arctan(np.tan(np.radians(J['fov'] / 2)) * (y1 - y0)))
        im = im.resize((CW, CH), Image.LANCZOS)
        g = float((PK.get('gain') or {}).get(k, 1.0))
        a = lin(np.asarray(im)); lum = float((a @ np.array([0.2126, 0.7152, 0.0722])).mean())
        g *= float(np.clip((0.115 / max(lum, 1e-4)) ** 0.55, 0.7, 2.6))             # (each pane near the same light, so none is a black hole in the line and none burns: half way to it, no more)
        a = a * g; m = a.max(2, keepdims=True); a = np.where(m > 0.8, a * ((0.8 + 0.2 * (1 - np.exp(-(m - 0.8) / 0.2))) / np.maximum(m, 1e-6)), a)
        im2 = (srgb(a) * 255 + 0.5).astype(np.uint8)
        zz = np.clip(z, 0.2, 200); near_m = float(np.percentile(zz, 1.5)); near_m = max(0.45, near_m * 0.96); far_m = float(min(80, max(near_m * 3, np.percentile(zz, 98.5))))
        iN, iF = 1 / near_m, 1 / far_m; v = np.clip((1 / np.clip(zz, near_m, far_m) - iF) / (iN - iF), 0, 1)
        d = np.asarray(Image.fromarray((srgb(v) * 255 + 0.5).astype(np.uint8)).resize((DW, DH), Image.BILINEAR)
                       .filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MaxFilter(5)))      # (a thing thinner than three of its points, a chair's rod, goes with what is behind it; every other thing takes its own edge, two points wide, with it, and leaves none of it on the wall)
        T.append([k, round(near_m, 3), round(far_m, 2), round(float(np.tan(np.radians(J['fov'] / 2))), 4)] + [round(float(q), 3) for q in (0.62 * a.reshape(-1, 3).mean(0) + 0.38 * lum * g) * 1.6])      # (the light it throws in the air: its own middle colour, a third of the way to grey)
        bh = behind(lin(np.asarray(Image.fromarray(im2).resize((DW, DH), Image.LANCZOS))), lin(d)); A[1440 + cy * DH:1440 + (cy + 1) * DH, 1280 + cx * DW:1280 + (cx + 1) * DW] = (srgb(bh) * 255 + 0.5).astype(np.uint8)
        A[cy * CH:(cy + 1) * CH, cx * CW:(cx + 1) * CW] = im2; A[1440 + cy * DH:1440 + (cy + 1) * DH, cx * DW:(cx + 1) * DW] = d[..., None]
    else: T.append([k, 1.2, 40, 0.55, 0.05, 0.06, 0.08])
Image.fromarray(A).save(OUT, 'WEBP', quality=86, method=6)
print('season: %d of 25 pictures; stand-ins: %s; %d KB' % (len(have), ', '.join(miss) or 'none', os.path.getsize(OUT) // 1024))
if PART:
    s = open(PART, encoding='utf-8').read(); a, b = s.index('    //@@SEASON\n'), s.index('    //@@SEASONEND\n')
    s = s[:a] + '    //@@SEASON\n    const SEASON55 = [' + ', '.join(json.dumps(t).replace('"', "'") for t in T) + '];\n' + s[b:]
    open(PART, 'w', encoding='utf-8').write(s); print('table written')
