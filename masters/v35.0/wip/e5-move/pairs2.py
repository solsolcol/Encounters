# pairs2.py: the second, small folder of pairs for a fresh judge: twelve pictures a side, X above and Y below by lot; the key stands one folder up
import json, os, random, sys
from PIL import Image, ImageDraw, ImageFont
W = os.path.dirname(os.path.abspath(__file__)); OUT = W + '/judge-e5c1b'; os.makedirs(OUT, exist_ok=True)
D = json.load(open(W + '/dirs.json'))   # {'phone': {'old': dir, 'new': dir}, 'desk': {...}}
ROWS = [  # what, film, screen, sub folder, from, to, step
 ('C to his drawer', 'endC', 'phone', '', 3.0, 5.2, .2), ('up from the bag', 'endA', 'phone', '', 34.6, 36.8, .2), ('B turns to his glass', 'endB', 'phone', '/c', 22.2, 28.8, .6),
 ('her door', 'intro', 'desk', '', 35.0, 37.2, .2), ('her door', 'intro', 'phone', '', 35.0, 37.2, .2), ('out of the taxi', 'intro', 'phone', '/b', 15.45, 17.1, .15),
 ('the street door', 'intro', 'desk', '/b', 21.9, 23.55, .15), ('the street door', 'intro', 'phone', '/b', 21.9, 23.55, .15), ('C to his sofa', 'endC', 'desk', '/d', 7.8, 11.1, .3),
 ('the corridor', 'home', 'desk', '', 3.6, 5.8, .2), ('C to his drawer', 'endC', 'desk', '', 3.0, 5.2, .2), ('the stair', 'intro', 'phone', '', 28.2, 30.4, .2),
 ('D to his glass', 'endD', 'phone', '/d', 1.5, 4.8, .3), ('up from the bag', 'endA', 'desk', '', 34.6, 36.8, .2), ('B turns to his glass', 'endB', 'desk', '/c', 22.2, 28.8, .6)]
rnd = random.Random(int(sys.argv[1]) if len(sys.argv) > 1 else None); order = list(range(len(ROWS))); rnd.shuffle(order); K = {}
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 34)
NEWAT = {('her door', 'desk'): W + '/kd/je', ('out of the taxi', 'phone'): W + '/jn/bb'}
def pics(side, r):
    what, film, scr, sub, a, b, st = r; d = (NEWAT[(what, scr)] if side == 'new' and (what, scr) in NEWAT else D[scr][side] + sub) + '/e5c1/page/'; pre = '%s-%s-' % (film, scr)
    L = sorted((float(f[len(pre):-4]), f) for f in os.listdir(d) if f.startswith(pre) and a - .06 <= float(f[len(pre):-4]) <= b + .06); return [(t, d + f) for t, f in L]
for n, i in enumerate(order, 1):
    r = ROWS[i]; what, film, scr, sub, a, b, st = r; lot = ['old', 'new']; rnd.shuffle(lot); A = {s: pics(s, r) for s in ('old', 'new')}
    ok = len(A['old']) == len(A['new']) == 12 and all(abs(x[0] - y[0]) < .02 for x, y in zip(A['old'], A['new']))
    if not ok: print('NOT EVEN', what, scr, len(A['old']), len(A['new']), [x[0] for x in A['old']], [x[0] for x in A['new']]); continue
    cols, w = (6, 320) if scr == 'phone' else (4, 480); half = []
    for s in lot:
        im = [Image.open(f).convert('RGB') for _, f in A[s]]; h = round(im[0].height * w / im[0].width); S = Image.new('RGB', (cols * w, -(-12 // cols) * h))
        for k, m in enumerate(im): S.paste(m.resize((w, h), Image.LANCZOS), ((k % cols) * w, (k // cols) * h))
        half.append(S)
    J = Image.new('RGB', (half[0].width, half[0].height * 2 + 14), (255, 0, 0)); J.paste(half[0], (0, 0)); J.paste(half[1], (0, half[0].height + 14)); g = ImageDraw.Draw(J)
    g.text((14, 4), 'X', font=font, fill='white'); g.text((14, half[0].height + 18), 'Y', font=font, fill='white')
    name = '%02d-%s-strip.jpg' % (n, scr); J.save(OUT + '/' + name, quality=92); K[str(n)] = {'what': what, 'film': film, 'screen': scr, 't0': a, 'step': st, 'X': lot[0], 'Y': lot[1]}; print(name, what, J.size)
json.dump(K, open(W + '/judge-e5c1b-key.json', 'w'), indent=1)
