"""sandbag.py · THE RANGE'S BAGS (31 Dec 2026, episode 2 chapter 4): Finley Searle's "Sand Bag Pile" (CC Attribution, https://sketchfab.com/3d-models/none-232b9407f5ad46f68764093f134591f4) taken apart: each bag alone, laid flat (its longest way along x, its flattest up), 62 cm long, each with a paint of its own name (bag0 to bag3, one picture between them), so that ctx.props.dress(.., { parts: /bag0/ }) picks one.
     /home/user/bpyenv/bin/python masters/v35.0/props/sandbag.py /home/user/obja/glb/232b9407.glb /home/user/obja/sandbag.glb [/home/user/obja/seen]"""
import bpy, sys, numpy as np, math, mathutils
src, out = sys.argv[1], sys.argv[2]; look = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] != '--one' else None
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src); L = [o for o in bpy.context.scene.objects if o.type == 'MESH']; dg = bpy.context.evaluated_depsgraph_get()
for i, o in enumerate(sorted(L, key=lambda o: o.name)):
    M = np.array(o.matrix_world); V = np.array([v.co[:] for v in o.data.vertices]); W = V @ M[:3, :3].T + M[:3, 3]; c = W.mean(0); P = W - c; w, E = np.linalg.eigh(P.T @ P); ax = E[:, ::-1].T.copy()      # longest, middle, flattest
    if np.linalg.det(ax) < 0: ax[1] *= -1
    if ax[2][2] < 0: ax[2] *= -1; ax[1] *= -1
    Q = P @ ax.T; Q -= (Q.max(0) + Q.min(0)) / 2; k = 0.62 / np.ptp(Q[:, 0]); Q *= k; Q[:, 2] -= Q[:, 2].min()
    if np.linalg.det(M[:3, :3]) < 0: o.data.flip_normals()
    for v, q in zip(o.data.vertices, Q): v.co = q.tolist()
    o.parent = None; o.matrix_world = mathutils.Matrix.Identity(4); o.name = f'bag{i}'; m = o.data.materials[0].copy(); m.name = f'bag{i}'; o.data.materials.clear(); o.data.materials.append(m); o.data.shade_smooth(); print('bag', i, 'verts', len(V), 'size', np.ptp(Q, axis=0).round(3), 'eig', (w / w.sum()).round(3))
# (31 Dec 2026: the four are one shape: one goes to the game)
if '--one' in sys.argv:
    for o in [o for o in bpy.context.scene.objects if o.type == 'MESH' and o.name != 'bag0']: bpy.data.objects.remove(o)
bpy.ops.object.select_all(action='DESELECT')
for o in bpy.context.scene.objects: o.select_set(o.type == 'MESH')
bpy.ops.export_scene.gltf(filepath=out, use_selection=True, export_yup=True, export_image_format='JPEG', export_normals=True, export_apply=False)
if look:
    for i in range(len(L)): bpy.data.objects[f'bag{i}'].location = (0.8 * (i % 2) - .4, -0.6 * (i // 2), 0)
    s = bpy.context.scene; cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(cam); cam.location = (0.3, -2.4, 1.25); cam.rotation_euler = (mathutils.Vector((0, -.3, .06)) - cam.location).to_track_quat('-Z', 'Y').to_euler(); cam.data.lens = 50; s.camera = cam
    sun = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); sun.data.energy = 3; sun.rotation_euler = (.6, .5, 0); s.collection.objects.link(sun); w = bpy.data.worlds.new('w'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.5, .55, .6, 1); s.world = w; g = bpy.data.meshes.new('g'); g.from_pydata([(-3, -3, 0), (3, -3, 0), (3, 3, 0), (-3, 3, 0)], [], [(0, 1, 2, 3)]); s.collection.objects.link(bpy.data.objects.new('g', g))
    s.render.engine = 'CYCLES'; s.cycles.samples = 24; s.render.resolution_x, s.render.resolution_y = 900, 520; s.render.filepath = look + '/sandbags4.jpg'; s.render.image_settings.file_format = 'JPEG'; bpy.ops.render.render(write_still=True)
