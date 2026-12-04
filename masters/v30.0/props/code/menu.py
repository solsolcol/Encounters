"""v30.0 (E5C2 THINGS) · w52menu: the café's menu board on the wall, made in code: a black felt letter board 0.62 x 0.80
in an oak frame, its grooves running across, pressed with white plastic letters (generic words, no brand: the words
drawn into the world are art, v14.5). Its back (+Y in Blender, glTF -z) on the wall; its base the frame's bottom.
   $BPY menu.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(2048)
reset(5215)
oak = wood('frameoak', dark='#5a3c20', mid='#8b6338', light='#b58b58', grain=45, axis='X', gloss=0.45)
m = M('feltboard'); co = m.coord('Object'); xyz = m.n.new('ShaderNodeSeparateXYZ'); m.l.new(co, xyz.inputs[0])
groove = m.math('GREATER_THAN', m.math('FRACT', m.math('MULTIPLY', xyz.outputs['Z'], 1.0 / 0.0095)), 0.82)
f = m.noise(co, 900, detail=8, rough=0.8); dust = m.noise(co, 5, detail=4)
m.col = m.mix(m.math('ADD', m.math('MULTIPLY', groove, 0.6), m.math('MULTIPLY', f, 0.25)), m.mix(m.math('MULTIPLY', dust, 0.3), '#1b1b1c', '#2a2a2b'), '#0a0a0a')
m.rough = m.val(0.95); m.height = m.math('SUBTRACT', m.math('MULTIPLY', f, 0.3), m.math('MULTIPLY', groove, 0.7)); m.bump_strength = 0.35; m.bump_dist = 0.0006
felt_ = proc(m)
let = plastic('letters', '#f1f0eb', '#dcdad2', rough=0.35, texture=400)
W, H = 0.62, 0.80
parts = []
FW = 0.035
for (w, h, x, z) in ((W, FW, 0, H - FW / 2), (W, FW, 0, FW / 2), (FW, H - 2 * FW, -W / 2 + FW / 2, H / 2), (FW, H - 2 * FW, W / 2 - FW / 2, H / 2)):
    parts.append(box('frame', w, 0.03, h, at=(x, 0.0, z), bev=0.004, segs=3, mat=oak))
parts.append(box('felt', W - 2 * FW + 0.004, 0.012, H - 2 * FW + 0.004, at=(0, 0.004, H / 2), bev=0.0, mat=felt_))
FY = 0.004 - 0.006 - 0.0002
LINES = [('MENU', 0.046), None, ('KOPI            1.80', 0.024), ('KOPI O          1.60', 0.024), ('KOPI SIEW DAI   1.80', 0.024),
         ('TEH             1.80', 0.024), ('TEH C           2.00', 0.024), None, ('LATTE           4.50', 0.024),
         ('FLAT WHITE      4.80', 0.024), ('ICED MOCHA      5.50', 0.024), None, ('KAYA TOAST      2.80', 0.024),
         ('SOFT BOILED EGGS 2.20', 0.024), ('BANANA CAKE     3.00', 0.024)]
z = H - FW - 0.06
for ln in LINES:
    if ln is None: z -= 0.022; continue
    s, sz = ln
    if s == 'MENU':
        parts.append(text_obj('menu', s, sz, at=(0, FY, z), depth=0.0008, mat=let)); z -= 0.065; continue
    name, price = s.rsplit(' ', 1)
    parts.append(text_obj('item', name.strip(), sz, at=(-W / 2 + FW + 0.04, FY, z), depth=0.0008, align='LEFT', mat=let))
    parts.append(text_obj('price', price, sz, at=(W / 2 - FW - 0.04, FY, z), depth=0.0008, align='RIGHT', mat=let))
    z -= 0.038
ob = finish(parts, 'menu', OUT, PX, margin=0.002)
export([ob], OUT)
