"""v30.0 (E5C2 THINGS) · w52hook: the coat hook by the back door where Darren's jacket hangs (plan §5, beat 6: "a jacket
from the hook"), made in code: an oiled oak plate 0.16 x 0.05 x 0.018 with two brass screws and a cast brass double hook
standing 0.07 proud. Its back (+Y in Blender, glTF -z) on the wall; its base the plate's bottom edge.   $BPY hook.py <out> [px]"""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from lib2 import *
OUT, PX = args(1024)
reset(5211)
oak = wood('oakplate', dark='#5c3f22', mid='#8a6339', light='#b48a59', grain=45, axis='X', gloss=0.45)
br = brass('brasshook', '#a78a4e', worn=0.45)
parts = [box('plate', 0.16, 0.018, 0.05, at=(0, 0, 0.025), bev=0.004, segs=3, mat=oak)]
for sx in (-1, 1):
    s = cyl('screw', 0.0045, 0.002, at=(0, 0, 0), n=20, mat=br); s.rotation_euler = (math.radians(90), 0, 0); s.location = (sx * 0.06, -0.009, 0.025); parts.append(s)
parts.append(box('base', 0.022, 0.006, 0.034, at=(0, -0.012, 0.027), bev=0.003, mat=br))
def curve(P, n=18):
    """a smooth cast arm through the control points P (a Catmull-Rom curve sampled n times between each pair)"""
    out = []
    Q = [P[0]] + P + [P[-1]]
    for i in range(1, len(Q) - 2):
        p0, p1, p2, p3 = Q[i - 1], Q[i], Q[i + 1], Q[i + 2]
        for k in range(n):
            t = k / n; t2, t3 = t * t, t * t * t
            out.append(tuple(0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in range(3)))
    out.append(P[-1]); return out
upper = curve([(0, -0.012, 0.036), (0, -0.034, 0.042), (0, -0.056, 0.054), (0, -0.066, 0.068), (0, -0.064, 0.078)])
lower = curve([(0, -0.012, 0.020), (0, -0.032, 0.016), (0, -0.046, 0.020), (0, -0.052, 0.030), (0, -0.050, 0.038)])
parts.append(tube_path('upper', upper, 0.0045, n=12, mat=br)); parts.append(tube_path('lower', lower, 0.005, n=12, mat=br))
for p in (upper[-1], lower[-1]):
    b = bpy.data.meshes.new('ball'); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=0.0062); bm.to_mesh(b); bm.free()
    o = link(bpy.data.objects.new('ball', b)); o.location = p; o.data.materials.append(br); parts.append(smooth(o))
ob = finish(parts, 'hook', OUT, PX)
export([ob], OUT)
