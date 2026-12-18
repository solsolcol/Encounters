#!/usr/bin/env python3
"""v33.0 · THE HOTEL'S SIGNS (the tracker's CP4.1, build 14): every printed thing on the ninth and the twelfth floors'
walls, in Thai and English, drawn HERE into one picture (R49 of e5c2: words drawn into the world in another script are
drawn into a picture, never left to a phone's fonts), so the game draws them as they are on any phone. Thai shaped by
raqm with Loma (fonts-tlwg), English in Liberation Sans. No brand, no operator, no real hotel's name (v9.3).
  the fire evacuation plan by the lift, one for each floor (the plan's 6.1: a real floor's own plan as the one reading
    it stands: it hangs on the corridor's LEFT wall facing +x, so the lift (+z) is at his LEFT, the fire stairs at the
    right, the wall it hangs on (the odd rooms) at the top; you are here by the lift)
  the fire hose reel cabinet's front (its glass, the coiled hose, its label)
  the fire extinguisher's sign over it
  a "please do not disturb" card on a door's lever (its hole for the lever cut out: alpha)
  "in case of fire, do not use the lift" beside the lift's call buttons
  the roof's lit sign, "โรงแรม HOTEL" in red with its glow (build 17: never a name, only what it is), its ground clear
  the lobby's four world clocks over the desk (Bangkok, London, New York, Tokyo at twenty to eleven at night in Bangkok:
    the hour they check in) and the desk's RECEPTION in gilt letters with its Thai
Each piece's pixel box is printed for b_world.js's SIGNS table (u0, v0, u1, v1 of the picture, v from its top).
    python3 -I masters/v33.0/props/signs.py"""
import json, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, features
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
assert features.check('raqm'), 'Thai needs raqm to shape its marks'
TH = '/usr/share/fonts/opentype/tlwg/Loma.otf'
THB = '/usr/share/fonts/opentype/tlwg/Loma-Bold.otf'
EN = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
ENB = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
SER = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
W, H = 1024, 1536
img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(img)
BOX = {}

def f(path, size): return ImageFont.truetype(path, size, layout_engine=ImageFont.Layout.RAQM)
def th(path, size): return ImageFont.truetype(path, size, layout_engine=ImageFont.Layout.RAQM)

def text(xy, s, font, fill, anchor='la', lang=None):
    d.text(xy, s, font=font, fill=fill, anchor=anchor, **({'language': lang} if lang else {}))

RED, GREEN, WHITE, INK = (196, 28, 32, 255), (0, 132, 72, 255), (250, 250, 246, 255), (34, 34, 38, 255)

def plan(x0, y0, w, h, floor):
    """a floor's evacuation plan as it hangs on the corridor's LEFT wall facing the corridor, read by one facing that
    wall (-x: his right hand points down the corridor, -z): the lift at the left, the fire stairs at the right end, the
    odd rooms (the wall it hangs on) along the top, the even along the bottom"""
    d.rounded_rectangle((x0, y0, x0 + w - 1, y0 + h - 1), 6, fill=WHITE)
    d.rectangle((x0, y0, x0 + w - 1, y0 + 62), fill=RED)
    text((x0 + 16, y0 + 31), 'แผนผังหนีไฟ', th(THB, 30), WHITE, 'lm', 'th')
    text((x0 + w - 16, y0 + 31), 'FIRE EVACUATION PLAN', f(ENB, 26), WHITE, 'rm')
    text((x0 + w - 150, y0 + 86), 'ชั้น %d' % floor, th(THB, 24), INK, 'rm', 'th')
    text((x0 + w - 16, y0 + 86), '%d%s FLOOR' % (floor, 'TH'), f(ENB, 20), INK, 'rm')
    # the plan itself
    px0, px1, py0, py1 = x0 + 90, x0 + w - 70, y0 + 112, y0 + h - 86
    cy0, cy1 = py0 + (py1 - py0) * 0.40, py0 + (py1 - py0) * 0.60
    n = 8
    rw = (px1 - px0) / n
    for i in range(n):                                   # bay 0 at the lift (the left)
        rx0 = px0 + i * rw; rx1 = rx0 + rw
        for top, num in ((True, floor * 100 + 2 * i + 1), (False, floor * 100 + 2 * i + 2)):
            ry0, ry1 = (py0, cy0) if top else (cy1, py1)
            d.rectangle((rx0, ry0, rx1, ry1), outline=INK, width=2, fill=(238, 236, 228, 255))
            text(((rx0 + rx1) / 2, (ry0 + ry1) / 2), str(num), f(EN, 15), INK, 'mm')
    d.rectangle((px0, cy0, px1, cy1), fill=(214, 210, 200, 255))
    # the lift (left) and the fire stairs (right)
    d.rectangle((px0 - 70, cy0 - 26, px0, cy1 + 26), outline=INK, width=2, fill=(200, 204, 210, 255))
    text((px0 - 35, (cy0 + cy1) / 2 - 10), 'ลิฟต์', th(TH, 16), INK, 'mm', 'th')
    text((px0 - 35, (cy0 + cy1) / 2 + 10), 'LIFT', f(ENB, 13), INK, 'mm')
    d.rectangle((px1, cy0 - 26, px1 + 62, cy1 + 26), outline=INK, width=2, fill=GREEN)
    text((px1 + 31, (cy0 + cy1) / 2 - 10), 'บันได', th(THB, 15), WHITE, 'mm', 'th')
    text((px1 + 31, (cy0 + cy1) / 2 + 10), 'EXIT', f(ENB, 14), WHITE, 'mm')
    # the way out: green arrows along the corridor toward the stairs
    cym = (cy0 + cy1) / 2
    for k in range(7):
        ax = px0 + 30 + k * ((px1 - px0 - 40) / 7)
        d.polygon([(ax + 22, cym), (ax + 4, cym - 10), (ax + 4, cym - 4), (ax - 14, cym - 4), (ax - 14, cym + 4), (ax + 4, cym + 4), (ax + 4, cym + 10)], fill=GREEN)
    # you are here (by the lift, on the top wall's side)
    yx, yy = px0 + 18, cy0 + 2
    d.ellipse((yx - 11, yy - 11, yx + 11, yy + 11), fill=RED, outline=WHITE, width=3)
    text((yx + 2, py0 - 14), 'คุณอยู่ที่นี่  YOU ARE HERE', th(THB, 15), RED, 'lm', 'th')
    # the hose reel and the extinguisher where they hang
    def mark(xm, ym, c, s):
        d.rectangle((xm - 8, ym - 8, xm + 8, ym + 8), fill=c); text((xm, ym), s, f(ENB, 11), WHITE, 'mm')
    hz = 0.42 if floor == 9 else 0.30                    # (b_world.js FIT55: the hose on the left wall, the extinguisher on the right)
    mark(px0 + hz * (px1 - px0), cy0 + 9, RED, 'H')
    ez = 0.57 if floor == 9 else 0.55
    mark(px0 + ez * (px1 - px0), cy1 - 9, RED, 'E')
    # the legend
    ly = y0 + h - 44
    mark(x0 + 30, ly, RED, 'H'); text((x0 + 46, ly), 'สายฉีดน้ำดับเพลิง  FIRE HOSE', th(TH, 15), INK, 'lm', 'th')
    mark(x0 + 300, ly, RED, 'E'); text((x0 + 316, ly), 'ถังดับเพลิง  EXTINGUISHER', th(TH, 15), INK, 'lm', 'th')
    d.rectangle((x0 + 30 - 8, ly + 20, x0 + 30 + 8, ly + 34), fill=GREEN)
    text((x0 + 46, ly + 27), 'ทางหนีไฟ  FIRE EXIT', th(TH, 15), INK, 'lm', 'th')
    text((x0 + 300, ly + 27), 'ห้ามใช้ลิฟต์ขณะเกิดเพลิงไหม้  NO LIFT IN FIRE', th(TH, 14), RED, 'lm', 'th')

plan(0, 0, 600, 428, 9); BOX['plan9'] = (0, 0, 600, 428)
plan(0, 430, 600, 428, 12); BOX['plan12'] = (0, 430, 600, 858)

# THE FIRE HOSE REEL CABINET'S FRONT (420 x 540: its 0.7 x 0.9 m door): a red steel frame, the label, the glass with the
# coiled hose on its reel and the valve behind it
x0, y0, w, h = 602, 0, 420, 540
d.rectangle((x0, y0, x0 + w - 1, y0 + h - 1), fill=(178, 24, 28, 255))
d.rectangle((x0 + 18, y0 + 16, x0 + w - 19, y0 + 92), fill=(250, 248, 240, 255))
text((x0 + w / 2, y0 + 40), 'สายฉีดน้ำดับเพลิง', th(THB, 30), RED, 'mm', 'th')
text((x0 + w / 2, y0 + 74), 'FIRE HOSE REEL', f(ENB, 26), RED, 'mm')
gx0, gy0, gx1, gy1 = x0 + 30, y0 + 110, x0 + w - 31, y0 + h - 34
d.rectangle((gx0, gy0, gx1, gy1), fill=(52, 50, 54, 255))
cx, cy = (gx0 + gx1) / 2, (gy0 + gy1) / 2 + 14
for r in range(150, 40, -9):
    c = (150 + (r % 18) * 3, 30, 30, 255)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=c, width=7)
d.ellipse((cx - 38, cy - 38, cx + 38, cy + 38), fill=(120, 120, 124, 255), outline=(70, 70, 74, 255), width=4)
d.ellipse((cx - 10, cy - 10, cx + 10, cy + 10), fill=(60, 60, 64, 255))
d.rectangle((gx0 + 18, gy0 + 16, gx0 + 70, gy0 + 34), fill=(176, 140, 60, 255))
d.ellipse((gx0 + 24, gy0 + 4, gx0 + 64, gy0 + 46), outline=(190, 30, 30, 255), width=6)
# the glass: a pale sheen across it
sheen = Image.new('RGBA', (gx1 - gx0, gy1 - gy0), (0, 0, 0, 0)); sd = ImageDraw.Draw(sheen)
sd.polygon([(30, 0), (110, 0), (0, 150), (0, 70)], fill=(255, 255, 255, 34))
sd.polygon([(180, 0), (210, 0), (40, 300), (10, 300)], fill=(255, 255, 255, 20))
img.alpha_composite(sheen, (gx0, gy0))
d.rectangle((gx0, gy0, gx1, gy1), outline=(120, 16, 18, 255), width=5)
d.rounded_rectangle((x0 + w - 26, y0 + h / 2 - 40, x0 + w - 14, y0 + h / 2 + 40), 4, fill=(200, 196, 188, 255))
BOX['hose'] = (x0, y0, x0 + w, y0 + h)

# THE EXTINGUISHER'S SIGN (420 x 280: 0.3 x 0.2 m)
x0, y0, w, h = 602, 542, 420, 280
d.rectangle((x0, y0, x0 + w - 1, y0 + h - 1), fill=RED)
d.rectangle((x0 + 8, y0 + 8, x0 + w - 9, y0 + h - 9), outline=WHITE, width=4)
ex, ey = x0 + 84, y0 + 62                                 # a white extinguisher, drawn
d.rounded_rectangle((ex - 26, ey + 18, ex + 26, ey + 170), 18, fill=WHITE)
d.rectangle((ex - 10, ey, ex + 10, ey + 20), fill=WHITE)
d.polygon([(ex + 10, ey + 2), (ex + 44, ey - 8), (ex + 46, ey + 2), (ex + 12, ey + 12)], fill=WHITE)
d.line([(ex - 8, ey + 6), (ex - 40, ey + 30), (ex - 42, ey + 110)], fill=WHITE, width=7)
text((x0 + 262, y0 + 104), 'ถังดับเพลิง', th(THB, 44), WHITE, 'mm', 'th')
text((x0 + 262, y0 + 172), 'FIRE', f(ENB, 36), WHITE, 'mm')
text((x0 + 262, y0 + 214), 'EXTINGUISHER', f(ENB, 30), WHITE, 'mm')
BOX['ext'] = (x0, y0, x0 + w, y0 + h)

# THE DO NOT DISTURB CARD (180 x 480: 0.09 x 0.24 m), its hole for the lever and the slit to it cut out
x0, y0, w, h = 0, 860, 180, 480
card = Image.new('RGBA', (w, h), (0, 0, 0, 0)); cd = ImageDraw.Draw(card)
cd.rounded_rectangle((0, 0, w - 1, h - 1), 16, fill=(104, 24, 36, 255))
cd.rounded_rectangle((8, 8, w - 9, h - 9), 12, outline=(196, 160, 96, 255), width=3)
cd.ellipse((w / 2 - 30, 26, w / 2 + 30, 86), fill=(0, 0, 0, 0))
cd.polygon([(w / 2 + 18, 46), (w, 20), (w, 34), (w / 2 + 22, 62)], fill=(0, 0, 0, 0))
img.alpha_composite(card, (x0, y0))
gold = (226, 192, 120, 255)
for k, s in enumerate(('PLEASE', 'DO NOT', 'DISTURB')):
    text((x0 + w / 2, y0 + 170 + k * 48), s, ImageFont.truetype(SER, 30), gold, 'mm')
text((x0 + w / 2, y0 + 340), 'กรุณา', th(THB, 30), gold, 'mm', 'th')
text((x0 + w / 2, y0 + 384), 'อย่ารบกวน', th(THB, 30), gold, 'mm', 'th')
d.line([(x0 + 40, y0 + 420), (x0 + w - 40, y0 + 420)], fill=gold, width=2)
BOX['dnd'] = (x0, y0, x0 + w, y0 + h)

# IN CASE OF FIRE, DO NOT USE THE LIFT (420 x 210: 0.24 x 0.12 m), beside the call buttons
x0, y0, w, h = 184, 860, 420, 210
d.rounded_rectangle((x0, y0, x0 + w - 1, y0 + h - 1), 8, fill=WHITE, outline=RED, width=6)
lx, ly = x0 + 70, y0 + 104                               # the lift's doors and a flame, crossed
d.rectangle((lx - 42, ly - 56, lx + 42, ly + 56), outline=INK, width=5)
d.line([(lx, ly - 54), (lx, ly + 54)], fill=INK, width=4)
d.polygon([(lx - 12, ly + 40), (lx - 22, ly + 12), (lx - 6, ly - 18), (lx + 2, ly + 2), (lx + 10, ly - 22), (lx + 22, ly + 14), (lx + 12, ly + 40)], fill=(232, 110, 30, 255))
d.ellipse((lx - 58, ly - 58, lx + 58, ly + 58), outline=RED, width=8)
d.line([(lx - 40, ly - 40), (lx + 40, ly + 40)], fill=RED, width=9)
text((x0 + 262, y0 + 52), 'ห้ามใช้ลิฟต์', th(THB, 34), RED, 'mm', 'th')
text((x0 + 262, y0 + 96), 'ขณะเกิดเพลิงไหม้', th(THB, 26), RED, 'mm', 'th')
text((x0 + 262, y0 + 142), 'IN CASE OF FIRE', f(ENB, 24), INK, 'mm')
text((x0 + 262, y0 + 174), 'DO NOT USE LIFT', f(ENB, 24), INK, 'mm')
BOX['lift'] = (x0, y0, x0 + w, y0 + h)

# THE ROOF'S LIT SIGN (836 x 300: 7.2 x 2.6 m on its frame): red letters with a soft glow, the rest clear (alpha)
x0, y0, w, h = 184, 1080, 836, 300
lay = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
ld.text((w / 2, 74), 'โรงแรม', font=th(THB, 92), fill=(255, 58, 36, 255), anchor='mm', language='th')
ld.text((w / 2, 210), 'HOTEL', font=ImageFont.truetype(ENB, 150, layout_engine=ImageFont.Layout.RAQM), fill=(255, 58, 36, 255), anchor='mm')
glow = lay.filter(ImageFilter.GaussianBlur(14))
ga = glow.split()[3].point(lambda v: int(v * 0.7))
glow.putalpha(ga)
core = Image.new('RGBA', (w, h), (0, 0, 0, 0)); cd2 = ImageDraw.Draw(core)
cd2.text((w / 2, 74), 'โรงแรม', font=th(THB, 92), fill=(255, 214, 200, 255), anchor='mm', language='th', stroke_width=0)
cd2.text((w / 2, 210), 'HOTEL', font=ImageFont.truetype(ENB, 150, layout_engine=ImageFont.Layout.RAQM), fill=(255, 214, 200, 255), anchor='mm')
core = core.filter(ImageFilter.GaussianBlur(1.2))
sign = Image.alpha_composite(glow, lay)
inner = Image.new('RGBA', (w, h), (0, 0, 0, 0)); inner.paste(core, (0, 0), core.split()[3].point(lambda v: int(v * 0.55)))
sign = Image.alpha_composite(sign, inner)
img.alpha_composite(sign, (x0, y0))
BOX['hotel'] = (x0, y0, x0 + w, y0 + h)

# THE WORLD CLOCKS (four cells of 250 x 144: the face 120 across, its city under it) and RECEPTION (418 x 250, gilt)
import math
def clock(cx, cy, r, hh, mm):
    d.ellipse((cx - r - 6, cy - r - 6, cx + r + 6, cy + r + 6), fill=(176, 140, 72, 255))
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(246, 242, 232, 255))
    for k in range(12):
        a = k * math.pi / 6; r0 = r * (0.78 if k % 3 else 0.7)
        d.line([(cx + r0 * math.sin(a), cy - r0 * math.cos(a)), (cx + r * 0.9 * math.sin(a), cy - r * 0.9 * math.cos(a))], fill=INK, width=4 if k % 3 == 0 else 2)
    ah = ((hh % 12) + mm / 60) * math.pi / 6; am = mm * math.pi / 30
    d.line([(cx, cy), (cx + r * 0.5 * math.sin(ah), cy - r * 0.5 * math.cos(ah))], fill=INK, width=6)
    d.line([(cx, cy), (cx + r * 0.78 * math.sin(am), cy - r * 0.78 * math.cos(am))], fill=INK, width=4)
    d.ellipse((cx - 5, cy - 5, cx + 5, cy + 5), fill=(176, 140, 72, 255))
for i, (city, hh, mm) in enumerate((('BANGKOK', 22, 40), ('LONDON', 15, 40), ('NEW YORK', 10, 40), ('TOKYO', 0, 40))):
    x0 = 8 + i * 254
    clock(x0 + 125, 1390 + 62, 54, hh, mm)
    d.rounded_rectangle((x0 + 40, 1514, x0 + 210, 1534), 3, fill=(176, 140, 72, 255))
    text((x0 + 125, 1524), city, f(ENB, 16), (30, 24, 14, 255), 'mm')
    BOX['clock%d' % i] = (x0 + 125 - 62, 1390, x0 + 125 + 62, 1390 + 124)
    BOX['plaque%d' % i] = (x0 + 40, 1514, x0 + 210, 1534)
x0, y0, w, h = 604, 826, 418, 250
gold = (214, 178, 104, 255)
text((x0 + w / 2, y0 + 90), 'RECEPTION', ImageFont.truetype(SER, 62, layout_engine=ImageFont.Layout.RAQM), gold, 'mm')
d.line([(x0 + 60, y0 + 140), (x0 + w - 60, y0 + 140)], fill=gold, width=3)
text((x0 + w / 2, y0 + 190), 'แผนกต้อนรับ', th(THB, 50), gold, 'mm', 'th')
BOX['reception'] = (x0, y0, x0 + w, y0 + h)

dst = os.path.join(ROOT, 'assets', 'w55signs.webp')
tmp = dst + '.new'                                       # (a new file renamed over the old: LEARNINGS, the hard-linked snapshots)
img.save(tmp, 'WEBP', quality=92, method=6)
os.replace(tmp, dst)
print('w55signs.webp', img.size, '%d KB' % (os.path.getsize(dst) // 1024))
print(json.dumps({k: [round(a / W, 5) if i % 2 == 0 else round(a / H, 5) for i, a in enumerate(v)] for k, v in BOX.items()}))
