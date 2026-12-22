# v33.0 (R69) · THE TAXI'S CABIN, step 2: cab2.py <cab1.blend> <out dir>
#   the maker's tags off, the roof closed (the glass roof's blind drawn), its screen a road map, a taxi meter, a flower garland on the mirror,
#   the registration plates on the back doors; every paint on one sheet; long edges cut to 7 cm; THE LIGHT BAKED at every point, a lamp at a time:
#   left, right, front, back, top (what shines in through the windows from each side), dash, meter, phone. Out: cab.npz, base.png, nr.png, probes.
import bpy, bmesh, sys, os, math, time, json, mathutils, numpy as np
from mathutils import Vector as V3
from mathutils.bvhtree import BVHTree
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src, out = sys.argv[1:3]; SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 96; os.makedirs(out, exist_ok=True); T0 = time.time(); say = lambda *a: print(f'{time.time()-T0:.0f}s', *a, flush=True)
bpy.ops.wm.open_mainfile(filepath=src); D = bpy.data; sc = bpy.context.scene
def img(m, k):
    b = m.node_tree.nodes.get('Principled BSDF'); l = b.inputs[k].links
    if not l: return None
    n = l[0].from_node
    while n.type != 'TEX_IMAGE':
        q = [i for i in n.inputs if i.links]
        if not q: return None
        n = q[0].links[0].from_node
    return n.image
def arr(im): a = np.empty(im.size[0] * im.size[1] * im.channels, np.float32); im.pixels.foreach_get(a); return a.reshape(im.size[1], im.size[0], -1)[::-1]      # (top row first, as a picture; its own numbers, no colour change)
# ---------------------------------------------------------------- 1 · the sheet: every material's place on it
FONT = lambda s, b=True: ImageFont.truetype(next(p for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf') if os.path.exists(p)), s)
W, H = 4096, 2048; base = np.zeros((H, W, 4), np.float32); nr = np.zeros((H, W, 3), np.float32); nr[..., 0:2] = 0.5; nr[..., 2] = 0.6
SLOT = {'Front_Seat': (0, 0, 1024), 'DoorPanelRear': (1024, 0, 1024), 'Shell': (2048, 0, 1024), 'Rear_Seats': (3072, 0, 1024), 'Dashboard': (0, 1024, 1024), 'DoorPanelFront': (1024, 1024, 1024), 'CenterConsole': (2048, 1024, 512), 'Steeringwheel': (2560, 1024, 512)}
def lin(a): return np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
for n, (x, y, s) in SLOT.items():
    m = D.materials[n]; q = {k: arr(img(m, k)) for k in ('Base Color', 'Roughness', 'Normal')}
    if s != 1024: q = {k: v[::2, ::2] * 0.25 + v[1::2, ::2] * 0.25 + v[::2, 1::2] * 0.25 + v[1::2, 1::2] * 0.25 for k, v in q.items()}
    base[y:y + s, x:x + s, :3] = q['Base Color'][..., :3]; base[y:y + s, x:x + s, 3] = q['Roughness'][..., 2]; nr[y:y + s, x:x + s, 0] = q['Normal'][..., 0]; nr[y:y + s, x:x + s, 1] = q['Normal'][..., 1]; nr[y:y + s, x:x + s, 2] = q['Roughness'][..., 1]
# the plain paints: a small square each
SW = {}; sx, sy = 2048, 1536
def swatch(n, rgb, rough, metal=0.0):
    global sx
    base[sy:sy + 32, sx:sx + 32, :3] = rgb; base[sy:sy + 32, sx:sx + 32, 3] = metal; nr[sy:sy + 32, sx:sx + 32, 2] = rough; SW[n] = (sx + 16, sy + 16); sx += 32
for m in ('Black_Glossy', 'Metal_Black_Rough', 'null', 'Plastic', 'rubber', 'crystal', 'Glass'): swatch(m, (0.045, 0.045, 0.05), {'Black_Glossy': 0.12, 'crystal': 0.1, 'Glass': 0.1}.get(m, 0.7))
swatch('Chrome', (0.86, 0.87, 0.9), 0.16, 1.0); swatch('Car_Paint', (0.80, 0.27, 0.42), 0.35); swatch('White', (0.93, 0.91, 0.86), 0.7); swatch('Bud', (0.95, 0.94, 0.87), 0.55); swatch('Leaf', (0.10, 0.22, 0.08), 0.6); swatch('Rose', (0.62, 0.03, 0.05), 0.55); swatch('Thread', (0.75, 0.10, 0.10), 0.8); swatch('Case', (0.05, 0.05, 0.055), 0.45)
# pictures: the road map on its screen, the meter's face, the plates
def paste(im, x, y, rough=0.5): a = np.asarray(im.convert('RGB'), np.float32) / 255; base[y:y + a.shape[0], x:x + a.shape[1], :3] = a; base[y:y + a.shape[0], x:x + a.shape[1], 3] = 0; nr[y:y + a.shape[0], x:x + a.shape[1], 2] = rough
im = Image.new('RGB', (512, 640), (18, 24, 32)); g = ImageDraw.Draw(im); rs = np.random.RandomState(11)
for i in range(26): a = rs.uniform(0, 640); g.line([(0, a), (512, a + rs.uniform(-160, 160))], fill=(38, 48, 60), width=int(rs.uniform(5, 13)))
for i in range(22): a = rs.uniform(0, 512); g.line([(a, 0), (a + rs.uniform(-120, 120), 640)], fill=(38, 48, 60), width=int(rs.uniform(5, 13)))
g.line([(60, 0), (150, 250), (330, 420), (420, 640)], fill=(58, 70, 86), width=26); g.line([(256, 700), (256, 430), (322, 330), (322, 120), (250, 60)], fill=(66, 142, 255), width=20, joint='curve'); g.polygon([(256, 452), (226, 520), (256, 500), (286, 520)], fill=(235, 242, 255)); g.rounded_rectangle([14, 14, 498, 104], 16, fill=(24, 92, 66)); g.polygon([(60, 34), (40, 62), (54, 62), (54, 88), (68, 88), (68, 62), (82, 62)], fill=(255, 255, 255)); g.text((108, 34), '350 m', font=FONT(44), fill=(255, 255, 255)); g.rounded_rectangle([14, 556, 498, 626], 14, fill=(28, 34, 44)); g.text((34, 570), '23:41', font=FONT(38), fill=(120, 220, 150)); g.text((250, 572), '1.2 km', font=FONT(34), fill=(220, 226, 236)); paste(im, 3072, 1024, 0.12)
SEG = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgcde', '7': 'abc', '8': 'abcdefg', '9': 'abfgcd', ' ': '', '-': 'g'}
def seg(g, x, y, w, h, ch, on, off):
    t = h * 0.13; m = h / 2; P = {'a': [(x + t * .7, y), (x + w - t * .7, y), (x + w - t * 1.5, y + t), (x + t * 1.5, y + t)], 'd': [(x + t * 1.5, y + h - t), (x + w - t * 1.5, y + h - t), (x + w - t * .7, y + h), (x + t * .7, y + h)], 'g': [(x + t * 1.3, y + m - t / 2), (x + w - t * 1.3, y + m - t / 2), (x + w - t * 1.3, y + m + t / 2), (x + t * 1.3, y + m + t / 2)],
        'f': [(x, y + t * .7), (x + t, y + t * 1.5), (x + t, y + m - t * .5), (x, y + m - t * .1)], 'b': [(x + w, y + t * .7), (x + w - t, y + t * 1.5), (x + w - t, y + m - t * .5), (x + w, y + m - t * .1)], 'e': [(x, y + m + t * .1), (x + t, y + m + t * .5), (x + t, y + h - t * 1.5), (x, y + h - t * .7)], 'c': [(x + w, y + m + t * .1), (x + w - t, y + m + t * .5), (x + w - t, y + h - t * 1.5), (x + w, y + h - t * .7)]}
    for k, p in P.items(): g.polygon(p, fill=on if k in SEG[ch] else off)
im = Image.new('RGB', (768, 288), (22, 4, 5)); g = ImageDraw.Draw(im)
for i, ch in enumerate(' 143'): seg(g, 40 + i * 98, 46, 74, 150, ch, (255, 46, 30), (46, 8, 8))
for i, ch in enumerate('124'): seg(g, 490 + i * 84 , 46, 60, 96, ch, (255, 46, 30), (46, 8, 8))
g.ellipse([636, 130, 648, 142], fill=(255, 46, 30)); g.text((44, 222), 'TAXI  METER', font=FONT(34), fill=(150, 40, 34)); g.text((500, 170), 'km', font=FONT(36), fill=(190, 44, 34)); paste(im, 3072, 1700, 0.15)
im = Image.new('RGB', (512, 256), (238, 190, 24)); g = ImageDraw.Draw(im); g.rounded_rectangle([10, 10, 501, 245], 18, outline=(24, 22, 20), width=8); g.text((256, 92), '1-4827', font=FONT(118), fill=(20, 18, 16), anchor='mm'); g.text((256, 200), 'TAXI  -  BANGKOK', font=FONT(38), fill=(20, 18, 16), anchor='mm'); paste(im, 3584, 1024, 0.45)
UVP = {'screen': (3072, 1024, 512, 640), 'meter': (3072, 1700, 768, 288), 'plate': (3584, 1024, 512, 256)}
# ---------------------------------------------------------------- 2 · the parts: off with the tags, everything's paint moved to the sheet
def uvto(o, fn):
    ul = o.data.uv_layers.active or o.data.uv_layers.new(name='uv'); a = np.empty(len(ul.data) * 2, np.float32); ul.data.foreach_get('uv', a); a = a.reshape(-1, 2); a = fn(a).astype(np.float32); ul.data.foreach_set('uv', a.ravel())
parts = [o for o in D.objects if o.type == 'MESH' and len(o.data.polygons)]
for o in parts:
    m = o.data.materials[0].name
    if 'Front Seat' in o.name:                                         # (the little flags sewn into the front seats' sides)
        im = arr(img(o.data.materials[0], 'Base Color')); ul = o.data.uv_layers.active.data; bad = set()
        for p in o.data.polygons:
            q = np.mean([ul[l].uv for l in p.loop_indices], 0); c = im[int((1 - q[1] % 1) * 1023), int((q[0] % 1) * 1023)][:3]
            if c.max() - c.min() > 0.28 and p.center.z > 0.62: bad.add(p.index)
        if bad:
            C = np.mean([o.data.polygons[i].center[:] for i in bad], 0); bad |= {p.index for p in o.data.polygons if np.linalg.norm(np.array(p.center) - C) < 0.016}; bm = bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.faces[i] for i in bad], context='FACES'); bm.to_mesh(o.data); bm.free(); say(o.name, 'the flag taken off,', len(bad), 'faces')
    if m in SLOT: x, y, s = SLOT[m]; uvto(o, lambda a, x=x, y=y, s=s: np.stack([(x + 2 + (np.clip(a[:, 0], 0, 1)) * (s - 4)) / W, 1 - (y + 2 + (1 - np.clip(a[:, 1], 0, 1)) * (s - 4)) / H], 1))
    elif m in ('infotainmentScreen', 'Speedometer'):
        lo = np.array([v.co[:] for v in o.data.vertices]); a0, a1 = lo.min(0), lo.max(0); x, y, w, h = UVP['screen']; ul = o.data.uv_layers.active or o.data.uv_layers.new(name='uv')
        for p in o.data.polygons:
            for l in p.loop_indices: c = o.data.vertices[o.data.loops[l].vertex_index].co; u = (c.x - a0[0]) / (a1[0] - a0[0]); v = (c.z - a0[2]) / (a1[2] - a0[2]); ul.data[l].uv = ((x + 4 + u * (w - 8)) / W, 1 - (y + 4 + (1 - v) * (h - 8)) / H)
    else: k = SW.get(m, SW['Plastic']); uvto(o, lambda a, k=k: np.tile([[k[0] / W, 1 - k[1] / H]], (len(a), 1)))
def mesh(name, vs, fs, uvs=None, sw=None, smooth=True):
    me = D.meshes.new(name); me.from_pydata([tuple(v) for v in vs], [], fs); me.update(); ul = me.uv_layers.new(name='uv'); o = D.objects.new(name, me); sc.collection.objects.link(o)
    for l in me.loops:
        if uvs is not None: ul.data[l.index].uv = uvs[l.vertex_index]
        else: ul.data[l.index].uv = (SW[sw][0] / W, 1 - SW[sw][1] / H)
    if smooth: me.shade_smooth()
    return o
def box(name, c, s, sw, r=0.004, rot=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=s, verts=bm.verts); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=2, affect='EDGES', profile=0.6)
    if rot: bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=rot.to_matrix(), verts=bm.verts)
    bmesh.ops.translate(bm, vec=c, verts=bm.verts); me = D.meshes.new(name); bm.to_mesh(me); bm.free(); ul = me.uv_layers.new(name='uv')
    for l in ul.data: l.uv = (SW[sw][0] / W, 1 - SW[sw][1] / H)
    o = D.objects.new(name, me); sc.collection.objects.link(o); me.shade_smooth(); return o
def tree(os_):
    vs, fs = [], []
    for o in os_: b = len(vs); vs += [v.co[:] for v in o.data.vertices]; fs += [[b + q for q in p.vertices] for p in o.data.polygons]
    return BVHTree.FromPolygons(vs, fs)
# the roof closed: a panel of the same lining behind the opening's lip, its height read round the opening
sh = D.objects['Shell_Shell_0']; P = np.array([v.co[:] for v in sh.data.vertices]); k = (P[:, 2] > 1.42) & (np.abs(P[:, 0]) < 0.56) & (P[:, 1] > -1.02) & (P[:, 1] < 0.30); R = P[k]
def zr(x, y): d = np.hypot(R[:, 0] - x, R[:, 1] - y); i = np.argsort(d)[:26]; w = 1 / (d[i] + 0.02) ** 2; return float((np.minimum(R[i, 2], np.percentile(R[i, 2], 40)) * w).sum() / w.sum())
nx, ny = 21, 25; xs, ys = np.linspace(-0.535, 0.535, nx), np.linspace(-0.96, 0.24, ny); Z = np.array([[zr(x, y) for x in xs] for y in ys])
for _ in range(30): Z[1:-1, 1:-1] = 0.25 * (Z[:-2, 1:-1] + Z[2:, 1:-1] + Z[1:-1, :-2] + Z[1:-1, 2:])
vs = [(x, y, Z[j, i] + 0.010 + 0.010 * (1 - (x / 0.535) ** 2)) for j, y in enumerate(ys) for i, x in enumerate(xs)]; fs = [[j * nx + i, (j + 1) * nx + i, (j + 1) * nx + i + 1, j * nx + i + 1] for j in range(ny - 1) for i in range(nx - 1)]
im = arr(img(D.materials['Shell'], 'Base Color')); ul = None; swatch('Lining', tuple(np.median(im[im[..., :3].sum(-1) > 1.6][:, :3], 0)), 0.92); parts.append(mesh('roof', vs, fs, sw='Lining')); say('the roof closed at', np.round([Z.min(), Z.max()], 3))
bv = tree(parts)
def down(x, y, z=1.3): h = bv.ray_cast(V3((x, y, z)), V3((0, 0, -1)), 2); return h[0].z if h[0] else None
# the mirror's glass
g = mesh('mirrorglass', [(0.094 * (1 if i in (1, 2) else -1), 0.4185, 1.358 + 0.022 * (1 if i in (2, 3) else -1)) for i in range(4)], [[0, 1, 2, 3]], sw='Black_Glossy', smooth=False); parts.append(g)
# the meter on the dash, tipped up toward the back seat
mx, my = -0.215, 0.86; mz = (down(mx, my) or 1.1) + 0.036; rt = mathutils.Euler((math.radians(-14), 0, math.radians(9))); parts.append(box('metercase', (mx, my, mz), (0.176, 0.052, 0.070), 'Case', 0.006, rt)); mt = rt.to_matrix()
q = [(-0.079, -0.0268, -0.028), (0.079, -0.0268, -0.028), (0.079, -0.0268, 0.030), (-0.079, -0.0268, 0.030)]; x, y, w, h = UVP['meter']; parts.append(mesh('meterface', [mt @ V3(p) + V3((mx, my, mz)) for p in q], [[0, 1, 2, 3]], uvs=[((x + a * w) / W, 1 - (y + (1 - b) * h) / H) for a, b in ((0, 0), (1, 0), (1, 1), (0, 1))], smooth=False)); say('the meter stands at', round(mz, 3))
for i, c in enumerate(('Leaf', 'Rose', 'White')): parts.append(box('mbtn%d' % i, mt @ V3((-0.05 + i * 0.05, -0.028, -0.040)) + V3((mx, my, mz)), (0.024, 0.006, 0.008), c, 0.0015, rt))
# the plates on the back doors
for sgn in (-1, 1):
    yy, zz = -0.36, 1.075; h_ = bv.ray_cast(V3((0.3 * sgn, yy, zz)), V3((sgn, 0, 0)), 2)
    if h_[0]:
        n = h_[1].normalized(); n = n if n.x * sgn < 0 else -n; u = V3((0, 1, 0)).cross(n); up = (V3((0, 0, 1)) - n * n.z).normalized(); rgt = up.cross(n); c = h_[0] + n * 0.0016; a, b = 0.052, 0.026; x, y, w, h = UVP['plate']
        parts.append(mesh('plate%d' % sgn, [c - rgt * a - up * b, c + rgt * a - up * b, c + rgt * a + up * b, c - rgt * a + up * b], [[0, 1, 2, 3]], uvs=[((x + p * w) / W, 1 - (y + (1 - q_) * h) / H) for p, q_ in ((0, 0), (1, 0), (1, 1), (0, 1))], smooth=False)); say('a plate at', [round(t, 3) for t in c])
# the garland: a ring of jasmine buds, two strands of buds and a rose hanging from it (a phuang malai), on the mirror's stem; its own piece, so it swings
bud = []; rs = np.random.RandomState(5); vsG, fsG, uvG = [], [], []
def ball(c, r, s, sw, el=1.0, ax=None):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=s, radius=1); M = mathutils.Matrix.Diagonal((r, r, r * el)); Q = (V3((0, 0, 1)).rotation_difference(V3(ax).normalized()) if ax is not None else mathutils.Quaternion()).to_matrix(); b = len(vsG)
    for v in bm.verts: vsG.append(tuple(Q @ (M @ v.co) + V3(c))); uvG.append((SW[sw][0] / W, 1 - SW[sw][1] / H))
    for f in bm.faces: fsG.append([b + v.index for v in f.verts])
    bm.free()
GO = V3((0.012, 0.392, 1.335)); RR = 0.040
for i in range(9): ball((0, 0, -0.006 * i), 0.0011, 1, 'Thread')
for i in range(64):
    a = i / 64 * 2 * math.pi
    for j in range(3): b = j / 3 * 2 * math.pi + i * 0.7; rr = RR + 0.0052 * math.cos(b); c = (rr * math.sin(a), 0.0052 * math.sin(b), -0.054 - RR + rr * math.cos(a)); ball(c, 0.0036, 1, 'Bud', 1.7, (math.sin(a) * math.cos(b), math.sin(b), math.cos(a) * math.cos(b)))
ball((0, 0, -0.054 - 2 * RR - 0.007), 0.0125, 2, 'Rose', 0.85); [ball((0.011 * math.cos(q_), 0.011 * math.sin(q_), -0.054 - 2 * RR - 0.004), 0.0062, 1, 'Leaf', 0.35, (math.cos(q_), math.sin(q_), 1.4)) for q_ in np.linspace(0, 2 * math.pi, 6)[:-1]]
for k_, (dx, ln) in enumerate(((-0.011, 9), (0.0, 11), (0.011, 9))):
    for i in range(ln): ball((dx * (1 + i * 0.05), 0.002 * math.sin(i + k_), -0.054 - 2 * RR - 0.020 - i * 0.0074), 0.0034, 1, 'Bud', 1.35, (dx * 8, 0, -1))
    ball((dx * 1.5, 0, -0.054 - 2 * RR - 0.020 - ln * 0.0074 - 0.004), 0.0066, 1, 'Rose', 1.2)
gar = mesh('garland', [V3(v) + GO for v in vsG], fsG, uvs=uvG); say('the garland', len(fsG), 'triangles')
# ---------------------------------------------------------------- 3 · one mesh; long edges cut; then the light, a lamp at a time
def join(os_, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in os_: o.select_set(True); [o.data.uv_layers.remove(u) for u in list(o.data.uv_layers) if u != o.data.uv_layers.active]; o.data.uv_layers.active.name = 'uv'
    bpy.context.view_layer.objects.active = os_[0]; bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; o.name = name; return o
cab = join(parts, 'cab')
for o in (cab, gar):
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm, faces=bm.faces[:])
    for _ in range(5):
        E = [e for e in bm.edges if e.calc_length() > 0.075]
        if not E: break
        bmesh.ops.subdivide_edges(bm, edges=E, cuts=1); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
    bm.to_mesh(o.data); bm.free()
say('cabin', len(cab.data.vertices), 'points', len(cab.data.polygons), 'triangles')
np.save(out + '/base.npy', base); Image.fromarray((np.clip(base, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA').save(out + '/base.png'); Image.fromarray((np.clip(nr, 0, 1) * 255 + 0.5).astype(np.uint8)).save(out + '/nr.png')
json.dump({'garland': list(GO), 'swatch': SW, 'uvp': UVP, 'sheet': [W, H]}, open(out + '/cab.json', 'w')); bpy.ops.wm.save_as_mainfile(filepath=out + '/cab2.blend'); say('saved')
