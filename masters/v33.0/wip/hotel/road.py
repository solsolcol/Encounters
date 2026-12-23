#!/usr/bin/env python3
# road.py (masters/v33.0/props/road.py): THE ROAD'S WORDS, one sheet 1024 x 1024 -> assets/w55road.webp (episode 5 chapter 5, 23 Dec 2026, R153/R156)
#   0..416       the green direction board over the road (5.2 m x 2.1 m): Sukhumvit straight on, Asok left, Rama IV right
#   416..544     a street's blue name plate: Sukhumvit Road ; 544..672  a side lane's: Soi Sukhumvit 22
#   672..1024    the hotel's blade sign (1.7 m x 4.95 m), lying on its side (its top at the sheet's left): the word HOTEL and its Thai, never a name
# Plain names of real Bangkok roads (R49 of episode 5 chapter 2: a real place keeps its real names); no emblem of the city or of any road office. Thai set in Loma (TLWG, free).
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F = '/usr/share/fonts/opentype/tlwg/Loma-Bold.otf'
def font(s): return ImageFont.truetype(F, s)
W = 1024; im = Image.new('RGB', (W, W), (0, 0, 0)); d = ImageDraw.Draw(im)
def mid(dr, cx, cy, t, f, fill):
    b = dr.textbbox((0, 0), t, font=f); dr.text((cx - (b[0] + b[2]) / 2, cy - (b[1] + b[3]) / 2), t, font=f, fill=fill)
def left(dr, x, cy, t, f, fill):
    b = dr.textbbox((0, 0), t, font=f); dr.text((x - b[0], cy - (b[1] + b[3]) / 2), t, font=f, fill=fill)
# the board
d.rectangle((0, 0, W, 416), fill=(8, 84, 50)); d.rounded_rectangle((12, 12, W - 13, 403), 26, outline=(236, 240, 236), width=8)
w = (240, 243, 240)
d.line((352, 40, 352, 376), fill=w, width=5); d.line((690, 40, 690, 376), fill=w, width=5)
def arrow(cx, cy, dx, dy, s):
    d.line((cx - dx * s, cy - dy * s, cx + dx * s, cy + dy * s), fill=w, width=20)
    px, py = -dy, dx; tip = (cx + dx * (s + 26), cy + dy * (s + 26)); a = (cx + dx * (s - 14) + px * 34, cy + dy * (s - 14) + py * 34); b = (cx + dx * (s - 14) - px * 34, cy + dy * (s - 14) - py * 34); d.polygon([tip, a, b], fill=w)
for cx, th, en, ar, fs in ((182, 'อโศก', 'Asok', (-1, 0), 74), (521, 'สุขุมวิท', 'Sukhumvit', (0, -1), 74), (850, 'พระราม 4', 'Rama IV', (1, 0), 62)):
    arrow(cx, 92, ar[0], ar[1], 34); mid(d, cx, 212, th, font(fs), w); mid(d, cx, 318, en, font(56), w)
# the plates
for y, th, en in ((416, 'ถนนสุขุมวิท', 'Sukhumvit Road'), (544, 'ซอยสุขุมวิท 22', 'Soi Sukhumvit 22')):
    d.rectangle((0, y, W, y + 128), fill=(16, 48, 122)); d.rectangle((7, y + 7, W - 8, y + 120), outline=(238, 240, 246), width=5)
    b = d.textbbox((0, 0), th, font=font(70)); left(d, 40, y + 64, th, font(70), (244, 246, 250)); left(d, 40 + b[2] - b[0] + 46, y + 68, en, font(56), (244, 246, 250))
# the blade sign, drawn upright then turned
B = Image.new('RGB', (352, 1024), (118, 12, 14)); e = ImageDraw.Draw(B)
for i in range(1024):
    k = 0.78 + 0.22 * (1 - abs(i / 512 - 1)); e.line((0, i, 352, i), fill=(int(150 * k), int(16 * k), int(18 * k)))
glow = Image.new('RGB', B.size, (0, 0, 0)); g = ImageDraw.Draw(glow); g.rounded_rectangle((20, 20, 331, 1003), 34, outline=(255, 196, 96), width=12)
mid(g, 176, 116, 'โรงแรม', font(66), (255, 226, 170))
for i, ch in enumerate('HOTEL'): mid(g, 176, 262 + i * 160, ch, font(172), (255, 246, 228))
soft = glow.filter(ImageFilter.GaussianBlur(14)); B = Image.blend(B, B, 0); px, sx, gx = B.load(), soft.load(), glow.load()
for yy in range(1024):
    for xx in range(352):
        a, s, c = px[xx, yy], sx[xx, yy], gx[xx, yy]; px[xx, yy] = tuple(max(c[q], min(255, int(a[q] + s[q] * 0.75))) for q in range(3))
im.paste(B.transpose(Image.ROTATE_90), (0, 672))     # its top to the sheet's left
im.save(sys.argv[1], quality=88, method=6); print(sys.argv[1], im.size)
