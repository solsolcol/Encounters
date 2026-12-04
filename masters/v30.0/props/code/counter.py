"""v30.0 (E5C2 THINGS) · w52counter: the café's service counter, made in code: 2.40 long, 0.65 deep, 1.05 high. The
customers' face (-Y in Blender, glTF +z) clad in vertical oiled oak battens over a recessed black kick plinth; a speckled
pale quartz top 30 mm thick with a 25 mm overhang at the front; the staff side (+Y) a white laminate carcass with two
open shelves and a cupboard of two doors. The till (w52till) and the owner's shelf (w52shelf, on the wall behind) are
their own things.   $BPY counter.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(2048)
reset(5206)
oak = wood('oak', dark='#6a4a2c', mid='#9a7449', light='#c19a68', grain=34, axis='Z', gloss=0.45, bump=0.18)
top = quartz('top', '#e8e5de', '#8d877c', gloss=0.18)
lam = paint('carcass', '#efede7', '#dad6cc', rough=0.4, grime=0.2)
plinth = paint('plinth', '#1d1d1c', '#2a2927', rough=0.6, chips=0.05, chipcol='#5a5752')
steelh = steel('handles', brush_axis='X')
L, D, H = 2.40, 0.65, 1.05
TT = 0.03
parts = []
body_d = D - 0.025
yb = 0.0125                                          # the carcass's middle in y (front overhang 25 mm)
parts.append(box('plinth', L - 0.04, body_d - 0.10, 0.10, at=(0, yb + 0.03, 0.05), bev=0.002, mat=plinth))
parts.append(box('carcass', L, body_d - 0.03, H - TT - 0.10, at=(0, yb + 0.015, 0.10 + (H - TT - 0.10) / 2), bev=0.003, mat=lam))
# the battens: 34 mm wide, 22 mm proud, 6 mm gaps, the length of the front
bw, gap = 0.034, 0.006; n = int((L - 0.01) / (bw + gap)); x0 = -(n * (bw + gap) - gap) / 2 + bw / 2
fy = yb - body_d / 2
for i in range(n):
    hgt = H - TT - 0.10 - 0.004
    b = box('batten', bw, 0.022, hgt, at=(x0 + i * (bw + gap), fy - 0.011, 0.10 + 0.002 + hgt / 2), bev=0.0035, segs=2, mat=oak)
    parts.append(b)
# the ends clad too (the customers see both)
for sx in (-1, 1):
    xin = (n * (bw + gap) - gap) / 2 + 0.001                 # the panel covers from the last batten's edge to past the carcass
    parts.append(box('endpanel', L / 2 + 0.018 - xin, body_d + 0.020, H - TT - 0.10 - 0.002, at=(sx * (xin + (L / 2 + 0.018 - xin) / 2), yb - 0.012, 0.10 + (H - TT - 0.10) / 2), bev=0.003, mat=oak))
parts.append(box('top', L + 0.06, 0.67, TT, at=(0, -0.010, H - TT / 2), bev=0.004, segs=3, mat=top))
# the staff side: two open shelves on the left half, a cupboard of two doors on the right
by = yb + body_d / 2 - 0.015
for z in (0.42, 0.72):
    parts.append(box('shelf', L / 2 - 0.06, 0.40, 0.018, at=(-L / 4, by - 0.20, z), bev=0.002, mat=lam))
parts.append(box('recess', L / 2 - 0.04, 0.012, H - TT - 0.14, at=(-L / 4, by - 0.415, 0.12 + (H - TT - 0.14) / 2), bev=0.0, mat=plinth))
for sx in (0, 1):
    dx = L / 8 + sx * L / 4
    parts.append(box('door', L / 4 - 0.008, 0.018, H - TT - 0.15, at=(dx, by + 0.012, 0.12 + (H - TT - 0.15) / 2), bev=0.003, mat=lam))
    parts.append(tube_path('handle', [(dx + (-1 if sx == 0 else 1) * 0.0 + (0.24 if sx == 0 else -0.24), by + 0.021, 0.68),
                                      (dx + (0.24 if sx == 0 else -0.24), by + 0.045, 0.68), (dx + (0.24 if sx == 0 else -0.24), by + 0.045, 0.84),
                                      (dx + (0.24 if sx == 0 else -0.24), by + 0.021, 0.84)], 0.006, n=12, mat=steelh))
# the open shelves' recess faces the staff side: cut the carcass's back there by hiding its inside with the recess panel
ob = finish(parts, 'counter', OUT, PX, margin=0.002)
export([ob], OUT)
