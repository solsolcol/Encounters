"""wood.py <look|out> · THE HARBOUR IN THE WOOD (episode 2 chapter 3), its floor, its strangler fig, its fallen trunk and its six scrapes, made from what such a place is (2 Jan 2027; Chad's R344, R346, R391: "especially those code generated ones").
WHAT REAL PHOTOGRAPHS SHOW (kept on the working machine only): Defence Pioneer, "Why we volunteer": two soldiers at the scrape they are digging: clods of red-brown laterite thrown up over thin grass, the lip broken, never a ruled edge. Singapore's own wood (an old rubber and fig wood on Tekong): a floor of broad dead leaves,
  bird's-nest ferns, thin saplings, fallen wood, and figs that stand on a skirt of hanging roots (Ficus microcarpa, the Malayan banyan).
WHAT STOOD THERE: a flat sheet for a floor, nine poles leaning on a post for a strangler fig, a post lying down for a log, black paper for a scrape, a box for its spoil. Everything keeps the place he gave it: the fig at (-1.2, -6.5), the log at (-5.2, -3.2), each scrape 0.95 m outward of its man; packs and rifles still lie on the spoil.
Lengths in metres, the chapter's own axes (x right, y up, z towards the track); Blender's are x, -z, y.
  the floor: one skin, fine at the scrapes and coarse far out; colour points: red = how much bare red earth, green = how much of the open sky a point sees (worked out here), blue = a broad unevenness
  FIG=<the banyan's file> LOG=<the log's file>"""
import bpy, sys, math, os, random, json
from mathutils import Vector, Matrix, noise
from mathutils.bvhtree import BVHTree
from mathutils.geometry import delaunay_2d_cdt
W = sys.argv[1] if len(sys.argv) > 1 else 'look'
OUT = os.environ.get('OUT', '/home/user/gm/wood'); os.makedirs(OUT, exist_ok=True)
GLB = os.environ.get('GLB', '/home/user/obja/glb/'); PH = os.environ.get('PH', '/home/user/ph/')
MEN = [(0, 0), (-2.7, 1.1), (3.1, 1.6), (-3.6, 4.8), (3.8, 4.9), (.5, 7.7)]; C = (0, 4.0)
FIG = (-1.2, -6.5); LOG = (-5.2, -3.2)
S = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(max(0., min(1., (x - a) / (b - a))))
def scrape(i):
    x, z = MEN[i]; dx, dz = x - C[0], z - C[1]; d = math.hypot(dx, dz) or 1; ox, oz = dx / d, dz / d; return x + ox * .95, z + oz * .95, math.atan2(ox, oz)
SC = [scrape(i) for i in range(6)]
def near(x, z):
    """the scrape a point belongs to, in that scrape's own axes: u along it, v outward"""
    best = None
    for i, (cx, cz, a) in enumerate(SC):
        dx, dz = x - cx, z - cz; u = dx * math.cos(a) - dz * math.sin(a); v = dx * math.sin(a) + dz * math.cos(a); q = max(abs(u) / 1.5, abs(v) / 1.05)
        if best is None or q < best[0]: best = (q, u, v, i)
    return best
N3 = lambda x, z, s, k=0.: noise.noise(Vector((x * s, z * s, k)))
def ground(x, z):
    """how high the floor stands at a point, and how much bare earth shows there"""
    r = math.hypot(x - C[0], z - C[1]); track = abs(x) < 2 and z > 7
    far = S(8.5, 24, r); y = (.012 + .30 * far) * (N3(x, z, .16, 3.) * .5 + .5) + .05 * far * (N3(x, z, .6, 9.) * .5 + .5) + .014 * N3(x, z, 1.7, 5.)
    e = .0; q, u, v, i = near(x, z)
    if q < 1.6:
        rag = .07 * N3(x, z, 3.1, 11.) + .035 * N3(x, z, 8., 17.)
        d = max(abs(u) - .88, abs(v) - .30) + rag                       # out of the hole: more than nought
        y -= .27 * S(.07, -.10, d) + .03 * S(.07, -.10, d) * N3(x, z, 6., 23.)
        ridge = math.exp(-((v - .50) / .17) ** 2) * S(1.18, .78, abs(u) + .5 * rag)
        clod = .5 + .5 * N3(x, z, 7.5, 31.); y += ridge * (.155 + .085 * clod)
        side = math.exp(-((abs(u) - 1.0) / .13) ** 2) * S(.55, .2, abs(v)); y += side * .05 * clod
        e = max(S(.16, -.02, d), min(1., ridge * 1.5), side * .9, .55 * S(.55, .12, d) * (.5 + .5 * N3(x, z, 4., 41.)))
    if track: e = max(e, .5 * S(2.1, .5, abs(x)) * (.5 + .5 * N3(x, z, 1.3, 47.)))
    e = max(e, .5 * S(.36, .62, N3(x, z, .42, 61.)))                     # where the leaves have blown off
    return y, max(0., min(1., e))
def floor():
    P = {}; add = lambda x, z: P.setdefault((round(x, 3), round(z, 3)), None)
    random.seed(7)
    for i, (cx, cz, a) in enumerate(SC):
        st = .07 if i == 0 else .10; nu, nv = int(1.35 / st), int(.95 / st)
        for iu in range(-nu, nu + 1):
            for iv in range(-nv, nv + 1):
                u, v = iu * st, iv * st; add(cx + u * math.cos(a) + v * math.sin(a), cz - u * math.sin(a) + v * math.cos(a))
    R = 0.
    def free(x, z, g): return all(max(abs((x - cx) * math.cos(a) - (z - cz) * math.sin(a)) - 1.35, abs((x - cx) * math.sin(a) + (z - cz) * math.cos(a)) - .95) > g for cx, cz, a in SC)
    st = .32; n = int(9 / st)
    for ix in range(-n, n + 1):
        for iz in range(-n, n + 1):
            x, z = ix * st, 2 + iz * st
            if free(x, z, .05): add(x + random.uniform(-.05, .05), z + random.uniform(-.05, .05))
    r = 9.2
    while r < 62:
        k = max(40, int(2 * math.pi * r / (.45 + (r - 9) * .11)))
        for q in range(k):
            a = (q + (int(r * 10) % 2) * .5) / k * 2 * math.pi; x, z = math.cos(a) * r, 2 + math.sin(a) * r
            if max(abs(x), abs(z - 2)) > 9.1: add(x, z)
        r *= 1.075
    V = [Vector(p) for p in P]; vs, _, fs, *_ = delaunay_2d_cdt(V, [], [], 0, 1e-5)
    me = bpy.data.meshes.new('floor'); H = [ground(v.x, v.y) for v in vs]
    fs = [f for f in fs if len(f) == 3]; fs = [f if (vs[f[1]] - vs[f[0]]).cross(vs[f[2]] - vs[f[0]]) < 0 else (f[0], f[2], f[1]) for f in fs]      # (seen from above)
    me.from_pydata([(v.x, -v.y, h[0]) for v, h in zip(vs, H)], [], fs); me.update()
    uv = me.uv_layers.new(name='UVMap'); 
    for l in me.loops: v = vs[l.vertex_index]; uv.data[l.index].uv = (v.x / 2.4, -v.y / 2.4)
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); o = bpy.data.objects.new('floor', me); bpy.context.scene.collection.objects.link(o)
    print('floor', len(vs), 'points', len(fs), 'triangles'); return o, vs, H
def simplify(o, n):
    k = len(o.data.polygons)
    if k > n: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = n / k; bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='d')
def bring(f):
    was = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f); N = [o for o in bpy.data.objects if o not in was]; M = [o for o in N if o.type == 'MESH']
    bpy.context.view_layer.update()
    for o in M: o.data.transform(o.matrix_world); o.parent = None; o.matrix_world = Matrix(); o.animation_data_clear()
    for o in N:
        if o not in M: bpy.data.objects.remove(o)
    return M
def box(M): P = [v.co for o in M for v in o.data.vertices]; return [min(p[i] for p in P) for i in range(3)], [max(p[i] for p in P) for i in range(3)]
def fig():
    M = bring(GLB + '2a0dbcdf.glb'); lo, hi = box(M); k = float(os.environ.get('FIGH', 12.5)) / (hi[2] - lo[2]); bark = [o for o in M if 'Bark' in o.data.materials[0].name][0]
    low = [v.co for v in bark.data.vertices if v.co.z < lo[2] + .18 * (hi[2] - lo[2]) and v.co.z > lo[2] + .1 * (hi[2] - lo[2])]
    # the trunk: the middle of what stands thick at a man's height (roots hang all round it, as many on each side)
    xs, ys = sorted(p.x for p in low), sorted(p.y for p in low); mx, my = xs[len(xs) // 2], ys[len(ys) // 2]
    T = Matrix.Translation((FIG[0], -FIG[1], -.03)) @ Matrix.Rotation(math.radians(float(os.environ.get('FIGR', 200))), 4, 'Z') @ Matrix.Scale(k, 4) @ Matrix.Translation((-mx, -my, -lo[2]))
    for o in M: o.data.transform(T); o.name = 'fig ' + o.data.materials[0].name
    print('fig', k, [(o.name, len(o.data.polygons)) for o in M]); return M
def log():
    M = bring(GLB + 'c65a00ca.glb'); lo, hi = box(M); L = max(hi[0] - lo[0], hi[1] - lo[1]); k = 4.1 / L; c = [(lo[i] + hi[i]) / 2 for i in range(3)]
    T = Matrix.Translation((LOG[0], -LOG[1], -.10)) @ Matrix.Rotation(math.radians(float(os.environ.get('LOGR', 18))), 4, 'Z') @ Matrix.Diagonal((k, k, k * .8, 1)) @ Matrix.Translation((-c[0], -c[1], -lo[2]))
    for o in M: o.data.transform(T); o.name = 'log'
    lo, hi = box(M); print('log', [round(v, 2) for v in lo], [round(v, 2) for v in hi]); return M
def islands(o):
    """the separate pieces of a skin: its roots, its leaf cards"""
    n = len(o.data.vertices); P = list(range(n))
    def find(i):
        while P[i] != i: P[i] = P[P[i]]; i = P[i]
        return i
    for e in o.data.edges: a, b = find(e.vertices[0]), find(e.vertices[1]); P[a] = b
    G = {}; [G.setdefault(find(i), []).append(i) for i in range(n)]; return list(G.values())
def drop(o, gone):
    import bmesh
    b = bmesh.new(); b.from_mesh(o.data); b.verts.ensure_lookup_table(); bmesh.ops.delete(b, geom=[b.verts[i] for i in gone], context='VERTS'); b.to_mesh(o.data); b.free(); o.data.update()
SIGHT = [(LOG[0], LOG[1]), (4.7, -7.7), (6.6, -7.1), (5.6, -7.4)]
def off(px, pz, bx, bz): t = max(0., min(1., (px * bx + pz * bz) / (bx * bx + bz * bz))); return math.hypot(px - bx * t, pz - bz * t)
def prune(M):
    """no root hangs where he walks, or across what his torch is to find; fewer leaves, each a little larger"""
    random.seed(5); told = []
    for o in M:
        V = o.data.vertices; I = islands(o); gone = []
        if 'Leaves' in o.name or 'Vines' in o.name or 'Branches' in o.name:
            keep = .58 if 'Leaves' in o.name else .7
            for g in I:
                if random.random() > keep: gone += g; continue
                c = sum((V[i].co for i in g), Vector()) / len(g)
                for i in g: V[i].co = c + (V[i].co - c) * 1.22
        big = max(len(g) for g in I) if I else 0
        for g in I:
            if len(g) == big and 'Bark' in o.name: continue                          # (the trunk itself)
            low = [V[i].co for i in g if V[i].co.z < 2.4]
            if low and any((-p.y > -4.95 and abs(p.x) < 7.6 and -p.y < 11) or min(off(p.x, -p.y, *q) for q in SIGHT) < .34 for p in low): gone += g
        if gone: drop(o, set(gone))
        told.append((o.name[4:], len(I), len(o.data.polygons)))
    print('pruned', told); return M
def sky(vs, H, M):
    """how much of the open a point of the floor sees past the fig, the log, his trees and the floor itself: forty ways up"""
    dg = bpy.context.evaluated_depsgraph_get(); B = []
    for o in M:
        if 'Leaves' in o.name or 'Branches' in o.name or 'Cap' in o.name: continue
        o.data.calc_loop_triangles(); B.append(BVHTree.FromPolygons([v.co for v in o.data.vertices], [t.vertices for t in o.data.loop_triangles]))
    D = []; g = math.pi * (3 - math.sqrt(5))
    for i in range(40): z = math.sqrt((i + .5) / 40); r = math.sqrt(1 - z * z); D.append(Vector((math.cos(i * g) * r, math.sin(i * g) * r, z)))
    O = []
    for v, h in zip(vs, H):
        r = math.hypot(v.x - C[0], v.y - C[1]); track = S(3.2, 1.2, abs(v.x)) * S(6, 9, v.y); roof = 1 - .78 * S(5.5, 13, r) * (1 - .45 * track)      # (under the crowns a fifth of the sky comes down; the clearing and the track are open to it)
        p = Vector((v.x, -v.y, h[0] + .02)); far = r > 14
        if far: O.append(roof); continue
        n = sum(1 for d in D if any(b.ray_cast(p, d, 2.6)[0] is not None for b in B)); O.append((1 - n / len(D)) * roof)
    return O
if __name__ == '__main__':
    bpy.ops.wm.read_factory_settings(use_empty=True); F, vs, H = floor(); A = prune(fig()); L = log(); O = sky(vs, H, A + L + [F]); ca = F.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
    for i, v in enumerate(vs): ca.data[i].color = (H[i][1], O[i], .5 + .5 * N3(v.x, v.y, .35, 71.), 1)
    print('sky seen: least %.2f, middle %.2f' % (min(O), sorted(O)[len(O) // 2]))
    bpy.ops.wm.save_as_mainfile(filepath=OUT + '/wood.blend'); print('WOOD_SAVED')
    if W == 'out':
        TX = os.environ.get('TX', '/home/user/tx/')
        def paint(name, t):
            m = bpy.data.materials.new(name); m.use_nodes = True; N = m.node_tree.nodes; K = m.node_tree.links; b = N['Principled BSDF']; b.inputs['Metallic'].default_value = 0
            def im(k, c): i = bpy.data.images.load(TX + t + '_' + k + '.jpg'); i.colorspace_settings.name = 'sRGB' if c else 'Non-Color'; x = N.new('ShaderNodeTexImage'); x.image = i; return x
            K.new(im('diff', 1).outputs[0], b.inputs['Base Color']); q = N.new('ShaderNodeNormalMap'); K.new(im('nor_gl', 0).outputs[0], q.inputs[1]); K.new(q.outputs[0], b.inputs['Normal']); sp = N.new('ShaderNodeSeparateColor'); K.new(im('rough', 0).outputs[0], sp.inputs[0]); K.new(sp.outputs[1], b.inputs['Roughness']); return m
        F.data.materials.append(paint('litter', 'forest_leaves_03')); F.name = 'floor'
        me = bpy.data.meshes.new('earth'); me.from_pydata([(0, 0, -9), (.01, 0, -9), (0, .01, -9)], [], [(0, 1, 2)]); me.uv_layers.new(name='UVMap'); E = bpy.data.objects.new('earth', me); bpy.context.scene.collection.objects.link(E); me.materials.append(paint('earth', 'red_dirt_mud_01'))      # (its pictures, carried to the game)
        for o in A:
            if 'Bark' in o.name: simplify(o, int(os.environ.get('BARK', 18000)))
        for o in L: simplify(o, 6000)
        def send(objs, name):
            bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in objs]; bpy.context.view_layer.objects.active = objs[0]
            bpy.ops.export_scene.gltf(filepath=OUT + '/' + name + '.glb', export_format='GLB', use_selection=True, export_yup=True, export_animations=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False); print('sent', name, [(o.name, len(o.data.polygons)) for o in objs])
        send([F, E] + L, 'wood'); send(A, 'fig'); print('WOOD_OUT')
