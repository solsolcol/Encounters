"""v30.0 (E5C2 THINGS) · w52bin: the wheeled bin in the back lane behind the café (ending C), made in code: a generic
240-litre bin of dark green moulded plastic, 0.58 wide, 0.74 deep, 1.07 high with its lid; the body tapered toward its
foot and ribbed down its sides, a hinged lid with a lip and a grip, a handle bar across its back over two grey wheels on
an axle. No council crest, number or word (v9.3). The wheels and handle at its back (+Y in Blender, glTF -z).
   $BPY bin.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
reset(5212)
def hdpe(name, base, shade):
    """the bin's plastic, a back lane's: faded at the top, streaked with old drips, grimed up from the ground"""
    m = M(name); co = m.coord('Object'); z = m.n.new('ShaderNodeSeparateXYZ'); m.l.new(co, z.inputs[0])
    g = m.noise(co, 180, detail=3); sc = m.noise(co, 5, detail=4)
    streak = m.math('GREATER_THAN', m.noise(m.mapping(co, scale=(40, 40, 1.2)), 2.0, detail=4), 0.58)
    low = m.math('MULTIPLY', m.math('SUBTRACT', 1.0, m.math('MINIMUM', m.math('DIVIDE', z.outputs['Z'], 0.35), 1.0)), m.noise(co, 14, detail=5))
    c = m.mix(m.math('MULTIPLY', sc, 0.45), base, shade)
    c = m.mix(m.math('MULTIPLY', streak, 0.35), c, '#1a2219')
    m.col = m.mix(m.math('MULTIPLY', low, 0.9), c, '#3b3628')
    m.rough = m.math('ADD', 0.55, m.math('MULTIPLY', g, 0.15)); m.height = g; m.bump_strength = 0.04; m.bump_dist = 0.0003
    return proc(m)
grn = hdpe('hdpe', '#2f4e36', '#22392a')
lidm = plastic('lid', '#2f4f36', '#22392a', rough=0.5, texture=180)
grey = plastic('wheel', '#3a3a3a', '#262626', rough=0.7)
stl = steel('axle', '#8d9196', '#6b6f73', rough=0.5, grime=0.4)
Wt, Dt, Wb, Db, Hb = 0.56, 0.70, 0.46, 0.56, 0.98
# the body: a tapered open box (a loft from its foot to its rim), walls 4 mm, corners rounded
bm = bmesh.new()
def ring(w, d, z, r=0.05, n=8):
    pts = []
    for cx, cy, a0 in ((w / 2 - r, d / 2 - r, 0), (-w / 2 + r, d / 2 - r, 90), (-w / 2 + r, -d / 2 + r, 180), (w / 2 - r, -d / 2 + r, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n); pts.append((cx + r * math.cos(a), cy + r * math.sin(a), z))
    return [bm.verts.new(p) for p in pts]
rings = [ring(Wb, Db, 0.07), ring(Wb + (Wt - Wb) * 0.5, Db + (Dt - Db) * 0.5, 0.52), ring(Wt, Dt, Hb - 0.03), ring(Wt + 0.02, Dt + 0.02, Hb)]
for a, b in zip(rings, rings[1:]):
    for i in range(len(a)):
        j = (i + 1) % len(a); bm.faces.new((a[i], a[j], b[j], b[i]))
bm.faces.new(list(reversed(rings[0])))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
body = mesh_from_bm('body', bm); body.data.materials.append(grn)
so = body.modifiers.new('s', 'SOLIDIFY'); so.thickness = 0.004; so.offset = -1; apply_mods(body)
body.location = (0, 0, 0)
parts = [smooth(body, 40)]
# ribs down each side and the front
for sx in (-1, 1):
    for k in range(3):
        y = -0.18 + k * 0.18
        parts.append(beam('rib', (sx * (Wb / 2 + 0.004), y, 0.10), (sx * (Wt / 2 + 0.004), y * (Dt / Db) ** 0.0, Hb - 0.06), 0.014, 0.03, bev=0.005, mat=grn))
# the foot skid at the front
parts.append(box('skid', Wb - 0.06, 0.05, 0.073, at=(0, -Db / 2 + 0.06, 0.0365), bev=0.01, mat=grn))
# the lid: a slab with a lip all round, hinged at the back, a grip at the front
lid = box('lid', Wt + 0.05, Dt + 0.05, 0.035, at=(0, 0.0, Hb + 0.0175 + 0.002), bev=0.012, segs=3, mat=lidm)
parts.append(lid)
parts.append(box('grip', 0.26, 0.04, 0.03, at=(0, -(Dt + 0.05) / 2 - 0.01, Hb + 0.01), bev=0.008, mat=lidm))
for k in range(4):
    parts.append(box('lidrib', Wt - 0.08, 0.02, 0.01, at=(0, -0.24 + k * 0.16, Hb + 0.036 + 0.007), bev=0.004, mat=lidm))
# the back: hinge block, handle bar, axle housing, wheels
bk = Dt / 2 + 0.03
parts.append(box('hingeblock', Wt - 0.06, 0.07, 0.08, at=(0, bk - 0.02, Hb - 0.03), bev=0.01, mat=grn))
parts.append(tube_path('handle', [(-0.25, bk - 0.01, Hb - 0.02), (-0.25, bk + 0.04, Hb - 0.02), (0.25, bk + 0.04, Hb - 0.02), (0.25, bk - 0.01, Hb - 0.02)], 0.016, n=12, mat=grn))
parts.append(box('axlehousing', Wb + 0.02, 0.09, 0.12, at=(0, Db / 2 + 0.02, 0.12), bev=0.015, mat=grn))
parts.append(beam('axle', (-(Wb / 2 + 0.07), Db / 2 + 0.07, 0.10), ((Wb / 2 + 0.07), Db / 2 + 0.07, 0.10), 0.02, bev=0.003, mat=stl))
for sx in (-1, 1):
    wl = lathe('wheel', [(0.0, -0.025), (0.085, -0.025), (0.100, -0.02), (0.100, 0.02), (0.085, 0.025), (0.0, 0.025)], n=40, mat=grey)
    wl.rotation_euler = (0, math.radians(90), 0); wl.location = (sx * (Wb / 2 + 0.06), Db / 2 + 0.07, 0.10)
    parts.append(wl)
    hub = cyl('hub', 0.035, 0.054, at=(0, 0, 0), n=24, mat=grn); hub.rotation_euler = (0, math.radians(90), 0)
    hub.location = (sx * (Wb / 2 + 0.06) - 0.027, Db / 2 + 0.07, 0.10); parts.append(hub)
ob = finish(parts, 'bin', OUT, PX)
export([ob], OUT)
