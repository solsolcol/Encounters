"""v30.0 (E5C2 THINGS) · the café's made things together in one simple lit set, for a photograph of how they sit beside
one another (not the chapter's layout: WORLD places them): the counter with the till on it, the owner's shelf and the
menu on the wall behind, the clock, a table with two cups of kopi on their saucers, the glass and the napkin, the bench
along the side wall, the sign on the door's line, the hook. Reads the *-raw.glb files (Blender's own metres), writes one
GLB for tools/shootmodel.mjs.   $BPY scene.py <dir> <out.glb>"""
import bpy, sys, os, math
D, OUT = sys.argv[-2], sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
def put(name, loc, rot=0.0):
    p = os.path.join(D, name + '-raw.glb')
    if not os.path.exists(p): print('MISSING', name); return
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=p)
    for o in set(bpy.data.objects) - before:
        if o.parent is None: o.location = (o.location.x + loc[0], o.location.y + loc[1], o.location.z + loc[2]); o.rotation_euler.z += rot
# Blender: z up, the things' fronts toward -Y; the room's back wall at y = +1.2, the side wall at x = -2.2
put('counter', (0.4, 0.55, 0.0))
put('till', (0.9, 0.62, 1.05), math.pi)          # its screen toward the staff (+Y)
put('shelf', (1.05, 1.18, 1.05))
put('menu', (-0.35, 1.19, 1.45))
put('clock', (-1.2, 1.19, 1.85))
put('table', (-0.6, -0.9, 0.0))
put('saucer', (-0.75, -0.95, 0.75)); put('kopi', (-0.75, -0.95, 0.758))
put('saucer', (-0.42, -0.80, 0.75), math.pi * 0.8); put('kopi', (-0.42, -0.80, 0.758), math.pi * 0.8)
put('glass', (-0.55, -1.12, 0.75)); put('napkin', (-0.82, -0.72, 0.75))
put('bench', (-1.92, -0.6, 0.0), -math.pi / 2)
put('hook', (-2.18, 0.6, 1.55), -math.pi / 2)
put('sign', (1.9, -1.6, 1.8))
# a floor and two walls, plain, so the light has something to fall on
for (sx, sy, sz, at) in ((6, 5, 0.02, (0, 0, -0.01)), (6, 0.02, 3, (0, 1.21, 1.5)), (0.02, 5, 3, (-2.21, 0, 1.5))):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at); o = bpy.context.active_object; o.scale = (sx, sy, sz)
    m = bpy.data.materials.new('room'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.32, 0.31, 0.29, 1)
    o.data.materials.append(m)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_image_format='JPEG', export_yup=True)
print('SCENE', OUT)
