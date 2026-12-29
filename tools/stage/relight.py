"""relight.py <picture without its ending> <recipe json>: ONE OF HIS ROOMS AS IT STANDS (room.mjs carried it over), LIT BY THE LAMPS AND WINDOWS THAT ARE REALLY IN IT, its light followed ray by ray: what the engine's `film light` would make of the room with not one thing of it changed. <picture>-relit-blender.jpg
     recipe: {"sky": [r, g, b], "sun": [x, y, z, strength, r, g, b], "glow": {"<part of a paint's name>": strength}, "points": strength of the chapter's own lamps, "ev": exposure, "hide": ["<part of a paint's name>"]}"""
import sys, os, json, math, re, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from kit import *; import bpy; from mathutils import Vector
B = lambda p: Vector((p[0], -p[2], p[1])); base = sys.argv[1]; Q = json.loads(sys.argv[2]); fresh(); J = json.load(open(base + '.json')); bpy.ops.import_scene.gltf(filepath=base + '.glb'); sc = bpy.context.scene
for m in bpy.data.materials:
    if not m.use_nodes: continue
    for k, v in Q.get('glow', {}).items():
        if re.search(k, m.name):
            for n in m.node_tree.nodes:
                if n.type == 'EMISSION': n.inputs[1].default_value = v
                if n.type == 'BSDF_PRINCIPLED': n.inputs['Emission Strength'].default_value = v
for o in list(bpy.data.objects):
    if o.type == 'MESH' and (max(o.dimensions) > 250 or any(re.search(k, x.name) for k in Q.get('hide', []) for x in o.data.materials if x)): bpy.data.objects.remove(o)
for L in J['lights']:
    if L['type'] not in ('PointLight', 'SpotLight') or L['k'] <= 0 or not Q.get('points'): continue
    d = bpy.data.lights.new('l', 'POINT' if L['type'] == 'PointLight' else 'SPOT'); d.color = [min(1, max(0, v)) for v in L['color']]; d.energy = 4 * math.pi * L['k'] * Q['points']; d.shadow_soft_size = Q.get('soft', .14); o = bpy.data.objects.new('l', d); sc.collection.objects.link(o); o.location = B(L['at'])
    if L['type'] == 'SpotLight': d.spot_size = 2 * (L['angle'] or .5); d.spot_blend = 1; o.rotation_euler = (B(L['to']) - B(L['at'])).to_track_quat('-Z', 'Y').to_euler()
if Q.get('sun'): s = Q['sun']; d = bpy.data.lights.new('sun', 'SUN'); d.energy = s[3]; d.color = s[4:7]; d.angle = .02; o = bpy.data.objects.new('sun', d); sc.collection.objects.link(o); o.rotation_euler = (-B(s[:3])).to_track_quat('-Z', 'Y').to_euler()
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (*Q.get('sky', [.01, .012, .02]), 1); bg.inputs[1].default_value = 1.0
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); W, H = J['size']; k = min(1, 900 / max(W, H)); look(base + '-relit-blender.jpg', (0, 0, 0), (0, 0, -1), w=int(W * k), h=int(H * k), fov=J['fov'], n=int(os.environ.get('N', 40)), exposure=Q.get('ev', 0), m=J['m'])
