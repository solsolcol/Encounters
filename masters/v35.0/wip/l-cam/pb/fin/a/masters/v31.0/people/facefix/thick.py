# R70 scratch (Blender's Python): each head triangle's THICKNESS: from just inside its middle, along its inward normal, the
# distance to the next surface (a rim or an ear is a few millimetres; skin opens into the head). Writes {m}-thick.npy (metres, 1 = none)
import numpy as np, sys
import bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector
W, m = sys.argv[1], sys.argv[2]
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64); I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
sel = np.load(f'{W}/{m}-headsel.npy')
used = np.unique(I[sel].ravel()); remap = -np.ones(len(P), np.int64); remap[used] = np.arange(len(used))
tree = BVHTree.FromPolygons([tuple(p) for p in P[used]], [tuple(remap[t]) for t in I[sel]], all_triangles=True)
A, B, C = P[I[sel, 0]], P[I[sel, 1]], P[I[sel, 2]]
N = np.cross(B - A, C - A); N /= (np.linalg.norm(N, axis=1)[:, None] + 1e-30); Cc = (A + B + C) / 3
th = np.ones(len(I))
for k, t in enumerate(sel):
    o = Cc[k] - N[k] * 0.0001
    loc, nrm, idx, dist = tree.ray_cast(Vector(o), Vector(-N[k]), 0.03)
    if loc is not None and idx != k: th[t] = dist
np.save(f'{W}/{m}-thick.npy', th)
v = th[sel]; print('triangles', len(sel), 'thinner than 4 mm', int((v < 0.004).sum()), '6 mm', int((v < 0.006).sum()), '10 mm', int((v < 0.010).sum()))
