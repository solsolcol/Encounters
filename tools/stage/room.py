"""room.py <picture without its ending> ... : ONE OF HIS SHOTS TAKEN AGAIN IN BLENDER, the very room the game drew (room.mjs carried it over: its shapes, its paint, its lamps, his lens), its light followed ray by ray. <picture>-blender.jpg. Beside the game's own it says what light alone would bring, and what only better things in the room would (Chad's R339).
     N=64 [EV=0.0] [AMB=1.0: how much of the light that in the game comes through every wall] /home/user/bpyenv/bin/python tools/stage/room.py /tmp/room/ch4-opening-phone-16-1"""
import sys, os, json, math, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from kit import *; import bpy; from mathutils import Matrix, Vector
C4 = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))); B = lambda p: Vector((p[0], -p[2], p[1]))
for base in sys.argv[1:]:
    fresh(); J = json.load(open(base + '.json')); bpy.ops.import_scene.gltf(filepath=base + '.glb'); sc = bpy.context.scene; amb = float(os.environ.get('AMB', 1.0)); sky = None; n = 0
    for L in J['lights']:
        k = L['k']; c = L['color']
        if k <= 0: continue
        if L['type'] in ('HemisphereLight', 'AmbientLight'):
            q = (np.array(c) * .5 + np.array(L['ground'] or c) * .5) * k / math.pi; sky = q if sky is None else sky + q; continue
        kind = dict(PointLight='POINT', SpotLight='SPOT', DirectionalLight='SUN', RectAreaLight='AREA').get(L['type'])
        if not kind: continue
        d = bpy.data.lights.new('l', kind); d.color = [min(1, max(0, v)) for v in c]; m = max(c); d.energy = k if kind == 'SUN' else 4 * math.pi * k if kind != 'AREA' else k * (L['w'] or 1) * (L['h'] or 1) * math.pi
        if kind in ('POINT', 'SPOT'): d.shadow_soft_size = .05
        if kind == 'SUN': d.angle = math.radians(.8)
        if kind == 'SPOT': d.spot_size = 2 * (L['angle'] or .5); d.spot_blend = L['soft'] or .2
        if kind == 'AREA': d.shape = 'RECTANGLE'; d.size, d.size_y = L['w'] or 1, L['h'] or 1
        o = bpy.data.objects.new('l', d); sc.collection.objects.link(o); o.location = B(L['at']); n += 1
        if L['to']: v = B(L['to']) - B(L['at']); o.rotation_euler = (v if v.length > 1e-6 else Vector((0, 0, -1))).to_track_quat('-Z', 'Y').to_euler()
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; q = (sky if sky is not None else np.array([.02, .02, .025])) * amb; bg.inputs[0].default_value = (*[float(v) for v in q], 1); bg.inputs[1].default_value = 1.0
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; W, H = J['size']; k = min(1, 900 / max(W, H)); cam.data.clip_start = .02
    look(base + '-blender.jpg', (0, 0, 0), (0, 0, -1), w=int(W * k), h=int(H * k), fov=J['fov'], n=int(os.environ.get('N', 48)), exposure=float(os.environ.get('EV', 0)), m=J['m']); print('lamps', n, 'the light through walls', q.round(3))
