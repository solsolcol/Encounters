import bpy, sys, math, mathutils
src, out, view, size = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
mode = sys.argv[5] if len(sys.argv) > 5 else 'flat'
scale = float(sys.argv[6]) if len(sys.argv) > 6 else 0.26
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
sc = bpy.context.scene
arm = next(o for o in sc.objects if o.type == 'ARMATURE'); me = next(o for o in sc.objects if o.type == 'MESH' and len(o.data.vertices) > 1000)
arm.data.pose_position = 'REST'
for a in list(bpy.data.actions): pass
bpy.context.view_layer.update()
hb = arm.data.bones.get('Head'); hp = arm.matrix_world @ hb.head_local; he = arm.matrix_world @ (arm.data.bones.get('head_end') or hb).head_local
hf = arm.matrix_world @ (arm.data.bones.get('headfront') or hb).head_local
print('head', hp, 'end', he, 'front', hf)
c = (hp + he) / 2
dirs = {'front': (0, -1, 0), 'left': (1, 0, 0), 'right': (-1, 0, 0), 'q1': (0.7, -0.7, 0), 'q2': (-0.7, -0.7, 0)}
d = mathutils.Vector(dirs[view]).normalized()
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = 'ORTHO'; cam.data.ortho_scale = scale
cam.location = c + d * 2.0; cam.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.render.resolution_x = size; sc.render.resolution_y = size
sc.view_settings.view_transform = 'Standard'
for m in bpy.data.materials:
    if not m.node_tree: continue
    nt = m.node_tree; tex = next((n for n in nt.nodes if n.type == 'TEX_IMAGE'), None); outn = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
    if mode == 'flat' and tex:
        em = nt.nodes.new('ShaderNodeEmission'); nt.links.new(tex.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], outn.inputs['Surface'])
sc.cycles.samples = 4 if mode == 'flat' else 24
if mode != 'flat':
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.5, 0.52, 0.56, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.6
    l = bpy.data.objects.new('k', bpy.data.lights.new('k', 'AREA')); sc.collection.objects.link(l); l.data.energy = 12; l.data.size = 0.6; l.location = c + mathutils.Vector((0.7, -1.0, 0.7)); l.rotation_euler = (c - l.location).to_track_quat('-Z', 'Y').to_euler()
else:
    sc.world = bpy.data.worlds.new('w')
sc.render.filepath = out; sc.render.image_settings.file_format = 'PNG'; bpy.ops.render.render(write_still=True)
print('cam', tuple(cam.location), 'centre', tuple(c))
