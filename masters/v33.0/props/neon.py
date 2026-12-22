#!/usr/bin/env python3
"""v33.0 (22 Dec 2026, R65/R72: the street outside the taxi alive) · THE STREET'S HANGING SIGNS, one sheet: python3 -I neon.py <out.webp>
Sixteen tall signs as a Bangkok street hangs them out over its pavement, in two makes: light boxes (a printed panel lit from inside) and neon (glass
tubes on a dark board, the light round them). Thai over English, everyday trades, no real name and no brand (v9.3). Drawn here with the machine's own
Thai face (Loma, TLWG, free), never left to a phone's fonts (v30.0). 8 across, 2 down, each 128 x 512, drawn at four times and brought down."""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
W, H, K = 128, 512, 4
F = lambda s: ImageFont.truetype('/usr/share/fonts/opentype/tlwg/Loma-Bold.otf', int(s * K))
S = [('box', 'ก๋วยเตี๋ยว', 'NOODLES', (250, 214, 60), (190, 20, 16)), ('neon', 'โรงแรม', 'HOTEL', (255, 60, 70), (255, 210, 120)), ('box', 'ร้านยา', 'PHARMACY', (236, 250, 240), (8, 130, 64)), ('neon', 'คาราโอเกะ', 'KARAOKE', (255, 50, 190), (70, 190, 255)),
     ('box', 'ซักรีด', 'LAUNDRY', (36, 92, 190), (240, 246, 255)), ('neon', 'กาแฟ', 'COFFEE', (255, 170, 70), (255, 236, 200)), ('box', 'นวดเท้า', 'FOOT MASSAGE', (120, 40, 130), (255, 224, 120)), ('neon', 'อาหารทะเล', 'SEAFOOD', (60, 220, 255), (255, 90, 80)),
     ('box', 'แว่นตา', 'OPTICAL', (240, 244, 250), (24, 60, 150)), ('neon', 'ห้องพัก', 'ROOMS', (120, 255, 170), (255, 255, 255)), ('box', 'ร้านทอง', 'GOLD', (170, 14, 16), (255, 210, 70)), ('neon', 'ข้าวต้ม', 'RICE SOUP', (255, 120, 40), (255, 240, 160)),
     ('box', 'ตัดผม', 'BARBER', (250, 250, 246), (196, 24, 40)), ('neon', 'ถ่ายรูป', 'PHOTO', (150, 110, 255), (120, 230, 255)), ('box', 'มือถือ', 'MOBILE', (255, 120, 20), (255, 255, 255)), ('neon', 'ไอติม', 'ICE CREAM', (255, 110, 170), (170, 240, 255))]
def fit(txt, w, h):
    s = h
    while s > 6 and F(s).getbbox(txt)[2] - F(s).getbbox(txt)[0] > w * K: s -= 1
    return F(s)
def mask(cell_w, cell_h, thai, eng):
    """the words' places: the Thai across the head, the English down the sign turned a quarter"""
    a, b = Image.new('L', (cell_w, cell_h), 0), Image.new('L', (cell_w, cell_h), 0); f = fit(thai, 108, 58); ImageDraw.Draw(a).text((cell_w // 2, int(cell_h * 0.105)), thai, font=f, fill=255, anchor='mm')
    L = int(cell_h * 0.72); t = Image.new('L', (L, cell_w), 0); f = fit(eng, 0.72 * H * 0.94, 84); ImageDraw.Draw(t).text((L // 2, cell_w // 2), eng, font=f, fill=255, anchor='mm'); b.paste(t.rotate(-90, expand=True), (0, int(cell_h * 0.215))); return a, b
sheet = Image.new('RGB', (W * 8 * K, H * 2 * K), (0, 0, 0))
for i, (kind, th, en, c0, c1) in enumerate(S):
    w, h = W * K, H * K; a, b = mask(w, h, th, en)
    if kind == 'box':
        im = Image.new('RGB', (w, h), c0); d = ImageDraw.Draw(im); g = Image.new('L', (1, h)); [g.putpixel((0, y), int(255 * (0.80 + 0.20 * abs(((y / h * 5) % 1) * 2 - 1)))) for y in range(h)]; im = ImageChops.multiply(im, Image.merge('RGB', [g.resize((w, h))] * 3))     # (its tubes behind the panel, five of them)
        im.paste(c1, (0, 0, w, h), a); im.paste(c1, (0, 0, w, h), b); d = ImageDraw.Draw(im); d.rectangle([2 * K, 2 * K, w - 2 * K, h - 2 * K], outline=c1, width=2 * K); d.rectangle([0, 0, w - 1, h - 1], outline=(24, 22, 20), width=int(1.5 * K)); d.line([(10 * K, int(h * 0.195)), (w - 10 * K, int(h * 0.195))], fill=c1, width=2 * K)
    else:
        im = Image.new('RGB', (w, h), (10, 9, 12)); d = ImageDraw.Draw(im); fr = Image.new('L', (w, h), 0); ImageDraw.Draw(fr).rounded_rectangle([9 * K, 9 * K, w - 9 * K, h - 9 * K], 12 * K, outline=255, width=3 * K)
        def tube(m, thick):                                      # the words as bent glass: their outlines only
            r = 2 * thick + 1; return ImageChops.subtract(m.filter(ImageFilter.MaxFilter(r if r % 2 else r + 1)), m.filter(ImageFilter.MinFilter(3)))
        for m, c in ((fr, c1), (tube(a, 3), c1), (tube(b, 4), c0)):
            for r, k in ((26 * K / 4, 0.95), (9 * K / 4, 0.9), (0, 1.0)):
                q = m.filter(ImageFilter.GaussianBlur(r * 2)) if r else m; hot = tuple(int(v + (255 - v) * (0.62 if not r else 0)) for v in c); im = ImageChops.add(im, Image.composite(Image.new('RGB', (w, h), tuple(int(v * k) for v in hot)), Image.new('RGB', (w, h)), q))
        ImageDraw.Draw(im).rectangle([0, 0, w - 1, h - 1], outline=(30, 28, 32), width=2 * K)
    sheet.paste(im, ((i % 8) * w, (i // 8) * h))
sheet = sheet.resize((W * 8, H * 2), Image.LANCZOS); sheet.save(sys.argv[1], 'WEBP', quality=88, method=6); sheet.save('/home/user/cab/neon/neon.png')
import numpy as np
A = np.asarray(sheet, np.float32) / 255; L = np.where(A <= 0.04045, A / 12.92, ((A + 0.055) / 1.055) ** 2.4); print('each sign\'s light:', [[round(float(v), 2) for v in L[(i // 8) * H:(i // 8 + 1) * H, (i % 8) * W:(i % 8 + 1) * W].mean((0, 1))] for i in range(16)])
# THE TAXI'S OWN NUMBER PLATE (22 Dec 2026: the model's came out of its generator as marks that are no letters, and the film's first shot goes by a metre from it):
# neon.py <signs.webp> <plate.webp> : a Bangkok taxi's, black on yellow, an invented number, the city's name under it
if len(sys.argv) > 2:
    k = 4; w, h = 340 * k, 150 * k; im = Image.new('RGB', (w, h), (232, 184, 26)); d = ImageDraw.Draw(im); G = lambda s: ImageFont.truetype('/usr/share/fonts/opentype/tlwg/Loma-Bold.otf', s * k)
    d.rounded_rectangle([3 * k, 3 * k, w - 3 * k, h - 3 * k], 12 * k, outline=(26, 22, 14), width=4 * k); d.text((w * 0.5, h * 0.40), 'ทข 4827', font=G(78), fill=(18, 16, 12), anchor='mm'); d.text((w * 0.5, h * 0.815), 'กรุงเทพมหานคร', font=G(30), fill=(18, 16, 12), anchor='mm')
    for x in (0.12, 0.88): d.ellipse([w * x - 4 * k, h * 0.1 - 4 * k, w * x + 4 * k, h * 0.1 + 4 * k], fill=(120, 116, 108))
    im.resize((340, 150), Image.LANCZOS).save(sys.argv[2], 'WEBP', quality=90, method=6)
