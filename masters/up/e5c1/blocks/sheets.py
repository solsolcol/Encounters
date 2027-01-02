"""sheets.py · THE BLOCKS ACROSS FROM HIS FLAT, AS OURS ARE (2 Jan 2027, Chad's R391, R392, R344: "the actual entire environment … other outside buildings"): what their faces are made of, modelled once, a field of four bays by four storeys that runs on with no seam, and taken straight on:
the corridor's back wall (front doors behind their gates, shoe racks, plants, a bicycle, washing), its parapet, its ceiling with the lamps on it, the other face (window hoods, air-conditioners on their ledges, pipes, racks of washing), a condominium's balconies, and eight rooms seen in through their windows.
Each is taken twice: by the open sky (its own shade in every corner), and by its own lamps alone. b_world.js stands them on the blocks, a parapet before every corridor, the corridor as deep as it is.
From photographs (kept on the working machine only): the corridor slabs of the seventies and eighties and their night light (Roots.gov.sg's Fernvale by Darren Soh, ArchDaily's and MustShareNews' corridor series), StackedHomes' condominium towers. No crest, no name, no number of a real block.
   python sheets.py [which ..] [K=1.0]      -> /home/user/gm/e5blk/<which>.png, <which>_n.png"""
import sys, os, math, random; sys.path.insert(0, '/home/user/Encounters/tools/stage'); from kit import *; import bpy; from mathutils import Matrix, Vector; from PIL import Image
OUT = '/home/user/gm/e5blk/'; os.makedirs(OUT, exist_ok=True); TX = '/home/user/tx/'; T2 = '/home/user/gm/tx/'; BW, SH = 3.2, 3.0; KP = float(next((a[2:] for a in sys.argv if a.startswith('K=')), 1)); WHICH = [a for a in sys.argv[1:] if '=' not in a] or ['corr', 'para', 'ceil', 'face', 'cond', 'rail', 'plain', 'rooms']
def lin(h): c = A([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def tint(h, tex): a = np.asarray(Image.open(tex).convert('RGB').resize((64, 64), Image.BOX)).astype(float) / 255; a = np.where(a < .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).mean((0, 1)); return tuple((lin(h) / a).tolist())
def scan(n, h, tile, rough=.85, bump=.7, one=False, **k): f = (T2 + n + '_diff_1k.jpg', T2 + n + '_nor_gl_1k.jpg') if one else (TX + n + '_diff.jpg', TX + n + '_nor_gl.jpg'); return dict(tex=f[0], nor=f[1], tile=(tile, tile), col=tint(h, f[0]), rough=rough, bump=bump, **k)
flat = lambda h, rough=.6, **k: dict(col=tuple(lin(h).tolist()), rough=rough, **k); lamp = lambda h, s: dict(col=tuple(lin(h).tolist()), unlit=1, glow=0, lamp=0, nlamp=s)
M = dict(wall=scan('painted_plaster_wall', '#d8d5cc', 3.2, one=True), dado=scan('painted_plaster_wall', '#a9b0ae', 3.2, one=True), para=scan('painted_plaster_wall', '#dedbd2', 3.2, one=True), acc=scan('painted_plaster_wall', '#b98f78', 3.2, one=True), slab=scan('painted_plaster_wall', '#bcb9b0', 3.2, one=True), soff=scan('painted_plaster_wall', '#dfddd6', 3.2, one=True), floor=scan('grey_plaster_03', '#8f8c85', 2.6),
         steel=flat('#c9cccd', .4), white=flat('#e8e6df', .5), black=flat('#26282a', .5), brown=flat('#4a3326', .5), gold=flat('#8a6a34', .4), wood1=flat('#7a4a30', .5), wood2=flat('#a87a50', .55), wood3=flat('#5c3a2a', .5), cream=flat('#ddd3bb', .5), grey=flat('#8a8f92', .5), green=flat('#5f7a66', .55), blue=flat('#4d6a8a', .55), red=flat('#9c3028', .55), pink=flat('#d99aa0', .8), yell=flat('#d8b45a', .8), teal=flat('#4d8a86', .8), navy=flat('#2f3d5c', .8), cloth=flat('#eceae4', .9), kha=flat('#9a8c6c', .85),
         leaf=flat('#3f6a34', .8), leaf2=flat('#5d8a3e', .8), pot=flat('#9a5a3c', .8), pot2=flat('#d8d6ce', .5), cond=flat('#dad8d0', .45), fan=flat('#4a4d4f', .5), pipe=flat('#cfcbc0', .5), dark=flat('#14161a', .3), rubber=flat('#1d1e20', .7), lampc=lamp('#eaf4ff', 22.0), batten=flat('#f0f0ec', .5), alu=flat('#a9aeb0', .35), glass=flat('#3b474e', .12), gtint=flat('#7f9696', .12), louv=flat('#b9bcb8', .5),
         wr1=flat('#e6dcc6', .9), wr2=flat('#d9dfe0', .9), wr3=flat('#e8d8cc', .9), rfl=flat('#a08a6a', .6), rct=flat('#f2f0ea', .9), warm=lamp('#ffd9a0', 30.0), cool=lamp('#eaf2ff', 30.0), tvon=lamp('#7fa8ff', 5.0), cur1=flat('#c9b48e', .95), cur2=flat('#8fa3b0', .95), cur3=flat('#b06a58', .95), cur4=flat('#e7e3d8', .95), sofa=flat('#5d6a74', .9), bed=flat('#c8c4bc', .9), cab=flat('#b38a5e', .5), fr=flat('#e9e9e4', .5))
def new(): return Set(M, dens=10, cut=40.0)
def shirt(S, m, x, y, z, w=.5, h=.62, sl=.17, n=[0]):
    """a shirt on its hanger, as it hangs on a pole among others: turned more or less away, each a little before the next"""
    n[0] += 1; k = (.52, .78, .64, .9, .58)[n[0] % 5]; w, sl, z = w * k, sl * k * .8, z + (n[0] % 4) * .022
    S.poly(m, [(-w / 2, -h), (w / 2, -h), (w / 2 * .96, -.16), (w / 2 + sl, -.27), (w / 2 + sl * .72, -.02), (.10, .03), (.05, -.03), (-.05, -.03), (-.10, .03), (-w / 2 - sl * .72, -.02), (-w / 2 - sl, -.27), (-w / 2 * .96, -.16)], (x, y, z), (1, 0, 0), (0, 1, 0), depth=.03)
def plant(S, r, x, y, z, h=.6, w=.45):
    S.lathe(r.choice(['pot', 'pot2', 'pot']), (x, y, z), 'y', [(0, 0), (.09, 0), (.13, .22), (.115, .22), (.1, .19), (0, .19)], 10); m = r.choice(['leaf', 'leaf2'])
    for _ in range(34):
        a = r.random() * 6.283; e = .15 + r.random() * 1.2; L = (.35 + .65 * r.random()) * h * .8; b = A([x, y + .2, z]); d = A([math.cos(a) * math.cos(e) * w / h, math.sin(e), math.sin(a) * math.cos(e) * w / h]); t = b + d * L; s = unit(np.cross(d, (0, 1, .2))) * .045; c = b + d * L * .55
        S.q(m, tuple(b + d * L * .3), tuple(c + s), tuple(t), tuple(c - s)); S.q(m, tuple(b + d * L * .3), tuple(c - s), tuple(t), tuple(c + s))
def gate(S, m, x0, x1, y0, y1, z, kind, r):
    for a, b, c, d in ((x0, x0 + .035, y0, y1), (x1 - .035, x1, y0, y1), (x0, x1, y0, y0 + .04), (x0, x1, y1 - .04, y1), (x0, x1, y0 + .95, y0 + 1.03)): S.box(m, a, b, c, d, z, z + .03)
    n = 6 + kind % 3
    for i in range(1, n): x = x0 + (x1 - x0) * i / n; S.box(m, x - .008, x + .008, y0, y1, z + .006, z + .024, 'flr')
    if kind % 2: [S.lathe(m, ((x0 + x1) / 2, y0 + q, z + .012), 'z', [(.11, 0), (.13, 0), (.13, .016), (.11, .016), (.11, 0)], 18) for q in (.55, 1.5)]
    if kind == 2: S.box(m, x0 + .04, x1 - .04, y0 + .04, y0 + .5, z + .004, z + .02, 'f')
def bike(S, x, y, z, m):
    for dx in (0, 1.0): S.bend('rubber', [(x + dx + .31 * math.cos(t), y + .33 + .31 * math.sin(t), z) for t in np.linspace(0, 2 * math.pi, 21)], .018, 6, closed=True)
    a, b, c, d, e = (x, y + .33, z), (x + .42, y + .3, z), (x + .32, y + .82, z), (x + .86, y + .78, z), (x + 1.0, y + .33, z); S.tube(m, [a, b, c, a], .016, 6); S.tube(m, [b, d, e], .018, 6); S.tube(m, [c, d], .016, 6); S.tube('black', [(x + .84, y + .95, z), (x + .86, y + .78, z)], .014, 6); S.box('black', x + .2, x + .42, y + .84, y + .9, z - .05, z + .05)
DOORS = ['wood1', 'cream', 'wood2', 'grey', 'wood3', 'white', 'green', 'wood1', 'blue', 'wood2', 'cream', 'wood3', 'wood1', 'white', 'red', 'wood2']; GATES = ['brown', 'white', 'black', 'gold', 'steel', 'white', 'black', 'brown', 'white', 'steel', 'black', 'gold', 'white', 'black', 'brown', 'steel']
# ================================================================ the corridor: its back wall at z 0, its floor, its ceiling, the parapet 1.35 m before it; window panes (the chapter's own, one an instance) stand at x 2.25 of an even bay and .95 of an odd one
def corridor(S):
    for j in range(-1, 5):
        y = j * SH; x0, x1 = -BW, 5 * BW; S.box('floor', x0, x1, y - .15, y, 0, 1.35, 'u'); S.box('soff', x0, x1, y - .15, y, 0, 1.35, 'd'); S.box('slab', x0, x1, y - .15, y, 1.35, 1.36, 'f'); S.box('para', x0, x1, y, y + 1.05, 1.27, 1.36, 'fbu', .01)
        S.q('wall', (x0, y + .95, 0), (x1, y + .95, 0), (x1, y + SH - .15, 0), (x0, y + SH - .15, 0)); S.q('dado', (x0, y, .004), (x1, y, .004), (x1, y + .95, .004), (x0, y + .95, .004)); S.box('slab', x0, x1, y + .945, y + .965, 0, .012, 'fud'); S.box('slab', x0, x1, y, y + .09, 0, .012, 'fu')
        for i in range(-1, 5):
            k = (i % 4) * 4 + (j % 4); r = random.Random(700 + k); X = i * BW; odd = (i % 4) % 2; at = (lambda v: X + BW - v) if odd else (lambda v: X + v); lr = lambda a, b: (min(at(a), at(b)), max(at(a), at(b)))
            a, b = lr(.22, 1.18); S.box('steel' if k % 3 else 'white', a - .05, a, y, y + 2.13, 0, .03, 'flr'); S.box('steel' if k % 3 else 'white', b, b + .05, y, y + 2.13, 0, .03, 'flr'); S.box('steel' if k % 3 else 'white', a - .05, b + .05, y + 2.08, y + 2.13, 0, .03, 'fud'); S.q('dark', (a, y, .006), (b, y, .006), (b, y + 2.08, .006), (a, y + 2.08, .006))
            d = DOORS[k]; S.box(d, a + .015, b - .015, y + .01, y + 2.07, .006, .012, 'f'); [S.box(d, a + .12, b - .12, y + q, y + q + w, .012, .02, 'flrud') for q, w in ((.18, .7), (1.05, .82))] if k % 2 else None; gate(S, GATES[k], a, b, y, y + 2.08, .05, k % 5, r)
            S.box('white', *lr(1.27, 1.41), y + 1.5, y + 1.6, 0, .012, 'flrud'); S.box('grey', *lr(1.3, 1.46), y + 2.3, y + 2.62, 0, .09)                                    # (its number, and the meter's box)
            if k % 4 == 0: S.cyl('pipe', (at(3.1), y - .15, .07), (at(3.1), y + SH - .15, .07), .055, 10, caps=False)
            if k % 3 == 0: a, b = lr(1.55, 2.35); [S.box('wood2' if k % 2 else 'white', a, b, y + q, y + q + .025, .02, .32) for q in (.05, .3, .55, .8)]; [S.box('wood2' if k % 2 else 'white', q, q + .02, y, y + .82, .02, .32) for q in (a, b - .02)]; [S.box(r.choice(['black', 'brown', 'white', 'navy', 'red']), a + .06 + n * .17, a + .17 + n * .17, y + q + .03, y + q + .11, .08, .3, 'fu') for n in range(4) for q in (.05, .3, .55) if r.random() < .8]
            elif k % 3 == 1: [plant(S, r, at(1.6 + n * .36 + r.random() * .08), y, .2 + r.random() * .1, .45 + r.random() * .45, .3 + r.random() * .2) for n in range(3 + k % 2)]
            elif k == 2 or k == 11: bike(S, min(at(1.5), at(2.85)) + .15, y, .22, ('red', 'blue')[k == 11])
            else: plant(S, r, at(2.9), y, .22, .8, .4)
            if k in (3, 6, 9, 12, 14): S.cyl('steel', (X + .2, y + 2.28, .55), (X + 3.0, y + 2.28, .55), .012, 6); [shirt(S, r.choice(['cloth', 'teal', 'pink', 'navy', 'yell', 'cloth', 'kha']), X + .42 + n * .4 + r.random() * .06, y + 2.2, .55, .46 + r.random() * .08, .5 + r.random() * .25) for n in range(7) if r.random() < .8]
        for i in range(-1, 5): S.box('batten', i * BW + .95, i * BW + 2.15, y + SH - .2, y + SH - .15, .62, .72, 'flrb'); S.box('lampc', i * BW + .97, i * BW + 2.13, y + SH - .205, y + SH - .2, .63, .71, 'd')
# the parapet seen from outside, slab edge and all: four storeys of it, each its own stains, plants and things hung over it
def parapets(S):
    for j in range(-1, 5):
        y = j * SH; x0, x1 = -BW, 5 * BW; S.box('slab', x0, x1, y - .15, y, -.1, .012, 'f'); S.box('para', x0, x1, y, y + 1.05, -.09, 0, 'fu'); S.box('slab', x0, x1, y + .99, y + 1.05, -.09, .025, 'fud'); S.box('slab', x0, x1, y - .02, y + .01, 0, .02, 'fud')
        for i in range(-1, 5):
            k = (i % 4) * 4 + (j % 4); r = random.Random(900 + k); X = i * BW
            if k in (1, 6, 10, 15): m = r.choice(['teal', 'pink', 'cloth', 'navy', 'yell']); a = X + .5 + r.random() * 1.2; w = .8 + r.random() * .6; S.box(m, a, a + w, y + .32 + r.random() * .2, y + 1.05, .026, .05, 'flrd')
            if k in (4, 9, 13): S.cyl('steel', (X + .1, y + 1.0, .3), (X + 2.9, y + 1.0, .3), .014, 6); [shirt(S, r.choice(['cloth', 'teal', 'pink', 'navy', 'yell', 'kha']), X + .5 + n * .55, y + .95, .3, .42, .55) for n in range(4) if r.random() < .8]
            S.cyl('pipe', (X + .06, y - .15, .05), (X + .06, y + SH - .15, .05), .04, 8, caps=False) if k % 8 == 0 else None
# the corridor's ceiling, from below
# ================================================================ the other face: windows (the chapter's panes: 2.2 by 1.45, their middles at x 1.6, y 1.5), their hoods, the air-conditioners, pipes, washing
def face(S):
    S.q('wall', (-BW, -SH, 0), (5 * BW, -SH, 0), (5 * BW, 5 * SH, 0), (-BW, 5 * SH, 0))
    for j in range(-1, 5):
        y = j * SH; S.box('slab', -BW, 5 * BW, y - .15, y + .02, 0, .035, 'fud')
        for i in range(-1, 5):
            k = (i % 4) * 4 + (j % 4); r = random.Random(1300 + k); X = i * BW; c = i % 4; S.q('dark', (X + .5, y + .775, .004), (X + 2.7, y + .775, .004), (X + 2.7, y + 2.225, .004), (X + .5, y + 2.225, .004))
            if c in (0, 2): S.box('acc', X, X + .34, y - .15, y + SH - .15, 0, .05, 'flr')
            S.box('wall', X + .4, X + 2.8, y + 2.31, y + 2.39, 0, .46, 'fudlr', .008); S.box('slab', X + .42, X + 2.78, y + .69, y + .75, 0, .14, 'fudlr', .006)
            if c == 1: S.cyl('pipe', (X + .16, y - .15, .09), (X + .16, y + SH - .15, .09), .06, 10, caps=False); S.cyl('pipe', (X + .33, y - .15, .07), (X + .33, y + SH - .15, .07), .035, 8, caps=False)
            if k % 5 != 4:                                                                                                                # an air-conditioner on its bracket under the sill, its pipe up to the room
                a = X + (.62 if c % 2 else 1.72); S.box('slab', a - .06, a + .9, y + .03, y + .07, 0, .42, 'fudlr'); S.box('cond', a, a + .82, y + .08, y + .62, .05, .36, 'fudlr', .012); S.lathe('fan', (a + .3, y + .35, .361), 'z', [(0, 0), (.21, 0), (.21, .004), (0, .004)], 20); [S.lathe('cond', (a + .3, y + .35, .368), 'z', [(q, 0), (q + .012, 0), (q + .012, .006), (q, .006), (q, 0)], 20) for q in (.05, .1, .15, .2)]; S.tube('white', [(a + .84, y + .5, .1), (a + .95, y + .6, .06), (a + .95, y + .78, .05)], .022, 6)
                if k % 3 == 0: S.box('cond', a - .02, a + .84, y + .08, y + .12, .36, .4, 'fud')
            if k in (4, 7, 9, 14): S.cyl('steel', (X + .45, y + .62, .62), (X + 2.75, y + .62, .62), .014, 6); [S.cyl('steel', (X + q, y + .7, 0), (X + q, y + .62, .62), .012, 6, caps=False) for q in (.6, 2.6)]; [shirt(S, r.choice(['cloth', 'teal', 'pink', 'navy', 'yell', 'kha', 'cloth']), X + .72 + n * .5, y + .56, .62, .4, .48 + r.random() * .1) for n in range(4) if r.random() < .85]
def plain(S):
    """the rest of a face: painted wall, a slab's band at every storey, what the rain has left under it"""
    S.q('wall', (-BW, -SH, 0), (5 * BW, -SH, 0), (5 * BW, 5 * SH, 0), (-BW, 5 * SH, 0))
    for j in range(-1, 5): S.box('slab', -BW, 5 * BW, j * SH - .15, j * SH + .02, 0, .035, 'fud')
# ================================================================ a condominium: the wall behind its balconies (sliding doors 2.6 by 2.0: the chapter's panes, their middles at x 1.6, y 1.45), the rail before them
def condo(S):
    for j in range(-1, 5):
        y = j * SH; x0, x1 = -BW, 5 * BW; S.box('floor', x0, x1, y - .2, y, 0, 1.5, 'u'); S.box('soff', x0, x1, y - .2, y, 0, 1.5, 'd'); S.q('wall', (x0, y, 0), (x1, y, 0), (x1, y + SH - .2, 0), (x0, y + SH - .2, 0)); S.box('gtint', x0, x1, y + .1, y + 1.1, 1.44, 1.46, 'fb')
        for i in range(-1, 5):
            k = (i % 4) * 4 + (j % 4); r = random.Random(1700 + k); X = i * BW; S.q('dark', (X + .3, y + .45, .004), (X + 2.9, y + .45, .004), (X + 2.9, y + 2.45, .004), (X + .3, y + 2.45, .004)); S.box('dark', X + .3, X + 2.9, y + .05, y + .45, 0, .006, 'f'); [S.box('alu', X + q, X + q + .05, y + .04, y + 2.5, 0, .05, 'flr') for q in (.25, 2.9)]; S.box('alu', X + .25, X + 2.95, y + 2.45, y + 2.52, 0, .05, 'fud')
            if i % 2 == 0: S.box('wall', X - .09, X + .09, y, y + SH - .2, 0, 1.39, 'flr')
            if k in (1, 6, 11, 12): plant(S, r, X + .6, y, .7, .9, .5); plant(S, r, X + 2.6, y, .5, .7, .4)
            if k in (3, 8, 13): S.box('wood2', X + .9, X + 2.1, y + .68, y + .72, .5, 1.1); [S.box('black', X + q, X + q + .45, y + .42, y + .47, .5, .95) for q in (.5, 2.0)]; [S.box('black', X + q, X + q + .45, y + .47, y + .9, .5, .54) for q in (.5, 2.0)]
            if k in (5, 10): S.cyl('steel', (X + .4, y + 1.75, .6), (X + 2.8, y + 1.75, .6), .012, 6); [shirt(S, r.choice(['cloth', 'teal', 'navy', 'kha']), X + .7 + n * .5, y + 1.68, .6, .42, .55) for n in range(4)]
            S.lathe('batten', (X + 1.6, y + SH - .2, .75), 'y', [(0, -.03), (.12, -.03), (.13, 0)], 14); S.lathe('lampc', (X + 1.6, y + SH - .235, .75), 'y', [(.1, 0), (0, 0)], 14) if k % 3 == 0 else None
def rails(S):
    for j in range(-1, 5):
        y = j * SH; x0, x1 = -BW, 5 * BW; S.box('slab', x0, x1, y - .2, y + .08, -.1, 0, 'f'); S.q('gtint', (x0, y + .08, -.03), (x1, y + .08, -.03), (x1, y + 1.06, -.03), (x0, y + 1.06, -.03)); S.box('alu', x0, x1, y + 1.05, y + 1.1, -.06, .0, 'fud'); S.box('alu', x0, x1, y + .08, y + .11, -.05, -.005, 'fu')
        for i in range(-2, 11): X = i * 1.6; S.box('alu', X - .02, X + .02, y + .08, y + 1.06, -.05, -.01, 'flr')
# ================================================================ eight rooms through their windows: four an HDB flat's (2.2 by 1.45, its grille and its sliding panes), four a condominium's (2.6 by 2.0, sliding doors)
def rooms(S):
    for n in range(8):
        X = n * 6.0; co = n >= 4; w, h = (2.6, 2.0) if co else (2.2, 1.45); y0 = -1.0 if co else -.725 ; fl = y0 - (.45 if co else .775); ce = fl + 2.72; W2, D = 1.9, 3.9; wl = ['wr1', 'wr2', 'wr3', 'wr1', 'wr2', 'wr1', 'wr3', 'wr2'][n]; r = random.Random(2100 + n); x = lambda v: X + v
        q = S.q; q('rfl', (x(-W2), fl, 0), (x(W2), fl, 0), (x(W2), fl, -D), (x(-W2), fl, -D)); q('rct', (x(-W2), ce, -D), (x(W2), ce, -D), (x(W2), ce, 0), (x(-W2), ce, 0)); q(wl, (x(-W2), fl, -D), (x(W2), fl, -D), (x(W2), ce, -D), (x(-W2), ce, -D)); q(wl, (x(-W2), fl, 0), (x(-W2), fl, -D), (x(-W2), ce, -D), (x(-W2), ce, 0)); q(wl, (x(W2), fl, -D), (x(W2), fl, 0), (x(W2), ce, 0), (x(W2), ce, -D))
        for a, b, c, d in ((-W2, -w / 2, fl, ce), (w / 2, W2, fl, ce), (-w / 2, w / 2, fl, y0), (-w / 2, w / 2, y0 + h, ce)): S.box(wl, x(a), x(b), c, d, -.12, 0, 'fb')
        L = ['warm', 'cool', 'warm', 'cool', 'warm', 'warm', 'cool', 'warm'][n]; S.lathe('batten', (x(0), ce - .07, -1.9), 'y', [(.24, 0), (.24, .07)], 20); S.lathe(L, (x(0), ce - .075, -1.9), 'y', [(.235, 0), (0, 0)], 20)
        if n in (0, 4): S.box('cab', x(-1.5), x(-.2), fl, fl + .5, -D, -D + .42, 'fudlr', .01); S.box('black', x(-1.45), x(-.25), fl + .62, fl + 1.32, -D + .02, -D + .07, 'fudlr'); S.box('tvon', x(-1.43), x(-.27), fl + .64, fl + 1.3, -D + .071, -D + .073, 'f'); S.box('sofa', x(.3), x(1.8), fl, fl + .42, -2.6, -1.8, 'fudlrb', .04); S.box('sofa', x(.3), x(1.8), fl + .42, fl + .85, -2.0, -1.8, 'fudlrb', .04); S.box('wood1', x(.5), x(1.3), fl + 1.3, fl + 1.9, -D, -D + .03, 'fudlr'); S.box('cream', x(.56), x(1.24), fl + 1.36, fl + 1.84, -D + .03, -D + .032, 'f')
        if n in (1, 6): S.box('cab', x(-1.9), x(-1.3), fl, fl + 2.3, -3.6, -1.2, 'frb', .01); [S.box('black', x(-1.299), x(-1.295), fl + .9, fl + 1.3, -z, -z + .02, 'r') for z in (1.9, 2.8)]; S.box('bed', x(.1), x(1.7), fl + .2, fl + .55, -D, -1.9, 'fudlr', .05); S.box('wood1', x(.1), x(1.7), fl, fl + 1.05, -D, -D + .08, 'fudlr'); S.box('cloth', x(.3), x(.85), fl + .55, fl + .68, -3.7, -3.3, 'fudlr', .04); S.box('cloth', x(.95), x(1.5), fl + .55, fl + .68, -3.7, -3.3, 'fudlr', .04)
        if n in (2, 7): S.box('white', x(-1.9), x(1.9), fl + .86, fl + .9, -D, -D + .6, 'fud'); S.box('cab', x(-1.9), x(1.9), fl, fl + .86, -D, -D + .56, 'f'); S.box('cab', x(-1.9), x(.6), fl + 1.5, fl + 2.2, -D, -D + .34, 'fdr', .01); [S.box('black', x(v), x(v + .006), fl, fl + .86, -D + .561, -D + .563, 'f') for v in (-1.3, -.7, -.1, .5, 1.1)]; S.box('steel', x(.9), x(1.5), fl + .9, fl + 1.5, -D + .05, -D + .5, 'fudlr', .02); S.box('wood2', x(-.8), x(.5), fl + .72, fl + .76, -2.4, -1.7); [S.box('wood1', x(v), x(v + .42), fl + .44, fl + .48, -z - .4, -z) for v, z in ((-.9, 1.5), (.1, 1.5))]; [S.box('wood1', x(v), x(v + .42), fl + .48, fl + .95, -z - .03, -z) for v, z in ((-.9, 1.5), (.1, 1.5))]
        if n in (3, 5): S.box('cab', x(-1.2), x(1.2), fl, fl + 1.9, -D, -D + .3, 'flru', .01); [S.box('dark', x(a), x(a + .72), fl + b, fl + b + .36, -D + .301, -D + .303, 'f') for a in (-1.14, -.36, .42) for b in (.1, .55, 1.0, 1.45)]; [S.box(r.choice(['red', 'blue', 'green', 'cream', 'navy', 'yell']), x(a), x(a + .05 + r.random() * .03), fl + b, fl + b + .2 + r.random() * .1, -D + .304, -D + .34, 'fur') for a in np.arange(-1.1, 1.1, .085) for b in (.1, .55, 1.0, 1.45) if r.random() < .6]; S.box('wood2', x(-.6), x(.9), fl + .72, fl + .76, -2.2, -1.5); S.box('black', x(-.1), x(.5), fl + .86, fl + 1.24, -1.95, -1.92); S.box('tvon', x(-.08), x(.48), fl + .88, fl + 1.22, -1.919, -1.917, 'f')
        cu = ['cur1', 'cur2', None, 'cur3', 'cur4', 'cur1', 'cur4', 'cur2'][n]                                                            # its curtains, drawn to the sides in folds (one half drawn across)
        if cu:
            def fold(a, b, top, bot, z):
                N = max(4, int((b - a) / .035)); P = [(x(a + (b - a) * i / N), z + .035 * math.sin(i * 1.9) + .012 * math.sin(i * .7)) for i in range(N + 1)]
                for (xa, za), (xb, zb) in zip(P, P[1:]): q(cu, (xa, bot, za), (xb, bot, zb), (xb, top, zb), (xa, top, za))
            bot = fl + .03 if co else y0 - .2; top = min(ce - .05, y0 + h + .12); fold(-w / 2 - .1, -w / 2 + (.34 if n % 2 else .95), top, bot, -.24); fold(w / 2 - (.5 if n % 3 else .3), w / 2 + .1, top, bot, -.24)
        for a, b, c, d in ((-w / 2, -w / 2 + .05, y0, y0 + h), (w / 2 - .05, w / 2, y0, y0 + h), (-w / 2, w / 2, y0, y0 + .05), (-w / 2, w / 2, y0 + h - .05, y0 + h), (-.03, .03, y0, y0 + h), *(() if co else ((-w / 2, w / 2, y0 + h * .68, y0 + h * .68 + .045),))): S.box('alu' if co else 'fr', x(a), x(b), c, d, -.06, .0)
        if not co: [S.box('fr' if n % 2 else 'black', x(-w / 2 + .05 + v * (w - .1) / 12) - .006, x(-w / 2 + .05 + v * (w - .1) / 12) + .006, y0 + .05, y0 + h * .68, .012, .024, 'flr') for v in range(1, 12)]; [S.box('fr' if n % 2 else 'black', x(-w / 2 + .05), x(w / 2 - .05), y0 + v, y0 + v + .012, .01, .026, 'fud') for v in (.3, .62)]
# ================================================================ the pictures: straight on, no lens, the near side cut away where the corridor's own parapet stands before its wall (it still throws its shade)
def scene(S):
    fresh(); S.uv1 = [None] * len(S.C); S.mesh('set', lambda c: True); w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1)
    for k in ('cur1', 'cur2', 'cur3', 'cur4'):                                                                                            # (a curtain glows with the room behind it)
        if 'mat:' + k in bpy.data.materials: T = bpy.data.materials['mat:' + k].node_tree; t = T.nodes.new('ShaderNodeBsdfTranslucent'); t.inputs[0].default_value = [*[min(1, v * 1.2) for v in M[k]['col']], 1]; x = T.nodes.new('ShaderNodeMixShader'); x.inputs[0].default_value = .62; T.links.new(T.nodes['Principled BSDF'].outputs[0], x.inputs[1]); T.links.new(t.outputs[0], x.inputs[2]); T.links.new(x.outputs[0], T.nodes['Material Output'].inputs[0])
def shoot(name, x0, x1, y0, y1, zfrom, zto, px, n, night=True, up=False, day=1.0, lamps=1.0):
    """x0..x1, y0..y1 of the field (up: x and z of a ceiling seen from below); only what lies between zfrom (near) and zto is seen; night: once more by the lamps alone"""
    sc = bpy.context.scene; c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera = c; c.data.type = 'ORTHO'; W, H = x1 - x0, y1 - y0; c.data.sensor_fit = 'HORIZONTAL'; c.data.ortho_scale = W; c.data.clip_start = 5; c.data.clip_end = 5 + abs(zfrom - zto)
    if up: c.location = ((x0 + x1) / 2, -(y0 + y1) / 2, zfrom - 5); c.rotation_euler = (math.pi, 0, 0)
    else: c.location = ((x0 + x1) / 2, -(zfrom + 5), (y0 + y1) / 2); c.rotation_euler = (math.pi / 2, 0, 0)
    r = sc.render; r.engine = 'CYCLES'; sc.cycles.device = 'CPU'; card(); sc.cycles.samples = n; sc.cycles.use_adaptive_sampling = True; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 6; r.resolution_x = int(round(W * px * KP / 4) * 4); r.resolution_y = int(round(H * px * KP / 4) * 4); r.resolution_percentage = 100
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0; r.image_settings.file_format = 'PNG'; bg = sc.world.node_tree.nodes['Background'].inputs[1]
    L = [(q.inputs[1], k) for k, d in M.items() if d.get('unlit') and 'mat:' + k in bpy.data.materials for q in bpy.data.materials['mat:' + k].node_tree.nodes if q.type == 'EMISSION']
    for w in (('', '_n') if night else ('',)):
        bg.default_value = 0 if w else day; [setattr(e, 'default_value', M[k]['nlamp'] * lamps if w else 0) for e, k in L]; r.filepath = OUT + name + w + '.png'; t = time.time(); bpy.ops.render.render(write_still=True); print('SHEET', name + w, r.resolution_x, r.resolution_y, '%.0fs' % (time.time() - t), flush=True)
def through(k, px=256):
    """a room through its window, from twenty metres before it"""
    sc = bpy.context.scene; co = k >= 4; w, h = (2.6, 2.0) if co else (2.2, 1.45); X = k * 6.0; cy = (-1.0 + h / 2) if co else 0.0; c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera = c; c.location = (X, -20, cy); c.rotation_euler = (math.pi / 2, 0, 0); c.data.sensor_fit = 'HORIZONTAL'; c.data.angle_x = 2 * math.atan(w / 2 / 20); c.data.clip_start = 15; c.data.clip_end = 60
    r = sc.render; r.engine = 'CYCLES'; card(); sc.cycles.samples = 256; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 8; r.resolution_x = int(px * KP); r.resolution_y = int(px * KP * 3 / 4); r.pixel_aspect_x = 1; r.pixel_aspect_y = (h / w) * (4 / 3); sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0; r.image_settings.file_format = 'PNG'; sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.0
    for q, d in M.items():
        if d.get('unlit') and 'mat:' + q in bpy.data.materials: [setattr(e.inputs[1], 'default_value', d['nlamp']) for e in bpy.data.materials['mat:' + q].node_tree.nodes if e.type == 'EMISSION']
    r.filepath = OUT + 'room%d.png' % k; bpy.ops.render.render(write_still=True); print('ROOM', k, flush=True)
if __name__ == '__main__':
    F = 4 * BW, 4 * SH; n = int(os.environ.get('SPP', 192))
    if 'corr' in WHICH or 'ceil' in WHICH:
        S = new(); corridor(S); print('corridor', len(S.C)); scene(S)
        if 'corr' in WHICH: shoot('corr', 0, F[0], 0, F[1], 1.2, -.05, 80, n)
        if 'ceil' in WHICH: shoot('ceil', 0, F[0], 0, 1.35, 2.5, 2.9, 80, n, up=True)
    for k, f, z0, px in (('para', parapets, 1.0, 80), ('face', face, 1.2, 80), ('cond', condo, 1.40, 80), ('rail', rails, .5, 80), ('plain', plain, .5, 80)):
        if k in WHICH: S = new(); f(S); print(k, len(S.C)); scene(S); shoot(k, 0, F[0], 0, F[1], z0, -.3, px, n, night=k == 'cond')
    if 'rooms' in WHICH: S = new(); rooms(S); print('rooms', len(S.C)); scene(S); [through(k) for k in range(8)]
