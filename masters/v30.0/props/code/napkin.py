"""v30.0 (E5C2 THINGS) · w52napkin: a white paper serviette from the counter, folded in four (0.165 square, its four plies
a little out of line along the open edges, its folded edges rounded, a soft embossed border), made in code. Ending A
wraps the amulet in it (the film folds it over by itself: no hands, R17).   $BPY napkin.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
reset(5204)
m = M('serviette'); co = m.coord('Object'); xyz = m.n.new('ShaderNodeSeparateXYZ'); m.l.new(co, xyz.inputs[0])
fib = m.noise(co, 520, detail=6, rough=0.7); bl = m.noise(co, 12, detail=3)
ex = m.math('ABSOLUTE', xyz.outputs['X']); ey = m.math('ABSOLUTE', xyz.outputs['Y'])
edge = m.math('MAXIMUM', ex, ey)
border = m.math('MULTIPLY', m.math('GREATER_THAN', edge, 0.062), m.math('LESS_THAN', edge, 0.074))
dots = m.math('GREATER_THAN', m.wave(m.mapping(co, rot=(0, 0, 0.785)), 55, dist=0.0, detail=0, kind='BANDS', axis='X'), 0.5)
dots = m.math('MULTIPLY', dots, m.math('GREATER_THAN', m.wave(m.mapping(co, rot=(0, 0, -0.785)), 55, dist=0.0, detail=0, kind='BANDS', axis='X'), 0.55))
m.col = m.mix(m.math('ADD', m.math('MULTIPLY', bl, 0.5), m.math('MULTIPLY', fib, 0.25)), '#f8f7f2', '#e9e6dc')
m.rough = m.val(0.9)
crease = m.math('MULTIPLY', m.math('LESS_THAN', m.math('ABSOLUTE', m.math('SUBTRACT', xyz.outputs['X'], xyz.outputs['Y'])), 0.0015), 0.6)   # a soft diagonal crease from an old fold
m.height = m.math('SUBTRACT', m.math('ADD', m.math('MULTIPLY', fib, 0.4), m.math('MULTIPLY', m.math('MULTIPLY', border, dots), 1.0)), crease)
m.bump_strength = 0.55; m.bump_dist = 0.0006
mat = proc(m)
S = 0.165; T = 0.00028; parts = []
for i in range(4):                                  # four plies, the open edges (-x and -y) a little out of line
    dx = -0.0009 * i + random.uniform(-0.0004, 0.0004); dy = -0.0007 * i + random.uniform(-0.0004, 0.0004)
    bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=40, y_segments=40, size=S / 2)
    for v in bm.verts:
        u, w = v.co.x / (S / 2), v.co.y / (S / 2)
        v.co.z = 0.0004 + i * (T + 0.00012) + 0.0012 * (max(0, -u) ** 3 + max(0, -w) ** 3) * (0.5 + 0.5 * math.sin(7 * u + 3 * w + i))
        v.co.z += 0.0003 * math.sin(11 * u + i) * math.sin(9 * w)
        v.co.x += dx * (max(0.0, -u)); v.co.y += dy * (max(0.0, -w))
    pl = mesh_from_bm(f'ply{i}', bm); pl.data.materials.append(mat)
    so = pl.modifiers.new('s', 'SOLIDIFY'); so.thickness = T; apply_mods(pl); parts.append(smooth(pl, 40))
# the two folded edges (+x and +y): each a rounded roll joining the plies
H = 4 * (T + 0.00012) + 0.0004
for axis in ('x', 'y'):
    pts = [(-S / 2 + 0.001, 0, 0), (S / 2, 0, 0)]
    if axis == 'x': p = [(S / 2 + 0.0002, -S / 2 + 0.001, H / 2 + 0.0002), (S / 2 + 0.0002, S / 2, H / 2 + 0.0002)]
    else: p = [(-S / 2 + 0.001, S / 2 + 0.0002, H / 2 + 0.0002), (S / 2, S / 2 + 0.0002, H / 2 + 0.0002)]
    parts.append(tube_path('fold' + axis, p, H / 2 + 0.0002, n=8, mat=mat))
ob = finish(parts, 'napkin', OUT, PX)
export([ob], OUT)
