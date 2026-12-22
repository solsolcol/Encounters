# v33.0 (R69) · THE TAXI'S CABIN, step 3: THE LIGHT. cab3.py <dir of cab2> <which: comma list of lamps> [samples]
#   Each lamp by itself, its light and all its bounces off the cabin's own paints, read at every point of the cabin and on small white
#   balls where the people sit (their light, six ways: what a person there is lit by). Each lamp's numbers to <dir>/L-<lamp>.npz.
import bpy, sys, os, math, time, mathutils, numpy as np
d, which = sys.argv[1:3]; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 96; T0 = time.time(); say = lambda *a: print(f'{time.time()-T0:.0f}s', *a, flush=True)
bpy.ops.wm.open_mainfile(filepath=d + '/cab2.blend'); D = bpy.data; sc = bpy.context.scene
for o in list(D.objects):
    if o.type != 'MESH' or o.name not in ('cab', 'garland'): D.objects.remove(o, do_unlink=True)
m = D.materials.new('all'); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = 0.8; b.inputs['Specular IOR Level'].default_value = 0.0; q = n.nodes.new('ShaderNodeTexImage'); q.image = D.images.load(d + '/base.png'); q.image.alpha_mode = 'CHANNEL_PACKED'; n.links.new(q.outputs[0], b.inputs['Base Color'])
objs = [D.objects['cab'], D.objects['garland']]
for o in objs: o.data.materials.clear(); o.data.materials.append(m)
white = D.materials.new('w'); white.use_nodes = True; white.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.5, 0.5, 0.5, 1); white.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0
# (where people are: each a head and a lap; x right, y ahead, z up)
PEOPLE = {'her': ((-0.39, -0.90, 1.20), (-0.39, -0.62, 0.86)), 'him': ((0.39, -0.90, 1.24), (0.39, -0.62, 0.88)), 'drv': ((0.40, 0.04, 1.24), (0.40, 0.24, 0.90))}
for nm, ps in PEOPLE.items():
    for i, p in enumerate(ps): bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=0.055, location=p); o = bpy.context.active_object; o.name = f'P{nm}{i}'; o.data.materials.append(white); o.data.shade_smooth(); objs.append(o)
def panel(c, face, w, h, e):                                           # a glowing panel, `face` the way it shines
    l = D.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size = w; l.size_y = h; l.energy = e * w * h * math.pi; o = D.objects.new('l', l); sc.collection.objects.link(o); o.location = c; o.rotation_euler = mathutils.Vector(face).to_track_quat('-Z', 'Y').to_euler(); return o
LAMPS = {'left': lambda: panel((-2.7, 0, 1.75), (1, 0, 0), 11, 3.1, 1.0), 'right': lambda: panel((4.4, 0, 2.1), (-1, 0, 0), 14, 3.8, 1.0), 'front': lambda: panel((0, 7.0, 2.0), (0, -1, 0), 9, 3.6, 1.0), 'back': lambda: panel((0, -6.5, 1.35), (0, 1, 0), 6, 2.1, 1.0),
         'top': lambda: panel((0, 0, 5.2), (0, 0, -1), 13, 16, 1.0), 'dash': lambda: [panel((-0.018, 0.715, 0.925), (0, -1, 0.12), 0.16, 0.20, 16.0), panel((0.40, 0.70, 1.00), (0, -1, 0.25), 0.22, 0.07, 9.0)], 'meter': lambda: panel((-0.215, 0.822, 1.118), (0.16, -1, 0.24), 0.15, 0.052, 40.0), 'phone': lambda: panel((-0.37, -0.545, 0.90), (0.0, -0.62, 0.78), 0.068, 0.14, 30.0)}
sc.render.engine = 'CYCLES'; sc.cycles.samples = SPP; sc.cycles.max_bounces = 6; sc.cycles.diffuse_bounces = 5; sc.cycles.use_denoising = False; sc.cycles.sample_clamp_indirect = 6; sc.world = D.worlds.new('k'); sc.render.bake.target = 'VERTEX_COLORS'; sc.render.bake.use_pass_color = False; sc.render.bake.use_pass_direct = True; sc.render.bake.use_pass_indirect = True
for o in objs: a = o.data.color_attributes.new('L', 'FLOAT_COLOR', 'POINT'); o.data.color_attributes.active_color = a
for w in which.split(','):
    L = LAMPS[w](); L = L if isinstance(L, list) else [L]; res = {}
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.bake(type='DIFFUSE')
    for o in objs: a = np.empty(len(o.data.vertices) * 4, np.float32); o.data.color_attributes['L'].data.foreach_get('color', a); res[o.name] = a.reshape(-1, 4)[:, :3].mean(1); res[o.name + '_n'] = np.array([v.normal[:] for v in o.data.vertices], np.float32) if o.name[0] == 'P' else 0
    np.savez(f'{d}/L-{w}.npz', **res); c = res['cab']; say(w, 'cabin: mean', c.mean().round(4), 'p50', np.percentile(c, 50).round(4), 'p99', np.percentile(c, 99).round(4), 'most', c.max().round(3), '| her head', res['Pher0'].mean().round(4), 'his', res['Phim0'].mean().round(4))
    for l in L: D.objects.remove(l, do_unlink=True)
