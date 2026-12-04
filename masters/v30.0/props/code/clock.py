"""v30.0 (E5C2 THINGS) · w52clock: the café's wall clock, made in code (plan §3: it reads 10:12 to 10:57 across the tug of
war), 0.30 across: a turned walnut case, a cream face with black minute ticks and plain numerals 1 to 12, no maker's
name (v9.3), its HANDS AS NODES OF THEIR OWN: `hourHand` and `minuteHand`, each drawn pointing at 12 and turning about
the face's centre, which stands at (0, 0.150, PIVOT_Z) of the game file (x 0, y up from its base, z forward; PIVOT_Z is
written to the log by this script and into props/keys.json). The chapter turns them about z: the minute hand by
-2*pi*m/60, the hour hand by -2*pi*(h % 12 + m/60)/12 (clockwise as seen from the front).   $BPY clock.py <out> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
reset(5209)
wal = wood('walnut', dark='#2a180e', mid='#432817', light='#5d3a22', grain=55, axis='X', gloss=0.35)
face = paint('face', '#efe8d6', '#e2d8c0', rough=0.6, grime=0.35, scale=3)
ink = paint('ink', '#141414', '#1d1d1d', rough=0.4, grime=0.1)
handm = paint('hands', '#111111', '#1c1c1c', rough=0.35, grime=0.1)
brs = brass('boss', '#9c8452', worn=0.3)
R = 0.15
# the case: a turned ring standing on its edge, its axis along Y (the face toward -Y)
case = lathe('case', [(0.0, 0.0), (0.150, 0.0), (0.150, 0.010), (0.147, 0.030), (0.140, 0.038), (0.132, 0.040),
                      (0.128, 0.034), (0.128, 0.012), (0.0, 0.012)], n=128, mat=wal)
case.rotation_euler = (math.radians(90), 0, 0)
# a cylinder spun about z, turned so its axis lies along -Y: its z 0 (the back) at y 0, its front rim at y -0.040
bpy.context.view_layer.objects.active = case; bpy.ops.object.transform_apply(rotation=True)
case.location = (0, 0, R)
dial = cyl('dial', 0.128, 0.002, at=(0, 0, 0), n=128, mat=face, bev=0.0)
dial.rotation_euler = (math.radians(90), 0, 0); dial.location = (0, -0.022, R)
parts = [case, dial]
FY = -0.022 - 0.002          # the face's front plane (y)
for i in range(60):
    a = i / 60 * 2 * math.pi; big = i % 5 == 0
    L, Wd = (0.012, 0.0028) if big else (0.006, 0.0011)
    r = 0.118 - L / 2
    t = box('tick', Wd, 0.0006, L, at=(0, 0, 0), bev=0.0, mat=ink)
    t.rotation_euler = (0, a, 0); t.location = (r * math.sin(a), FY - 0.0003, R + r * math.cos(a)); parts.append(t)
for k in range(1, 13):
    a = k / 12 * 2 * math.pi; r = 0.090
    parts.append(text_obj('num', str(k), 0.022, at=(r * math.sin(a), FY - 0.0002, R + r * math.cos(a)), depth=0.0003, mat=ink))
parts.append(cyl('boss', 0.006, 0.006, at=(0, 0, 0), n=24, mat=brs))
parts[-1].rotation_euler = (math.radians(90), 0, 0); parts[-1].location = (0, FY - 0.0005, R)
def hand(name, length, width, tail, y):
    bm = bmesh.new()
    pts = [(-width * 0.35, -tail), (width * 0.35, -tail), (width / 2, 0.0), (width * 0.3, length * 0.85), (0.0, length), (-width * 0.3, length * 0.85), (-width / 2, 0.0)]
    vs = [bm.verts.new((x, 0, z)) for x, z in pts]; bm.faces.new(vs)
    ob = mesh_from_bm(name, bm); ob.data.materials.append(handm)
    so = ob.modifiers.new('s', 'SOLIDIFY'); so.thickness = 0.0012; apply_mods(ob)
    ob.location = (0, y, R)
    vg = ob.vertex_groups.new(name=name); vg.add(list(range(len(ob.data.vertices))), 1.0, 'REPLACE')
    return ob
hh = hand('hourHand', 0.068, 0.009, 0.014, FY - 0.0012)
mh = hand('minuteHand', 0.106, 0.0065, 0.018, FY - 0.0030)
parts += [hh, mh]
ob = finish(parts, 'clock', OUT, PX)
# separate the two hands (their own nodes; the sheet shared)
outs = [ob]
for nm in ('hourHand', 'minuteHand'):
    bpy.context.view_layer.objects.active = ob
    for o in bpy.context.selected_objects: o.select_set(False)
    ob.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT')
    ob.vertex_groups.active_index = ob.vertex_groups[nm].index; bpy.ops.object.vertex_group_select()
    bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT')
    new = [o for o in bpy.context.selected_objects if o is not ob][0]; new.name = nm; new.data.name = nm; outs.append(new)
for o in outs:
    for vg in list(o.vertex_groups): o.vertex_groups.remove(vg)
print('PIVOT (blender) y', FY, 'z', R, '-> glTF: x 0, y', R, 'z', -FY, '(before prepmeshy centres the box: see the log of make.sh)')
export(outs, OUT)
