#!/usr/bin/env python3
"""sheets.py <a film's folder of board.mjs> [...] · its pictures as the player sees them (the film's bars laid on), and in sheets of six: under each the shot's number, kind and second, the line being said there, the director's reason, and what the solver said of it. A sheet is for finding one's way; a picture is judged at its full size."""
import json, os, sys, glob, textwrap
from PIL import Image, ImageDraw, ImageFont
def font(n):
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'):
        if os.path.exists(f): return ImageFont.truetype(f, n)
    try: return ImageFont.load_default(n)
    except TypeError: return ImageFont.load_default()
F, B = font(17), font(19)
for d in sys.argv[1:]:
    J = json.load(open(d + '/board.json'))
    for side, R in J.items():
        P = R['pics']; w = 390 if side == 'phone' else 640; cols = 6 if side == 'phone' else 3; done = []
        for q in P:
            f = d + '/' + q['file']; im = Image.open(f).convert('RGB'); W, H = im.size; a, b = q['bars']; D = ImageDraw.Draw(im)
            if a > 0: D.rectangle([0, 0, W, int(a * H)], fill=0)
            if b < 1: D.rectangle([0, int(b * H), W, H], fill=0)
            if q['black'] > 0.02: im = Image.blend(im, Image.new('RGB', im.size), min(1, q['black']))
            im.save(f, quality=94); done.append((q, im.resize((w, round(H * w / W)), Image.LANCZOS)))
        for n in range(0, len(done), 6):
            six = done[n:n + 6]; rows = -(-len(six) // cols); h = six[0][1].size[1]; cap = 250 if side == 'phone' else 150; S = Image.new('RGB', (cols * (w + 10) - 10, rows * (h + cap)), (24, 24, 26)); D = ImageDraw.Draw(S)
            for i, (q, im) in enumerate(six):
                x, y = (i % cols) * (w + 10), (i // cols) * (h + cap); S.paste(im, (x, y)); y += h + 5; wrap = 42 if side == 'phone' else 70
                D.text((x + 4, y), f"{q['i']}.{q['n']}  {q['kind']} {q['who'] or ''}  {q['t']:.1f} s  (lasts {q['t1'] - q['t0']:.1f})", font=B, fill=(255, 214, 120)); y += 24
                L = q.get('line'); T = [((L['who'] + ': "' + L['text'] + '"') if L else '(nobody speaks)', (235, 235, 235))]
                if q.get('why'): T.append(('WHY: ' + q['why'], (150, 220, 160)))
                for s in {m['why'] for m in R['notes'] if abs(m['t'] - q['t0']) < 0.02}: T.append(('! ' + s, (255, 130, 110)))
                for s, c in T:
                    for l in textwrap.wrap(s, wrap)[:4]:
                        if y < (i // cols + 1) * (h + cap) - 18: D.text((x + 4, y), l, font=F, fill=c); y += 20
            S.save(f"{d}/sheet-{side}-{n // 6 + 1:02d}.jpg", quality=90)
        print(d, side, len(P), 'pictures,', -(-len(P) // 6), 'sheets')
