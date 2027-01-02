"""occ.py <room.glb> <out.npz> x0 y0 z0 x1 y1 z1 [most triangles a thing]: WHAT ALREADY STANDS IN A ROOM, FOR ITS SHADE: a room taken out of the game as it stands (tools/stage/room.mjs) made light: every still thing wholly inside the box (nobody, no wall, floor or ceiling: whatever is wider than 2.5 m and thinner than 26 cm at the box's own sides), its shape thinned, one plain colour each. kit.py's stand_occ() stands it in a set, so the room worked out anew carries the shade of the altar, the counters, the stools
     /home/user/bpyenv/bin/python tools/stage/occ.py /home/user/gm/occ-e3c3.glb masters/up/e3c3/street/occ-e3c3.npz -4.62 -.02 -7.12 4.62 2.98 .10"""
import sys, numpy as np, bpy; from mathutils import Vector
src, out = sys.argv[1:3]; B = np.array([float(v) for v in sys.argv[3:9]]).reshape(2, 3); MOST = int(sys.argv[9]) if len(sys.argv) > 9 else 1500; import os; SKIP = [np.array([float(v) for v in q.split(',')]) for q in os.environ.get('SKIP', '').split(';') if q]; OFF = np.array([float(v) for v in os.environ.get('OFF', '0,0,0').split(',')])      # (where the room stands in its chapter's world: OFF=250,0,0)
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src); V, F, O, C = [], [], [], []; n = left = 0; IM = {}
def tone(m):
    c = np.array([.5, .5, .5]); g = 0.0
    if m and m.use_nodes:
        b = m.node_tree.nodes.get('Principled BSDF')
        if b:
            c = np.array(b.inputs['Base Color'].default_value[:3]); L = b.inputs['Base Color'].links; nd = L[0].from_node if L else None
            for q in m.node_tree.nodes:
                if q.type == 'TEX_IMAGE' and q.image and nd:
                    if q.image.name not in IM: a = np.empty(len(q.image.pixels), np.float32); q.image.pixels.foreach_get(a); a = a.reshape(-1, 4)[::97]; w = a[:, 3:]; t = (a[:, :3] * w).sum(0) / max(1e-6, w.sum()); IM[q.image.name] = np.where(t <= .04045, t / 12.92, ((t + .055) / 1.055) ** 2.4)
                    mx = [i.default_value[:3] for i in nd.inputs if i.type == 'RGBA' and not i.links] if nd.type == 'MIX' else []; c = IM[q.image.name] * (np.array(mx[0]) if mx else 1); break
    return np.clip(c, .01, .95)
for o in list(bpy.data.objects):
    if o.type != 'MESH' or o.name.startswith('body:') or not o.data.polygons: continue
    P = np.array([o.matrix_world @ Vector(c) for c in o.bound_box]); P = np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1) - OFF; lo, hi = P.min(0), P.max(0); d = hi - lo; mid = (lo + hi) / 2
    if (lo < B[0]).any() or (hi > B[1]).any() or any(np.abs(mid - q).max() < .06 for q in SKIP): left += 1; continue      # (SKIP='x,y,z;x,y,z': the middles of what the set itself models anew)
    if d.max() > 2.5 and d.min() < .26 and np.min(np.abs(np.concatenate([mid - B[0], B[1] - mid]))) < .16 or d.max() > 8.5 or d[1] < .03 and mid[1] > B[1][1] - .2: left += 1; continue
    mt = o.data.materials[0] if o.data.materials else None
    if mt and (mt.blend_method if hasattr(mt, 'blend_method') else '') == 'BLEND' and mt.use_nodes and (b := mt.node_tree.nodes.get('Principled BSDF')) and not b.inputs['Alpha'].links and b.inputs['Alpha'].default_value < .5: left += 1; continue      # (glass throws no shade worth having)
    t = sum(len(p.vertices) - 2 for p in o.data.polygons)
    if t > MOST: k = o.modifiers.new('d', 'DECIMATE'); k.ratio = MOST / t
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.to_mesh(); me.calc_loop_triangles(); v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', v); f = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get('vertices', f); M = np.array(o.matrix_world); v = v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; k0 = sum(len(q) for q in V); V.append(np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1) - OFF); F.append(f.reshape(-1, 3) + k0); O.append(np.full(len(f) // 3, n, np.int32)); C.append(tone(mt)); n += 1; e.to_mesh_clear()
V, F, O = np.concatenate(V), np.concatenate(F), np.concatenate(O); KS = 2000.0 if np.abs(V).max() < 16.3 else float(np.floor(32000 / np.abs(V).max()))      # (a place wider than sixteen metres each way, a temple's yard: coarser steps, or its far things would fold over)
np.savez_compressed(out, k=KS, v=np.round(V * KS).astype(np.int16), f=F.astype(np.uint32), o=O.astype(np.uint16), c=(np.array(C) * 255).astype(np.uint8)); print('OCC', n, 'things', left, 'left out', len(F), 'triangles', os.path.getsize(out) // 1024, 'KB')
