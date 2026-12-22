# v33.0 (R69, 22 Dec 2026: "The car interior is also no fully built") · THE TAXI'S CABIN, step 1: a real car's inside, taken from
#   "Volvo S90 Recharge (Free)" by lazercar (Sketchfab, CC BY 4.0; the copy in Objaverse, uid 9462b07c10244fd4a28d86846dc9e3a9; credited in the game).
#   cab1.py <car.glb> <out .blend>: its outside dropped, turned to right-hand drive (mirrored along its length), scaled 1.06, every part
#   welded and thinned to its share, and what no lens inside the cabin can see taken away (rays from sixteen places a head could be).
import bpy, sys, re, math, time, random, mathutils
from mathutils.bvhtree import BVHTree
f, out = sys.argv[1:3]; T0 = time.time(); say = lambda *a: print(f'{time.time()-T0:.0f}s', *a, flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f); say('read')
KEEP = [(r'^Dashboard_', 17000), (r'^Vents_', 5000), (r'^Knobs_', 1800), (r'DoorPanelFront', 16000), (r'DoorPanelRear', 24000), (r'^Rear Seats_', 24000), (r'^SeatBelts Rear', 5000), (r'^(Passenger|Driver) Seat_', 19000), (r'^Shell_', 24000), (r'^CeilingConsole', 3000),
        (r'^Floor_', 3000), (r'^Rear Carpet', 1200), (r'^(Driver ?|Passenger)Carpet|^Driver Carpet', 800), (r'^RearShelf', 2500), (r'^SeatBelts Front', 3000), (r'^PlasticTrim', 2000), (r'^CenterConsole', 9000), (r'^Shifterknob', 900), (r'^SteeringWheel_', 7000), (r'^Stalks', 2500), (r'^SteeringColumn', 900),
        (r'^RearviewMirror', 1600), (r'^Door (Rear|Front)_Plastic', 1600), (r'^Body Frame_rubber', 2500), (r'^Windsheild Null', 900), (r'^WindsheildWiper', 700), (r'^Hood_', 1400), (r'^MIrror_', 1500), (r'[Ss]peedo|infotainment|[Ss]creen', 800)]
drop = []; keep = []
for o in list(bpy.data.objects):
    if o.type != 'MESH': continue
    k = next((n for rx, n in KEEP if re.search(rx, o.name)), None)
    (keep if k else drop).append((o, k))
print('dropped, by name:', sorted({re.sub(r'(\.\d+)?$', '', o.name) for o, _ in drop}))
glass = [o for o, _ in drop if re.search(r'Glass', o.data.materials[0].name if o.data.materials else '') and not re.search(r'light', o.name, re.I)]; print('glass:', [(o.name, len(o.data.polygons)) for o in glass])
G = []                                                                  # (the panes, kept as shapes for the windows' masks)
for o in glass:
    M = o.matrix_world; G.append((o.name, [tuple(M @ v.co) for v in o.data.vertices], [tuple(p.vertices) for p in o.data.polygons]))
for o, _ in drop: bpy.data.objects.remove(o, do_unlink=True)
S = 1.06
for o, k in keep:
    me = o.data; me.transform(mathutils.Matrix.Diagonal((S, -S, S, 1)) @ o.matrix_world); me.flip_normals(); o.parent = None; o.matrix_world = mathutils.Matrix.Identity(4)
groups = {}
for o, k in keep: groups.setdefault(re.sub(r'\.\d+$', '', o.name), []).append((o, k))
ctx = bpy.context; done = []
for n, L in groups.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o, _ in L: o.select_set(True)
    ctx.view_layer.objects.active = L[0][0]
    if len(L) > 1: bpy.ops.object.join()
    o = ctx.view_layer.objects.active; o.name = n; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=0.00004); bpy.ops.object.mode_set(mode='OBJECT')
    tri = sum(len(p.vertices) - 2 for p in o.data.polygons); want = L[0][1]
    if tri > want: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = want / tri; m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
    done.append(o); say(n, tri, '->', sum(len(p.vertices) - 2 for p in o.data.polygons), o.data.materials[0].name)
# ---- what a lens in the cabin can see: rays from sixteen heads' places, every way
vs, fs, own = [], [], []
for i, o in enumerate(done):
    b = len(vs); vs += [tuple(v.co) for v in o.data.vertices]
    for p in o.data.polygons: fs.append([b + q for q in p.vertices]); own.append((i, p.index))
bvh = BVHTree.FromPolygons(vs, fs); say('tree', len(fs)); hit = [set() for _ in done]; random.seed(3); n = 0
EYES = [(x, y, z) for x in (-0.42, 0.0, 0.42) for y in (-0.95, -0.55) for z in (1.02, 1.28)] + [(-0.4, 0.45, 1.15), (0.4, 0.45, 1.15), (0.0, 0.1, 1.25), (0.0, -0.75, 0.80)]
N = 26000
for E in EYES:
    e = mathutils.Vector(E)
    for i in range(N):
        z = 1 - 2 * (i + 0.5) / N; r = math.sqrt(1 - z * z); a = i * 2.399963 + random.random() * 0.02; loc, nor, ix, d = bvh.ray_cast(e, mathutils.Vector((r * math.cos(a), r * math.sin(a), z)), 6)
        if ix is not None: k, p = own[ix]; hit[k].add(p); n += 1
say('rays', len(EYES) * N, 'hits', n); tot = 0
for o, H in zip(done, hit):
    me = o.data; vf = {}
    for p in me.polygons:
        for v in p.vertices: vf.setdefault(v, []).append(p.index)
    K = set(H)
    for _ in range(2):
        A = set()
        for p in K:
            for v in me.polygons[p].vertices: A.update(vf[v])
        K |= A
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.faces[p.index] for p in me.polygons if p.index not in K], context='FACES'); bm.to_mesh(me); bm.free(); t = sum(len(p.vertices) - 2 for p in me.polygons); tot += t; say(o.name, 'kept', t)
print('TOTAL', tot, 'triangles')
import json; json.dump([(n, [(x * S, -y * S, z * S) for x, y, z in V], F) for n, V, F in G], open(out + '.glass.json', 'w'))
bpy.ops.wm.save_as_mainfile(filepath=out); say('saved')
