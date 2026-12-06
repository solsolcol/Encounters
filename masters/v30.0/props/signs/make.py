#!/usr/bin/env python3
"""v30.0 e5c2 (R49, 5 Dec 2026: "What the hell is even kemuning? Use a real station name, make it look more singapore. And the
street outside dont even look like singapore"). THE STREET'S SIGNS AS ONE PICTURE, drawn here (never on a phone's canvas, whose
fonts may lack Chinese or Tamil): assets/w52signs.webp, 2048 x 1024. Run from the repo root:

    python3 -I masters/v30.0/props/signs/make.py

THE LAYOUT (b_world.js SIGNCELL reads the same numbers). R52 (6 Dec 2026, "Match the real aljunied, do your research , get
photos, and do it properly and accurately"): the station's own boards as its photographs show them (docs/research/
V30.0-ALJUNIED.md): its ENTRANCE board over Exit A (0, 0)-(1024, 200), teal, the line's green EW9 and "Aljunied" in English
alone, as the real one; its two PLATFORM boards, teal, "Aljunied" over its Chinese (1024, 0)-(1536, 224) and over its Tamil
(1536, 0)-(2048, 224), as the real ones alternate; thirty boards of 512 x 80 from y 368, four to a row: the shops of the row
(0..17: Nos. 86 and 82 of the café's block, then block B's and the corner block's), the coffee shop at the station end (12,
its own made-up name), the corner's food court (18), the taxi stand's board (19), the pylon's name strip (20); 21..29 unused,
left blank. (The hawker centre and its stalls are gone: none stands across the road from the real station.)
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

# ---- THE STATION'S BOARDS (its photographs: Land Transport Guru 2016, Commons 2020 to 2024): a deep teal ground, a thin steel
# rim, the line's green pill with its code in white, the name in a heavy white sans; no operator's mark, no network's mark (v9.3)
TEAL, PILL, RIM = (16, 92, 104), (0, 156, 60), (150, 160, 166)
def pill_at(x, y, w, h, size):
    d.rounded_rectangle((x, y, x + w, y + h), radius=h // 5, fill=PILL)
    fp = font(SANS_B, size); s = 'EW9'; tw = text_w(s, fp); b = d.textbbox((0, 0), s, font=fp)
    d.text((x + w / 2 - tw / 2 - b[0], y + h / 2 - (b[1] + b[3]) / 2), s, font=fp, fill=(255, 255, 255))
# the ENTRANCE board over Exit A: the pill and "Aljunied", English alone, as the real one
x0, y0, x1, y1 = 0, 0, 1024, 200
d.rectangle((x0, y0, x1 - 1, y1 - 1), fill=RIM); d.rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), fill=TEAL)
pill_at(150, 52, 190, 96, 70)
fe = font(SANS_B, 104); b = d.textbbox((0, 0), 'Aljunied', font=fe); d.text((372 - b[0], 100 - (b[1] + b[3]) / 2), 'Aljunied', font=fe, fill=(246, 246, 244))
grain((x0, y0, x1, y1), 52600, 5)
# the two PLATFORM boards: the pill, "Aljunied", and under it the Chinese on one and the Tamil on the other
for (x0, name2, fpath, size2) in ((1024, '阿裕尼', CJK, 70), (1536, 'அல்ஜூனிட்', TAMIL, 58)):
    y0, x1, y1 = 0, x0 + 512, 224
    d.rectangle((x0, y0, x1 - 1, y1 - 1), fill=RIM); d.rectangle((x0 + 7, y0 + 7, x1 - 8, y1 - 8), fill=TEAL)
    pill_at(x0 + 30, 52, 118, 74, 48)
    fe = font(SANS_B, 66); b = d.textbbox((0, 0), 'Aljunied', font=fe); d.text((x0 + 172 - b[0], 70 - (b[1] + b[3]) / 2), 'Aljunied', font=fe, fill=(246, 246, 244))
    f2 = fit(name2, fpath, size2, 320); b = d.textbbox((0, 0), name2, font=f2); d.text((x0 + 172 - b[0], 156 - (b[1] + b[3]) / 2), name2, font=f2, fill=(246, 246, 244))
    grain((x0, y0, x1, y1), 52601 + x0, 5)

# ---- thirty boards, 512 x 80: (Chinese, English, sub, ground, ink)
CELL_W, CELL_H, CELL_Y = 512, 80, 368
BOARDS = [
  # the shops of the row (R52: the café's block, Nos. 86 and 82 (0, 1); then block B, Nos. 80 to 64 (2..10); the corner block,
  # Nos. 62 to 58 (11, 13, 14) and its minimart open all night (6); 12 the coffee shop at the station end, Nos. 88 and 90)
  ('源发五金', 'GUAN HUAT HARDWARE', 'TOOLS · PAINT · KEYS', (30, 42, 58), (240, 232, 210)),
  ('新华洗衣', 'SIN HWA LAUNDRY', 'WASH · IRON · ALTERATION', (238, 232, 218), (128, 28, 22)),
  ('联合印刷', 'LIAN HUP PRINTING', 'NAME CARDS · RUBBER STAMPS', (36, 60, 44), (238, 222, 180)),
  ('万利海味', 'BAN LEE TRADING', 'DRIED GOODS · 海味干货', (122, 36, 26), (246, 222, 160)),
  ('裕华裁缝', 'YEW HWA TAILOR', 'SUITS · UNIFORMS', (234, 226, 206), (30, 42, 58)),
  ('金城旅游', 'KIM CHENG TRAVEL', 'TICKETS · TOURS', (52, 46, 44), (232, 214, 172)),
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
  # (R52) the corner's food court at Sims Avenue, the taxi stand's board, the pylon's name strip
  ('美食阁', 'FOOD COURT', 'OPEN DAILY', (168, 30, 28), (248, 236, 200)),
  ('德士站', 'TAXI', '', (250, 206, 40), (20, 20, 20)),
  ('', 'Aljunied', '', (16, 92, 104), (246, 246, 244)),
] + [None] * 9
assert len(BOARDS) == 30
for i, bd in enumerate(BOARDS):
    if bd is None: continue
    zh, en, sub, g, ink = bd
    cx, cy = (i % 4) * CELL_W, CELL_Y + (i // 4) * CELL_H
    d.rectangle((cx, cy, cx + CELL_W - 1, cy + CELL_H - 1), fill=g)
    d.rectangle((cx + 3, cy + 3, cx + CELL_W - 4, cy + CELL_H - 4), outline=tuple(max(0, c - 40) for c in g), width=2)
    if not sub:
        # (R52: a board of one word, its English large in its middle: the pylon's strip, the taxi stand's (its Chinese beside it))
        fen = font(SANS_B, 52); b = d.textbbox((0, 0), en, font=fen); tw = b[2] - b[0]
        if zh:
            fzh = font(CJK, 40); bz = d.textbbox((0, 0), zh, font=fzh); wz = bz[2] - bz[0]; x0 = cx + (CELL_W - tw - 30 - wz) / 2
            d.text((x0 - b[0], cy + CELL_H / 2 - (b[1] + b[3]) / 2), en, font=fen, fill=ink)
            d.text((x0 + tw + 30 - bz[0], cy + CELL_H / 2 - (bz[1] + bz[3]) / 2), zh, font=fzh, fill=ink)
        else: d.text((cx + CELL_W / 2 - tw / 2 - b[0], cy + CELL_H / 2 - (b[1] + b[3]) / 2), en, font=fen, fill=ink)
        grain((cx, cy, cx + CELL_W, cy + CELL_H), 52610 + i, 7)
        continue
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
