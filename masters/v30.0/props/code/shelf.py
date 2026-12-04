"""v30.0 (E5C2 THINGS) · w52shelf: the owner's small shelf on the wall by the till (plan §3 A: "a small shelf of the owner's
own things beside it"), made in code: two oiled oak boards 0.90 x 0.20, 25 mm thick, 0.36 apart on black steel brackets.
On the top board: three cloth-bound books with blank spines, a tall glass jar of coffee beans (its glass a material of
its own, `glass`), a plain tea tin, a small stack of saucers and a little lidded box. On the lower board: a ledger, a mug
of pens, and at its right a small ceramic dish where the amulet lies (its floor's middle at DISH, printed below); a brass
cup hook under the lower board's front edge near its right end, where the amulet's cord can hang (HOOK, printed below).
Its back (+Y in Blender, glTF -z) on the wall; its base the brackets' foot.   $BPY shelf.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(2048)
reset(5214)
oak = wood('shelfoak', dark='#5a3c20', mid='#8b6338', light='#b58b58', grain=40, axis='X', gloss=0.45)
irn = paint('bracket', '#1a1a1a', '#262626', rough=0.5, chips=0.03, chipcol='#5c5650')
cloth = [paint(f'cloth{i}', c, s, rough=0.85, grime=0.3, scale=30) for i, (c, s) in enumerate((('#3d4f5c', '#2f3e49'), ('#7a3b2e', '#62301f'), ('#5c5a3a', '#4a482d')))]
pages = paper('pages', '#efe6d0', '#dccfb0')
tin = paint('tin', '#2f4a3c', '#263d31', rough=0.35, chips=0.05, chipcol='#a7a39a', grime=0.2)
cer = ceramic('dish', '#e9e4d8', '#d2cbbb', speck=0.05)
beans = M('beans'); co = beans.coord('Object'); v = beans.voronoi(co, 160, out='Distance')
beans.col = beans.mix(beans.math('MULTIPLY', beans.noise(co, 60, detail=3), 0.8), '#3b2416', '#5a3820')
beans.rough = beans.math('ADD', 0.3, beans.math('MULTIPLY', v, 0.4)); beans.height = v; beans.bump_strength = 0.6; beans.bump_dist = 0.002
beans = proc(beans)
brs = brass('cuphook', '#a88b4f', worn=0.35)
boxw = wood('boxwood', dark='#4a2e1a', mid='#6d4728', light='#8d6238', grain=60, axis='X', gloss=0.4)
penm = plastic('pens', '#1f3a6b', '#16294d', rough=0.4)
W, Dp, T = 0.90, 0.20, 0.025
Z1, Z2 = 0.18, 0.54                       # the two boards' tops (above the brackets' foot)
parts = []
for z in (Z1, Z2):
    parts.append(box('board', W, Dp, T, at=(0, 0, z - T / 2), bev=0.003, segs=2, mat=oak))
    for sx in (-1, 1):
        x = sx * (W / 2 - 0.10)
        parts.append(box('bwall', 0.03, 0.006, 0.17, at=(x, Dp / 2 - 0.003, z - T - 0.085), bev=0.002, mat=irn))
        parts.append(box('barm', 0.03, Dp - 0.02, 0.006, at=(x, 0.01, z - T - 0.003), bev=0.002, mat=irn))
        parts.append(beam('bstrut', (x, Dp / 2 - 0.006, z - T - 0.15), (x, -Dp / 2 + 0.05, z - T - 0.006), 0.012, 0.006, bev=0.002, mat=irn))
ZB = Z1 - T - 0.17                        # the lowest point: the lower brackets' foot
# the books (leaning a little), the tin, the jar, saucers, box on the top board
x = -0.40
for i, (w, h, d) in enumerate(((0.035, 0.24, 0.16), (0.028, 0.22, 0.15), (0.04, 0.25, 0.17))):
    bk = box('book', w, d, h, at=(0, 0, 0), bev=0.002, mat=cloth[i])
    pg = box('pages', w - 0.006, d - 0.004, h - 0.012, at=(0, 0.003, 0), bev=0.0, mat=pages)
    for o in (bk, pg): o.rotation_euler = (0, math.radians(4 if i == 2 else 0), 0); o.location = (x + w / 2, 0.0, Z2 + h / 2 + 0.001)
    parts += [bk, pg]; x += w + 0.002
parts.append(cyl('tin', 0.045, 0.14, at=(-0.20, 0.01, Z2 + 0.0005), n=48, mat=tin))
parts.append(cyl('tinlid', 0.048, 0.022, at=(-0.20, 0.01, Z2 + 0.14 - 0.012), n=48, mat=tin))
# the jar: a glass of its own over its beans, a wooden lid
JX = -0.06
parts.append(cyl('beans', 0.052, 0.15, at=(JX, 0.0, Z2 + 0.006), n=40, mat=beans, bev=0.004))
parts.append(cyl('jarlid', 0.058, 0.025, at=(JX, 0.0, Z2 + 0.195), n=48, mat=boxw))
for k in range(4): parts.append(lathe('saucerstack', [(0.0, 0.0), (0.055, 0.0), (0.066, 0.011), (0.060, 0.012), (0.045, 0.006), (0.0, 0.006)], n=48, mat=cer, at=(0.10, 0.0, Z2 + 0.0005 + k * 0.0115)))
parts.append(box('box', 0.14, 0.10, 0.075, at=(0.30, 0.0, Z2 + 0.0385), bev=0.004, mat=boxw))
parts.append(box('boxlid', 0.145, 0.105, 0.018, at=(0.30, 0.0, Z2 + 0.075 + 0.009), bev=0.004, mat=boxw))
# the lower board: a ledger lying flat, a mug of pens, the dish
parts.append(box('ledger', 0.22, 0.15, 0.03, at=(-0.30, 0.0, Z1 + 0.0155), bev=0.003, mat=cloth[0]))
parts.append(lathe('mug', [(0.0, 0.0), (0.038, 0.0), (0.040, 0.004), (0.040, 0.095), (0.036, 0.095), (0.036, 0.008), (0.0, 0.008)], n=48, mat=cer, at=(-0.07, 0.0, Z1 + 0.0005)))
for k, (dx, dy, tl) in enumerate(((0.008, 0.006, 0.08), (-0.01, -0.004, -0.10), (0.0, -0.012, 0.05))):
    parts.append(beam('pen', (-0.07 + dx, dy, Z1 + 0.01), (-0.07 + dx + tl * 0.3, dy, Z1 + 0.15), 0.008, bev=0.002, mat=penm))
DX = 0.26
parts.append(lathe('dish', [(0.0, 0.0), (0.03, 0.0), (0.034, 0.003), (0.052, 0.016), (0.055, 0.019), (0.052, 0.020), (0.046, 0.013),
                             (0.030, 0.006), (0.0, 0.0055)], n=64, mat=cer, at=(DX, 0.0, Z1 + 0.0005)))
# the cup hook under the lower board's front edge
HX = 0.38; hy = -Dp / 2 + 0.03
parts.append(tube_path('cuphook', [(HX, hy, Z1 - T + 0.003), (HX, hy, Z1 - T - 0.022), (HX, hy - 0.004, Z1 - T - 0.030), (HX, hy - 0.012, Z1 - T - 0.030),
                                   (HX, hy - 0.016, Z1 - T - 0.024)], 0.0018, n=8, mat=brs))
parts.append(cyl('hookcollar', 0.004, 0.002, at=(HX, hy, Z1 - T - 0.0026), n=16, mat=brs))
ob = finish(parts, 'shelf', OUT, PX, margin=0.002)
gl = bpy.data.materials.new('glass'); gl.use_nodes = True
jar = lathe('glass', [(0.0, 0.0), (0.055, 0.0), (0.056, 0.004), (0.056, 0.180), (0.050, 0.188), (0.050, 0.196), (0.0, 0.196)], n=48, mat=gl, at=(JX, 0.0, Z2 + 0.0005))
print('DISH (blender) x', DX, 'y', 0.0, 'z', Z1 + 0.006, ' HOOK x', HX, 'y', hy - 0.012, 'z', Z1 - T - 0.030, ' BASE z', ZB)
export([ob, jar], OUT)
