#!/usr/bin/env python3
# pair.py <out.jpg> <job folder> <key-film> <view> <t> [<t> ...]   old | new of each moment side by side at their own pixels (phone: two moments a sheet; desktop: old over new)
import sys; from PIL import Image, ImageDraw, ImageFont
out, d, kf, v, *ts = sys.argv[1:]; cells = []
for t in ts:
    a, b = (Image.open(f'{d}/{kf}-{t}-{w}-{v}.jpg').convert('RGB') for w in ('old', 'new')); 
    if v == 'phone': a, b = (x.crop((0, 180, x.width, 1510)) for x in (a, b))
    cells.append((t, a, b))
W = cells[0][1].width; H = cells[0][1].height
if v == 'phone': S = Image.new('RGB', (len(cells) * (2 * W + 30), H + 34), (30, 30, 30))
else: S = Image.new('RGB', (W, len(cells) * (2 * H + 60)), (30, 30, 30))
g = ImageDraw.Draw(S); f = ImageFont.load_default(26)
for i, (t, a, b) in enumerate(cells):
    if v == 'phone': x = i * (2 * W + 30); S.paste(a, (x, 34)); S.paste(b, (x + W + 6, 34)); g.text((x + 8, 2), f'{t} s  OLD', fill=(255, 220, 80), font=f); g.text((x + W + 14, 2), 'NEW', fill=(120, 255, 140), font=f)
    else: y = i * (2 * H + 60); S.paste(a, (0, y + 28)); S.paste(b, (0, y + H + 56)); g.text((8, y), f'{t} s  OLD', fill=(255, 220, 80), font=f); g.text((8, y + H + 28), 'NEW', fill=(120, 255, 140), font=f)
S.save(out, quality=88); print(out, S.size)
