"""v30.0 (E5C2 THINGS) · w52busstop: the bus stop down the road (ending D), made in code: a generic Singapore-style
shelter 4.20 long, 1.70 deep, 2.80 high: four dark grey steel posts, a flat roof with a deep fascia (blank: no operator,
no stop name, v9.3), a back screen of perforated grey steel, a long seat of steel slats with two armrests, and at one end
a route panel in its frame with a BLANK white face (a material of its own, `panel`, UV 0..1: the chapter may lay plain
generic lines on it, never a real operator's). Open to the road at its front (-Y in Blender, glTF +z).
   $BPY busstop.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(2048)
reset(5213)
post = paint('post', '#3c3f42', '#2e3133', rough=0.45, chips=0.02, chipcol='#7a7d80', grime=0.35)
roofm = paint('roof', '#4a4d50', '#3a3c3e', rough=0.5, grime=0.45)
fascia = paint('fascia', '#d9dadb', '#c3c5c6', rough=0.4, grime=0.35)
m = M('perf'); co = m.coord('Object')
holes = m.math('LESS_THAN', m.voronoi(m.mapping(co, scale=(1, 1, 1)), 70, out='Distance', feature='F1'), 0.22)
m.col = m.mix(holes, m.mix(m.math('MULTIPLY', m.noise(co, 4, detail=3), 0.3), '#5a5e61', '#45494c'), '#101112')
m.rough = m.val(0.5); m.height = m.math('SUBTRACT', 1.0, holes); m.bump_strength = 0.2; m.bump_dist = 0.001
perf = proc(m)
seatm = steel('seat', '#9a9ea2', '#7b7f83', rough=0.42, brush_axis='X', grime=0.3)
L, D, H = 4.2, 1.7, 2.8
parts = []
for sx in (-1, 1):
    for sy, h in ((0.55, H - 0.18), (-0.35, H - 0.18)):
        parts.append(box('post', 0.10, 0.10, h, at=(sx * (L / 2 - 0.35), sy, h / 2), bev=0.006, mat=post))
parts.append(box('roof', L, D, 0.08, at=(0, 0.0, H - 0.18 + 0.04 + 0.002), bev=0.01, segs=2, mat=roofm))
parts.append(box('fascia', L + 0.02, 0.06, 0.18, at=(0, -D / 2 - 0.02, H - 0.09), bev=0.008, segs=2, mat=fascia))
parts.append(box('fasciab', L + 0.02, 0.06, 0.18, at=(0, D / 2 + 0.02, H - 0.09), bev=0.008, segs=2, mat=fascia))
for sx in (-1, 1):
    parts.append(box('fasciae', 0.06, D + 0.074, 0.176, at=(sx * (L / 2 + 0.02), 0.0, H - 0.089), bev=0.008, segs=2, mat=fascia))
parts.append(box('backscreen', L - 0.80, 0.012, 1.70, at=(0, 0.55, 0.30 + 0.85), bev=0.002, mat=perf))
parts.append(box('screenrail', L - 0.80, 0.05, 0.05, at=(0, 0.55, 0.28), bev=0.006, mat=post))
parts.append(box('screenrail2', L - 0.80, 0.05, 0.05, at=(0, 0.55, 2.02), bev=0.006, mat=post))
# the seat: 3.0 long, its slats at 0.45, on three legs from the back screen's rail, two armrests
SL = 2.6
for k in range(4):
    parts.append(box('slat', SL, 0.085, 0.025, at=(0, 0.45 - 0.05 - k * 0.095, 0.44), bev=0.006, segs=2, mat=seatm))
for x in (-SL / 2 + 0.1, 0.0, SL / 2 - 0.1):
    parts.append(box('seatleg', 0.05, 0.36, 0.05, at=(x, 0.27, 0.40), bev=0.006, mat=post))
    parts.append(box('seatpost', 0.044, 0.044, 0.40, at=(x, 0.45, 0.20), bev=0.006, mat=post))
for x in (-0.45, 0.45):
    parts.append(tube_path('arm', [(x, 0.46, 0.45), (x, 0.40, 0.62), (x, 0.10, 0.62), (x, 0.06, 0.455)], 0.015, n=10, mat=seatm))
# the route panel at the right end, a frame standing on two legs, its blank face toward the road
RX = L / 2 - 0.35 - 0.02
parts.append(box('panelframe', 0.08, 0.90, 1.30, at=(RX + 0.06, 0.08, 0.55 + 0.65), bev=0.008, mat=post))
ob = finish(parts, 'busstop', OUT, PX, margin=0.002)
pm = bpy.data.materials.new('panel'); pm.use_nodes = True; b = pm.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = (0.86, 0.87, 0.86, 1); b.inputs['Roughness'].default_value = 0.3
quads = []
for side in (-1, 1):                                  # both faces of the panel, facing along x (the pavement's line)
    bm = bmesh.new(); x = RX + 0.06 + side * 0.041
    vs = [bm.verts.new(p) for p in [(x, 0.08 - 0.40, 0.60), (x, 0.08 + 0.40, 0.60), (x, 0.08 + 0.40, 1.80), (x, 0.08 - 0.40, 1.80)]]
    f = bm.faces.new(vs if side > 0 else list(reversed(vs))); uvl = bm.loops.layers.uv.new('UVMap')
    for lp, uv in zip(f.loops, [(0, 0), (1, 0), (1, 1), (0, 1)] if side > 0 else [(1, 1), (0, 1), (0, 0), (1, 0)]): lp[uvl].uv = uv
    q = mesh_from_bm('panel', bm); q.data.materials.append(pm); quads.append(q)
export([ob] + quads, OUT)
