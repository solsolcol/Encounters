# v33.0 (R69) · THE TAXI'S OWN SIDE, for the shot that looks in at her window from the road: the left side's painted panels and window trims only
#   cabskin.py <car.glb> <out .npz>   (the same turn and scale as cab1.py; the game's axes)
import bpy, bmesh, sys, re, mathutils, numpy as np
f, out = sys.argv[1:3]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f); S = 1.06; P, N, C, I = [], [], [], []; b = 0
WANT = [(r'^Door Rear_Car Paint', 3500, 0), (r'^Door Front_Car Paint', 3000, 0), (r'^Body Frame_Car Paint', 6000, 0), (r'^Body Frame_(Plastic|Black|Chrome)', 1200, 1), (r'^Door (Front|Rear)_(Chrome|Plastic|Black)', 1400, 1), (r'^Door (Front|Rear) Handle_(Car Paint|Chrome)', 700, 0), (r'^Body Frame_rubber', 900, 1)]
for o in [q for q in bpy.data.objects if q.type == 'MESH']:
    w = next((x for x in WANT if re.search(x[0], o.name)), None)
    if not w: continue
    me = o.data; me.transform(mathutils.Matrix.Diagonal((S, -S, S, 1)) @ o.matrix_world); me.flip_normals(); o.parent = None; o.matrix_world = mathutils.Matrix.Identity(4)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.delete(bm, geom=[q for q in bm.faces if q.calc_center_median().x > -0.45 or q.calc_center_median().y < -1.9 or q.calc_center_median().y > 1.35], context='FACES'); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.00004); bm.to_mesh(me); bm.free()
    if not len(me.polygons): continue
    bpy.context.view_layer.objects.active = o; tri = sum(len(p.vertices) - 2 for p in me.polygons)
    if tri > w[1]: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = w[1] / tri; m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d'); me = o.data
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(me); bm.free(); me.shade_smooth(); n = len(me.loops); vi = np.empty(n, np.int32); me.loops.foreach_get('vertex_index', vi); co = np.array([v.co[:] for v in me.vertices]); no = np.empty(n * 3, np.float32); me.corner_normals.foreach_get('vector', no); no = no.reshape(-1, 3)
    kk = np.concatenate([vi[:, None].astype(float), np.round(no * 40)], 1); _, fi, inv = np.unique(kk, axis=0, return_index=True, return_inverse=True); p, q = co[vi[fi]], no[fi]; P.append(p[:, [0, 2, 1]] * [1, 1, -1]); N.append(q[:, [0, 2, 1]] * [1, 1, -1]); C.append(np.full(len(p), w[2], np.float32)); I.append(inv.reshape(-1, 3) + b); b += len(p); print(o.name, len(I[-1]))
P, N, C, I = map(np.concatenate, (P, N, C, I)); np.savez(out, pos=P, nor=N, dark=C, ix=I); print('side', len(P), 'points', len(I), 'triangles', P.min(0).round(2), P.max(0).round(2))
