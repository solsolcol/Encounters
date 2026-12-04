"""v30.0 (E5C2 THINGS) · w52till: the café's till on the counter, made in code (generic, no brand, v9.3): a cash drawer
0.42 wide, 0.42 deep, 0.10 tall (dark grey plastic shell, a brushed steel front with a key lock), on it a stand and a
touchscreen 0.26 x 0.17 tilted back, and a small card terminal beside it. The screen is a material of its OWN, named
`screen` (a dark glass; UV 0..1, u right, v up), so the chapter lays its small glow on it (plan §3: "the till's small
screen"). Its back faces the customer side (+Y in Blender, glTF -z): the staff stand at its screen.   $BPY till.py <out> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
reset(5205)
shell = plastic('shell', '#3b3d40', '#2b2c2e', rough=0.5)
front = steel('front', '#a9adb1', '#83878b', rough=0.35, brush_axis='X')
blk = plastic('bezel', '#1a1b1d', '#121314', rough=0.35, texture=300)
key = brass('lock', '#b8b8b0', worn=0.2, metal=0.7)
rub = rubber('feet')
parts = []
W, D, H = 0.42, 0.42, 0.10
parts.append(box('drawer', W, D, H - 0.008, at=(0, 0, 0.008 + (H - 0.008) / 2), bev=0.006, segs=3, mat=shell))
parts.append(box('drawerfront', W - 0.02, 0.006, H - 0.026, at=(0, -D / 2 - 0.002, 0.008 + (H - 0.008) / 2), bev=0.002, mat=front))
parts.append(box('pull', 0.16, 0.012, 0.012, at=(0, -D / 2 - 0.009, 0.075), bev=0.004, segs=3, mat=front))
parts.append(cyl('lock', 0.008, 0.006, at=(0.15, -D / 2 - 0.005 - 0.006, 0.045), n=24, mat=key))
parts[-1].rotation_euler = (math.radians(90), 0, 0)
for x in (-0.17, 0.17):
    for y in (-0.17, 0.17): parts.append(cyl('foot', 0.012, 0.008, at=(x, y, 0.0), n=16, mat=rub))
# the stand: a round foot on the drawer, a short neck, the hinge
parts.append(cyl('standfoot', 0.06, 0.012, at=(0.02, 0.06, H), n=48, mat=blk, bev=0.004))
parts.append(box('neck', 0.05, 0.03, 0.14, at=(0.02, 0.07, H + 0.012 + 0.07), bev=0.008, mat=blk))
SW, SH, ST = 0.27, 0.18, 0.022
tilt = math.radians(22)
cz = H + 0.012 + 0.14 + 0.02; cy = 0.06
body = box('screenbody', SW, ST, SH, at=(0, 0, 0), bev=0.007, segs=3, mat=blk)
body.rotation_euler = (-tilt, 0, 0); body.location = (0.02, cy, cz); parts.append(body)
# the card terminal: a small keypad slab on its cradle to the right
parts.append(box('cradle', 0.09, 0.165, 0.025, at=(0.165, -0.125, H + 0.0125), bev=0.006, mat=shell))
# the terminal built flat at the origin with its keys on its top face, laid flat in its cradle
# as one piece
tparts = [box('terminal', 0.078, 0.16, 0.022, at=(0, 0, 0), bev=0.007, segs=3, mat=blk)]
for r in range(4):
    for c in range(3):
        tparts.append(box('k', 0.016, 0.012, 0.004, at=(-0.021 + c * 0.021, -0.050 + r * 0.019, 0.011 + 0.0012), bev=0.0015, segs=2, mat=front))
tparts.append(box('tscreen', 0.060, 0.040, 0.002, at=(0, 0.045, 0.011 + 0.0006), bev=0.0008, segs=1, mat=blk))
term = join(tparts, 'terminal')
term.location = (0.165, -0.13, H + 0.025 + 0.011 - 0.0005)     # lying flat in its cradle
parts.append(term)
ob = finish(parts, 'till', OUT, PX)
# the screen: its own quad and material, just proud of the body's front face (facing -Y, tilted back)
sc = bpy.data.materials.new('screen'); sc.use_nodes = True; b = sc.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = (0.012, 0.014, 0.016, 1); b.inputs['Roughness'].default_value = 0.12
bm = bmesh.new(); vs = [bm.verts.new(p) for p in [(-SW / 2 + 0.012, 0, -SH / 2 + 0.012), (SW / 2 - 0.012, 0, -SH / 2 + 0.012),
                                                    (SW / 2 - 0.012, 0, SH / 2 - 0.012), (-SW / 2 + 0.012, 0, SH / 2 - 0.012)]]
f = bm.faces.new(vs); uvl = bm.loops.layers.uv.new('UVMap')
for lp, uv in zip(f.loops, [(0, 0), (1, 0), (1, 1), (0, 1)]): lp[uvl].uv = uv
q = mesh_from_bm('screen', bm); q.data.materials.append(sc)
q.rotation_euler = (-tilt, 0, 0)
q.location = (0.02 - 0.0, cy - (ST / 2 + 0.0006) * math.cos(tilt), cz + (ST / 2 + 0.0006) * math.sin(tilt))
bpy.context.view_layer.objects.active = q
for o in bpy.context.selected_objects: o.select_set(False)
q.select_set(True); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
q.data.calc_loop_triangles(); n = q.data.polygons[0].normal
if n.y > 0: q.data.flip_normals()
export([ob, q], OUT)
