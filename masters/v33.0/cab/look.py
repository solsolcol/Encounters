# v33.0 · the cabin looked at in Blender: look.py <cab .blend> <out prefix> <views a,b,..> [px w] [px h] : a plain soft light, its own paints
import bpy, sys, math, mathutils, time
f, out, V = sys.argv[1:4]; W = int(sys.argv[4]) if len(sys.argv) > 4 else 960; H = int(sys.argv[5]) if len(sys.argv) > 5 else 600
bpy.ops.wm.open_mainfile(filepath=f); sc = bpy.context.scene; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.75, 0.82, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 1.1
l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'POINT')); sc.collection.objects.link(l); l.data.energy = 7; l.data.shadow_soft_size = 0.2; l.location = (0, -0.1, 1.33)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.render.resolution_x = W; sc.render.resolution_y = H; sc.view_settings.view_transform = 'Standard'
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.clip_start = 0.02
# the car faces +y here (its glTF frame: -z), the driver at +x
VIEWS = {'eye': ((0.38, -0.92, 1.27), (-0.12, 0.6, 1.02), 66), 'her': ((0.36, -0.86, 1.26), (-0.42, -0.62, 1.12), 58), 'mid': ((0.0, -1.0, 1.25), (0.0, 1.0, 1.0), 70), 'dash': ((-0.05, 0.05, 1.22), (0.0, 0.95, 0.9), 60),
         'back': ((0.0, 0.62, 1.22), (0.0, -1.1, 1.0), 66), 'left': ((-0.95, -0.6, 1.2), (0.5, -0.6, 1.1), 60), 'roof': ((0.3, -1.0, 1.15), (-0.2, 0.4, 1.5), 66)}
for v in V.split(','):
    p, t, fv = VIEWS[v]; cam.location = p; cam.rotation_euler = (mathutils.Vector(t) - mathutils.Vector(p)).to_track_quat('-Z', 'Y').to_euler(); cam.data.lens_unit = 'FOV'; cam.data.angle = math.radians(fv); sc.render.filepath = out + v + '.png'; q = time.time(); bpy.ops.render.render(write_still=True); print(v, round(time.time() - q, 1), 's', flush=True)
