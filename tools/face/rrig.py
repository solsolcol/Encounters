# tools/face/rrig.py · the face made by facerig.py, drawn in Blender with a shape laid: <rig.npz> <tex.png> <out prefix> <shots.json> [px] [samples] [the lids' own sheet .png]
#   shots: [{"name":"jaw","view":"front|q1|q2|side","m":{"jaw":0.5},"scale":0.2,"at":[dx,dy]}]
import bpy, sys, json, math, numpy as np, mathutils
rig, tex, out, shots = sys.argv[1:5]; px = int(sys.argv[5]) if len(sys.argv) > 5 else 800; spp = int(sys.argv[6]) if len(sys.argv) > 6 else 24
D = np.load(rig, allow_pickle=True); names = [str(m) for m in D['morphs']]; SC = float(D['sc'])
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
W = lambda p: np.stack([(p[:, 0]) * SC, -(p[:, 2]) * SC, (p[:, 1] + 1) * SC], 1)
def mk(name, pos, ix, uv=None, nor=None, col=None):
    m = bpy.data.meshes.new(name); m.from_pydata(W(pos).tolist(), [], ix.tolist()); m.update()
    if uv is not None:
        l = m.uv_layers.new(name='uv'); li = np.empty(len(m.loops), int); m.loops.foreach_get('vertex_index', li); q = uv[li].copy(); q[:, 1] = 1 - q[:, 1]; l.data.foreach_set('uv', q.ravel())
    if col is not None:
        c = m.color_attributes.new('col', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.column_stack([col, np.ones(len(col))]).ravel())
    m.shade_smooth()
    if nor is not None: m.normals_split_custom_set_from_vertices(np.stack([nor[:, 0], -nor[:, 2], nor[:, 1]], 1).tolist())
    o = bpy.data.objects.new(name, m); sc.collection.objects.link(o); return o
hb = D['b_pos'][:, 1] > 0.50; r = np.full(len(hb), -1); r[hb] = np.arange(hb.sum()); t = D['b_ix']; t = r[t[hb[t].all(1)]]
body = mk('body', D['b_pos'][hb], t, D['b_uv'][hb], D['b_nor'][hb]); face = mk('face', D['f_pos'], D['f_ix'], D['f_uv'], D['f_nor']); mouth = mk('mouth', D['m_pos'], D['m_ix'], col=D['m_col'])
def mat(name, img=None, vc=False, rough=0.55):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough
    if img: q = n.nodes.new('ShaderNodeTexImage'); q.image = bpy.data.images.load(img); n.links.new(q.outputs[0], b.inputs['Base Color'])
    if vc: q = n.nodes.new('ShaderNodeVertexColor'); q.layer_name = 'col'; n.links.new(q.outputs[0], b.inputs['Base Color'])
    return m
sk = mat('skin', tex); body.data.materials.append(sk); face.data.materials.append(sk); mouth.data.materials.append(mat('mouth', vc=True, rough=0.35))
lid = None                                             # (R128: the lids that close, a piece of their own with their own small sheet)
if 'l_pos' in D:
    lid = mk('lid', D['l_pos'], D['l_ix'], D['l_uv'], D['l_nor']); lm_ = mat('lid', sys.argv[7]); nt_ = lm_.node_tree; nt_.links.new([q for q in nt_.nodes if q.type == 'TEX_IMAGE'][0].outputs[1], nt_.nodes['Principled BSDF'].inputs['Alpha']); lid.data.materials.append(lm_)      # (its sheet's alpha: it fades out into the face)
sc.render.engine = 'CYCLES'; sc.cycles.samples = spp; sc.cycles.use_denoising = True; sc.render.resolution_x = px; sc.render.resolution_y = px; sc.view_settings.view_transform = 'Standard'; sc.cycles.max_bounces = 3
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.42, 0.45, 0.5, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.55
C = mathutils.Vector((float(D['f_pos'][:, 0].mean()) * SC, 0.0, (0.80 + 1) * SC))
def lamp(p, e, s, c=(1, 0.94, 0.86)):
    l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); sc.collection.objects.link(l); l.data.energy = e; l.data.size = s; l.data.color = c; l.location = C + mathutils.Vector(p); l.rotation_euler = (C - l.location).to_track_quat('-Z', 'Y').to_euler()
lamp((0.8, -1.1, 0.6), 14, 0.5); lamp((-1.0, 0.7, 0.5), 9, 0.4, (0.7, 0.82, 1))
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 85
V = {'front': (0, -1, 0), 'q1': (0.62, -0.78, 0.02), 'q2': (-0.62, -0.78, 0.02), 'side': (1, -0.02, 0)}
f0, m0 = D['f_pos'], D['m_pos']
for s in json.load(open(shots)):
    k = np.array([s.get('m', {}).get(n, 0.0) for n in names])
    face.data.vertices.foreach_set('co', W(f0 + np.tensordot(D['f_m'], k, axes=([1], [0]))).ravel()); face.data.update()
    mouth.data.vertices.foreach_set('co', W(m0 + np.tensordot(D['m_m'], k, axes=([1], [0]))).ravel()); mouth.data.update()
    if lid: lid.data.vertices.foreach_set('co', W(D['l_pos'] + np.tensordot(D['l_m'], k, axes=([1], [0]))).ravel()); lid.data.update()
    d = mathutils.Vector(V[s.get('view', 'front')]).normalized(); dist = s.get('dist', 0.62); at = C + mathutils.Vector((0, -0.07, 0)) + mathutils.Vector((s.get('at', [0, 0])[0], 0, s.get('at', [0, 0])[1]))
    cam.location = at + d * dist; cam.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); cam.data.sensor_width = 36; cam.data.lens = 36 * dist / s.get('scale', 0.24)
    sc.render.filepath = out + s['name'] + '.png'; bpy.ops.render.render(write_still=True)
