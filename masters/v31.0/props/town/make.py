"""v31.0 · R10 (Chad, 10 Dec 2026: "the outside environment is horrible and looks so bad and fake. Make it actually look like a
real environment please"): THE TOWN'S PICTURES made into the game's files.

The sources: ten pictures, gpt-image-2.6-sunburst at max quality, 2K, on ElevenLabs flow CHMp463x4rmcWA7rBok0 ("e5c3 R10
the town at night"), two variations each, their prompts word for word in PROMPTS.txt beside this file; the originals in
masters/v31.0/src/props/town (ignored by git). Picked by looking at each full size (RECORD.md here: what each is and why).

What this does to them (nothing invented, only cut, made see-through where the night sky was, and lettered):
  w53fhotel   p1a  the hotel's five upper floors, whole (1360 x 2048)
  w53frow3a   p2a  four three-storey shophouses: cut at the pavement line, the sky above the roof made see-through
  w53frow3b   p2b  the same kind of row, another take (its own laundry and tank)
  w53frow2a   p3a  three two-storey shophouses: cut at the pavement, the sky see-through
  w53frow2b   p3b  another take, with three of its blank shop boards lettered in Thai (a grocery, a motorbike repairer,
                   an old-style coffee shop): drawn here with the machine's Thai font (Loma), never a phone's (R49's rule)
  w53fmart    p4a  the minimart across the road: cut at the pavement and at the pole on its left, the sky see-through, its
                   blank lit band lettered "มินิมาร์ท 24 ชั่วโมง" (mini mart, 24 hours), no brand (v9.3)
  w53ftown    p8a  (R12, R13) the town all round the window, a half-circle panorama (3840 x 1280) made with p5a as its
                   reference: cut to its rows 300 to 1280, its own sky faded out above the town (see-through above its
                   row 300, whole below its row 500) into the chapter's sky
  w53fsky     p7b  (R11) the chapter's night sky: p7b's clouds in the town's own light (each height of it given the
                   colour p8a's sky has at that height above the horizon, so the two skies meet without a seam)
  w53fsign    (drawn) the hotel's lit blade sign: its name "รุ่งเรือง" (Rung Rueang, "prosperous": a common shop and hotel
                   word, no real hotel's mark) over H O T E L
  w53ffascia  (drawn) the same name along the canopy's front over the door: "โรงแรมรุ่งเรือง" and RUNG RUEANG HOTEL
Every file .webp (quality 90; the cut ones with their alpha), written into assets/. Name keys to make only those:
    python3 -I masters/v31.0/props/town/make.py [w53ftown w53fsky ...]
"""
import math
import os
import sys
import zlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..'))
SRC = os.path.join(ROOT, 'masters', 'v31.0', 'src', 'props', 'town')
OUT = os.path.join(ROOT, 'assets')
THAI = '/usr/share/fonts/opentype/tlwg/Loma-Bold.otf'


def sky_clear(im, top, dark=30, soft=12):
    """above row `top`, what is as dark as the night sky becomes see-through (a soft edge of `soft` levels), so a roof's
    own silhouette (a tank, an aerial) stands against the game's sky"""
    im = im.convert('RGBA'); px = im.load(); w, h = im.size
    for y in range(min(top, h)):
        for x in range(w):
            r, g, b, a = px[x, y]
            l = 0.299 * r + 0.587 * g + 0.114 * b
            k = 0 if l <= dark else 255 if l >= dark + soft else int(255 * (l - dark) / soft)
            px[x, y] = (r, g, b, k)
    return im


def letter(im, box, text, size, fill, alpha=0.82):
    """a word painted onto a board of the picture: centred in `box`, laid over the board as old paint (multiplied, a little
    worn: speckled where the paint has gone)"""
    x0, y0, x1, y1 = box
    f = ImageFont.truetype(THAI, size)
    layer = Image.new('L', im.size, 0); d = ImageDraw.Draw(layer)
    bb = d.textbbox((0, 0), text, font=f)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    s = min(1.0, (x1 - x0 - 24) / max(1, tw))
    if s < 1.0:
        f = ImageFont.truetype(THAI, max(10, int(size * s))); bb = d.textbbox((0, 0), text, font=f); tw, th = bb[2] - bb[0], bb[3] - bb[1]
    d.text(((x0 + x1 - tw) / 2 - bb[0], (y0 + y1 - th) / 2 - bb[1]), text, font=f, fill=int(255 * alpha))
    # worn: a fine speckle taken out of the paint
    import random
    rnd = random.Random(zlib.crc32(text.encode('utf-8')) & 0xffff); lp = layer.load()   # (crc32: the same on every run)
    for _ in range(int((x1 - x0) * (y1 - y0) * 0.05)):
        x, y = rnd.randrange(x0, x1), rnd.randrange(y0, y1); lp[x, y] = int(lp[x, y] * 0.35)
    layer = layer.filter(ImageFilter.GaussianBlur(0.6))
    base = im.convert('RGBA'); col = Image.new('RGBA', im.size, fill + (255,))
    out = Image.composite(col, base, layer); out.putalpha(base.getchannel('A')); return out


ONLY = set(sys.argv[1:])


def save(im, key):
    if ONLY and key not in ONLY: return
    p = os.path.join(OUT, key + '.webp'); im.save(p, 'WEBP', quality=90, method=6); print(key, im.size, im.mode, os.path.getsize(p) // 1024, 'KB')


# the hotel's face: whole
save(Image.open(os.path.join(SRC, 'p1a.png')).convert('RGB'), 'w53fhotel')
# the shophouse rows: cut at the pavement line (measured: the shutters' feet), the sky above the roof made see-through
save(sky_clear(Image.open(os.path.join(SRC, 'p2a.png')).crop((0, 0, 2080, 1588)), 150), 'w53frow3a')
save(sky_clear(Image.open(os.path.join(SRC, 'p2b.png')).crop((0, 0, 2080, 1585)), 150), 'w53frow3b')
save(sky_clear(Image.open(os.path.join(SRC, 'p3a.png')).crop((0, 0, 2048, 1106)), 34), 'w53frow2a')
r2b = sky_clear(Image.open(os.path.join(SRC, 'p3b.png')).crop((0, 0, 2048, 1108)), 40)
r2b = letter(r2b, (150, 632, 565, 698), 'ร้านขายของชำ', 50, (128, 34, 28))          # a grocery
r2b = letter(r2b, (730, 618, 1215, 692), 'ซ่อมรถจักรยานยนต์', 46, (30, 52, 110))     # motorbikes repaired
r2b = letter(r2b, (1475, 628, 1995, 702), 'ร้านกาแฟโบราณ', 50, (70, 40, 20))        # an old-style coffee shop
save(r2b, 'w53frow2b')
# the minimart: cut at the pavement and past the pole at its left edge; its lit band lettered
m = sky_clear(Image.open(os.path.join(SRC, 'p4a.png')).crop((64, 0, 2080, 1527)), 74)
m = letter(m, (24, 822, 1950, 940), 'มินิมาร์ท  24 ชั่วโมง', 92, (24, 52, 120), alpha=0.95)
save(m, 'w53fmart')
# (R12, R13) THE TOWN ALL ROUND THE WINDOW: p8a, a half-circle panorama (3840 x 1280: 200 degrees round, its town's far
# edge at its row 680, the eye's height). Laid on a curve round each room's window (b_world.js townKit). Cut to its rows
# 300 to 1280; its own sky faded out above the town, see-through at row 300 and whole from row 500 (the chedi's spire, the
# highest thing in it, stands at row 529), so the chapter's sky shows above it
PANO_H, PANO_TOP, FADE0, FADE1 = 680, 300, 300, 500
pa = Image.open(os.path.join(SRC, 'p8a.png')).convert('RGB')
pr = np.asarray(pa).astype(np.float32)
t = np.clip((np.arange(pr.shape[0], dtype=np.float32) - FADE0) / (FADE1 - FADE0), 0, 1); al = t * t * (3 - 2 * t)
town = np.dstack([pr, np.repeat((al * 255)[:, None], pr.shape[1], 1)])[PANO_TOP:]
save(Image.fromarray(np.round(town).astype(np.uint8), 'RGBA'), 'w53ftown')
# (R11) THE CHAPTER'S SKY: p7b (of two: deep blue-black overhead with faint stars, the clouds' undersides lit by the town,
# brightest at the horizon; p7a's was a dusk's orange all over), laid on the sky's dome from 6 degrees under the horizon to
# 72 over it. Its clouds kept, its LIGHT the town's own: p7b's lower sky was half as bright again as p8a's and pinker, so
# above the town in the windows the two skies met in a seam. Each height of p7b is given the colour p8a's sky has at that
# height (the middle of each of p8a's rows, which the few palms and poles reaching into it do not move; both smoothed down
# the picture, so the clouds keep their shapes); under 4.2 degrees p8a's lowest clear row; over its top (31.7 degrees)
# p7b's own falling off from there
SPAN = math.radians(200) / 3840                       # p8a: radians a pixel, the same across and down
el8 = np.degrees(np.arctan((PANO_H - np.arange(0, 601)) * SPAN))
med = np.array([np.median(pr[r], axis=0) for r in range(0, 601)])
k = np.ones(41) / 41; med = np.stack([np.convolve(np.pad(med[:, c], 20, mode='edge'), k, 'valid') for c in range(3)], 1)
sk = np.asarray(Image.open(os.path.join(SRC, 'p7b.png')).convert('RGB')).astype(np.float32)
el7 = 72 - (np.arange(sk.shape[0]) + 0.5) / sk.shape[0] * 78
mean7 = sk.mean(1); k7 = np.ones(121) / 121
mean7 = np.stack([np.convolve(np.pad(mean7[:, c], 60, mode='edge'), k7, 'valid') for c in range(3)], 1)
def p8_at(e):
    e = min(max(e, el8[-1]), el8[0])
    return np.array([np.interp(e, el8[::-1], med[::-1, c]) for c in range(3)])
ref7 = np.array([np.interp(el8[0], el7[::-1], mean7[::-1, c]) for c in range(3)])
tgt = np.array([p8_at(e) if e <= el8[0] else p8_at(el8[0]) * mean7[i] / ref7 for i, e in enumerate(el7)])
sky = np.clip(sk * (tgt / mean7)[:, None, :], 0, 255)
print('the sky: its top row now', sky[0].mean(0).round(1), '(the cap above the band takes it); at the horizon', sky[int((72 - 2) / 78 * 960)].mean(0).round(1))
save(Image.fromarray(np.round(sky).astype(np.uint8), 'RGB'), 'w53fsky')
# the hotel's blade sign, drawn: a cream lit box, a red border, its name over HOTEL
sg = Image.new('RGB', (256, 1280), (246, 236, 214)); d = ImageDraw.Draw(sg)
d.rectangle((8, 8, 247, 1271), outline=(160, 28, 22), width=10)
f1 = ImageFont.truetype(THAI, 64); bb = d.textbbox((0, 0), 'รุ่งเรือง', font=f1)
d.text(((256 - (bb[2] - bb[0])) / 2 - bb[0], 70 - bb[1]), 'รุ่งเรือง', font=f1, fill=(160, 28, 22))
d.line((40, 190, 216, 190), fill=(160, 28, 22), width=5)
f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 150) if os.path.exists('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') else ImageFont.truetype(THAI, 150)
for i, ch in enumerate('HOTEL'):
    bb = d.textbbox((0, 0), ch, font=f2); d.text(((256 - (bb[2] - bb[0])) / 2 - bb[0], 250 + i * 200 - bb[1]), ch, font=f2, fill=(160, 28, 22))
save(sg, 'w53fsign')
# the name along the canopy's front over the door (1024 x 112: the band 4.4 by 0.48 m)
fa = Image.new('RGB', (1024, 112), (240, 230, 206)); d = ImageDraw.Draw(fa)
d.rectangle((3, 3, 1020, 108), outline=(150, 26, 20), width=5)
f3 = ImageFont.truetype(THAI, 58); bb = d.textbbox((0, 0), 'โรงแรมรุ่งเรือง', font=f3)
d.text((40 - bb[0], (112 - (bb[3] - bb[1])) / 2 - bb[1]), 'โรงแรมรุ่งเรือง', font=f3, fill=(150, 26, 20))
f4 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 40); bb = d.textbbox((0, 0), 'RUNG RUEANG HOTEL', font=f4)
d.text((1000 - (bb[2] - bb[0]) - bb[0], (112 - (bb[3] - bb[1])) / 2 - bb[1]), 'RUNG RUEANG HOTEL', font=f4, fill=(150, 26, 20))
save(fa, 'w53ffascia')
