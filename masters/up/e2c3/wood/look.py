"""look.py <out.jpg> [<x,y,z>tx,ty,tz,fov ...] · THE WOOD SEEN BY A TORCH, IN BLENDER (a look only; the game draws it itself): from the chapter's own axes"""
import bpy, sys, math, os
from mathutils import Vector
bpy.ops.wm.open_mainfile(filepath='/home/user/gm/wood/wood.blend'); sc = bpy.context.scene; TX = '/home/user/tx/'
def im(n, c=False): i = bpy.data.images.load(TX + n); i.colorspace_settings.name = 'sRGB' if c else 'Non-Color'; return i
def floorpaint():
    m = bpy.data.materials.new('floor'); m.use_nodes = True; t = m.node_tree; N = t.nodes; L = t.links; b = N['Principled BSDF']; uv = N.new('ShaderNodeUVMap'); vc = N.new('ShaderNodeVertexColor'); vc.layer_name = 'Color'; sep = N.new('ShaderNodeSeparateColor'); L.new(vc.outputs[0], sep.inputs[0])
    def tex(n, c, s):
        mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (s, s, s); L.new(uv.outputs[0], mp.inputs[0]); x = N.new('ShaderNodeTexImage'); x.image = im(n, c); L.new(mp.outputs[0], x.inputs[0]); return x
    def mix(a, c, kind='RGBA'):
        x = N.new('ShaderNodeMix'); x.data_type = kind; L.new(sep.outputs[0], x.inputs[0]); i = (6, 7) if kind == 'RGBA' else (2, 3); L.new(a, x.inputs[i[0]]); L.new(c, x.inputs[i[1]]); return x.outputs[2 if kind == 'RGBA' else 0]
    A, B = tex('forest_leaves_03_diff.jpg', True, 1.), tex('red_dirt_mud_01_diff.jpg', True, 1.3); L.new(mix(A.outputs[0], B.outputs[0]), b.inputs['Base Color'])
    A, B = tex('forest_leaves_03_nor_gl.jpg', False, 1.), tex('red_dirt_mud_01_nor_gl.jpg', False, 1.3); nm = N.new('ShaderNodeNormalMap'); nm.inputs[0].default_value = 1.4; L.new(mix(A.outputs[0], B.outputs[0]), nm.inputs[1]); L.new(nm.outputs[0], b.inputs['Normal'])
    A = tex('forest_leaves_03_rough.jpg', False, 1.); L.new(A.outputs[0], b.inputs['Roughness']); return m
F = bpy.data.objects['floor']; F.data.materials.append(floorpaint())
for m in bpy.data.materials:
    if m.use_nodes:
        for n in m.node_tree.nodes:
            if n.type == 'BSDF_PRINCIPLED': n.inputs['Metallic'].default_value = 0 if not n.inputs['Metallic'].is_linked else n.inputs['Metallic'].default_value
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.10, .16, .30, 1); w.node_tree.nodes['Background'].inputs[1].default_value = float(os.environ.get('NIGHT', .03))
sc.render.engine = 'CYCLES'; sc.cycles.samples = int(os.environ.get('SPP', 20)); sc.cycles.use_denoising = True; sc.render.resolution_x = 390; sc.render.resolution_y = 676; sc.view_settings.view_transform = 'AgX'; sc.view_settings.exposure = float(os.environ.get('EXP', 0))
to = lambda x, y, z: Vector((x, -z, y)); shots = sys.argv[2:] or ['0,1.55,0,-1.2,1.7,-6.5,62']; T = []
for k, s in enumerate(shots):
    x, y, z, a, b, c, fov = map(float, s.split(',')); cam = bpy.data.cameras.new('c'); cam.sensor_fit = 'VERTICAL'; cam.angle = math.radians(fov); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); co.location = to(x, y, z); d = to(a, b, c) - co.location; co.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); sc.camera = co
    l = bpy.data.lights.new('t', 'SPOT'); l.energy = float(os.environ.get('TORCH', 260)); l.spot_size = .8; l.spot_blend = .6; l.shadow_soft_size = .02; l.color = (1, .945, .84); lo = bpy.data.objects.new('t', l); sc.collection.objects.link(lo); lo.location = co.matrix_world @ Vector((0, 0, 0)); bpy.context.view_layer.update(); lo.location = co.matrix_world @ Vector((.26, -.30, -.45)); lo.rotation_euler = (to(a, b, c) - lo.location).to_track_quat('-Z', 'Y').to_euler()
    f = '/tmp/woodlook_%d.png' % k; sc.render.filepath = f; bpy.ops.render.render(write_still=True); T.append(f); bpy.data.objects.remove(lo)
print('LOOKS', ' '.join(T))
