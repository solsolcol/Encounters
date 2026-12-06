#!/usr/bin/env python3
"""v30.0 e5c2 (R49, 5 Dec 2026: "What the hell is even kemuning? Use a real station name, make it look more singapore. And the
street outside dont even look like singapore"). THE STREET'S SIGNS AS ONE PICTURE, drawn here (never on a phone's canvas, whose
fonts may lack Chinese or Tamil): assets/w52signs.webp, 2048 x 1024. Run from the repo root:

    python3 -I masters/v30.0/props/signs/make.py

THE LAYOUT (b_world.js SIGNCELL reads the same numbers): the station's board (0, 0)-(2048, 224); the hawker centre's board
(0, 224)-(2048, 368); thirty boards of 512 x 80 from y 368, four to a row, in this order: the six over the café's row (0..5),
the twelve of the row opposite (6..17), the twelve stalls (18..29).
THE WORDS: the station is Aljunied, EW9 on the East West Line (an elevated station of an island platform under its segmented
roof, half-height screen doors since 2011; its Chinese name 阿裕尼, its Tamil அல்ஜூனிட்: Wikipedia, landtransportguru,
LTA's EW9 page, read 6 Dec 2026); no operator's or network's mark (v9.3), the line's code in the line's green as every
station sign carries it. Every shop's name is made up, Singapore's own kind (a Hokkien name over its trade, the Chinese
first and large, the English under it), never a real business or brand (v9.3: "Kopitiam" is a chain's name, so the coffee
shop is an eating house); no telephone number. The hawker centre is a block's market and food centre, its Chinese the
standard 巴刹与熟食中心."""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'w52signs.webp')
CJK = '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
SANS_B = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
SANS = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
TAMIL = '/usr/share/fonts/truetype/freefont/FreeSerifBold.ttf'
for f in (CJK, SANS_B, SANS, TAMIL): assert os.path.exists(f), f
W, H = 2048, 1024
img = Image.new('RGB', (W, H), (40, 40, 40))
d = ImageDraw.Draw(img)

def font(path, size): return ImageFont.truetype(path, size, layout_engine=ImageFont.Layout.RAQM)
def text_w(s, f): b = d.textbbox((0, 0), s, font=f); return b[2] - b[0]
def fit(s, path, size, maxw):
    f = font(path, size)
    while text_w(s, f) > maxw and size > 8: size -= 1; f = font(path, size)
    return f
def grain(box, seed, k=10):
    import random
    r = random.Random(seed); x0, y0, x1, y1 = box
    for _ in range((x1 - x0) * (y1 - y0) // 60):
        x, y = r.randrange(x0, x1), r.randrange(y0, y1); v = r.randrange(-k, k)
        p = img.getpixel((x, y)); img.putpixel((x, y), tuple(max(0, min(255, c + v)) for c in p))

# ---- the station's board: dark grey, the line's green pill with its code, the name in English, Chinese and Tamil
x0, y0, x1, y1 = 0, 0, 2048, 224
d.rectangle((x0, y0, x1 - 1, y1 - 1), fill=(28, 34, 42))
d.rectangle((x0 + 6, y0 + 6, x1 - 7, y1 - 7), outline=(70, 78, 88), width=3)
pill = (90, 52, 330, 172)
d.rounded_rectangle(pill, radius=60, fill=(0, 149, 58))
fp = font(SANS_B, 84); s = 'EW9'; w = text_w(s, fp)
d.text(((pill[0] + pill[2]) / 2 - w / 2, 66), s, font=fp, fill=(255, 255, 255))
fe = font(SANS_B, 132); d.text((390, 26), 'Aljunied', font=fe, fill=(244, 246, 248))
fc = font(CJK, 92); d.text((1060, 52), '阿裕尼', font=fc, fill=(244, 246, 248))
ft = font(TAMIL, 84); d.text((1440, 46), 'அல்ஜூனிட்', font=ft, fill=(244, 246, 248))

# ---- the hawker centre's board: its block, its name in English and Chinese, white on deep blue
x0, y0, x1, y1 = 0, 224, 2048, 368
d.rectangle((x0, y0, x1 - 1, y1 - 1), fill=(30, 52, 72))
fb = font(SANS_B, 64); d.text((60, y0 + 36), 'BLK 42', font=fb, fill=(238, 240, 240))
fn = font(SANS_B, 66); d.text((310, y0 + 34), 'MARKET & FOOD CENTRE', font=fn, fill=(238, 240, 240))
zx = 310 + text_w('MARKET & FOOD CENTRE', fn) + 70
fz = fit('第42座巴刹与熟食中心', CJK, 76, W - 50 - zx); d.text((zx, y0 + 30), '第42座巴刹与熟食中心', font=fz, fill=(238, 240, 240))
grain((x0, y0, x1, y1), 52601, 6)

# ---- thirty boards, 512 x 80: (Chinese, English, sub, ground, ink)
CELL_W, CELL_H, CELL_Y = 512, 80, 368
BOARDS = [
  # the six over the café's row (its neighbours, shut for the night)
  ('源发五金', 'GUAN HUAT HARDWARE', 'TOOLS · PAINT · KEYS', (30, 42, 58), (240, 232, 210)),
  ('新华洗衣', 'SIN HWA LAUNDRY', 'WASH · IRON · ALTERATION', (238, 232, 218), (128, 28, 22)),
  ('联合印刷', 'LIAN HUP PRINTING', 'NAME CARDS · RUBBER STAMPS', (36, 60, 44), (238, 222, 180)),
  ('万利海味', 'BAN LEE TRADING', 'DRIED GOODS · 海味干货', (122, 36, 26), (246, 222, 160)),
  ('裕华裁缝', 'YEW HWA TAILOR', 'SUITS · UNIFORMS', (234, 226, 206), (30, 42, 58)),
  ('金城旅游', 'KIM CHENG TRAVEL', 'TICKETS · TOURS', (52, 46, 44), (232, 214, 172)),
  # the twelve of the row opposite either side of the hawker centre
  ('二十四小时便利店', 'MINIMART', 'OPEN 24 HOURS', (24, 78, 46), (246, 242, 226)),
  ('仁爱家庭诊所', 'JIN AI FAMILY CLINIC', 'GENERAL PRACTITIONER', (242, 240, 232), (30, 60, 110)),
  ('香香面包店', 'HIONG HIONG BAKERY', 'BREAD · CAKES · BUNS', (110, 40, 28), (246, 228, 184)),
  ('丽美发型屋', 'LAI MEI HAIR SALON', 'CUT · COLOUR · PERM', (34, 38, 42), (234, 228, 218)),
  ('明亮眼镜', 'MENG LIANG OPTICAL', 'SPECTACLES · CONTACT LENS', (232, 226, 212), (40, 46, 54)),
  ('康宁药房', 'KANG NING PHARMACY', 'MEDICINE · HEALTH', (30, 58, 92), (242, 242, 238)),
  ('福成餐室', 'HOCK SENG EATING HOUSE', 'COFFEE · TEA · TOAST', (58, 42, 30), (238, 220, 180)),
  ('自助洗衣', 'SELF-SERVICE LAUNDROMAT', '24 HOURS', (240, 236, 226), (124, 42, 36)),
  ('美丽花店', 'BEAUTY FLORIST', 'WREATHS · BOUQUETS', (42, 58, 42), (234, 224, 192)),
  ('联兴钱币兑换', 'LIAN HING MONEY CHANGER', 'REMITTANCE', (92, 30, 36), (242, 230, 200)),
  ('智慧补习中心', 'WISDOM TUITION CENTRE', 'PRIMARY · SECONDARY', (230, 224, 208), (36, 54, 62)),
  ('顺发五金', 'SOON HUAT HARDWARE', 'TOOLS · PAINT · KEYS', (44, 44, 48), (240, 216, 144)),
  # the twelve stalls along the back of the hawker centre, each its dish and its unit number
  ('鸡饭', 'CHICKEN RICE', '#01-12', (232, 226, 208), (122, 30, 24)),
  ('鱼丸面', 'FISHBALL NOODLE', '#01-13', (242, 210, 74), (30, 42, 58)),
  ('炒粿条', 'CHAR KWAY TEOW', '#01-14', (216, 228, 234), (20, 50, 74)),
  ('经济饭', 'ECONOMIC RICE', '#01-15', (240, 230, 220), (58, 36, 24)),
  ('虾面', 'PRAWN MEE', '#01-16', (232, 226, 208), (122, 30, 24)),
  ('饮料', 'DRINKS', '#01-17', (242, 210, 74), (30, 42, 58)),
  ('', 'NASI LEMAK', '#01-18', (216, 228, 234), (20, 50, 74)),
  ('菜头粿', 'CARROT CAKE', '#01-19', (240, 230, 220), (58, 36, 24)),
  ('云吞面', 'WANTON MEE', '#01-20', (232, 226, 208), (122, 30, 24)),
  ('酿豆腐', 'YONG TAU FOO', '#01-21', (242, 210, 74), (30, 42, 58)),
  ('肉脞面', 'BAK CHOR MEE', '#01-22', (216, 228, 234), (20, 50, 74)),
  ('', 'ROTI PRATA', '#01-23', (240, 230, 220), (58, 36, 24)),
]
assert len(BOARDS) == 30
for i, (zh, en, sub, g, ink) in enumerate(BOARDS):
    cx, cy = (i % 4) * CELL_W, CELL_Y + (i // 4) * CELL_H
    d.rectangle((cx, cy, cx + CELL_W - 1, cy + CELL_H - 1), fill=g)
    d.rectangle((cx + 3, cy + 3, cx + CELL_W - 4, cy + CELL_H - 4), outline=tuple(max(0, c - 40) for c in g), width=2)
    if zh:
        fzh = fit(zh, CJK, 50, 210); wz = text_w(zh, fzh)
        d.text((cx + 16, cy + 12), zh, font=fzh, fill=ink)
        lx = cx + 28 + max(wz, 120)
    else: lx = cx + 20
    fen = fit(en, SANS_B, 30, cx + CELL_W - 14 - lx); d.text((lx, cy + 12), en, font=fen, fill=ink)
    if sub:
        fs = fit(sub, CJK if any(ord(ch) > 0x2e80 for ch in sub) else SANS_B, 18, cx + CELL_W - 14 - lx); d.text((lx, cy + 50), sub, font=fs, fill=ink)
    grain((cx, cy, cx + CELL_W, cy + CELL_H), 52610 + i, 7)

img.save(OUT, 'WEBP', quality=92, method=6)
print('wrote', OUT, os.path.getsize(OUT), 'bytes')
