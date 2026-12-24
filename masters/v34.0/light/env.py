# env.py (v34.0) · ONE PLACE ALL ROUND, TRUE: Blender's path tracer over every triangle the game has of it (masters/v33.0/light/export.js: <dir>/<place>.bin, its paints .names, its lamps .txt), each paint's own colour, each lamp group at the strength it burns at in the game (b_world.js RLG).
# What everything that shines in the place gives back of it: filter.py lays it by for the game.   python env.py <dir> <place> <x,y,z> <out without its ending> [w,h,samples]      (24 Dec 2026: 10 to 75 s a place on four cores; `lobbyd` is the lobby by day)
import bpy, sys, os, time, math, json, struct, numpy as np
D, PLACE, AT, OUT = sys.argv[1:5]; EW, EH, ES = [int(x) for x in (sys.argv[5] if len(sys.argv) > 5 else '384,192,64').split(',')]; DAY = PLACE == 'lobbyd'; BIN = 'lobby' if DAY else PLACE
ROOM = dict(lampA=1, lampB=1, main=0, win=1, door=0, bath=0, tv=0); HALL = dict(l=1, down=0.7, d=0, lift=0)
G = {'r914': ROOM, 'r916': ROOM, 'r1203': ROOM, 'c9': HALL, 'c12': HALL, 'lift9': dict(panel=1, door=0), 'lobby': dict(cove=0.65, down=1.0, sconce=1.1, desk=1.5, street=1.6), 'lobbyd': dict(cove=0.33, down=0.5, sconce=0.55, desk=0.75, street=1)}[PLACE]
gk = lambda n: G[n] if n in G else G.get('l' if n[0] == 'l' and n[1:].isdigit() else 'd' if n[0] == 'd' and n[1:].isdigit() else n, 0)
ROUGH = {'lobby': {0: 0.16, 5: 0.45, 6: 0.2, 3: 0.35, 12: 0.35, 4: 0.4, 1: 0.9, 2: 0.8, 7: 0.45}, 'c9': {0: 0.5, 1: 0.42, 3: 0.3, 5: 0.95, 6: 0.9, 7: 0.42, 8: 0.8, 11: 0.4}}.get(BIN, {})
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; c = lambda p: (p[0], -p[2], p[1])      # (the game's y up to Blender's z up)
d = open(os.path.join(D, BIN + '.bin'), 'rb').read(); nm, nt = struct.unpack('<II', d[:8]); M = np.frombuffer(d, '<f4', nm * 8, 8).reshape(nm, 8); raw = np.frombuffer(d, np.dtype([('v', '<f4', 9), ('m', '<u4')]), nt, 8 + nm * 32); names = json.load(open(os.path.join(D, BIN + '.names')))
V = raw['v'].reshape(-1, 3); V = np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1); me = bpy.data.meshes.new('place'); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(len(V)); me.loops.foreach_set('vertex_index', np.arange(len(V), dtype='i4')); me.polygons.add(nt); me.polygons.foreach_set('loop_start', np.arange(0, nt * 3, 3, dtype='i4')); me.polygons.foreach_set('material_index', raw['m'].astype('i4'))
for i in range(nm):
    metal = min(1, max(0, float(names[i][5] or 0))) if len(names[i]) > 5 else 0
    if 'Mesh_0' in names[i][1]: metal = 0      # (a generated thing's own sheet says what of it is metal; here its paint alone)
    m = bpy.data.materials.new('m%d' % i); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*[float(x) for x in M[i, :3]], 1); b.inputs['Roughness'].default_value = ROUGH.get(i, 0.6); b.inputs['Metallic'].default_value = metal if metal > 0.5 else 0; me.materials.append(m)
me.update(); me.validate(); sc.collection.objects.link(bpy.data.objects.new('place', me))
def em(verts, faces, col):
    m = bpy.data.materials.new('lamp'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); e = t.nodes.new('ShaderNodeEmission'); s = t.nodes.new('ShaderNodeOutputMaterial'); e.inputs['Color'].default_value = (*col, 1); t.links.new(e.outputs[0], s.inputs[0]); q = bpy.data.meshes.new('lamp'); q.from_pydata([c(v) for v in verts], [], faces); q.materials.append(m); sc.collection.objects.link(bpy.data.objects.new('lamp', q))
k = 1; ring = lambda n: np.linspace(0, 2 * math.pi, n + 1)[:-1]
for ln in open(os.path.join(D, BIN + '.txt')):
    t = ln.split()
    if t and t[0] == 'group': k = gk(t[1]); continue
    if not t or t[0] not in ('disc', 'ball', 'cone', 'quad') or k <= 0: continue
    a = [float(x) for x in t[1:]]
    if t[0] == 'disc': n = np.array(a[3:6]); u = np.cross(n, [1, 0, 0]) if abs(n[0]) < 0.9 else np.cross(n, [0, 0, 1]); u /= np.linalg.norm(u); w = np.cross(n, u); p = np.array(a[:3]); em([tuple(p + a[6] * (math.cos(q) * u + math.sin(q) * w)) for q in ring(16)], [tuple(range(16))], [x * k for x in a[7:10]])
    elif t[0] == 'ball': n = 12; R = [(a[0] + a[3] * math.sin(j * math.pi / 6) * math.cos(q), a[1] + a[3] * math.cos(j * math.pi / 6), a[2] + a[3] * math.sin(j * math.pi / 6) * math.sin(q)) for j in range(7) for q in ring(n)]; em(R, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(6) for i in range(n)], [x * k for x in a[4:7]])
    elif t[0] == 'cone': n = 24; em([(a[0] + a[3] * math.cos(x), a[1], a[2] + a[3] * math.sin(x)) for x in ring(n)] + [(a[0] + a[4] * math.cos(x), a[1] + a[5], a[2] + a[4] * math.sin(x)) for x in ring(n)], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], [x * k for x in a[6:9]])
    else: p, u, v = np.array(a[:3]), np.array(a[3:6]), np.array(a[6:9]); col = [0.30 * 3 * 0.55, 0.30 * 3, 0.30 * 3 * 1.9] if DAY and len(a) > 12 else [x * k for x in a[9:12]]; em([tuple(p), tuple(p + u), tuple(p + u + v), tuple(p + v)], [(0, 1, 2, 3)], col)      # (the street through its glass: by day the sky, b_world.js rlTick)
cd = bpy.data.cameras.new('p'); co = bpy.data.objects.new('p', cd); sc.collection.objects.link(co); sc.camera = co; cd.type = 'PANO'; cd.panorama_type = 'EQUIRECTANGULAR'; co.location = c([float(x) for x in AT.split(',')]); co.rotation_euler = (math.pi / 2, 0, 0); cd.clip_start = 0.02
r = sc.render; r.engine = 'CYCLES'; cy = sc.cycles; cy.samples = ES; cy.use_denoising = True; cy.max_bounces = 5; r.resolution_x = EW; r.resolution_y = EH; r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '16'; r.filepath = OUT + '.exr'
W = bpy.data.worlds.new('w'); sc.world = W; W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (0.02, 0.03, 0.06, 1) if BIN == 'lobby' else (0, 0, 0, 1)
t = time.time(); bpy.ops.render.render(write_still=True); im = bpy.data.images.load(OUT + '.exr'); P = np.array(im.pixels[:], 'f4').reshape(EH, EW, 4)[::-1, :, :3]; np.save(OUT + '.npy', P); print('ENV', PLACE, EW, EH, ES, '%.1f s' % (time.time() - t), 'mean', P.mean((0, 1)).round(3), 'max %.1f' % P.max())
