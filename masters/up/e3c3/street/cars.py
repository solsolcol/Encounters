"""cars.py · WHAT DRIVES ON OUR ROADS (Chad's R332, R333): ordinary cars out of a free pack, a small van, and the Crown that was Singapore's taxi, in the yellow, with its roof sign: each alone, in metres, its nose to -x, its wheels on the ground. Makers and licences: assets/credits.json"""
import sys, os, math; sys.path.insert(0, '/home/user/Encounters/tools/stage'); import kit; from kit import *; import re; O = '/home/user/obja/glb/'; OUT = '/home/user/gm/cars/'
PACK = dict(sedan=('Sedan', 4.55), hatch=('Hatchback', 4.05), mpv=('minivan', 4.60), compact=('Compact', 3.75), suv=('SUV', 4.65), wagon=('Wagon', 4.60))
def pts(M): return np.concatenate([A([o.matrix_world @ v.co for v in o.data.vertices]) for o in M])
def stand1(M, L, turn=0.0):
    """long way along x, nose to -x, foot on the ground"""
    P = pts(M); c = P[:, :2].mean(0); u, s, v = np.linalg.svd(P[:, :2] - c, full_matrices=False); a = math.atan2(v[0][1], v[0][0]); R = Matrix.Rotation(-a + turn, 4, 'Z'); W = R @ Matrix.Translation((-c[0], -c[1], 0)); [setattr(o, 'matrix_world', W @ o.matrix_world) for o in M]; bpy.context.view_layer.update(); P = pts(M); k = L / np.ptp(P[:, 0]); lo, hi = P.min(0), P.max(0); W = Matrix.Scale(k, 4) @ Matrix.Translation((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, -lo[2])); [setattr(o, 'matrix_world', W @ o.matrix_world) for o in M]; bpy.context.view_layer.update()
def nose(M, out):
    """the way its nose points before it is turned: outward from the pack's middle"""
    c = pts(M)[:, :2].mean(0); return c / np.linalg.norm(c) * out
def save(M, name):
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in M]; bpy.ops.export_scene.gltf(filepath=OUT + name + '.glb', export_format='GLB', use_selection=True, export_animations=False)
def alone(M):
    for o in M: w = o.matrix_world.copy(); o.parent = None; o.matrix_world = w
    bpy.context.view_layer.update(); return M
def paint(M, to, sat=.22):
    """its paint turned to another colour: every point of its sheet that is coloured, by its own light and shade"""
    for m in {q for o in M for q in o.data.materials if q and re.search('body', q.name, re.I)}:
        for nd in m.node_tree.nodes:
            if nd.type != 'TEX_IMAGE' or nd.image is None or nd.image.colorspace_settings.name != 'sRGB': continue
            im = nd.image; w, h = im.size; a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(-1, 4); mx, mn = a[:, :3].max(1), a[:, :3].min(1); k = np.clip(((mx - mn) / np.maximum(mx, .02) - sat) / .15, 0, 1)[:, None]; lum = mx / max(.05, np.percentile(mx[k[:, 0] > .5], 60) if (k > .5).any() else 1); a[:, :3] = a[:, :3] * (1 - k) + np.clip(lum[:, None] * A(to), 0, 1) * k; n = bpy.data.images.new(im.name + '-p', w, h); n.pixels.foreach_set(a.ravel()); n.pack(); nd.image = n
def flat(m, col, rough=.3): B = m.node_tree.nodes['Principled BSDF']; [m.node_tree.links.remove(l) for l in list(B.inputs['Base Color'].links)]; B.inputs['Base Color'].default_value = (*col, 1); B.inputs['Roughness'].default_value = rough
def plate(m, words):
    """a Singapore number plate: white on black"""
    from PIL import Image, ImageDraw, ImageFont; im = Image.new('RGB', (512, 256), (10, 10, 11)); d = ImageDraw.Draw(im); a, b = words.rsplit(' ', 2)[0], ' '.join(words.rsplit(' ', 2)[1:]); f = ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', 112); [d.text((256, y), t, font=f, fill=(238, 238, 234), anchor='mm') for t, y in ((a, 74), (b, 184))]; im.save('/tmp/plate.png')
    for nd in m.node_tree.nodes:
        if nd.type == 'TEX_IMAGE': nd.image = bpy.data.images.load('/tmp/plate.png', check_existing=False); nd.image.pack()
def bring(f): fresh(); bpy.ops.import_scene.gltf(filepath=O + f + '.glb'); bpy.context.view_layer.update()
COL = dict(sedan=(.70, .71, .73), hatch=(.90, .90, .89), compact=(.62, .10, .09), wagon=(.26, .31, .42)); WHAT = sys.argv[1:] or [*PACK, 'taxi', 'van', 'dd']
for n in WHAT:
    if n in PACK:
        key, L = PACK[n]; bring('20f9af9b'); b = [o for o in bpy.data.objects if o.name.lower().startswith(key.lower() + ' body')][0]; M = [q for q in b.children_recursive if q.type == 'MESH']; c = pts(M)[:, :2].mean(0)
        for o in bpy.data.objects:
            if o.type == 'MESH' and o not in M: P = pts([o]); (M.append(o) if np.hypot(*(P.mean(0)[:2] - c)) < 2.6 and np.ptp(P[:, 2]) < 1.0 and P[:, 2].min() < .3 and np.ptp(P[:, 0]) < 1.2 else None)
        M = alone(M); (paint(M, COL[n]) if n in COL else None); stand1(M, L)
    elif n == 'taxi':
        bring('6e357d85'); M = alone([o for o in bpy.data.objects if o.type == 'MESH']); stand1(M, 4.70, math.pi); [flat(bpy.data.materials[k], c, r) for k, c, r in (('Paint', (.92, .50, .0), .22), ('Wheel', (.40, .41, .43), .4), ('TaillightsOuter', (.42, .012, .012), .15))]; plate(bpy.data.materials['LicensePlate'], 'SHA 2741 K')
        for o in [o for o in M if any(m and m.name == 'Toyota_Logo' for m in o.data.materials)]: M.remove(o); bpy.data.objects.remove(o)
        S = Set(dict(white=dict(col=(.9, .9, .86), rough=.4), dark=dict(col=(.02, .02, .02), rough=.5), red=dict(col=(.6, .02, .02), rough=.5)), cut=9); top = pts(M)[:, 2].max()
        S.box('white', -.08, .10, top - .01, top + .17, -.36, .36, 'fbulr', b=.03); S.text('red', 'TAXI', '/home/user/gm/fonts/Jost.ttf', .15, (-.082, top + .03, 0), eu=(0, 0, 1), depth=.006, width=.40); S.text('red', 'TAXI', '/home/user/gm/fonts/Jost.ttf', .15, (.102, top + .03, 0), eu=(0, 0, -1), depth=.006, width=.40); S.uv1 = [None] * len(S.C); M.append(S.mesh('sign', lambda c: True))
    elif n == 'van': bring('70f8556e'); M = alone([o for o in bpy.data.objects if o.type == 'MESH']); stand1(M, 3.6, math.pi)
    elif n == 'dd':
        bring('cc159e95'); M = alone([o for o in bpy.data.objects if o.type == 'MESH']); stand1(M, 12.0, math.pi); k = Matrix.Diagonal((1, .80, 4.4 / np.ptp(pts(M)[:, 2]), 1)); [setattr(o, 'matrix_world', k @ o.matrix_world) for o in M]; bpy.context.view_layer.update()
        for im in list(bpy.data.images):                                                          # (its red is our green)
            w, h = im.size
            if not w: continue
            a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(-1, 4); r = (a[:, 0] > .45) & (a[:, 1] < .35) & (a[:, 2] < .35); a[r, :3] = (.42, .72, .25); im.pixels.foreach_set(a.ravel()); im.update(); im.pack()
    save(M, n); print('CAR', n, np.round(np.ptp(pts(M), 0), 2), sum(len(p.vertices) - 2 for o in M for p in o.data.polygons), 'triangles')
fresh()
for i, n in enumerate(WHAT):
    old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=OUT + n + '.glb'); [setattr(o, 'location', o.location + Vector(((i % 3) * 5.6 - 6, -(i // 3) * 3.4 + 3, 0))) for o in bpy.data.objects if o not in old and o.parent is None]
day((-6, 10, 9), 4, k=.9); look('/home/user/gm/look/cars.jpg', (-13, 6, 11), (-1.5, .5, 0), w=1100, h=560, fov=40, n=14)
