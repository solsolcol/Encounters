# feelsheet.py <who> <feel.json (engine/feeldump.mjs)> <out prefix> [<gain>] · EVERY FEELING DRAWN ON A HEAD (R170), what is held and what lands side by side, so its strength is set by looking and not by a number.
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shapes import *; from PIL import Image, ImageDraw, ImageFont
from headref_map import tokit
who, J, out = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3]; r = Full(who); c = centre(r); I = {k: i for i, k in enumerate(J['names'])}; W, H = 520, 620; cells = []; want = os.environ.get('ONLY', 'clearly'); ft = ImageFont.load_default(26)
for q in J['rec']:
    if want not in q['tag']: continue
    im = r.shot(tokit(q['o'], I), int(os.environ.get('YAW', 14)), hw=70, K=520 / 140, asp=620 / 520, C=c, ss=2); a = Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)).resize((W, H), Image.LANCZOS); ImageDraw.Draw(a).text((10, 8), q['tag'].replace(' ' + want, ''), fill=(255, 235, 120), font=ft); cells.append(a)
n = 6
for s in range(0, len(cells), n * 2):
    g = cells[s:s + n * 2]; m = Image.new('RGB', (W * n, H * ((len(g) + n - 1) // n))); [m.paste(x, (W * (i % n), H * (i // n))) for i, x in enumerate(g)]; m.save('%s-%d.jpg' % (out, s // (n * 2) + 1), quality=92); print(m.size)
