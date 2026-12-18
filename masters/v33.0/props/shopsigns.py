#!/usr/bin/env python3
"""v33.0 (R10 of docs/V33.0-E5C5-PLAN.md): THE STREET'S SHOP SIGNS, for the shophouses built in code (b_world.js
shopRows): the fascia boards over each shop as a Bangkok street has them, the Thai name large and the English under it,
drawn HERE into one picture (R49 of e5c2: words in another script are drawn into a picture, never left to a phone's
fonts). Thai shaped by raqm with Loma (fonts-tlwg), English in Liberation Sans. NO BRAND, no real shop's name: each says
only what the shop is (v9.3). Weathered: faded at the top, grime run down from the top edge, a little noise.
Writes assets/w55shopsigns.webp (2048 x 2304: sixteen boards of 1024 x 256 in two columns, and the pharmacy's lit cross
in the last row) by a rename, and prints each piece's box (u0, v0, u1, v1, v from the top).
    python3 -I masters/v33.0/props/shopsigns.py"""
import os, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, features
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
assert features.check('raqm'), 'Thai needs raqm to shape its marks'
TH = '/usr/share/fonts/opentype/tlwg/Loma-Bold.otf'
EN = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
W, H, BW, BH = 2048, 2304, 1024, 256
img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
f = lambda p, s: ImageFont.truetype(p, s, layout_engine=ImageFont.Layout.RAQM)
SIGNS = [  # (Thai, English, board, letters, border)
    ('ร้านขายยา', 'PHARMACY', (246, 248, 244), (0, 128, 70), (0, 128, 70)),
    ('ร้านทอง', 'GOLD SHOP', (178, 22, 26), (246, 206, 92), (246, 206, 92)),
    ('ก๋วยเตี๋ยว', 'NOODLES', (244, 196, 40), (190, 26, 24), (190, 26, 24)),
    ('มินิมาร์ท', 'MINI MART', (250, 250, 248), (22, 118, 66), (236, 120, 30)),
    ('ซ่อมรถจักรยานยนต์', 'MOTORCYCLE REPAIR', (24, 72, 160), (252, 252, 252), (252, 214, 60)),
    ('ร้านตัดผม', 'BARBER', (248, 248, 246), (30, 40, 120), (200, 30, 36)),
    ('ร้านเสริมสวย', 'BEAUTY SALON', (226, 92, 150), (255, 255, 255), (255, 255, 255)),
    ('ถ่ายเอกสาร', 'PHOTOCOPY', (232, 240, 250), (22, 64, 150), (22, 64, 150)),
    ('เกสต์เฮาส์', 'GUEST HOUSE', (78, 50, 32), (240, 222, 180), (190, 150, 90)),
    ('ร้านอาหาร', 'RESTAURANT', (18, 92, 54), (250, 246, 230), (250, 246, 230)),
    ('โทรศัพท์มือถือ', 'MOBILE PHONES', (242, 120, 24), (255, 255, 255), (60, 30, 10)),
    ('นวดแผนไทย', 'THAI MASSAGE', (110, 20, 34), (238, 196, 98), (238, 196, 98)),
    ('ซักรีด', 'LAUNDRY', (196, 226, 244), (20, 44, 100), (20, 44, 100)),
    ('ข้าวมันไก่', 'CHICKEN RICE', (252, 250, 244), (198, 24, 28), (198, 24, 28)),
    ('กาแฟโบราณ', 'OLD-STYLE COFFEE', (26, 22, 20), (236, 214, 170), (160, 120, 60)),
    ('เครื่องเขียน', 'STATIONERY', (250, 222, 60), (24, 60, 150), (24, 60, 150)),
]
rnd = random.Random(55400)
BOX = {}
for i, (thai, eng, bg, fg, bd) in enumerate(SIGNS):
    x0, y0 = (i % 2) * BW, (i // 2) * BH
    b = Image.new('RGBA', (BW, BH), bg + (255,))
    d = ImageDraw.Draw(b)
    d.rectangle([6, 6, BW - 7, BH - 7], outline=bd + (255,), width=10)
    x = 60
    if i == 0:  # the pharmacy's cross beside its name
        cx, cy, s = 120, BH // 2, 70
        d.rectangle([cx - s // 3, cy - s, cx + s // 3, cy + s], fill=fg + (255,)); d.rectangle([cx - s, cy - s // 3, cx + s, cy + s // 3], fill=fg + (255,))
        x = 230
    fs = 116
    ft = f(TH, fs)
    while d.textlength(thai, font=ft, language='th') > BW - x - 60 and fs > 60: fs -= 6; ft = f(TH, fs)
    d.text((x, 150), thai, font=ft, fill=fg + (255,), anchor='ls', language='th')       # its baseline: room above for the marks, below for the English
    fe = f(EN, 46)
    while d.textlength(eng, font=fe) > BW - x - 60: fe = f(EN, fe.size - 4)
    d.text((x + 4, 222), eng, font=fe, fill=fg + (255,), anchor='ls')
    # weather: faded toward the top, grime run down from the top edge, noise
    px = b.load()
    streaks = [(rnd.randrange(BW), rnd.uniform(0.2, 0.7), rnd.randint(4, 16), rnd.uniform(0.02, 0.07)) for _ in range(22)]
    for yy in range(BH):
        for xx in range(0, BW):
            r, g, bl, a = px[xx, yy]
            k = 1.0 - 0.06 * (1 - yy / BH)
            for sx, ln, wd, st in streaks:
                if abs(xx - sx) < wd and yy < ln * BH: k -= st * (1 - yy / (ln * BH))
            n = rnd.uniform(-5, 5)
            px[xx, yy] = (max(0, min(255, int(r * k + n))), max(0, min(255, int(g * k + n))), max(0, min(255, int(bl * k + n))), 255)
    img.paste(b, (x0, y0))
    BOX[eng.lower().replace(' ', '').replace('-', '')] = [x0 / W, y0 / H, (x0 + BW) / W, (y0 + BH) / H]
# the pharmacy's lit cross (a lightbox: drawn bright on its own, the game lights it)
cx0, cy0 = 0, 8 * BH
c = Image.new('RGBA', (256, 256), (0, 0, 0, 0)); d = ImageDraw.Draw(c)
d.rectangle([84, 14, 172, 242], fill=(40, 230, 120, 255)); d.rectangle([14, 84, 242, 172], fill=(40, 230, 120, 255))
d.rectangle([96, 26, 160, 230], fill=(150, 255, 190, 255)); d.rectangle([26, 96, 230, 160], fill=(150, 255, 190, 255))
img.paste(c, (cx0, cy0))
BOX['cross'] = [cx0 / W, cy0 / H, (cx0 + 256) / W, (cy0 + 256) / H]
out = os.path.join(ROOT, 'assets', 'w55shopsigns.webp'); tmp = out + '.new.webp'
img.save(tmp, quality=88, method=6); os.replace(tmp, out)
print('wrote', out, os.path.getsize(out), 'bytes')
print('SIGNSHOP', {k: [round(v, 5) for v in b] for k, b in BOX.items()})
