"""v30.0 (E5C2 THINGS) · w52saucer: the kopi cup's saucer (0.135 across, 0.018 tall, its well at 0.0085 for the cup's
foot, 0.052 across) with a stainless teaspoon laid across it, made in code; the same glaze and green band as w52kopi.
   $BPY saucer.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
reset(5202)
m = M('saucerglaze'); co = m.coord('Object'); xyz = m.n.new('ShaderNodeSeparateXYZ'); m.l.new(co, xyz.inputs[0])
r = m.math('SQRT', m.math('ADD', m.math('MULTIPLY', xyz.outputs['X'], xyz.outputs['X']), m.math('MULTIPLY', xyz.outputs['Y'], xyz.outputs['Y'])))
z = xyz.outputs['Z']
band = m.math('MULTIPLY', m.math('MULTIPLY', m.math('GREATER_THAN', r, 0.0575), m.math('LESS_THAN', r, 0.0605)), m.math('GREATER_THAN', z, 0.012))
pool = m.noise(co, 9, detail=3); peel = m.noise(co, 420, detail=2)
foot = m.math('LESS_THAN', z, 0.0018)
ring = m.math('MULTIPLY', m.math('GREATER_THAN', r, 0.022), m.math('LESS_THAN', r, 0.027))
ring = m.math('MULTIPLY', ring, m.noise(co, 25, detail=2))
c = m.mix(m.math('MULTIPLY', pool, 0.45), '#f4f2eb', '#e3dfd3')
c = m.mix(band, c, '#2f5a43'); c = m.mix(foot, c, '#cdbfa4')
m.col = m.mix(m.math('MULTIPLY', m.math('MULTIPLY', ring, m.math('GREATER_THAN', z, 0.006)), 0.18), c, '#b9a68b')   # a worn ring where cups sit
m.rough = m.math('ADD', 0.1, m.math('MULTIPLY', foot, 0.7)); m.height = peel; m.bump_strength = 0.015; m.bump_dist = 0.0002
glaze = proc(m)
st = steel('spoon', '#c4c7ca', '#9a9da0', rough=0.25, brush_axis='X')
prof = [(0.0, 0.0008), (0.034, 0.0008), (0.036, 0.0), (0.040, 0.0), (0.0415, 0.0016), (0.040, 0.0030), (0.045, 0.0075),
        (0.058, 0.0125), (0.0665, 0.0168), (0.0675, 0.0180), (0.0662, 0.0186), (0.0600, 0.0160), (0.048, 0.0112),
        (0.032, 0.0092), (0.0265, 0.0086), (0.0255, 0.0078), (0.020, 0.0076), (0.0, 0.0076)]
parts = [lathe('saucer', prof, n=112, mat=glaze)]
# the teaspoon: a shallow oval bowl and a flat tapering handle, lying from the well's edge out over the rim
bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=12, radius=1.0)
for v in bm.verts:
    if v.co.z > 0: v.co.z *= 0.15
    v.co.x *= 0.0165; v.co.y *= 0.0110; v.co.z *= 0.0075
bmesh.ops.delete(bm, geom=[f for f in bm.faces if all(v.co.z > 0.0007 for v in f.verts)], context='FACES')
bowl = mesh_from_bm('bowl', bm); bowl.data.materials.append(st)
sol = bowl.modifiers.new('s', 'SOLIDIFY'); sol.thickness = 0.0007; apply_mods(bowl)
bowl.location = (0.030, -0.014, 0.0172); bowl.rotation_euler = (0, math.radians(-4), math.radians(-28))
parts.append(smooth(bowl, 50))
pts = []
for i in range(9):
    t = i / 8.0; x = 0.0150 + 0.068 * t
    pts.append((x, 0, 0.0012 + 0.004 * math.sin(t * math.pi * 0.9)))
hd = tube_path('handle', pts, 0.0018, n=8, mat=st); hd.scale = (1, 1.0, 0.35)
bpy.context.view_layer.objects.active = hd; bpy.ops.object.transform_apply(scale=True)
for v in hd.data.vertices:                        # wider toward its end
    t = max(0.0, (v.co.x - 0.0150) / 0.068); v.co.y *= 1.0 + 1.4 * t
hd.location = bowl.location; hd.rotation_euler = bowl.rotation_euler
parts.append(hd)
ob = finish(parts, 'saucer', OUT, PX)
export([ob], OUT)
