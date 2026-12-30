"""filmroom.py <folder of take.mjs> <place> [samples] [seed]: ALL THE LIGHT OF ONE OF HIS PLACES AS IT STANDS, GATHERED BY BLENDER (29 Dec 2026; Chad's R341 to R348: "Whats needed to make the graphics of the game look more like blender?"; "every single chapter ... in every environment"; "Dont be half assed ... Do them properly"). take.mjs (ROOMS=1) has written the place down: every still thing with its colour, what is drawn giving
light, his own lamps, the sky (<n>.gin), and every floor, wall, ceiling, table's top with where it lies on the place's sheet (<n>.charts). Here each LAYER of its light falls by itself on all of those, and on a grid of points in the air, from fourteen sides each (that is what people and loose things are lit by): `sky`, `drawn` (every tube, sign, lit window that is drawn), `L0`.. (each of his own lamps, as a thing of some size;
`L3+4`: these together; of the sun only what is thrown back: its own rays stay the game's). Kept apart, so that how much each gives is settled afterwards (filmpack.py), with nothing worked out twice. <folder>/<n>.film.npz. On the graphics card where there is one (tools/gpu/pod.py), else here.
     /home/user/bpyenv/bin/python tools/stage/filmroom.py /tmp/film/e2c2 0 [256] [1] [list]"""
import sys, os, math, time, json, numpy as np; A = np.array
D, N = sys.argv[1], sys.argv[2]; SPP = int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else 64; SEED = int(sys.argv[4]) if len(sys.argv) > 4 and sys.argv[4].isdigit() else 1; LIST = 'list' in sys.argv; CELLS = int(os.environ.get('VOL', 60000)); FINEST = float(os.environ.get('FINEST', .34))
b = open(f'{D}/{N}.gin', 'rb').read(); o = 0
def f(n): global o; v = np.frombuffer(b, np.float32, n, o); o += n * 4; return v
def u(n): global o; v = np.frombuffer(b, np.uint32, n, o); o += n * 4; return v
lo = f(3).copy(); cell = float(f(1)[0]); dims = u(3).copy(); nt, nl, ne = (int(v) for v in u(3)); sky = f(3); gnd = f(3); skk = f(1)[0]; even = f(6); T = f(nt * 16).reshape(nt, 16).copy(); LV = f(nl * 14).reshape(nl, 14).copy(); eyes = f(ne * 3).reshape(ne, 3)
c = open(f'{D}/{N}.charts', 'rb').read() if os.path.exists(f'{D}/{N}.charts') else b'\0' * 12; nC, W, H = (int(v) for v in np.frombuffer(c, np.uint32, 3)); CF = np.zeros((nC, 15), np.float32); CI = np.zeros((nC, 4), np.int32); o = 12
for i in range(nC): CF[i] = np.frombuffer(c, np.float32, 15, o); CI[i] = np.frombuffer(c, np.int32, 4, o + 60); o += 76
lum = lambda v: v @ A([.2126, .7152, .0722])
def three(l, P, N_):
    """one of his lamps as three.js lays it on points P that look along N_, through every wall"""
    c = l[7:10]
    if l[0] == 0: return np.clip(-(N_ @ l[4:7]), 0, None)[:, None] * c
    q = l[1:4] - P; d = np.maximum(np.linalg.norm(q, axis=1), 1e-3); w = q / d[:, None]; a = 1 / np.maximum(d ** l[11], .01)
    if l[10] > 0: a = a * np.clip(1 - (d / l[10]) ** 4, 0, 1) ** 2
    if l[0] == 2: k = np.clip((-(w @ l[4:7]) - l[13]) / max(1e-4, l[12] - l[13]), 0, 1); a = a * k * k * (3 - 2 * k)
    return (np.clip((w * N_).sum(1), 0, None) * a)[:, None] * c
MID = CF[:, 0:3] + CF[:, 3:6] * CF[:, 12:13] / 2 + CF[:, 6:9] * CF[:, 13:14] / 2; NEAR = 1 / (1 + A([((eyes - m) ** 2).sum(1).min() for m in MID]) * .08) * np.minimum(CF[:, 12] * CF[:, 13], 12) if nC else A([]); PART = A([float((lum(three(l, MID, CF[:, 9:12])) * NEAR).sum()) for l in LV]) if nl and nC else np.ones(nl); ORD = list(np.argsort(-PART)); BIG = [int(i) for i in ORD[:5] if PART[i] > .03 * PART.sum()]; REST = [int(i) for i in ORD if int(i) not in BIG and PART[i] > .002 * PART.sum()]
LAYERS = ['sky'] + (['drawn'] if (T[:, 13:16].sum(1) > 0).any() else []) + ['L%d' % i for i in BIG] + (['L' + '+'.join(map(str, REST))] if REST else [])      # (the five of his lamps that light it most each alone, the others together)
# the grid in the air: the same box as the place's, its own step
E3 = dims * cell; c3 = max(FINEST, float((E3.prod() / CELLS) ** (1 / 3))); n3 = np.maximum(2, np.ceil(E3 / c3)).astype(int); K3 = int(n3.prod()); s3 = 1 / math.sqrt(3); WAY = A([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]] + [[x * s3, y * s3, z * s3] for x in (1, -1) for y in (1, -1) for z in (1, -1)], np.float32); VW = 1024; VH = int(math.ceil(K3 * 14 / VW))
GAF = os.environ.get('GAFFER', '')      # ("<design file>|<place.hour>": a scene's own lamps instead of the place's: gaffer.py; written to <place.hour>.gaf.npz, a layer a group of lamps)
hexl = lambda h: [(lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4)(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)]
if GAF: GK = GAF.split('|')[1]; GJ = json.load(open(GAF.split('|')[0]))[GK]; GGR = list(dict.fromkeys(q['g'] for q in GJ['lamps'])); LAYERS = ['G' + g for g in GGR]
def main():
    if LIST: print(' '.join(LAYERS), '·', n3.tolist(), 'at %.2f m' % c3); return
    import bpy; from mathutils import Vector; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; t0 = time.time(); g = np.random.default_rng(3)
    Z = lambda P: np.stack([P[..., 0], -P[..., 2], P[..., 1]], -1)                                     # (his metres, y up, as Blender's, z up)
    def mesh(name, P, col=None, emit=None):
        """triangles (n x 3 x 3) as one mesh, each its own colour"""
        n = len(P); me = bpy.data.meshes.new(name); me.vertices.add(n * 3); me.vertices.foreach_set('co', Z(P).reshape(-1).astype(np.float32)); me.loops.add(n * 3); me.loops.foreach_set('vertex_index', np.arange(n * 3, dtype=np.int32)); me.polygons.add(n); me.polygons.foreach_set('loop_start', np.arange(0, n * 3, 3, dtype=np.int32)); me.update(); me.validate(); m = bpy.data.materials.new(name); m.use_nodes = True; T_ = m.node_tree; B = T_.nodes['Principled BSDF']; B.inputs['Roughness'].default_value = 1; B.inputs['Specular IOR Level'].default_value = 0
        if emit is not None: e = T_.nodes.new('ShaderNodeEmission'); s = float(max(emit)); e.inputs[0].default_value = (*[float(v) / s for v in emit], 1); e.inputs[1].default_value = s; T_.links.new(e.outputs[0], T_.nodes['Material Output'].inputs[0])
        elif col is not None and len(me.polygons) == n: a = me.attributes.new('col', 'FLOAT_COLOR', 'CORNER'); a.data.foreach_set('color', np.repeat(np.concatenate([col, np.ones((n, 1), np.float32)], 1), 3, 0).astype(np.float32).reshape(-1)); q = T_.nodes.new('ShaderNodeAttribute'); q.attribute_name = 'col'; T_.links.new(q.outputs['Color'], B.inputs['Base Color'])
        me.materials.append(m); ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); return ob
    P = T[:, :9].reshape(-1, 3, 3); ar = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1) / 2; em = T[:, 13:16]; lit = em.sum(1) > 0; ok = ar > 1e-8; leaf = T[:, 9] < .9; ok &= ~leaf | (g.random(nt) < .55); flat = np.abs(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])[:, 1]) > 1.4 * ar; ok &= ~(leaf & ((ar > 8) | ((ar > 1.2) & flat & (P[:, :, 1].mean(1) < float(np.median(eyes[:, 1])) - 1))));      # (what is see-through and very large, or lies large on the ground, is no leaf: a cloud's flat picture, a pane, a sheet of painted shade laid over a lawn: two triangles, one of them kept by the dice, and half the Wai Kru's grass stood black under it)
    al = T[:, 10:13]; gr = lum(al)[:, None]; al = np.clip(al * .7 + gr * .3, .02, .9)
    mesh('room', P[ok & ~lit], al[ok & ~lit]); GLOW = [mesh('lit', P[k], emit=np.maximum(e, 1e-4)) for e in np.unique(em[lit & ok].round(3), axis=0) for k in [ok & lit & (np.abs(em - e).max(1) < .0011)] if k.any()]      # (what is drawn giving light: a lamp of each colour and strength)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; Tn = w.node_tree; bg = Tn.nodes['Background']; ge = Tn.nodes.new('ShaderNodeNewGeometry'); sp = Tn.nodes.new('ShaderNodeSeparateXYZ'); mp = Tn.nodes.new('ShaderNodeMapRange'); mx = Tn.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; Tn.links.new(ge.outputs['Incoming'], sp.inputs[0]); Tn.links.new(sp.outputs['Z'], mp.inputs['Value']); mp.inputs['From Min'].default_value = 1; mp.inputs['From Max'].default_value = -1; Tn.links.new(mp.outputs['Result'], mx.inputs['Factor']); mx.inputs['A'].default_value = (*[float(v) for v in gnd], 1); mx.inputs['B'].default_value = (*[float(v) for v in sky], 1); Tn.links.new(mx.outputs['Result'], bg.inputs[0])      # (his even light, but only where the sky can come in)
    LAMP = {}
    for i, l in enumerate(LV):
        kind = int(l[0]); col = l[7:10]; s = float(max(col.max(), 1e-6)); d = bpy.data.lights.new('l%d' % i, ('SUN', 'POINT', 'SPOT')[kind]); d.color = [float(v) / s for v in col]; ob = bpy.data.objects.new('l%d' % i, d); sc.collection.objects.link(ob); ob.location = Z(l[1:4]).tolist(); LAMP[i] = ob
        if kind == 0: d.energy = s; d.angle = math.radians(1.6)
        else:                                                                                           # (three.js may let a lamp fall off slower than a real one, and end at a reach: here as strong as his at the distance it mostly lights from)
            dc, reach = float(l[11]), float(l[10]); q = float(np.median(np.clip(np.linalg.norm(eyes - l[1:4], axis=1), 1.2, 6.0))); win = max(.05, (1 - min(1, (q / reach) ** 4)) ** 2) if reach > 0 else 1.0; d.energy = 4 * math.pi * s * q ** (2 - dc) * win; d.shadow_soft_size = .15
            if kind == 2: d.spot_size = min(math.pi, 2 * math.acos(max(-1, min(1, float(l[13]))))); d.spot_blend = .35
        ob.rotation_euler = Vector(Z(l[4:7]).tolist()).to_track_quat('-Z', 'Y').to_euler()
    for i, q in enumerate(GJ['lamps'] if GAF else []):      # (a design's lamps: how much light each gives is told as the game's lamps are, so much a metre away; its colour as bright as a white one)
        c9 = np.array(hexl(q['c'])); c9 = c9 / max(.05, float(lum(c9))); k9 = q.get('k', 'bulb'); at9 = Z(A(q['at'], float)); d = bpy.data.lights.new('g%d' % i, {'spot': 'SPOT', 'tube': 'AREA', 'panel': 'AREA'}.get(k9, 'POINT')); d.color = [float(v) for v in c9 / c9.max()]; w9 = float(q.get('w', 5)) * float(c9.max()); ob = bpy.data.objects.new('g%d' % i, d); sc.collection.objects.link(ob); LAMP['G%d' % i] = ob; ob.location = at9.tolist()
        if k9 == 'tube': b9 = Z(A(q['to'], float)); v9 = Vector((b9 - at9).tolist()); ob.location = ((at9 + b9) / 2).tolist(); d.shape = 'RECTANGLE'; d.size = v9.length; d.size_y = .05; d.energy = math.pi * w9 * 2; dn = Vector(Z(A(q.get('down', [0, -1, 0]), float)).tolist()).normalized(); x9 = v9.normalized(); z9 = -(dn - x9 * dn.dot(x9)).normalized(); y9 = z9.cross(x9); from mathutils import Matrix; ob.rotation_euler = Matrix((x9, y9, z9)).transposed().to_euler()
        elif k9 == 'sun': d.type = 'SUN'; d = ob.data; d.color = [float(v) for v in c9 / c9.max()]; d.energy = w9; d.angle = math.radians(q.get('soft', 1.5)); ob.rotation_euler = Vector((Z(A(q['to'], float)) - at9).tolist()).to_track_quat('-Z', 'Y').to_euler()
        elif k9 == 'panel': d.shape = 'RECTANGLE'; d.size, d.size_y = q.get('size', [1, 1]); d.energy = math.pi * w9; ob.rotation_euler = Vector((Z(A(q['to'], float)) - at9).tolist()).to_track_quat('-Z', 'Y').to_euler(); d.spread = math.radians(q.get('spread', 150))
        elif k9 == 'spot': d.energy = 4 * math.pi * w9; d.spot_size = math.radians(q.get('deg', 60)); d.spot_blend = q.get('blend', .5); d.shadow_soft_size = q.get('r', .06); ob.rotation_euler = Vector((Z(A(q['to'], float)) - at9).tolist()).to_track_quat('-Z', 'Y').to_euler()
        else: d.energy = 4 * math.pi * w9; d.shadow_soft_size = max(.02, q.get('r', .04))
    # what takes the light in, seen by nothing: the sheet's faces, and at each point of the grid fourteen small ones
    def taker(name, V, UV, w_, h_):
        n = len(V) // 4; me = bpy.data.meshes.new(name); me.vertices.add(n * 4); me.vertices.foreach_set('co', Z(V).reshape(-1).astype(np.float32)); me.loops.add(n * 4); me.loops.foreach_set('vertex_index', np.arange(n * 4, dtype=np.int32)); me.polygons.add(n); me.polygons.foreach_set('loop_start', np.arange(0, n * 4, 4, dtype=np.int32)); me.uv_layers.new(name='lm').data.foreach_set('uv', UV.reshape(-1).astype(np.float32)); me.update(); m = bpy.data.materials.new(name); m.use_nodes = True; B = m.node_tree.nodes['Principled BSDF']; B.inputs['Base Color'].default_value = (.8, .8, .8, 1); B.inputs['Roughness'].default_value = 1; B.inputs['Specular IOR Level'].default_value = 0; im = bpy.data.images.new(name, w_, h_, alpha=False, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; nd = m.node_tree.nodes.new('ShaderNodeTexImage'); nd.image = im; m.node_tree.nodes.active = nd; nd.select = True; me.materials.append(m); S = bpy.data.objects.new(name, me); sc.collection.objects.link(S)
        for k in ('visible_diffuse', 'visible_glossy', 'visible_transmission', 'visible_volume_scatter', 'visible_shadow'): setattr(S, k, False)      # (seen by the lens it must stay, though there is none: what nothing at all sees is not in the scene)
        return S, im
    TK = []
    if nC:
        O, U_, V_, N_ = CF[:, 0:3], CF[:, 3:6], CF[:, 6:9], CF[:, 9:12]; eu, ev, px = CF[:, 12:13], CF[:, 13:14], CF[:, 14:15]; O = O + N_ * .006; Q = np.stack([O, O + U_ * eu, O + U_ * eu + V_ * ev, O + V_ * ev], 1); x, y = CI[:, 0:1] + 2.0, CI[:, 1:2] + 2.0; uv = np.stack([np.concatenate(p, 1) for p in ((x / W, 1 - y / H), ((x + eu * px) / W, 1 - y / H), ((x + eu * px) / W, 1 - (y + ev * px) / H), (x / W, 1 - (y + ev * px) / H))], 1); bad = (np.cross(U_, V_) * N_).sum(1) < 0; Q[bad] = Q[bad][:, [0, 3, 2, 1]]; uv[bad] = uv[bad][:, [0, 3, 2, 1]]; TK.append(('sheet', *taker('sheet', Q.reshape(-1, 3), uv.reshape(-1, 2), W, H), W, H))
    G3 = np.stack(np.meshgrid(*[np.arange(k) for k in n3], indexing='ij'), -1).transpose(2, 1, 0, 3).reshape(-1, 3); C3 = lo + (G3 + .5) * c3; up = np.where(np.abs(WAY[:, 1:2]) > .9, A([[1, 0, 0]]), A([[0, 1, 0]])); t_ = np.cross(up, WAY); t_ /= np.linalg.norm(t_, axis=1)[:, None]; b_ = np.cross(WAY, t_); h_ = .012; Q = (C3[:, None, None] + WAY[None, :, None] * .02 + (t_[None, :, None] * A([-1, 1, 1, -1])[None, None, :, None] + b_[None, :, None] * A([-1, -1, 1, 1])[None, None, :, None]) * h_).reshape(-1, 3); i = np.arange(K3 * 14); X, Y = i % VW, i // VW; uv = np.stack([np.stack([X + a, Y + b], 1) for a, b in ((0, 0), (1, 0), (1, 1), (0, 1))], 1) / A([VW, VH]); TK.append(('air', *taker('air', Q, uv, VW, VH), VW, VH))
    sc.render.engine = 'CYCLES'; cy = sc.cycles; dev = 'CPU'
    try:
        pr = bpy.context.preferences.addons['cycles'].preferences
        for kind in ('OPTIX', 'CUDA'):
            pr.compute_device_type = kind; pr.refresh_devices(); on = [x_ for x_ in pr.devices if x_.type == kind]
            if on:
                for x_ in pr.devices: x_.use = x_.type == kind
                cy.device = 'GPU'; dev = kind; break
    except Exception as e: print('no card:', str(e)[:120])
    cy.samples = SPP; cy.use_adaptive_sampling = False; cy.max_bounces = cy.diffuse_bounces = 6; cy.glossy_bounces = 0; cy.caustics_reflective = cy.caustics_refractive = False; cy.sample_clamp_indirect = 8; cy.use_light_tree = True; sc.render.use_persistent_data = True; sc.render.bake.margin = 0; t1 = time.time(); out = {}
    for name in LAYERS:
        ids = ['G%d' % i for i, q in enumerate(GJ['lamps']) if q['g'] == name[1:]] if name[0] == 'G' else [int(v) for v in name[1:].split('+')] if name[0] == 'L' else []
        for i, ob in LAMP.items(): ob.hide_render = i not in ids
        for ob in GLOW: ob.hide_render = name != 'drawn'
        bg.inputs[1].default_value = 1 / math.pi if name == 'sky' else 0; suns = bool(ids) and name[0] == 'L' and all(LV[i][0] == 0 for i in ids)
        for what, S, im, w_, h9 in TK:
            [q.select_set(False) for q in bpy.context.selected_objects]; bpy.context.view_layer.objects.active = S; S.select_set(True); cy.seed = SEED; k = SPP * (2 if what == 'air' else 1); cy.samples = k; bpy.ops.object.bake(type='DIFFUSE', pass_filter={'INDIRECT'} if suns else {'DIRECT', 'INDIRECT'}, use_clear=True, margin=0); a = np.empty(w_ * h9 * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h9, w_, 4)[..., :3] * math.pi      # (Blender keeps what a white wall would send to the eye; here it is what falls on it)
            out[name + '|' + what] = (a[::-1] if what == 'sheet' else a.reshape(-1, 3)[:K3 * 14].reshape(K3, 14, 3)).astype(np.float16)
    if GAF: np.savez_compressed(f'{D}/{GK}.gaf.npz', groups=np.array(GGR), cs=np.array([next(q['c'] for q in GJ['lamps'] if q['g'] == g) for g in GGR]), **out); print('GAFFER', os.path.basename(D), GK, dev, len(GJ['lamps']), 'lamps in', len(GGR), 'groups, ready in %.0fs, lit in %.0fs' % (t1 - t0, time.time() - t1), {k: round(float(lum(out[k + '|sheet'].astype(np.float32)[out[k + '|sheet'].max(2) > 0]).mean()) if (out.get(k + '|sheet', np.zeros(1)) > 0).any() else 0, 3) for k in LAYERS} if nC else {}, flush=True); return
    # THE SHADOWS OF THE FIRST TWO OF HIS LAMPS AND OF THE SUN, and how much room there is about a point, for the same sheet (what fine.cpp did, a room five minutes long: here two seconds): the light with the room there over the light without it
    if nC:
        pj = {q['n']: q for q in json.load(open(f'{D}/places.json'))} if os.path.exists(f'{D}/places.json') else {}; ky = pj.get(int(N), {}); four = np.full((H, W, 4), 255, np.uint8); S, im = TK[0][1], TK[0][2]; ROOM = [q for q in sc.objects if q.type == 'MESH' and q.name.split('.')[0] in ('room', 'lit')]; [setattr(q, 'hide_render', True) for q in LAMP.values()]; bg.inputs[1].default_value = 0; [q.select_set(False) for q in bpy.context.selected_objects]; bpy.context.view_layer.objects.active = S; S.select_set(True); cy.max_bounces = cy.diffuse_bounces = 0
        def shot(kind='DIFFUSE', spp=48):
            cy.samples = spp; bpy.ops.object.bake(**({'type': 'AO'} if kind == 'AO' else {'type': 'DIFFUSE', 'pass_filter': {'DIRECT'}}), use_clear=True, margin=0); a = np.empty(W * H * 4, np.float32); im.pixels.foreach_get(a); return a.reshape(H, W, 4)[::-1, :, :3].max(2)
        jobs = [(k, LV[k]) for k in range(min(2, nl))] + ([(2, None)] if ky.get('key') and ky.get('ki', 0) > .01 else [])
        for ch, l in jobs:
            d = bpy.data.lights.new('s', 'SUN' if l is None or l[0] == 0 else 'POINT'); ob = bpy.data.objects.new('s', d); sc.collection.objects.link(ob)
            if d.type == 'SUN': way = -A(ky['key']) if l is None else l[4:7]; d.angle = .044; d.energy = 1; ob.rotation_euler = Vector(Z(way).tolist()).to_track_quat('-Z', 'Y').to_euler()
            else: ob.location = Z(l[1:4]).tolist(); d.energy = 1000; d.shadow_soft_size = .075
            a = shot(); [setattr(q, 'hide_render', True) for q in ROOM]; b9 = shot(spp=8); [setattr(q, 'hide_render', False) for q in ROOM]; four[..., ch] = np.where(b9 > 1e-6, np.clip(a / np.maximum(b9, 1e-6), 0, 1), 1) * 255 + .5; bpy.data.objects.remove(ob)
        w.light_settings.distance = .7; four[..., 3] = np.clip(shot('AO', 64), 0, 1) * 255 + .5; four.tofile(f'{D}/{N}.fout')
    # which points of the grid stand inside a thing: from there the first thing seen, most ways, is seen from behind
    from mathutils.bvhtree import BVHTree; pk = P[ok & ~leaf]; tr = BVHTree.FromPolygons(pk.reshape(-1, 3).tolist(), np.arange(len(pk) * 3).reshape(-1, 3).tolist()); ins = np.zeros(K3, np.uint8)
    for i, q in enumerate(C3.tolist()):
        n_ = 0
        for d in ((1, .01, .02), (-1, .02, .01), (.01, 1, .02), (.02, -1, .01), (.01, .02, 1), (.02, .01, -1)):
            r = tr.ray_cast(q, d)
            if r[0] is not None and r[1][0] * d[0] + r[1][1] * d[1] + r[1][2] * d[2] > 0: n_ += 1
        ins[i] = n_
    np.savez_compressed(f'{D}/{N}.film.npz', ins=ins, n3=n3, c3=c3, lo=lo, **out); m_ = {k: round(float(lum(out[k + '|sheet'].astype(np.float32)[out[k + '|sheet'].max(2) > 0]).mean()) if (out.get(k + '|sheet', np.zeros(1)) > 0).any() else 0, 3) for k in LAYERS} if nC else {}
    print('FILM', N, dev, W, 'x', H, 'and', n3.tolist(), 'at %.2f m' % c3, '%d%% inside things' % (100 * (ins > 3).mean()), SPP, 'samples,', len(LAYERS), 'layers, ready in %.0fs, lit in %.0fs, all %.0fs' % (t1 - t0, time.time() - t1, time.time() - t0), m_, flush=True)
if __name__ == '__main__': main()
