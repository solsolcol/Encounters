# row.py <out.jpg> <scale> <per row> <picture ...> : pictures side by side with their names, at the scale asked (1 = their own pixels)
import sys, os
from PIL import Image, ImageDraw, ImageFont
out, sc, per, *F = sys.argv[1:]; sc = float(sc); per = int(per); T = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
I = [Image.open(f).convert('RGB') for f in F]; I = [i.resize((round(i.width * sc), round(i.height * sc)), Image.LANCZOS) if sc != 1 else i for i in I]; w = max(i.width for i in I); h = max(i.height for i in I); r = (len(I) + per - 1) // per
S = Image.new('RGB', (min(per, len(I)) * (w + 4), r * (h + 4)), (40, 40, 40)); d = ImageDraw.Draw(S)
for k, (i, f) in enumerate(zip(I, F)):
    x, y = (k % per) * (w + 4), (k // per) * (h + 4); S.paste(i, (x, y)); d.text((x + 6, y + 6), os.path.basename(f)[:-4], font=T, fill=(255, 230, 90), stroke_width=3, stroke_fill=(0, 0, 0))
S.save(out, quality=90); print(out, S.size)
