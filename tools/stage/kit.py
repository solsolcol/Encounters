"""kit.py · A PLACE MODELLED FROM PHOTOGRAPHS (29 Dec 2026, Chad's R320, R321, R323, R328): the pieces a set is built of in Blender's module, in the GAME's own metres and axes (x right, y up, z toward the viewer),
so a number read off his film is a number here. Every flat face is a chart of its own: its paint is laid in metres, its worked-out light in a second set of coordinates packed here. A set's script (masters/up/<ch>/<set>/set.py) builds, this lays it out,
looks at it through his own cameras (look), works out the light (bake) and writes it for the game (out). Run: /home/user/bpyenv/bin/python <set.py> look|bake|out ..."""
import bpy, math, json, os, re, sys, time, numpy as np
from mathutils import Matrix, Vector
from mathutils.geometry import tessellate_polygon
A = np.asarray
def cr(a, b): return float(a[0] * b[1] - a[1] * b[0])
def unit(v): v = A(v, float); return v / (np.linalg.norm(v) or 1)
TRACE = bool(os.environ.get('TRACE'))
FULL = 110.0      # (points a metre, the finest a place's light is laid)
LIPS_OLD = __import__('os').environ.get('LIPS') == 'old'      # (only for tools/stage/lips.py: a place as its model stands today)
class Set:
    def __init__(s, mats, dens=14.0, cut=26.0):
        s.M = mats; s.C = []; s.dens = dens; s.cut = cut; s.page = 0; s.lm = 1.0; s.things = []; s.lamps = []
    # ---- one chart: points (k,3), faces, paint coordinates (k,2) or None (laid by the metre), light coordinates in metres (k,2), normals or one normal
    def chart(s, m, P, F, L, N, UV=None):
        if TRACE: f = sys._getframe(1); w = []; [w.append((f := f.f_back).f_lineno if k else f.f_lineno) for k in range(7) if f and f.f_back] ; s.src = getattr(s, 'src', {}); s.src[len(s.C)] = [n for n in w]
        P = A(P, float); L = A(L, float); N = A(N, float); N = np.repeat(N[None], len(P), 0) if N.ndim == 1 else N
        if UV is None:
            t = s.M[m].get('tile', (1, 1)); n = np.abs(N.mean(0)); k = int(np.argmax(n))
            UV = np.stack([P[:, 0], -P[:, 2]], 1) if k == 1 else np.stack([P[:, 2] if k == 0 else P[:, 0], P[:, 1]], 1)
            if s.M[m].get('turn'): UV = UV[:, ::-1]
            UV = UV / A(t, float)
        s.C.append((m, P, F, A(UV, float), L - L.min(0), N, s.page, s.lm))
    def q(s, m, a, b, c, d, uv=None, n=None):                       # a quad, its corners against the clock seen from outside; cut where it is long
        a, b, c, d = (A(v, float) for v in (a, b, c, d)); w = max(np.linalg.norm(b - a), np.linalg.norm(c - d)); h = max(np.linalg.norm(d - a), np.linalg.norm(c - b))
        if w < 1e-6 or h < 1e-6: return
        nn = unit(np.cross(b - a, d - a)) if n is None else A(n, float); I = max(1, math.ceil(w / s.cut)); J = max(1, math.ceil(h / s.cut))
        at = lambda u, v: (a * (1 - u) + b * u) * (1 - v) + (d * (1 - u) + c * u) * v; U = None if uv is None else [A(x, float) for x in uv]
        tu = lambda u, v: (U[0] * (1 - u) + U[1] * u) * (1 - v) + (U[3] * (1 - u) + U[2] * u) * v
        for i in range(I):
            for j in range(J):
                k = [(i / I, j / J), ((i + 1) / I, j / J), ((i + 1) / I, (j + 1) / J), (i / I, (j + 1) / J)]
                s.chart(m, [at(*x) for x in k], [(0, 1, 2, 3)], [(x[0] * w, x[1] * h) for x in k], nn, None if U is None else [tu(*x) for x in k])
    def box(s, m, x0, x1, y0, y1, z0, z1, f='fbudlr', b=0.0, mats=None, but=''):
        """faces: f toward the viewer, b away, u up, d down, l, r. b: a cut edge, metres. mats: another paint for a face. AN EDGE IS CUT ONLY BETWEEN TWO FACES THAT ARE DRAWN (2 Jan 2027): a side stops short of its edge to leave room for the cut, and where the face beyond it is not drawn (a post standing on a floor, a slab under its planks, a case against a wall) nothing was
        laid in that room: a slit as wide as the cut, and the floor beyond was seen through the post. There the side runs on to its full edge (tools/stage/lips.py closed them in the models already lit).
        but: faces somebody else lays (planks on a table: they end where the cut begins): their cut edges are laid, they themselves are not"""
        x0, x1 = min(x0, x1), max(x0, x1); y0, y1 = min(y0, y1), max(y0, y1); z0, z1 = min(z0, z1), max(z0, z1); g = lambda k: (mats or {}).get(k, m)
        B = lambda k: b if k in f or k in but or LIPS_OLD else 0.0; X0, X1, Y0, Y1, Z0, Z1 = x0 + B('l'), x1 - B('r'), y0 + B('d'), y1 - B('u'), z0 + B('b'), z1 - B('f')
        if 'f' in f: s.q(g('f'), (X0, Y0, z1), (X1, Y0, z1), (X1, Y1, z1), (X0, Y1, z1))
        if 'b' in f: s.q(g('b'), (X1, Y0, z0), (X0, Y0, z0), (X0, Y1, z0), (X1, Y1, z0))
        if 'u' in f: s.q(g('u'), (X0, y1, Z1), (X1, y1, Z1), (X1, y1, Z0), (X0, y1, Z0))
        if 'd' in f: s.q(g('d'), (X0, y0, Z0), (X1, y0, Z0), (X1, y0, Z1), (X0, y0, Z1))
        if 'l' in f: s.q(g('l'), (x0, Y0, Z0), (x0, Y0, Z1), (x0, Y1, Z1), (x0, Y1, Z0))
        if 'r' in f: s.q(g('r'), (x1, Y0, Z1), (x1, Y0, Z0), (x1, Y1, Z0), (x1, Y1, Z1))
        if b > 0:
            E = [('fu', (X0, Y1, z1), (X1, Y1, z1), (X1, y1, Z1), (X0, y1, Z1)), ('fd', (X0, y0, Z1), (X1, y0, Z1), (X1, Y0, z1), (X0, Y0, z1)), ('bu', (X1, Y1, z0), (X0, Y1, z0), (X0, y1, Z0), (X1, y1, Z0)), ('bd', (X1, y0, Z0), (X0, y0, Z0), (X0, Y0, z0), (X1, Y0, z0)),
                 ('fl', (x0, Y0, Z1), (X0, Y0, z1), (X0, Y1, z1), (x0, Y1, Z1)), ('fr', (X1, Y0, z1), (x1, Y0, Z1), (x1, Y1, Z1), (X1, Y1, z1)), ('bl', (X0, Y0, z0), (x0, Y0, Z0), (x0, Y1, Z0), (X0, Y1, z0)), ('br', (x1, Y0, Z0), (X1, Y0, z0), (X1, Y1, z0), (x1, Y1, Z0)),
                 ('lu', (x0, Y1, Z0), (x0, Y1, Z1), (X0, y1, Z1), (X0, y1, Z0)), ('ru', (x1, Y1, Z1), (x1, Y1, Z0), (X1, y1, Z0), (X1, y1, Z1)), ('ld', (X0, y0, Z0), (X0, y0, Z1), (x0, Y0, Z1), (x0, Y0, Z0)), ('rd', (X1, y0, Z1), (X1, y0, Z0), (x1, Y0, Z0), (x1, Y0, Z1))]
            for k, *p in E:
                if (k[0] in f or k[0] in but) and (k[1] in f or k[1] in but) and (k[0] in f or k[1] in f): s.q(g(k[0] if k[0] in f else k[1]), *p)
    def lathe(s, m, at, axis, prof, n=20, arc=(0, 2 * math.pi), smooth=True):
        """a profile [(r, h), ...] turned about an axis through `at` ('x', 'y', 'z'): columns, rims, lamps. The outside is on the profile's right as h grows"""
        ax = {'x': (A([0, 1., 0]), A([0, 0, 1.]), A([1., 0, 0])), 'y': (A([0, 0, 1.]), A([1., 0, 0]), A([0, 1., 0])), 'z': (A([1., 0, 0]), A([0, 1., 0]), A([0, 0, 1.]))}[axis] if isinstance(axis, str) else axis
        e, g, h = ax; at = A(at, float); T = np.linspace(arc[0], arc[1], n + 1)
        for (r0, h0), (r1, h1) in zip(prof, prof[1:]):
            d = math.hypot(r1 - r0, h1 - h0)
            if d < 1e-7: continue
            if abs(h1 - h0) < 1e-6:                                                             # (a flat round or ring: laid flat on the light's sheet too)
                nn = h * (1.0 if r0 > r1 else -1.0); Q = [e * math.cos(t) + g * math.sin(t) for t in T]; X = [(math.cos(t), math.sin(t)) for t in T]; tl = A(s.M[m].get('tile', (1, 1)), float)
                if min(r0, r1) < 1e-6: R = max(r0, r1); K = X[:-1] if abs(arc[1] - arc[0]) > 6.28 else X; s.chart(m, [at + h * h0] + [at + (e * a + g * b) * R + h * h0 for a, b in K], [((0, i + 1, (i + 1) % len(K) + 1) if r0 > r1 else (0, (i + 1) % len(K) + 1, i + 1)) for i in range(len(K) if len(K) < len(X) else len(K) - 1)], [(R, R)] + [((a + 1) * R, (b + 1) * R) for a, b in K], nn, [(0, 0)] + [(a * R / tl[0], b * R / tl[1]) for a, b in K])
                else: P = [at + (e * a + g * b) * r + h * h0 for a, b in X for r in (r0, r1)]; RR = max(r0, r1); s.chart(m, P, [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(len(X) - 1)], [((a * r) + RR, (b * r) + RR) for a, b in X for r in (r0, r1)], nn, [(a * r / tl[0], b * r / tl[1]) for a, b in X for r in (r0, r1)])
                continue
            P, N, L, F = [], [], [], []
            for i, t in enumerate(T):
                c = e * math.cos(t) + g * math.sin(t); nn = unit(c * (h1 - h0) - h * (r1 - r0)); R = max(r0, r1)
                P += [at + c * r0 + h * h0, at + c * r1 + h * h1]; N += [nn, nn]; L += [(t * R, 0), (t * R, d)]
                if i: k = 2 * i; F.append((k - 2, k, k + 1, k - 1))
            t = s.M[m].get('tile', (1, 1)); s.chart(m, P, F, L, N, [(l[0] / t[0], (p[1] if axis == 'y' else l[1]) / t[1]) for l, p in zip(L, P)])
    def cyl(s, m, a, b, r, n=10, r2=None, caps=True):
        a, b = A(a, float), A(b, float); h = unit(b - a); e = unit(np.cross(h, (0, 1, 0) if abs(h[1]) < .9 else (1, 0, 0))); g = np.cross(h, e); l = np.linalg.norm(b - a); r2 = r if r2 is None else r2
        s.lathe(m, a, (e, g, h), ([(0, 0)] if caps else []) + [(r, 0), (r2, l)] + ([(0, l)] if caps else []), n)
    def tube(s, m, pts, r, n=8):
        for a, b in zip(pts, pts[1:]): s.cyl(m, a, b, r, n, caps=False)
    def bend(s, m, pts, r, n=10, closed=False, k=5):
        """one bar bent through its points, whole: a grab handle, a strap, a rail's corner (tube() above is straight pieces laid end to end: seen near, every joint is open)"""
        Q = A(pts, float); Q = Q[:-1] if closed and np.linalg.norm(Q[0] - Q[-1]) < 1e-9 else Q; c = len(Q); at = (lambda i: Q[i % c]) if closed else (lambda i: Q[0] * 2 - Q[1] if i < 0 else Q[-1] * 2 - Q[-2] if i >= c else Q[i]); C = []
        for i in range(c if closed else c - 1):
            a, b, d, e = at(i - 1), at(i), at(i + 1), at(i + 2)
            C += [.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t ** 3) for t in np.arange(k) / k]
        C.append(C[0] if closed else Q[-1]); C = A(C); T = np.gradient(C, axis=0)
        if closed: T[0] = T[-1] = C[1] - C[-2]
        T /= np.linalg.norm(T, axis=1, keepdims=True); u = np.cross(T[0], (0, 1, 0) if abs(T[0][1]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); P, N, L = [], [], []; l = 0; U = []
        for i in range(len(C)): u = u - T[i] * (u @ T[i]); u = u / np.linalg.norm(u); U.append(u)
        if closed: w = np.cross(T[0], U[0]); z = math.atan2(U[-1] @ w, U[-1] @ U[0]); U = [math.cos(-z * i / (len(C) - 1)) * U[i] + math.sin(-z * i / (len(C) - 1)) * np.cross(T[i], U[i]) for i in range(len(C))]      # (its two ends meet without a twist)
        for i in range(len(C)):
            l += np.linalg.norm(C[i] - C[i - 1]) if i else 0; v = np.cross(T[i], U[i])
            for j in range(n + 1): h = 2 * math.pi * j / n; d = U[i] * math.cos(h) + v * math.sin(h); P.append(C[i] + d * r); N.append(d); L.append((r * h, l))
        s.chart(m, P, [(i * (n + 1) + j, i * (n + 1) + j + 1, (i + 1) * (n + 1) + j + 1, (i + 1) * (n + 1) + j) for i in range(len(C) - 1) for j in range(n)], L, N)
        if not closed:
            for i, g in ((0, -1), (len(C) - 1, 1)): e, v = U[i], np.cross(T[i], U[i]); D = [(math.cos(2 * math.pi * j / n) * r, math.sin(2 * math.pi * j / n) * r * g) for j in range(n)]; s.chart(m, [C[i] + e * a + v * g * b for a, b in D], [tuple(range(n))], D, T[i] * g)
    def poly(s, m, pts, at, eu, ev, depth=0.0, back=False, side=None, uv=None):
        """a flat shape [(u, v), ...] against the clock, standing at `at`, u along eu, v along ev; pushed back by `depth` with its sides"""
        pts = [tuple(p) for p in pts]; pts = pts if sum(cr(pts[i], pts[(i + 1) % len(pts)]) for i in range(len(pts))) > 0 else pts[::-1]
        eu, ev, at = A(eu, float), A(ev, float), A(at, float); n = np.cross(eu, ev); P = [at + eu * u + ev * v for u, v in pts]
        F = [tuple(t) for t in tessellate_polygon([[Vector((u, v, 0)) for u, v in pts]])]; F = [t if cr(A(pts[t[1]]) - A(pts[t[0]]), A(pts[t[2]]) - A(pts[t[0]])) > 0 else t[::-1] for t in F]
        s.chart(m, P, F, pts, n, uv)
        if depth:
            for i in range(len(pts)): a, b = P[i], P[(i + 1) % len(P)]; s.q(side or m, a - n * depth, b - n * depth, b, a)
    def text(s, m, words, font, size, at, eu=(1, 0, 0), ev=(0, 1, 0), depth=0.06, space=1.0, width=None, bold=None, fat=0.0):
        """raised letters, standing out from `at` (the middle of the line's foot); width: the line brought to it"""
        c = bpy.data.curves.new('t', 'FONT'); c.body = words; c.font = bpy.data.fonts.load(font, check_existing=True); c.size = size; c.offset = fat; c.space_character = space; c.align_x = 'CENTER'; c.fill_mode = 'FRONT'; c.resolution_u = 3
        o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); V = A([v.co[:2] for v in me.vertices]); w = V[:, 0].max() - V[:, 0].min(); k = (width / w) if width else 1
        eu, ev, at = A(eu, float), A(ev, float), A(at, float); n = np.cross(eu, ev); mid = (V[:, 0].max() + V[:, 0].min()) / 2; V = (V - (mid, 0)) * k; P = lambda i, d: at + eu * V[i][0] + ev * V[i][1] + n * d
        F = [tuple(p.vertices) for p in me.polygons]; F = [f if sum(cr(V[f[i]], V[f[(i + 1) % len(f)]]) for i in range(len(f))) > 0 else f[::-1] for f in F]; s.chart(m, [P(i, depth) for i in range(len(V))], F, V, n, V * 1.0)
        ed = {}
        for f in F:
            for a, b in zip(f, f[1:] + f[:1]): ed[(a, b)] = ed.get((a, b), 0) + 1
        for (a, b) in ed:
            if (b, a) not in ed: s.q(m, P(a, 0), P(b, 0), P(b, depth), P(a, depth))
        bpy.data.objects.remove(o); return w * k
    def room(s, m, cell, xc, w, y0, h, z, back, eye=1.55, far=5.5, g=8):
        """A PICTURE OF A ROOM LAID ON THE ROOM: the picture was taken straight on from `far` metres before the opening (w by h), its far wall `back` of the opening's size; laid from there on the five walls, it stands as deep as it is. cell: (u0, v0, u1, v1) of the sheet"""
        D = far * (1 / back - 1); cy = y0 + eye; u0, v0, u1, v1 = cell
        def uv(p):
            k = far / (far + (z - p[2])); x = xc + (p[0] - xc) * k; y = cy + (p[1] - cy) * k; return (u0 + (u1 - u0) * min(1, max(0, (x - xc) / w + .5)), v0 + (v1 - v0) * min(1, max(0, (y - y0) / h)))
        def grid(a, b, c, d, nu, nv):
            a, b, c, d = (A(q, float) for q in (a, b, c, d)); P = [(a * (1 - i / nu) + b * i / nu) * (1 - j / nv) + (d * (1 - i / nu) + c * i / nu) * j / nv for j in range(nv + 1) for i in range(nu + 1)]
            F = [(j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i) for j in range(nv) for i in range(nu)]; s.chart(m, P, F, [(0, 0)] * len(P), unit(np.cross(b - a, d - a)), [uv(p) for p in P])
        x0, x1, y1, zb = xc - w / 2, xc + w / 2, y0 + h, z - D
        grid((x0, y0, zb), (x1, y0, zb), (x1, y1, zb), (x0, y1, zb), 1, 1); grid((x0, y0, z), (x0, y0, zb), (x0, y1, zb), (x0, y1, z), g, 2); grid((x1, y0, zb), (x1, y0, z), (x1, y1, z), (x1, y1, zb), g, 2)
        grid((x0, y0, z), (x1, y0, z), (x1, y0, zb), (x0, y0, zb), 2, g); grid((x0, y1, zb), (x1, y1, zb), (x1, y1, z), (x0, y1, z), 2, g); return D
    def moved(s, since, turn=(0, 0, 0), at=(0, 0, 0), about=(0, 0, 0), flip=False):
        """everything built since chart `since`, turned (degrees about x, y, z, in that order) about a point and carried to another place"""
        x, y, z = (math.radians(v) for v in turn); X = A([[1, 0, 0], [0, math.cos(x), -math.sin(x)], [0, math.sin(x), math.cos(x)]]); Y = A([[math.cos(y), 0, math.sin(y)], [0, 1, 0], [-math.sin(y), 0, math.cos(y)]]); Z = A([[math.cos(z), -math.sin(z), 0], [math.sin(z), math.cos(z), 0], [0, 0, 1]]); R = Z @ Y @ X; c = A(about, float)
        for i in range(since, len(s.C)): C = s.C[i]; s.C[i] = (C[0], (C[1] - c) @ R.T + c + A(at, float), C[2], C[3], C[4], C[5] @ R.T, *C[6:])
    def again(s, since, upto, **k):
        """the charts of a thing built once, built again elsewhere"""
        n = len(s.C); s.C += [tuple(c) for c in s.C[since:upto]]; s.moved(n, **k)
    # ---- another's model stood in the set (it throws its shade in the bake; the game draws its own file there)
    def thing(s, file, x, y, z, ry=0.0, h=None, w=None, d=None, k=None, name=None, only=None, bake=True): s.things.append(dict(file=file, at=[x, y, z], ry=ry, h=h, w=w, d=d, k=k, name=name, only=only, bake=bake))
    # ---- another's model made the set's own (31 Dec 2026, Chad's R392, "those laptop on table and computers"): its faces laid out on the light's sheet with everything else, so that it is lit, shaded and mirrored point by point and not by one number: for what the lens goes close to
    def model(s, key, file, at=(0, 0, 0), turn=(0, 0, 0), h=None, w=None, d=None, k=None, tris=None, lm=1.0, only=None, skip=None, angle=66, px=1024, col=None, over=None, nor=False, fix=None, frame=None):
        """`at`: where its foot's middle stands; `tris`: thinned to so many; `only`, `skip`: which of its paints, by name; `over`: {a paint's name (or a part of it): {rough, metal, col, unlit ..}}; `nor`: its relief too; `fix`: a hand on its picture (an array, 0..1) before it is kept; `frame`: (a point of its own measure, how much of each of its ways, where that point stands): for parts of one model laid one by one. Its paints are `key:<name>`"""
        import re; from PIL import Image; H = Set.__dict__.get('_held') or {}; Set._held = H; ck = (file, tris, only, skip, angle)
        if ck not in H:
            old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=file); new = [o for o in bpy.data.objects if o not in old]; M = [o for o in new if o.type == 'MESH']; bpy.context.view_layer.update(); R = []; n0 = sum(len(o.data.polygons) for o in M)
            for o in M:
                me = o.data.copy(); me.transform(o.matrix_world); q = bpy.data.objects.new('m', me); bpy.context.scene.collection.objects.link(q); bpy.ops.object.select_all(action='DESELECT'); q.select_set(True); bpy.context.view_layer.objects.active = q
                if tris and n0 > tris: x = q.modifiers.new('d', 'DECIMATE'); x.ratio = tris / n0; x.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
                me = q.data
                if not len(me.polygons): bpy.data.objects.remove(q); continue
                u0 = me.uv_layers.active.name if me.uv_layers.active else None; me.uv_layers.new(name='lm9'); me.uv_layers.active = me.uv_layers['lm9']; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(angle), island_margin=0, area_weight=0, correct_aspect=False, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
                me.calc_loop_triangles(); nl = len(me.loops); vi = np.empty(nl, int); me.loops.foreach_get('vertex_index', vi); V = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3).astype(float); N = np.empty(nl * 3, np.float32); me.corner_normals.foreach_get('vector', N); N = N.reshape(-1, 3)
                get = lambda nm: (lambda a: (me.uv_layers[nm].data.foreach_get('uv', a), a.reshape(-1, 2).astype(float))[1])(np.empty(nl * 2, np.float32)); L = get('lm9'); U = get(u0) if u0 else L * 0; T = A([t.loops[:] for t in me.loop_triangles], int); mi = A([t.material_index for t in me.loop_triangles], int)
                par = np.arange(nl); 
                def find(i):
                    while par[i] != i: par[i] = par[par[i]]; i = par[i]
                    return i
                J = {}
                for i in range(nl):
                    kk = (int(vi[i]), round(L[i, 0] * 1e5), round(L[i, 1] * 1e5)); j = J.setdefault(kk, i)
                    if j != i: par[find(i)] = find(j)
                for a, b, c in T: ra = find(a); par[find(b)] = ra; par[find(c)] = ra
                G = {}
                for ti, t in enumerate(T): G.setdefault((find(t[0]), int(mi[ti])), []).append(t)
                for (r, m), tt in G.items():
                    tt = A(tt, int); lo, ix = np.unique(tt.ravel(), return_inverse=True); f = ix.reshape(-1, 3); p = V[vi[lo]]; l = L[lo]; ar = np.linalg.norm(np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]]), axis=1).sum(); e1, e2 = l[f[:, 1]] - l[f[:, 0]], l[f[:, 2]] - l[f[:, 0]]; au = np.abs(e1[:, 0] * e2[:, 1] - e1[:, 1] * e2[:, 0]).sum()
                    if ar < 1e-9: continue
                    ns = {}; keep = []; mp = np.empty(len(lo), int)                                     # (corners that are one point, one turn, one place on both sheets are one)
                    for i in range(len(lo)):
                        g = (*np.round(p[i] * 2e4).astype(int), *np.round(N[lo[i]] * 40).astype(int), *np.round(U[lo[i]] * 4e3).astype(int), *np.round(l[i] * 1e5).astype(int)); j = ns.setdefault(g, len(keep))
                        if j == len(keep): keep.append(i)
                        mp[i] = j
                    keep = A(keep, int); P = p[keep]; R.append((me.materials[m] if m < len(me.materials) else None, np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), [tuple(int(mp[x]) for x in y) for y in f], U[lo][keep], l[keep] * math.sqrt(ar / max(au, 1e-12)), (lambda n: np.stack([n[:, 0], n[:, 2], -n[:, 1]], 1))(N[lo][keep].astype(float))))
                bpy.data.objects.remove(q)
            [bpy.data.objects.remove(o) for o in new]; H[ck] = [c for c in R if not (only and not (c[0] and re.search(only, c[0].name))) and not (skip and c[0] and re.search(skip, c[0].name))]; print('model', key, 'islands', len(H[ck]), 'triangles', sum(len(c[2]) for c in H[ck]), sorted({c[0].name for c in H[ck] if c[0]}), flush=True)
        C = H[ck]; allp = np.concatenate([c[1] for c in C]); lo, hi = allp.min(0), allp.max(0); sz = hi - lo; k = k or (h / sz[1] if h else w / sz[0] if w else d / sz[2] if d else 1.0); c0 = A([(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2]); n1 = len(s.C); lm0 = s.lm; s.lm = lm0 * lm
        for m, P, F, U, L, N in C:
            nm = key + ':' + re.sub(r'[^A-Za-z0-9]+', '', m.name if m else 'x').lower()
            if nm not in s.M:
                e = dict(dirt=0, **({} if not m or m.use_backface_culling else {'two': 1})); B = next((x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED'), None) if m and m.use_nodes else None
                def tx(name):
                    q = B.inputs[name].links; q = q[0].from_node if q else None; g = 0
                    while q is not None and q.type != 'TEX_IMAGE' and g < 6: l = [x for i in q.inputs for x in i.links]; q = l[0].from_node if l else None; g += 1
                    return q.image if q is not None and q.type == 'TEX_IMAGE' else None
                if B:
                    im = tx('Base Color'); e['col'] = tuple(B.inputs['Base Color'].default_value[:3]) if not im else (1, 1, 1); fi = tx('Roughness'); arr = None
                    if fi: arr = np.empty(fi.size[0] * fi.size[1] * 4, np.float32); fi.pixels.foreach_get(arr); arr = arr.reshape(-1, 4); e['rough'] = float(np.median(arr[:, 1])); e['metal'] = float(arr[:, 2].mean())
                    else: e['rough'] = float(B.inputs['Roughness'].default_value); e['metal'] = float(B.inputs['Metallic'].default_value)
                    def save(im, tag):
                        f = '/home/user/gm/mdl_' + re.sub(r'\W', '', nm) + tag + '.png'; a = np.empty(im.size[0] * im.size[1] * 4, np.float32); im.pixels.foreach_get(a); a = np.clip(a.reshape(im.size[1], im.size[0], 4)[::-1], 0, 1); a = fix(a) if fix and not tag else a; Image.fromarray((a[..., :3] * 255 + .5).astype(np.uint8)).resize((min(px, im.size[0]),) * 2 if im.size[0] == im.size[1] else (min(px, im.size[0]), int(min(px, im.size[0]) * im.size[1] / im.size[0])), Image.LANCZOS).save(f); s.sizes = {**getattr(s, 'sizes', {}), os.path.basename(f): (min(px, im.size[0]), int(min(px, im.size[0]) * im.size[1] / im.size[0]))}; return f
                    if im: e['tex'] = save(im, '')
                    if nor and tx('Normal'): e['nor'] = save(tx('Normal'), 'n'); e['bump'] = 1
                if col: e['col'] = col
                for g, v in (over or {}).items():
                    if re.search(g, m.name if m else 'x'): e.update(v)
                s.M[nm] = e
            if frame: g9 = A(frame[1], float); N9 = N / g9; N = N9 / np.maximum(np.linalg.norm(N9, axis=1, keepdims=True), 1e-9); s.C.append((nm, (P - A(frame[0], float)) * g9 + A(frame[2], float), F, U, (L - L.min(0)) * float(g9.mean()), N, s.page, s.lm)); continue
            s.C.append((nm, (P - c0) * k, F, U, (L - L.min(0)) * k, N, s.page, s.lm))
        s.lm = lm0; s.moved(n1, turn=turn, at=at); return n1
    # ---- laid out: every chart its place on the light's sheet
    def pack(s, size=2048, pages=1, pad=2):
        s.size = size; s.uv1 = [None] * len(s.C); s.fill = []
        for pg in range(pages):
            I = [i for i, c in enumerate(s.C) if c[6] == pg and not s.M[c[0]].get('unlit')]; k = s.dens if os.environ.get('DENS') == 'asked' else max(s.dens, FULL)      # (2 Jan 2027: A PAGE IS FILLED. Laid at the fineness a place asked for, a dozen rooms had five to fifteen hundredths of their page in use and a shade in them was four centimetres to a point: the packer begins at a hundred and ten points a metre, nine millimetres, and comes down until all of it fits: the same page on the phone, the shade three times as fine)
            if not I: s.fill.append(0); continue
            S = A([s.C[i][4].max(0) * s.C[i][7] for i in I])
            while True:
                W = np.maximum(2, np.ceil(S * k)).astype(int) + 2 * pad; tw = W[:, 1] > W[:, 0]; W2 = np.where(tw[:, None], W[:, ::-1], W)
                if W2[:, 0].max() > size: k *= 0.96; continue
                o = np.lexsort((-W2[:, 0], -W2[:, 1])); x = y = row = 0; pos = {}
                for j in o:
                    a, b = int(W2[j, 0]), int(W2[j, 1])
                    if x + a > size: x = 0; y += row; row = 0
                    if not row: row = b
                    pos[j] = (x, y); x += a
                if y + row <= size: break
                k *= max(0.9, math.sqrt(size / (y + row)) * 0.995)
            for j, i in enumerate(I):
                L = s.C[i][4]; e = np.maximum(L.max(0), 1e-9); a, b = W[j] - 2 * pad; t = L / e * (a, b)      # (each point of light is taken half a point INSIDE its face: taken on its very rim, where the next face begins, it came out black, and every edge wore a drawn line: Chad's R334, "hard black edges and outlines")
               
                if tw[j]: t = t[:, ::-1]
                s.uv1[i] = (t + pad + pos[j]) / size
            s.fill.append((y + row) / size); print('light sheet', pg, len(I), 'charts,', '%.1f' % k, 'points a metre, %.0f%% of its height' % (100 * (y + row) / size), flush=True)
    def mesh(s, name, keep):
        """the charts `keep` answers for, as one Blender mesh"""
        I = [i for i, c in enumerate(s.C) if keep(c)]; mats = []; V, N, U, L, F, MI = [], [], [], [], [], []; n = 0
        for i in I:
            m, P, f, uv, l, nn, pg, lm = s.C[i]
            if m not in mats: mats.append(m)
            V.append(P); N.append(nn); U.append(uv); L.append(s.uv1[i] if s.uv1[i] is not None else np.zeros((len(P), 2))); F += [tuple(n + k for k in q) for q in f]; MI += [mats.index(m)] * len(f); n += len(P)
        V, N, U, L = map(np.concatenate, (V, N, U, L)); me = bpy.data.meshes.new(name); me.from_pydata(np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1).tolist(), [], F); ix = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', ix)
        for nm, X in (('uv', U), ('lm', L)): la = me.uv_layers.new(name=nm); la.data.foreach_set('uv', X[ix].astype(np.float32).ravel())
        me.polygons.foreach_set('material_index', MI); me.polygons.foreach_set('use_smooth', [True] * len(F)); me.normals_split_custom_set_from_vertices(np.stack([N[:, 0], -N[:, 2], N[:, 1]], 1).tolist())
        for m in mats: me.materials.append(s.mat(m))
        o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); s.tris = getattr(s, 'tris', 0) + sum(len(f) - 2 for f in F); return o
    def mat(s, k):
        if 'mat:' + k in bpy.data.materials: return bpy.data.materials['mat:' + k]
        d = s.M[k]; m = bpy.data.materials.new('mat:' + k); m.use_nodes = True; T = m.node_tree; B = T.nodes['Principled BSDF']; ln = T.links.new; col = [*d.get('col', (.8, .8, .8)), 1]
        U = T.nodes.new('ShaderNodeUVMap'); U.uv_map = 'uv'; B.inputs['Roughness'].default_value = d.get('rough', .8); B.inputs['Metallic'].default_value = d.get('metal', 0)
        def pic(p, data=False): i = T.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(p, check_existing=True); i.image.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; ln(U.outputs[0], i.inputs[0]); return i
        src = None
        if d.get('tex'):
            i = pic(d['tex']); src = i.outputs[0]; x = T.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; ln(src, x.inputs[6]); x.inputs[7].default_value = col; src = x.outputs[2]
            if d.get('cut'): ln(i.outputs[1], B.inputs['Alpha'])
        if d.get('unlit'):
            E = T.nodes.new('ShaderNodeEmission'); E.inputs[1].default_value = d.get('nlamp', 0) if os.environ.get('NIGHT') else d.get('lamp', d.get('glow', 1.0))      # (lamp: what it gives the room by day; nlamp: at night; glow: how bright it is drawn)
            if src: ln(src, E.inputs[0])
            else: E.inputs[0].default_value = col
            if d.get('oneway') and not src: gm = T.nodes.new('ShaderNodeNewGeometry'); mu = T.nodes.new('ShaderNodeMath'); mu.operation = 'SUBTRACT'; mu.inputs[0].default_value = 1; vm = T.nodes.new('ShaderNodeVectorMath'); vm.operation = 'SCALE'; vm.inputs[0].default_value = tuple(col)[:3]; T.links.new(gm.outputs['Backfacing'], mu.inputs[1]); T.links.new(mu.outputs[0], vm.inputs['Scale']); T.links.new(vm.outputs[0], E.inputs[0])      # (oneway: a lamp of light alone that shines only the way it looks: up at a ceiling, and nothing more on the floor. By its colour: how strong it is, is turned lamp by lamp in the bake)
            if d.get('thru') or d.get('gobo'):      # (thru: a far view that stops no sun: the light comes from beyond the card it is painted on; gobo: nothing one sees, only the sun is stopped by it: a light thrown back by two panes across a road)
                Y = T.nodes.new('ShaderNodeLightPath'); X = T.nodes.new('ShaderNodeMixShader'); C0 = T.nodes.new('ShaderNodeBsdfTransparent'); ln(Y.outputs['Is Shadow Ray'], X.inputs[0]); ln(E.outputs[0], X.inputs[1 if d.get('thru') else 2]); ln(C0.outputs[0], X.inputs[2 if d.get('thru') else 1]); ln(X.outputs[0], T.nodes['Material Output'].inputs[0]); return m
            ln(E.outputs[0], T.nodes['Material Output'].inputs[0]); return m
        if src: ln(src, B.inputs['Base Color'])
        else: B.inputs['Base Color'].default_value = col
        if d.get('nor'): i = pic(d['nor'], True); nm = T.nodes.new('ShaderNodeNormalMap'); nm.uv_map = 'uv'; nm.inputs[0].default_value = d.get('bump', 1); ln(i.outputs[0], nm.inputs[1]); ln(nm.outputs[0], B.inputs['Normal'])
        if d.get('glow'):
            if src: ln(src, B.inputs['Emission Color'])
            else: B.inputs['Emission Color'].default_value = col
            B.inputs['Emission Strength'].default_value = d.get('nlamp', 0) if os.environ.get('NIGHT') else d['glow']
        return m
def wrong_way():
    """every face seen from behind turns bright pink: the game does not draw those, or draws the dark inside of what stands behind them"""
    for m in bpy.data.materials:
        if not m.use_nodes or 'Material Output' not in m.node_tree.nodes: continue
        T = m.node_tree; o = T.nodes['Material Output'].inputs[0]; a = o.links[0].from_socket if o.links else None; e = T.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (1, 0, .8, 1); e.inputs[1].default_value = 3; x = T.nodes.new('ShaderNodeMixShader'); g = T.nodes.new('ShaderNodeNewGeometry'); w = T.nodes.new('ShaderNodeLightPath'); u = T.nodes.new('ShaderNodeMath'); u.operation = 'MULTIPLY'; T.links.new(g.outputs['Backfacing'], u.inputs[0]); T.links.new(w.outputs['Is Camera Ray'], u.inputs[1]); T.links.new(u.outputs[0], x.inputs[0]); (T.links.new(a, x.inputs[1]) if a else None); T.links.new(e.outputs[0], x.inputs[2]); T.links.new(x.outputs[0], o)
def behind(S, cams, w=480, h=270, fov=72):
    """WHICH PIECES ARE SEEN FROM BEHIND, by name: a ray a few points apart through each of the set's shots; the first thing met that turns its back is named (its paint, where it stands, the lines of the set that made it). wrong_way() shows where, this says what"""
    from mathutils.bvhtree import BVHTree; from mathutils import Vector; import collections
    V, F, own = [], [], []; n = 0
    for i, c in enumerate(S.C):
        d = S.M[c[0]]
        if c[6] == 9 or d.get('two') or d.get('cut') or d.get('kind') in ('glass', 'pane'): continue
        V += c[1].tolist(); F += [tuple(n + k for k in f) for f in c[2]]; own += [i] * len(c[2]); n += len(c[1])
    T = BVHTree.FromPolygons(V, F); H = collections.Counter(); K = {}
    for name, (eye, at) in cams.items():
        e = np.array(eye, float); f = np.array(at, float) - e; f /= np.linalg.norm(f); r = np.cross(f, (0, 1, 0)); r /= np.linalg.norm(r); u = np.cross(r, f); t = math.tan(math.radians(fov / 2))
        for y in range(h):
            for x in range(w):
                d = f + r * ((x + .5) / w * 2 - 1) * t * w / h + u * (1 - (y + .5) / h * 2) * t; d /= np.linalg.norm(d); p, nn, k, _ = T.ray_cast(Vector(e), Vector(d))
                if k is not None and nn.dot(Vector(d)) > 1e-3: i = own[k]; key = (S.C[i][0], tuple(S.src.get(i, ())[1:5])); H[key] += 1; K.setdefault(key, (name, S.C[i][1].mean(0).round(2).tolist(), np.ptp(S.C[i][1], 0).round(2).tolist()))
    for k, v in H.most_common(40): print('BEHIND', v, k[0], 'lines', k[1], *K[k])
    print('BEHIND in all', sum(H.values()), 'of', w * h * len(cams))
def fresh(): bpy.ops.wm.read_factory_settings(use_empty=True); return bpy.context.scene
def stand(s, only_bake=False):
    """the models of others, standing in the Blender scene"""
    cache = {}
    for t in s.things:
        if only_bake and not t['bake']: continue
        f = t['file']
        if f not in cache:
            old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f); new = [o for o in bpy.data.objects if o not in old]; M = [o for o in new if o.type == 'MESH']; bpy.context.view_layer.update()
            P = np.concatenate([A([o.matrix_world @ v.co for v in o.data.vertices]) for o in M]); cache[f] = ([(o.data, o.matrix_world.copy()) for o in M], P.min(0), P.max(0)); [bpy.data.objects.remove(o) for o in new]
        L, lo, hi = cache[f]; sz = hi - lo; k = t['k'] or (t['h'] / sz[2] if t['h'] else t['w'] / sz[0] if t['w'] else t['d'] / sz[1] if t['d'] else 1.0); t['k'] = float(k); c = (lo + hi) / 2; t['foot'] = [float(c[0]), float(lo[2]), float(-c[1])]
        x, y, z = t['at']; W = Matrix.Translation((x, -z, y)) @ Matrix.Rotation(t['ry'], 4, 'Z') @ Matrix.Scale(k, 4) @ Matrix.Translation((-c[0], -c[1], -lo[2]))
        for i, (d, m) in enumerate(L):
            if t['only'] and not __import__('re').search(t['only'], ' '.join([d.name] + [q.name for q in d.materials if q])): continue
            o = bpy.data.objects.new('thing', d); o.matrix_world = W @ m; bpy.context.scene.collection.objects.link(o)
def day(sun, power=4.0, sky=None, turn=0.0, k=1.0, col=(1, .93, .82), soft=2.6):
    if sky and sky.endswith('sky2.hdr') and not turn: turn = math.atan2(.56, -.828) - math.atan2(-sun[2], sun[0])      # (its own sun is taken out of it: with two suns no wall had a shade side. The glow round where it was stands where the set's sun is)
    sc = bpy.context.scene; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; T = w.node_tree; B = T.nodes['Background']; B.inputs[1].default_value = k
    if sky: e = T.nodes.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(sky, check_existing=True); mp = T.nodes.new('ShaderNodeMapping'); tc = T.nodes.new('ShaderNodeTexCoord'); mp.inputs['Rotation'].default_value = (0, 0, turn); T.links.new(tc.outputs['Generated'], mp.inputs[0]); T.links.new(mp.outputs[0], e.inputs[0]); T.links.new(e.outputs[0], B.inputs[0])
    else: B.inputs[0].default_value = (.55, .72, 1, 1)
    L = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); L.data.energy = power; L.data.color = col; L.data.angle = math.radians(soft); d = Vector((sun[0], -sun[2], sun[1])); L.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); sc.collection.objects.link(L); return L
def look(out, eye, at, w=390, h=844, fov=72.0, n=40, exposure=0.0, roll=0, m=None):
    """through his lens: fov is up and down, as the game's"""
    sc = bpy.context.scene; c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera = c; c.data.sensor_fit = 'VERTICAL'; c.data.angle_y = math.radians(fov); c.data.clip_end = 2000; c.data.clip_start = 0.05
    e = Vector((eye[0], -eye[2], eye[1])); t = Vector((at[0], -at[2], at[1])); c.location = e; c.rotation_euler = (t - e).to_track_quat('-Z', 'Y').to_euler(); m and setattr(c, 'matrix_world', Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))) @ Matrix([m[i::4] for i in range(4)])); r = sc.render; r.engine = 'CYCLES'; sc.cycles.samples = n; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5; sc.cycles.use_adaptive_sampling = True
    r.resolution_x = w; r.resolution_y = h; r.resolution_percentage = 100; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = exposure; r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 92; r.filepath = out; r.use_persistent_data = True
    t0 = time.time(); bpy.ops.render.render(write_still=True); print('LOOK', out, '%.0fs' % (time.time() - t0), flush=True)
def stand_occ(file):
    """what already stands in the room, for its shade (tools/stage/occ.py): one mesh a colour, as it stands in the game"""
    z = np.load(file); V = z['v'].astype(np.float32) / (float(z['k']) if 'k' in z.files else 2000); F, O, C = z['f'].astype(np.int64), z['o'], z['c'] / 255.0; key = (C * 12).round().astype(int) @ A([169, 13, 1]); n = 0
    for k in np.unique(key):
        f = F[np.isin(O, np.where(key == k)[0])]; u, ix = np.unique(f, return_inverse=True); me = bpy.data.meshes.new('occ'); p = V[u]; me.from_pydata(np.stack([p[:, 0], -p[:, 2], p[:, 1]], 1).tolist(), [], ix.reshape(-1, 3).tolist()); m = bpy.data.materials.new('occ%d' % k); m.use_nodes = True; B = m.node_tree.nodes['Principled BSDF']; B.inputs['Base Color'].default_value = [*C[key == k].mean(0), 1]; B.inputs['Roughness'].default_value = .6; me.materials.append(m); bpy.context.scene.collection.objects.link(bpy.data.objects.new('occ', me)); n += 1
    print('of the room as it stands:', len(C), 'things', len(F), 'triangles')
def twin(js, n=32, exposure=0.0):
    """THE GAME'S OWN PICTURE, TAKEN AGAIN HERE from the very same lens (tools/place/see.mjs with TWIN=<the place's key> writes <picture>.json beside each picture): <picture>-blender.jpg. What the game's lacks beside it is what is left to do"""
    J = json.load(open(js)); sc = bpy.context.scene; c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera = c; W, H = J['size']; k = min(1, 960 / max(W, H)); look(js[:-5] + '-blender.jpg', (0, 0, 0), (0, 0, -1), w=int(W * k), h=int(H * k), fov=J['fov'], n=n, exposure=exposure, m=J['m'])
# ================================================================ THE LIGHT, worked out once by following it: the sky's and what every wall, floor and lamp throws back (three colours), and how much of the sun each point sees (the fourth)
def card():
    """a graphics card where there is one (the rented one: tools/gpu/pod.py); else the processor, as ever"""
    try:
        pr = bpy.context.preferences.addons['cycles'].preferences
        try: old = int(__import__('subprocess').check_output(['nvidia-smi', '--query-gpu=driver_version', '--format=csv,noheader'], text=True).split('.')[0]) < 570      # (1 Jan 2027: under driver 550 Blender 5.2's OptiX program would not build: nothing was lit, nothing was said, and a whole camp came home black)
        except Exception: old = False
        for kind in (('CUDA',) if old else ('OPTIX', 'CUDA')):
            pr.compute_device_type = kind; pr.refresh_devices(); on = [x for x in pr.devices if x.type == kind]
            if on: [setattr(x, 'use', x.type == kind) for x in pr.devices]; bpy.context.scene.cycles.device = 'GPU'; return kind
    except Exception as e: print('no card:', str(e)[:90])
    return 'CPU'
def bake(s, out, pages, spp=96, sun_spp=32, sun=(0, 1, 0), power=4.0, size=2048):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; print('on', card()); cy.use_adaptive_sampling = False; cy.max_bounces = 4; cy.diffuse_bounces = 4; cy.glossy_bounces = 1; cy.caustics_reflective = cy.caustics_refractive = False; sc.render.bake.margin = 0; cy.seed = int(os.environ.get('SEED') or 0); sc.render.bake.use_clear = True; L = bpy.data.objects['sun']; W = sc.world.node_tree.nodes['Background'].inputs[1]
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: B = m.node_tree.nodes['Principled BSDF'].inputs; B['Metallic'].default_value = 0; [m.node_tree.links.remove(k) for k in list(B['Metallic'].links)]
    if os.environ.get('GROUPS'): pages = {k: v for k, v in pages.items() if k in os.environ['GROUPS'].split()}
    for name, o in pages.items():
        im = bpy.data.images.new('lm' + name, size, size, alpha=False, float_buffer=True); im.colorspace_settings.name = 'Non-Color'
        for m in o.data.materials: n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = im; [setattr(q, 'select', False) for q in m.node_tree.nodes]; n.select = True; m.node_tree.nodes.active = n
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; o.data.uv_layers.active = o.data.uv_layers['lm']; o.data.uv_layers['lm'].active_render = True; got = {}
        for what, n, f in (('all', spp, {'DIRECT', 'INDIRECT'}), ('sun', sun_spp, {'DIRECT'})):
            if not n: got[what] = np.zeros((size, size, 3), np.float32); continue      # (a night by the moon: its light stays in the sheet, there is no sun to take out)
            t = time.time(); cy.samples = n; k = W.default_value; em = []
            if what == 'sun':
                W.default_value = 0
                for m in bpy.data.materials:
                    if not m.use_nodes: continue
                    for q in m.node_tree.nodes:
                        if q.type == 'EMISSION': em.append((q.inputs[1], q.inputs[1].default_value)); q.inputs[1].default_value = 0
                        if q.type == 'BSDF_PRINCIPLED': em.append((q.inputs['Emission Strength'], q.inputs['Emission Strength'].default_value)); q.inputs['Emission Strength'].default_value = 0
            a = np.zeros(size * size * 4, np.float32)
            for again in range(4):      # (2 Jan 2027: A CARD WHOSE MEMORY IS SPENT BAKES BLACK AND SAYS NOTHING: five of a bedroom's eight sheets came home empty, and it was wondered at for an hour why its lamps lit nothing. A sheet with no light at all is asked again, and if it stays black the whole run stops and says so)
                if again: print('BAKE', name, what, 'CAME BACK BLACK: asked again in half a minute', flush=True); time.sleep(30)
                bpy.ops.object.bake(type='DIFFUSE', pass_filter=f, use_clear=True, margin=0); im.pixels.foreach_get(a)
                if what == 'sun' or os.environ.get('BLACKOK') or a.reshape(-1, 4)[:, :3].max() > 0: break
            else: raise SystemExit('BAKE ' + name + ' GIVES NO LIGHT AT ALL after four tries: is the card full, or the lamp shut in?')
            W.default_value = k; [setattr(i, 'default_value', v) for i, v in em]; got[what] = a.reshape(size, size, 4)[..., :3].copy(); print('BAKE', name, what, n, 'samples %.0fs' % (time.time() - t), flush=True)
        if getattr(s, 'evenly', None) and not os.environ.get('NIGHT'):      # (a dark place's own even light, soft in every corner: how much of the open each point has within a few metres: laid to its light as it is laid down)
            sc.world.light_settings.distance = s.evenly[1]; cy.samples = 192; bpy.ops.object.bake(type='AO', use_clear=True, margin=0); a = np.empty(size * size * 4, np.float32); im.pixels.foreach_get(a); got['ao'] = a.reshape(size, size, 4)[..., :3].copy()
        np.savez_compressed(out + name + ('.' + os.environ['SEED'] if os.environ.get('SEED') else '') + '.npz', **{k: v.astype(np.float16) for k, v in got.items()})
def clean(a, full):
    """the grain taken out of worked-out light by a tool made for it (Open Image Denoise, its lightmap filter); full: where the sheet holds anything; what lies between is filled from the nearest face first"""
    import ctypes, glob; from scipy.ndimage import distance_transform_edt
    if 'oidn' not in sys.modules: [ctypes.CDLL(f, ctypes.RTLD_GLOBAL) for f in glob.glob(os.path.join(os.path.dirname(bpy.__file__), 'lib', 'libtbb.so.12'))[:1]]
    import oidn; i = distance_transform_edt(~full, return_distances=False, return_indices=True); a = np.ascontiguousarray(a[i[0], i[1]], np.float32); r = np.zeros_like(a); h, w = a.shape[:2]; d = oidn.NewDevice(); oidn.CommitDevice(d); f = oidn.NewFilter(d, 'RTLightmap'); oidn.SetSharedFilterImage(f, 'color', a, oidn.FORMAT_FLOAT3, w, h); oidn.SetSharedFilterImage(f, 'output', r, oidn.FORMAT_FLOAT3, w, h); oidn.CommitFilter(f); oidn.ExecuteFilter(f); e = oidn.GetDeviceError(d); oidn.ReleaseFilter(f); oidn.ReleaseDevice(d)
    if not np.isfinite(r).all() or r.max() <= 0: raise SystemExit('the light could not be cleaned: %s' % (e,))
    return r
def lattice(p, seed):
    """soft noise, 0..1, at many points at once"""
    i = np.floor(p).astype(np.int64); f = (p - i).astype(np.float32); f = f * f * (3 - 2 * f); r = 0
    for c in range(8):
        d = [(c >> k) & 1 for k in range(3)]; h = (i[..., 0] + d[0]) * 374761393 + (i[..., 1] + d[1]) * 668265263 + (i[..., 2] + d[2]) * 2147483647 + seed * 1274126177; h = (h ^ (h >> 13)) * 1274126177; h = ((h ^ (h >> 16)) & 0xffff).astype(np.float32) / 65535; r = r + h * np.prod([f[..., k] if d[k] else 1 - f[..., k] for k in range(3)], 0)
    return r
def weather(s, pgs, ground=0.0):
    """WHAT RAIN AND YEARS LEAVE ON A WALL (Chad's R336: "like a cartoon game"; a wall of one clean colour is what makes it so): streaks under every ledge the rain runs from, blotches, a dark foot where it splashes, dust along a roof. One number a point of light (1 clean), laid into the light itself: nothing for the game to do. A paint's `dirt` says how much (0 none; a wall 1)"""
    from mathutils.bvhtree import BVHTree; V, F, k = [], [], 0
    for C in s.C:
        if C[1] is None or s.M[C[0]].get('unlit') or s.M[C[0]].get('kind') == 'pane' or C[0] == 'lawn' and C[6] == 9: continue
        V += [tuple(p) for p in C[1]]; F += [tuple(k + j for j in f) for f in C[2]]; k += len(C[1])
    T = BVHTree.FromPolygons(V, F); n = s.size; out = {}; UP = Vector((0, 1, 0))
    for i, C in enumerate(s.C):
        if C[6] not in pgs or s.uv1[i] is None: continue
        m = s.M[C[0]]; d = m.get('dirt', 0 if m.get('kind') in ('glass', 'pane') or m.get('unlit') else 1.0)
        if not d: continue
        u = s.uv1[i] * n; x0, y0 = np.floor(u.min(0) + 1e-4).astype(int); x1, y1 = np.ceil(u.max(0) - 1e-4).astype(int); x1, y1 = max(x1, x0 + 1), max(y1, y0 + 1)
        if (x1 - x0) * (y1 - y0) < 12: continue
        X = np.linalg.lstsq(np.c_[u, np.ones(len(u))], C[1], rcond=None)[0]; yy, xx = np.mgrid[y0:y1, x0:x1] + .5; p = (np.stack([xx, yy, np.ones_like(xx)], -1) @ X).astype(np.float32); N = C[5].mean(0); k = 1.0; big = lattice(p * .28 + 7, 3) * .6 + lattice(p * .9 + 3, 5) * .4; fine = lattice(p * 3.1, 9)
        if abs(N[1]) < .35:                                                                          # a wall
            a = p[..., 0] * abs(N[2]) + p[..., 2] * abs(N[0]); g = np.stack([a, p[..., 1], p[..., 2] * 0], -1); st = lattice(g * (5.2, .22, 1), 11) * .55 + lattice(g * (13.0, .5, 1) + 5, 13) * .45; st = np.clip((st - .46) / .30, 0, 1)
            hs, ws = min(6, max(2, int(np.ptp(p[..., 1]) / .7) + 1)), min(10, max(2, int(np.ptp(a) / 1.1) + 1)); L = np.zeros((hs, ws), np.float32); q = lambda r, c: p[min(p.shape[0] - 1, int((r + .5) / hs * p.shape[0])), min(p.shape[1] - 1, int((c + .5) / ws * p.shape[1]))]
            for r in range(hs):
                for c in range(ws): w = q(r, c); h = T.ray_cast(Vector([float(v) for v in w]) + Vector([float(v) for v in N]) * .035, UP, 5.0); L[r, c] = math.exp(-h[3] / 1.5) if h[0] is not None else .34
            from PIL import Image as I_; L = np.asarray(I_.fromarray(L).resize((p.shape[1], p.shape[0]), I_.BILINEAR))
            foot = np.exp(-np.maximum(p[..., 1] - ground, 0) / .28) * (.5 + .8 * fine) if p[..., 1].min() < ground + 1.2 else 0; k = 1 - d * np.clip(.40 * st * L + .13 * np.clip(big - .42, 0, 1) / .4 + .035 * fine + .26 * foot, 0, .62)
        elif N[1] > 0: k = 1 - d * np.clip(.24 * np.clip(big - .40, 0, 1) / .4 + .06 * fine, 0, .5)            # a floor, a roof, the top of a ledge
        else: k = 1 - d * np.clip(.12 * np.clip(big - .45, 0, 1) / .4 + .02 * fine, 0, .3)
        out[i] = np.asarray(k, np.float32)
    return out
def evened(s, R, box_, T, small=.09, reach=.45):
    """a small piece of a moulding whose few points happen to lie inside its neighbour is black, or white where one ray found a lamp: it takes the light of the pieces round it that look the same way (1 Jan 2027: a row of shophouses, its capitals, brackets and bevels black and white at random)"""
    from scipy.spatial import cKDTree; n = len(R); ctr = np.zeros((n, 3)); nor = np.zeros((n, 3)); ar = np.zeros(n); val = np.zeros((n, 3)); W = A([.2126, .7152, .0722])
    for k, (i, C) in enumerate(R):
        x0, y0, x1, y1 = box_(i); ctr[k] = C[1].mean(0); v = C[5].mean(0); nor[k] = v / max(1e-9, np.linalg.norm(v)); ar[k] = max(1e-5, float(np.prod(np.ptp(C[4], 0)))); val[k] = T[y0:y1, x0:x1].mean((0, 1))
    lum = val @ W; tree = cKDTree(ctr); did = 0
    for k in np.nonzero(ar < small)[0]:
        J = A([j for j in tree.query_ball_point(ctr[k], reach) if j != k], int)
        if len(J) < 3: continue
        J = J[nor[J] @ nor[k] > .8]
        if len(J) < 3: continue
        w = np.sqrt(np.minimum(ar[J], .2)) * np.exp(-(((ctr[J] - ctr[k]) ** 2).sum(1)) / (2 * .18 ** 2)) + 1e-9; at = lambda I_, f: (lambda o, c: float(lum[J][I_][o][np.searchsorted(c, c[-1] * f)]))(np.argsort(lum[J][I_]), np.cumsum(w[I_][np.argsort(lum[J][I_])])); every = np.arange(len(J)); hi = at(every, .8); live = every[lum[J] > .25 * hi]; med = at(live, .5) if len(live) else 0      # (what lies buried in a wall is black and has no say: a window's head, rightly lit, had been darkened to the buried pieces behind it)
        if med <= 1e-5: continue
        r = lum[k] / med
        if r >= .4 and lum[k] <= 3 * hi: continue      # (only what is black, or white, among its own kind: a face a little lighter than its neighbour is as it should be)
        g = np.abs(np.log(np.maximum(lum[J], 1e-6) / med)) < .7; tone = (val[J][g] * w[g][:, None]).sum(0) / w[g].sum() if g.any() else val[J].mean(0); tone = tone / max(1e-6, float(tone @ W)); x0, y0, x1, y1 = box_(R[k][0]); aim = med * .85 if r < .4 else hi * 1.2; t = T[y0:y1, x0:x1]; l = t @ W; T[y0:y1, x0:x1] = (tone * aim * np.clip(l / max(1e-6, float(l.mean())), .6, 1.5)[..., None]).astype(np.float32); did += 1
    print('pieces evened with those round them:', did, 'of', n)
def sheet(s, out, name, pgs, sun, power, col, top=1.7, soft=.5):
    """the baked light made one picture: its grain smoothed inside each face alone, the sun's part turned to how much of the sun is seen, the edges carried out a point"""
    from scipy.ndimage import gaussian_filter; from PIL import Image; z = np.load(out + name + '.npz'); T, D = z['all'].astype(np.float32), z['sun'].astype(np.float32); T = T + z['ao'].astype(np.float32) * A(s.evenly[0], np.float32) if 'ao' in z.files and getattr(s, 'evenly', None) else T; n = s.size; RGB = np.zeros((n, n, 3), np.float32); A1 = np.zeros((n, n), np.float32); d = unit(sun); c = A(col) * power / math.pi; full = np.zeros((n, n), bool)
    for i, C in enumerate(s.C):
        if C[6] in pgs and s.uv1[i] is not None: u = s.uv1[i] * n; x0, y0 = np.floor(u.min(0) + 1e-4).astype(int); x1, y1 = np.ceil(u.max(0) - 1e-4).astype(int); full[y0:max(y1, y0 + 1), x0:max(x1, x0 + 1)] = True
    from scipy.ndimage import distance_transform_edt; hit = T.sum(-1) > 0; mean = {}                    # (a point on a face's very edge that no ray was sent from takes the light of the point beside it ON THE SAME FACE, or a dark line runs along every joint; from another face it brought specks of sun into a roof)
    R = [(i, C) for i, C in enumerate(s.C) if C[6] in pgs and s.uv1[i] is not None]; box_ = lambda i: (lambda u: (int(np.floor(u.min(0)[0] + 1e-4)), int(np.floor(u.min(0)[1] + 1e-4)), int(max(np.ceil(u.max(0)[0] - 1e-4), np.floor(u.min(0)[0] + 1e-4) + 1)), int(max(np.ceil(u.max(0)[1] - 1e-4), np.floor(u.min(0)[1] + 1e-4) + 1))))(s.uv1[i] * n); bare = 0
    for i, C in R:
        x0, y0, x1, y1 = box_(i); h = hit[y0:y1, x0:x1]
        if h.all(): (mean.setdefault(C[0], []).append((T[y0:y1, x0:x1].mean((0, 1)), D[y0:y1, x0:x1].mean((0, 1)))) if len(mean.get(C[0], [])) < 400 else None); continue
        if h.any(): j = distance_transform_edt(~h, return_distances=False, return_indices=True); T[y0:y1, x0:x1] = T[y0:y1, x0:x1][j[0], j[1]]; D[y0:y1, x0:x1] = D[y0:y1, x0:x1][j[0], j[1]]
    for i, C in R:
        x0, y0, x1, y1 = box_(i)
        if not hit[y0:y1, x0:x1].any() and mean.get(C[0]): T[y0:y1, x0:x1] = np.median([m[0] for m in mean[C[0]]], 0); D[y0:y1, x0:x1] = 0; bare += 1
    print('faces no ray was sent from:', bare, 'of', len(R))
    raw = np.maximum(T - D, 0); T = clean(raw, full); D = clean(D, full)
    # NOWHERE IS WHOLLY BLACK (2 Jan 2027, Chad's R440, "What's with the black missing things"; R395): four bounces of light leave the side of a desk's drawers, the back of a cabinet, the wall behind a clock at nothing at all, and in no room is that so: light goes round for ever. The deepest shade of a place keeps four hundredths of its middle light, in its colour; what is lit
    # by more than that is as it was (the two are laid together as squares are)
    if full.any() and not os.environ.get('NOFLOOR'): q9 = T[full]; l9 = q9 @ A([.2126, .7152, .0722], np.float32); w9 = l9 > 1e-5; f9 = .04 * np.median(l9[w9]) if w9.any() else 0; h9_ = q9[w9].mean(0) / max(1e-9, float(l9[w9].mean())) if w9.any() else A([1, 1, 1], np.float32); T[full] = np.sqrt(q9 ** 2 + (f9 * h9_) ** 2); print('the floor of its shade: %.4f' % f9)
    if getattr(s, 'evened', 0): evened(s, R, box_, T, small=float(s.evened))
    # a plant on two crossed cards (`even`): a leaf lets the light through, a card does not, and one of the two came out black. Both take the light the two have together, a little of their own kept
    pair = [i for i, C in R if s.M[C[0]].get('even')]
    for a, b in zip(pair[::2], pair[1::2]):
        xa, xb = box_(a), box_(b); k = s.M[s.C[a][0]]['even']; mt = (T[xa[1]:xa[3], xa[0]:xa[2]].mean((0, 1)) + T[xb[1]:xb[3], xb[0]:xb[2]].mean((0, 1))) / 2; md = (D[xa[1]:xa[3], xa[0]:xa[2]].mean((0, 1)) + D[xb[1]:xb[3], xb[0]:xb[2]].mean((0, 1))) / 2
        for x0, y0, x1, y1 in (xa, xb): T[y0:y1, x0:x1] = T[y0:y1, x0:x1] * (1 - k) + mt * 1.25 * k; D[y0:y1, x0:x1] = D[y0:y1, x0:x1] * (1 - k) + md * 1.5 * k
    OLD = weather(s, pgs, getattr(s, 'ground', 0.0)) if not os.environ.get('CLEAN') else {}
    for i, C in enumerate(s.C):
        if C[6] not in pgs or s.uv1[i] is None: continue
        u = s.uv1[i] * n; x0, y0 = np.floor(u.min(0) + 1e-4).astype(int); x1, y1 = np.ceil(u.max(0) - 1e-4).astype(int); x1, y1 = max(x1, x0 + 1), max(y1, y0 + 1); t, g = T[y0:y1, x0:x1], D[y0:y1, x0:x1]; cos = float(np.clip(C[5].mean(0) @ d, 0, 1)); k = min(soft, max(0, min(t.shape[:2]) / 6)); ind = t; gy = s.M[C[0]].get('grey')
        if s.M[C[0]].get('lift'): ind = ind * s.M[C[0]]['lift']                                   # (a place half roof and half sky, drawn with its shade lifted: what stands under the sky is not lifted with it)
        if gy: ind = ind * (1 - gy) + (ind @ A([.30, .59, .11], np.float32))[..., None] * gy      # (what a strong colour near it throws on it, held down: a white ceiling stays white)
        if k > .3: ind = np.stack([gaussian_filter(ind[..., j], k, mode='nearest') for j in range(3)], 2); g = np.stack([gaussian_filter(g[..., j], min(.6, k), mode='nearest') for j in range(3)], 2)
        if C[2] and len(C[2]) > 1 and np.ptp(C[5], 0).max() > .02: vis = np.clip(g[..., 1] / (c[1] * .55), 0, 1)                      # (a round thing: its faces turn)
        else: vis = np.clip(g[..., 1] / max(1e-4, c[1] * cos), 0, 1) if cos > .03 else np.zeros(g.shape[:2])
        if i in OLD: ind = ind * (1 - (1 - OLD[i])[..., None] * A([.92, 1.0, 1.10], np.float32)); vis = vis * OLD[i]
        if getattr(s, 'wash', None) and s.M[C[0]].get('wash') and C[2]:      # (1 Jan 2027: a ground that is walked and driven on, `wash` in its paint: the set's own function says at each point how much of each colour stays: trodden ways, ruts, wet earth round a puddle, leaf mould)
            X = np.linalg.lstsq(np.c_[u, np.ones(len(u))], C[1], rcond=None)[0]; yy, xx = np.mgrid[y0:y1, x0:x1] + .5; w_ = np.asarray(s.wash((np.stack([xx, yy, np.ones_like(xx)], -1) @ X).astype(np.float32)), np.float32) * s.M[C[0]]['wash'] + (1 - s.M[C[0]]['wash']); ind = ind * w_; vis = np.clip(vis * (w_ @ A([.30, .59, .11], np.float32)), 0, 1)
        p = 2; Y0, Y1, X0, X1 = y0 - p, y1 + p, x0 - p, x1 + p; ys, xs = np.clip(np.arange(Y0, Y1), y0, y1 - 1) - y0, np.clip(np.arange(X0, X1), x0, x1 - 1) - x0; a, b = max(0, Y0), max(0, X0); RGB[a:Y1, b:X1] = ind[ys][:, xs][a - Y0:, b - X0:][:n - a, :n - b]; A1[a:Y1, b:X1] = vis[ys][:, xs][a - Y0:, b - X0:][:n - a, :n - b]
    top = max(top.values()) if isinstance(top, dict) else top; v = np.clip(RGB / top, 0, 1); v = np.where(v <= .0031308, v * 12.92, 1.055 * v ** (1 / 2.4) - .055); Image.fromarray((np.clip(v[::-1], 0, 1) * 255 + .5).astype(np.uint8), 'RGB').save(out + name + '.png'); np.save(out + name + '-sun.npy', A1.astype(np.float16)); return RGB, A1      # (the sun's part goes in a picture of its own, a page a colour: as the fourth number of this one a browser darkens the other three by it)
def sun_out(path, V):
    """how much of the sun each point sees, a page a colour, kept exact (a browser must not smear one page into another) in thirty-two steps: half the bytes, no step to be seen"""
    from PIL import Image; V = list(V) + [V[0] * 0] * (3 - len(V)); Image.fromarray((np.round(np.clip(np.dstack(V[:3])[::-1], 0, 1) * 32) / 32 * 255 + .5).astype(np.uint8), 'RGB').save(path, lossless=True, quality=80, method=4)
def write(out, objs):
    for o in objs:                                                                               # (only the names of the paints go out: the game has its own)
        for i, m in enumerate(o.data.materials):
            n = m.name.replace('old:', ''); m.name = 'old:' + n
            if n not in bpy.data.materials: bpy.data.materials.new(n)
            o.data.materials[i] = bpy.data.materials[n]
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in objs]; bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_materials='EXPORT', export_image_format='NONE', export_normals=True, export_texcoords=True, export_attributes=False, export_animations=False, export_yup=True); print('OUT', out, os.path.getsize(out) // 1024, 'KB', flush=True)
def round_look(out, eye, w=512, n=48, exposure=-.7):
    """all that is seen from one spot, laid out flat: what the place's glass gives back"""
    sc = bpy.context.scene; c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera = c; c.data.type = 'PANO'
    try: c.data.panorama_type = 'EQUIRECTANGULAR'
    except Exception: c.data.cycles.panorama_type = 'EQUIRECTANGULAR'
    c.location = (eye[0], -eye[2], eye[1]); c.rotation_euler = Vector((1, 0, 0)).to_track_quat('-Z', 'Y').to_euler(); r = sc.render; r.engine = 'CYCLES'; sc.cycles.samples = n; sc.cycles.use_denoising = True; r.resolution_x = w; r.resolution_y = w // 2; sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = exposure; r.image_settings.file_format = 'PNG'; r.filepath = out; bpy.ops.render.render(write_still=True); print('ENV', out, flush=True)
SURL = [0, .256, .416, .553, .676, .790, .898, 1.0]      # (how rough each of the eight rounds is: lod = 7 * rough ** 1.43, src/props/baked.mjs says the same)
def surround(out, eyes, w=512, n=96):
    """WHAT A SURFACE GIVES BACK (2 Jan 2027, Chad's R454: "There is no proper physical based rendering in our game"). All that is seen from a spot, laid out flat, WITH ITS LAMPS AS STRONG AS THEY ARE (round_look keeps a picture of them, white at the most: a lamp in a floor was no brighter than the ceiling round it), and the same seven times over, each as a rougher surface gives it back (GGX, as the paint's own light is), so a tile, a varnished board and a wall each look up the one that is theirs. Kept as the logarithm of the light, 15 stops in a byte; as the six sides of a cube, a room a band"""
    from PIL import Image; W = []
    for m in bpy.data.materials:      # (a day beyond a door is given for the light it sends in, many times what one sees of it: in a floor it stands as it is seen, twice as bright as a white wall, or the floor is a white sheet)
        if m.name.startswith('mat:day') and m.use_nodes: [setattr(n.inputs[1], 'default_value', min(n.inputs[1].default_value, 2.2)) for n in m.node_tree.nodes if n.type == 'EMISSION']
    for i, eye in enumerate(eyes):
        sc = bpy.context.scene; c = bpy.data.objects.new('camx%d' % i, bpy.data.cameras.new('camx%d' % i)); sc.collection.objects.link(c); sc.camera = c; c.data.type = 'PANO'
        try: c.data.panorama_type = 'EQUIRECTANGULAR'
        except Exception: c.data.cycles.panorama_type = 'EQUIRECTANGULAR'
        c.location = (eye[0], -eye[2], eye[1]); c.rotation_euler = Vector((1, 0, 0)).to_track_quat('-Z', 'Y').to_euler(); r = sc.render; r.engine = 'CYCLES'; sc.cycles.samples = n; sc.cycles.use_denoising = True; r.resolution_x = w; r.resolution_y = w // 2; r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '32'; f = out[:-5] + '-%d.exr' % i; r.filepath = f; bpy.ops.render.render(write_still=True)
        m = bpy.data.images.load(f); a = np.empty(m.size[0] * m.size[1] * 4, np.float32); m.pixels.foreach_get(a); a = a.reshape(m.size[1], m.size[0], 4)[::-1, :, :3]; bpy.data.images.remove(m); os.remove(f); W.append(rounds(np.clip(a, 0, 64), w)); print('ROUND', i, 'middle %.3f' % float(W[-1][-1].mean()), 'brightest %.1f' % float(a.max()), flush=True)
    sheet_rounds(out, W, w)
FACE = ((lambda a, b: (1 + 0 * a, -b, -a)), (lambda a, b: (-1 + 0 * a, -b, a)), (lambda a, b: (a, 1 + 0 * a, b)), (lambda a, b: (a, -1 + 0 * a, -b)), (lambda a, b: (a, -b, 1 + 0 * a)), (lambda a, b: (-a, -b, -1 + 0 * a)))      # (the six sides as the card itself lays them: +x -x +y -y +z -z)
def six(R, z):
    """one of the eight rounds as the six sides of a cube, z points a side"""
    h, v = R.shape[:2]; g = (np.arange(z) + .5) / z * 2 - 1; a, b = np.meshgrid(g, g); O = []
    for f in FACE:
        d = np.stack(f(a, b), -1); d /= np.linalg.norm(d, axis=-1, keepdims=True); x = (np.arctan2(d[..., 2], d[..., 0]) / (2 * math.pi) + .5) * v - .5; y = (.5 - np.arcsin(np.clip(d[..., 1], -1, 1)) / math.pi) * h - .5; x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); fx = (x - x0)[..., None]; fy = (y - y0)[..., None]; q = lambda i, j: R[np.clip(j, 0, h - 1), i % v]
        O.append((q(x0, y0) * (1 - fx) + q(x0 + 1, y0) * fx) * (1 - fy) + (q(x0, y0 + 1) * (1 - fx) + q(x0 + 1, y0 + 1) * fx) * fy)
    return O
def sheet_rounds(out, W, w=512):
    """a room a band: the sharpest's six sides in a row, 128 points each, and the seven softer, each half the size, in the row beneath"""
    from PIL import Image; Z = w // 4; im = np.zeros(((Z + Z // 2) * len(W), Z * 6, 3), np.float32)
    for j, R in enumerate(W):
        y = (Z + Z // 2) * j; x = 0
        for k in range(8):
            z = Z >> k
            for f, a in enumerate(six(R[k], z)): im[y + (Z if k else 0):y + (Z if k else 0) + z, x + f * z:x + f * z + z] = a
            x = x + z * 6 if k else 0
    e = np.clip((np.log2(np.maximum(im, 2 ** -9)) + 9) / 15, 0, 1); Image.fromarray((e * 255 + .5).astype(np.uint8), 'RGB').save(out, quality=92, method=6); print('SURROUND', out, os.path.getsize(out) // 1024, 'KB', flush=True)
def rounds(a, w=512, M=160):
    """the eight of them, each from the sharpest: M looks a point, spread as GGX spreads them, each into a softened copy as wide as the look stands for"""
    def half(q): return (q[::2, ::2] + q[1::2, ::2] + q[::2, 1::2] + q[1::2, 1::2]) / 4
    src = [a]; R = [a]
    while src[-1].shape[0] > 2: src.append(half(src[-1]))
    def look(q, d):
        h, v = q.shape[:2]; x = (np.arctan2(d[..., 2], d[..., 0]) / (2 * math.pi) + .5) * v - .5; y = (.5 - np.arcsin(np.clip(d[..., 1], -1, 1)) / math.pi) * h - .5; x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); fx = (x - x0)[..., None]; fy = (y - y0)[..., None]; g = lambda i, j: q[np.clip(j, 0, h - 1), i % v]
        return (g(x0, y0) * (1 - fx) + g(x0 + 1, y0) * fx) * (1 - fy) + (g(x0, y0 + 1) * (1 - fx) + g(x0 + 1, y0 + 1) * fx) * fy
    for k in range(1, 8):
        v = w >> k; h = v // 2; al = SURL[k] ** 2; ph = ((np.arange(v) + .5) / v - .5) * 2 * math.pi; th = (.5 - (np.arange(h) + .5) / h) * math.pi; ct = np.cos(th)[:, None]; N = np.stack([ct * np.cos(ph)[None], np.broadcast_to(np.sin(th)[:, None], (h, v)), ct * np.sin(ph)[None]], -1); up = np.where(np.abs(N[..., 1:2]) < .9, np.array([0., 1, 0]), np.array([1., 0, 0])); T = np.cross(up, N); T /= np.linalg.norm(T, axis=-1, keepdims=True); B = np.cross(N, T); S = np.zeros((h, v, 3)); ws = 0
        for i in range(M):
            u = (i + .5) / M; g = i * .6180339887 % 1; c2 = (1 - u) / (1 + (al * al - 1) * u); ch = math.sqrt(c2); sh = math.sqrt(max(0, 1 - c2)); nl = 2 * ch * ch - 1
            if nl <= 0: continue
            D = al * al / (math.pi * ((c2 * (al * al - 1) + 1) ** 2)); lod = max(0, .5 * math.log2(max(1e-6, (1 / (M * D / 4)) / (4 * math.pi / (a.shape[0] * a.shape[1]))) ) + .5); H = T * (sh * math.cos(2 * math.pi * g)) + B * (sh * math.sin(2 * math.pi * g)) + N * ch; L = 2 * ch * H - N; S += look(src[min(len(src) - 1, int(round(lod)))], L) * nl; ws += nl
        R.append((S / ws).astype(np.float32))
    return R
SURFJ = None
def surf_of(d, tex):
    """a paint's skin: [sheet, its points a picture of the paint's own (or a metre, `bx`), how strong its relief], and the tiles of a tiled one. src/props/baked.mjs: pb, sf, su, bk, bx, ce"""
    global SURFJ
    if SURFJ is None: q = '/home/user/Encounters/tools/stage/surfaces.json'; SURFJ = json.load(open(q)) if os.path.exists(q) else {'base': {}, 'cells': {}}
    e = {}; ro = float(d.get('rough', .8)); me = float(d.get('metal', 0)); k = tex[5:] if tex else None; B = SURFJ['base']
    if d.get('kind') == 'glass': ro = .05
    e['pb'] = [round(min(1, max(.04, ro)), 3), round(me if me > .3 else 0, 2)]
    if d.get('kind') in ('pane', 'glass') or d.get('cut'): return e
    if k and k in B and k not in ('metal', 'paint', 'wall', 'wood'): e.update(sf='ph_sf' + k, su=1, bk=round(float(d.get('bump', 1)) * .9, 2))
    elif d.get('uv') != 'cell' or not tex:      # (no picture, or one that says nothing of its finish: the finish of its kind, half a metre a picture, laid by where the thing stands)
        f = d.get('fin') or ('metal' if me > .3 else 'wood' if d.get('wood') else 'wall' if ro > .55 else 'paint'); e.update(sf='ph_sf' + f, su=2, bx=1, bk={'metal': .10, 'wood': .35, 'wall': .8, 'paint': .35}[f])
    if k in SURFJ.get('cells', {}): c = SURFJ['cells'][k]; e['ce'] = [c[0], c[1], d.get('lean', .010 if ro < .5 else .006), d.get('tone', .07)]
    return e
def notes(M, out, sizes={}):
    """the set's sheets and the notes of its paints, as the game reads them (src/props/baked.mjs)"""
    from PIL import Image; AS = '/home/user/Encounters/assets/'; done = {}
    def pic(p, nor=False):
        if p not in done:
            f = os.path.basename(p); n = 'ph_tx' + f.rsplit('.', 1)[0].replace('_diff', '').replace('_nor_gl', 'n').replace('_', '').lower(); im = Image.open(p); z = sizes.get(f, (512, 512)); q = AS + n + '.webp'; done[p] = n
            if os.path.exists(q) and (lambda s: s[0] * s[1])(Image.open(q).size) > z[0] * z[1]: return n      # (one picture under one name is worn by many places: never laid over by a smaller one)
            im.convert('RGBA' if im.mode == 'RGBA' else 'RGB').resize(z, Image.LANCZOS).save(q, quality=86 if not nor else 90, method=4)
        return done[p]
    T = {}
    for k, d in M.items():
        e = dict(col=[round(float(c), 4) for c in d.get('col', (.8, .8, .8))])
        if d.get('tex'): e['tex'] = pic(d['tex'])
        if d.get('nor'): e['nor'] = pic(d['nor'], True); e['bump'] = round(d.get('bump', 1) * .9, 2)
        if d.get('two'): e['two'] = 1      # (seen from both its sides: a hedge's card, cloth on a line)
        if d.get('unlit'): e['unlit'] = 1; e['glow'] = d.get('glow', 1); e['lamp'] = round(float(d.get('seen', d.get('lamp', d.get('glow', 1)))), 3)      # (lamp: as bright as it really is, for a place that has the film's own curve; `seen`: as bright as it is drawn, where what stands for much more light than it is, the night beyond a window)
        elif d.get('glow'): e['glow'] = d['glow']
        if d.get('cut'): e['cut'] = 1
        if d.get('night'): e['night'] = 1
        if d.get('lg'): e['lg'] = d['lg']      # (whose lamp it is, in a place of several: LG)
        if d.get('kind') == 'pane': e.update(pane=d.get('alpha', .4), shine=1, f0=.05, lod=0.5, env=d.get('env', 1.5), pow=300)
        elif d.get('kind') == 'glass': e.update(shine=1, f0=.06, lod=0.5, env=1.5, pow=300)
        elif d.get('metal', 0) > .3: e.update(shine=1, f0=.30, lod=3, env=1.2, pow=30)
        elif d.get('rough', 1) < .5 and not d.get('unlit'): e.update(shine=1, f0=.04, lod=3 if d['rough'] > .3 else 1.5, env=1, pow=24 if d['rough'] > .3 else 90)
        e.update({q_: d[w_] for q_, w_ in (('f0', 'f0'), ('lod', 'lod'), ('env', 'envk'), ('pow', 'powk')) if w_ in d})      # (a metal or a glass that says for itself how it gives the room back)
        if not d.get('unlit'): e.update(surf_of({'metal': .8, **d} if re.match(r'(alu|steel|inox|chrome|brass|iron|nickel)\d*$', k) and 'metal' not in d else d, e.get('tex')))
        T[k] = e
    json.dump(T, open(out, 'w')); print('sheets', len(done), sum(os.path.getsize(AS + n + '.webp') for n in done.values()) // 1024, 'KB')
