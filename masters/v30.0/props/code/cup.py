"""v30.0 (E5C2 THINGS) · w52kopi / w52cup: the café's kopi cup, made in code. A thick white kopitiam-style ceramic cup
(0.083 across the rim, 0.068 tall), a thin dark green band under the rim on its outside only, a looped handle; FILL=1
fills it with kopi (milky brown, a lighter rim of foam where it meets the cup, its surface at 0.052). The cup stands on
w52saucer; it is its own key so the chapter can rattle it on the saucer (plan §5, beat 1). Front toward Blender -Y, the
handle to +X (the player's right as it faces him).   FILL=1 $BPY cup.py <out.glb> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
FILL = os.environ.get('FILL') == '1'
reset(5201)
m = M('cupglaze'); co = m.coord('Object'); xyz = m.n.new('ShaderNodeSeparateXYZ'); m.l.new(co, xyz.inputs[0])
r = m.math('SQRT', m.math('ADD', m.math('MULTIPLY', xyz.outputs['X'], xyz.outputs['X']), m.math('MULTIPLY', xyz.outputs['Y'], xyz.outputs['Y'])))
z = xyz.outputs['Z']
geo = m.n.new('ShaderNodeNewGeometry'); nn = m.n.new('ShaderNodeSeparateXYZ'); m.l.new(geo.outputs['Normal'], nn.inputs[0])
radial = m.math('ADD', m.math('MULTIPLY', nn.outputs['X'], xyz.outputs['X']), m.math('MULTIPLY', nn.outputs['Y'], xyz.outputs['Y']))
outside = m.math('GREATER_THAN', radial, 0.0)          # the normal faces away from the axis: the cup's outside
nothandle = m.math('LESS_THAN', r, 0.0424)   # the handle stands outside the body's radius
band = m.math('MULTIPLY', m.math('MULTIPLY', m.math('MULTIPLY', m.math('GREATER_THAN', z, 0.0585), m.math('LESS_THAN', z, 0.0625)), outside), nothandle)
band2 = m.math('MULTIPLY', m.math('MULTIPLY', m.math('MULTIPLY', m.math('GREATER_THAN', z, 0.0535), m.math('LESS_THAN', z, 0.0548)), outside), nothandle)
pool = m.noise(co, 9, detail=3); peel = m.noise(co, 420, detail=2)
foot = m.math('LESS_THAN', z, 0.0022)
c = m.mix(m.math('MULTIPLY', pool, 0.45), '#f4f2eb', '#e3dfd3')
c = m.mix(m.math('ADD', band, band2), c, '#2f5a43')
c = m.mix(foot, c, '#cdbfa4')           # the unglazed foot ring
stain = m.math('MULTIPLY', m.math('GREATER_THAN', m.noise(co, 30, detail=4), 0.6), m.math('LESS_THAN', z, 0.05))
m.col = m.mix(m.math('MULTIPLY', m.math('MULTIPLY', stain, m.math('SUBTRACT', 1.0, outside)), 0.25), c, '#c9a77e')   # faint old kopi stain inside
m.rough = m.math('ADD', 0.1, m.math('MULTIPLY', foot, 0.7)); m.height = peel; m.bump_strength = 0.015; m.bump_dist = 0.0002
glaze = proc(m)
k = M('kopi'); co = k.coord('Object'); sw = k.noise(co, 60, detail=5, dist=1.5)
xyz2 = k.n.new('ShaderNodeSeparateXYZ'); k.l.new(co, xyz2.inputs[0])
rr = k.math('SQRT', k.math('ADD', k.math('MULTIPLY', xyz2.outputs['X'], xyz2.outputs['X']), k.math('MULTIPLY', xyz2.outputs['Y'], xyz2.outputs['Y'])))
rim = k.math('GREATER_THAN', rr, 0.0295)
kc = k.mix(k.math('MULTIPLY', sw, 0.45), '#7a5134', '#9a6d48')
k.col = k.mix(k.math('MULTIPLY', rim, 0.8), kc, '#c4a27c'); k.rough = k.val(0.08); k.height = sw; k.bump_strength = 0.01
kopi = proc(k)
# outside up, over the lip, down the inside to the floor (a wall ~4.5 mm, a heavy base)
prof = [(0.0, 0.0006), (0.020, 0.0006), (0.022, 0.0), (0.026, 0.0), (0.0272, 0.0022), (0.0262, 0.0045), (0.0300, 0.008),
        (0.0350, 0.018), (0.0385, 0.032), (0.0405, 0.048), (0.0415, 0.060), (0.0418, 0.0665), (0.0412, 0.0680),
        (0.0398, 0.0682), (0.0378, 0.0668), (0.0368, 0.060), (0.0358, 0.046), (0.0335, 0.032), (0.0298, 0.020),
        (0.0245, 0.0125), (0.012, 0.0108), (0.0, 0.0106)]
parts = [lathe('cup', prof, n=96, mat=glaze)]
# the handle: a D-shaped loop on +X, both ends running into the wall (the wall's outer radius at the two heights)
def wall(zz):
    P = [(0.008, 0.0300), (0.018, 0.0350), (0.032, 0.0385), (0.048, 0.0405), (0.060, 0.0415)]
    for (z0, r0), (z1, r1) in zip(P, P[1:]):
        if z0 <= zz <= z1: return r0 + (r1 - r0) * (zz - z0) / (z1 - z0)
    return 0.0415
zt, zb = 0.054, 0.020
hp = [(wall(zt) - 0.004, 0.0, zt)]
for i in range(21):
    a = math.pi / 2 - math.pi * i / 20.0
    hp.append((wall(zt) + 0.002 + 0.020 * math.cos(a) * (0.6 + 0.4 * abs(math.sin(a)) ** 0.0), 0.0, (zt + zb) / 2 + (zt - zb) / 2 * math.sin(a)))
hp.append((wall(zb) - 0.004, 0.0, zb))
h = tube_path('handle', hp, 0.0045, n=16, mat=glaze)
h.scale = (1.0, 0.75, 1.0); bpy.context.view_layer.objects.active = h; bpy.ops.object.transform_apply(scale=True)
parts.append(h)
if FILL:
    bm = bmesh.new(); bmesh.ops.create_circle(bm, cap_ends=True, segments=64, radius=0.0352)
    bmesh.ops.translate(bm, vec=(0, 0, 0.052), verts=bm.verts)
    for v in bm.verts:                            # a slight meniscus up the wall
        d = (v.co.x ** 2 + v.co.y ** 2) ** 0.5; v.co.z += 0.0008 * max(0.0, (d - 0.030) / 0.0052) ** 2
    s = mesh_from_bm('kopi', bm); s.data.materials.append(kopi); parts.append(s)
tag = 'kopi' if FILL else 'cup'
ob = finish(parts, tag, OUT, PX)
export([ob], OUT)
