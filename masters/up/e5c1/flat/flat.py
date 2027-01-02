"""flat.py · HIS FLAT ON THE TWENTY-FIRST FLOOR, AS SUCH A CONDOMINIUM FLAT REALLY IS (2 Jan 2027, Chad's R391, R392, R363): the living room behind its wall of glass, the kitchen along the back, the passage, the bedroom, the balcony with its glass rail, and his own block's face round them.
Every wall, door opening, frame, counter and rail stands where his stood (src/chapters/e5/e5c1.js, HIS HOME); his doors, furniture, altar, bag, chairs, plant, drying rack, air-conditioner, frames, kettle, the oven's clock and the drawer of the film, the bathroom with its shower and the corridor stay as he gave them.
From photographs (kept on the working machine only): StackedHomes' home tours of our condominiums (the plaster box round the ceiling with its pelmet over the curtains, homogeneous tiles of sixty centimetres, aluminium sliders on a flush track, the glass rail between steel posts), Home & Decor's. No maker's name.
   python flat.py look|bake|out|env|behind [camera ..]"""
import sys, os, math, random; sys.path.insert(0, '/home/user/Encounters/tools/stage'); sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from kit import *; from PIL import Image
G = '/home/user/gm/'; TX = '/home/user/tx/'; T2 = G + 'tx/'; PART = os.environ.get('PART', 'flat')
def lin(h): c = A([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def tint(h, tex): a = np.asarray(Image.open(tex).convert('RGB').resize((64, 64), Image.BOX)).astype(float) / 255; a = np.where(a < .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).mean((0, 1)); return tuple((lin(h) / a).tolist())
def scan(n, h, tile, rough=.8, bump=.7, one=False, **k): f = (T2 + n + '_diff_1k.jpg', T2 + n + '_nor_gl_1k.jpg') if one else (TX + n + '_diff.jpg', TX + n + '_nor_gl.jpg'); return dict(tex=f[0], nor=f[1], tile=(tile, tile), col=tint(h, f[0]), rough=rough, bump=bump, **k)
P = lambda h, rough=.75, t=3.0, **k: scan('painted_plaster_wall', h, t, rough, .45, True, **k); IN = lambda h, rough=.85, **k: scan('smoothplaster', h, 2.4, rough, .5, True, dirt=.06, **k); flat = lambda h, rough=.5, **k: dict(col=tuple(lin(h).tolist()), rough=rough, **k); HX = 300.0
M = dict(tile=scan('homog60', '#c6c7c8', 1.2, .17, .6, True, dirt=.08), btile=scan('anti_skid_tiles', '#a8a49c', 1.2, .7, .8, dirt=.5), wall=IN('#dcdcda'), walld=IN('#a9b0b4'), ceil=IN('#ecece9', .9), box=IN('#ecece9', .9), out=scan('concrete_wall_006', '#a8a7a2', 3.2, .9, .6, dirt=.9), outl=P('#c9c8c2', .85, 3.0, dirt=.45), soff=P('#cfcfca', .9, 3.0, dirt=.2),
         skirt=flat('#e9e8e3', .45), alu=dict(col=tuple(lin('#7d8185').tolist()), rough=.34, metal=.75), alud=dict(col=tuple(lin('#4c5053').tolist()), rough=.4, metal=.7), seal=flat('#17191b', .8), steel=dict(col=(.58, .60, .61), rough=.26, metal=.9), white=flat('#f0f0ec', .35), whitem=flat('#e6e6e2', .7), black=flat('#15171a', .25), bglass=flat('#0c0e10', .06), rubber=flat('#2a2c2e', .8),
         cab=flat('#e4e3de', .22), cabd=flat('#8f8f8b', .5), grip=dict(col=tuple(lin('#9da1a3').tolist()), rough=.3, metal=.8), stone=scan('granite_tile_03', '#4a4946', 1.6, .16, .15, dirt=.1), splash=scan('long_white_tiles', '#d6d8d6', .9, .18, .5, dirt=.1), oak=scan('laminate_floor_02', '#a58a68', 1.4, .5, .3), sheer=flat('#dfe0de', .95, two=1), drape=flat('#7d8288', .95, two=1), cloth=flat('#c9c3b4', .95), paper=flat('#efe9da', .8), print1=flat('#5f7186', .6), print2=flat('#a08a6c', .6), wood=scan('laminate_floor_03', '#6d5038', 1.1, .5, .3), led=flat('#dfe6ea', .4), glassr=dict(col=(.62, .70, .72), rough=.05, kind='pane', alpha=.10), dark=flat('#0e1013', .9), curt=flat('#b9b2a4', .9), nwin=flat('#1b2128', .12))
S = Set(M, dens=30, cut=5.0); q, box = S.q, S.box; R0 = random.Random(51)
def lm(k): o, S.lm = S.lm, k; return o
def wallz(m, x0, x1, y0, y1, z, f, holes=(), depth=.15, inner=None):
    """a wall that faces +z (f 1) or -z (f -1), with openings [(a, b, c, d)]: x a..c, y b..d, their reveals `depth` into it"""
    xs = sorted({x0, x1, *[min(max(v, x0), x1) for h in holes for v in (h[0], h[2])]}); Q = lambda a, b, c, d: q(m, (a, b, z), (c, b, z), (c, d, z), (a, d, z)) if f > 0 else q(m, (c, b, z), (a, b, z), (a, d, z), (c, d, z))
    for a, b in zip(xs, xs[1:]):
        y = y0
        for h in sorted((h for h in holes if h[0] < (a + b) / 2 < h[2]), key=lambda h: h[1]):
            if h[1] > y + .002: Q(a, y, b, h[1])
            y = max(y, h[3])
        if y < y1 - .002: Q(a, y, b, y1)
def wallx(m, z0, z1, y0, y1, x, f, holes=()):
    """a wall that faces +x (f 1) or -x; openings [(z a, y b, z c, y d)]"""
    zs = sorted({z0, z1, *[min(max(v, z0), z1) for h in holes for v in (h[0], h[2])]}); Q = lambda a, b, c, d: q(m, (x, b, c), (x, b, a), (x, d, a), (x, d, c)) if f > 0 else q(m, (x, b, a), (x, b, c), (x, d, c), (x, d, a))
    for a, b in zip(zs, zs[1:]):
        y = y0
        for h in sorted((h for h in holes if h[0] < (a + b) / 2 < h[2]), key=lambda h: h[1]):
            if h[1] > y + .002: Q(a, y, b, h[1])
            y = max(y, h[3])
        if y < y1 - .002: Q(a, y, b, y1)
up = lambda m, x0, x1, z0, z1, y: q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0)); down = lambda m, x0, x1, z0, z1, y: q(m, (x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1))
H = 2.8; L0, L1, Z0, Z1 = HX - 4.6, HX + 3.0, -2.5, 2.5; P0, P1, PZ0, PZ1 = HX + 3.0, HX + 4.4, .2, 1.8; B0, B1, BZ0 = HX + 4.4, HX + 8.2, -1.0; C0, C1, CZ0, CZ1, RAIL = HX - 4.6, HX + 3.0, 2.62, 4.1, 1.1; BOX = 2.62      # (the plaster box round the living room's ceiling hangs to 2.62)
def folds(m, x0, x1, y0, y1, z, n, d=.05, seed=1, back=False):
    """a curtain hung in its folds, gathered: one cloth, smooth from fold to fold"""
    r = random.Random(seed); N = n * 6; X = [x0 + (x1 - x0) * i / N for i in range(N + 1)]; A0 = [d * (.7 + .6 * r.random()) for _ in range(n + 2)]; f = lambda i: z + A0[i // 6] * math.sin(2 * math.pi * i / 6); Zs = [f(i) for i in range(N + 1)]; V, NN, UV, LL, F = [], [], [], [], []; l = 0
    for i in range(N + 1):
        a, b = max(0, i - 1), min(N, i + 1); nn = unit((-(Zs[b] - Zs[a]), 0, X[b] - X[a])); l += math.hypot(X[i] - X[i - 1], Zs[i] - Zs[i - 1]) if i else 0
        for k, y in enumerate((y0, (y0 + y1) / 2, y1)): V.append((X[i], y, z + (Zs[i] - z) * (1.08 - .2 * k))); NN.append(nn); UV.append((l, y)); LL.append((l, y - y0))
        if i: [F.append(((i - 1) * 3 + k, i * 3 + k, i * 3 + k + 1, (i - 1) * 3 + k + 1)) for k in (0, 1)]
    S.chart(m, V, F, LL, NN, UV); S.chart(m, [(x, y, z_ - .004) for x, y, z_ in V], [f[::-1] for f in F], LL, [tuple(-c for c in n_) for n_ in NN], UV)      # (seen from the room and from the balcony: each side its own cloth, a hair apart)
def socket(x, y, z, f='z+', two=False):
    n0 = len(S.C); w = .146 if two else .086; box('white', -w / 2, w / 2, -.043, .043, 0, .008, 'fudlr', b=.002); [box('whitem', a - .011, a + .011, -.012, .012, .008, .0115, 'fudlr') for a in ((-.036, .036) if two else (0,))]; S.moved(n0, turn=(0, {'z+': 0, 'z-': 180, 'x+': 90, 'x-': -90}[f], 0), at=(x, y, z))
# ================================================================ the living room and the kitchen
def living():
    up('tile', L0, L1, Z0, Z1, 0); up('tile', HX - 4.2, HX - 3.4, Z0 - .15, Z0, 0); up('tile', L0, L1, Z1, CZ0, 0); up('tile', P0, P1, PZ0, PZ1, 0); up('tile', L1, P0 + .0001, PZ0, PZ1, 0) if 0 else None
    wallx('wall', Z0, Z1, 0, H, L0, 1); wallz('wall', L0, L1, 0, H, Z0, 1, [(HX - 4.2, 0, HX - 3.4, 2.12)]); wallx('wall', Z0, Z1, 0, H, L1, -1, [(PZ0, 0, PZ1, 2.3)])
    for a, b in ((HX - 4.2, 1), (HX - 3.4, -1)): q('whitem', *((a, 0, Z0), (a, 0, Z0 - .15), (a, 2.12, Z0 - .15), (a, 2.12, Z0)) if b > 0 else ((a, 0, Z0 - .15), (a, 0, Z0), (a, 2.12, Z0), (a, 2.12, Z0 - .15)))
    down('whitem', HX - 4.2, HX - 3.4, Z0 - .15, Z0, 2.12)
    # the ceiling: the slab's own plaster in the middle, a box of plaster round it (dropped eighteen centimetres, a shadow gap at the wall), the pelmet before the glass where the curtains' tracks are
    down('ceil', L0 + .5, L1 - .5, Z0 + .62, Z1 - .62, H); x0, x1, z0, z1 = L0 + .5, L1 - .5, Z0 + .62, Z1 - .62
    down('box', L0, L1, Z0, z0, BOX); down('box', L0, L1, z1, Z1 - .22, BOX); down('box', L0, x0, z0, z1, BOX); down('box', x1, L1, z0, z1, BOX)
    q('box', (x0, BOX, z0), (x1, BOX, z0), (x1, H, z0), (x0, H, z0)); q('box', (x1, BOX, z1), (x0, BOX, z1), (x0, H, z1), (x1, H, z1)); q('box', (x0, BOX, z1), (x0, BOX, z0), (x0, H, z0), (x0, H, z1)); q('box', (x1, BOX, z0), (x1, BOX, z1), (x1, H, z1), (x1, H, z0)); q('box', (L0, BOX, Z1 - .22), (L1, BOX, Z1 - .22), (L1, H, Z1 - .22), (L0, H, Z1 - .22)); down('ceil', L0, L1, Z1 - .22, Z1, H)
    for x in np.arange(L0 + .95, L1 - .3, 1.15):
        for z in (Z0 + .31, Z1 - .42): S.lathe('white', (x, BOX - .004, z), 'y', [(.040, .012), (.040, 0), (.052, 0), (.054, .004)], 18); S.lathe('led', (x, BOX + .008, z), 'y', [(.040, 0), (0, 0)], 16)      # (downlights, off at that hour)
    for a, b in ((L0, HX - 4.25), (HX - 3.35, HX - .5), (HX + 2.94, L1)): box('skirt', a, b, 0, .08, Z0, Z0 + .012, 'fu')
    box('skirt', L0, L0 + .012, 0, .08, Z0, Z1 - .06, 'ru'); box('skirt', L1 - .012, L1, 0, .08, Z0 + .62, PZ0 - .05, 'lu'); box('skirt', L1 - .012, L1, 0, .08, PZ1 + .05, Z1 - .06, 'lu')
    for z in (PZ0, PZ1): box('oak', L1 - .02, P0 + .002, 0, 2.3, z - .03 if z == PZ1 else z - .05, z + .05 if z == PZ1 else z + .03, 'fbl')                      # the passage's lined opening
    box('oak', L1 - .02, P0 + .002, 2.27, 2.35, PZ0 - .05, PZ1 + .05, 'fbld')
    socket(HX - 3.2, 1.2, Z0 + .001, 'z+', True); socket(L1 - .001, .32, 2.05, 'x-', True); socket(L1 - .001, 1.2, -.05, 'x-'); socket(L0 + .001, .32, 1.55, 'x+', True); socket(L0 + .001, .32, -1.3, 'x+', True)
    n0 = len(S.C); box('white', -.11, .11, -.085, .085, 0, .024, 'fudlr', b=.006); box('bglass', -.065, .065, -.02, .06, .024, .0245, 'f'); [S.lathe('whitem', (x, -.052, .024), 'z', [(.011, 0), (.011, .003), (0, .003)], 12) for x in (-.045, 0, .045)]; S.moved(n0, at=(HX - 2.85, 1.42, Z0))      # the intercom by his door
    # the curtains, drawn right back to the two ends of the glass: a sheer and, before it, the heavy one
    box('alu', L0 + .02, L1 - .02, H - .022, H - .004, Z1 - .19, Z1 - .165, 'fdb'); box('alu', L0 + .02, L1 - .02, H - .022, H - .004, Z1 - .11, Z1 - .085, 'fdb')
    for a, b, s in ((L0 + .02, L0 + .44, 1), (L1 - .50, L1 - .02, 2)): folds('drape', a, b, .02, H - .03, Z1 - .175, 7, .026, s)
    for a, b, s in ((L0 + .02, L0 + .30, 3), (L1 - .34, L1 - .02, 4)): folds('sheer', a, b, .02, H - .03, Z1 - .098, 6, .018, s)
def kitchen():
    K0, K1, KZ, F = HX - .5, HX + 2.3, Z0 + .31, Z0 + .61; cb = lambda a, b, c, d, z=F: box('cab', a + .0015, b - .0015, c + .0015, d - .0015, z - .018, z, 'fudlr', b=.0015)
    box('cabd', K0, K1, .1, .86, Z0, F - .02, 'lf'); box('black', K0 + .02, K1, 0, .1, Z0, F - .06, 'f'); box('cab', K0 - .018, K0, 0, .88, Z0, F, 'lfb')
    for a, b in ((-.5, -.2), (.4, 1.0), (1.0, 1.45), (2.05, 2.3)): cb(HX + a, HX + b, .1, .84)
    cb(HX - .2, HX + .4, .1, .70); cb(HX + 1.45, HX + 2.05, .1, .20); cb(HX + 1.45, HX + 2.05, .80, .84)
    box('grip', K0, K1, .842, .862, F - .03, F - .012, 'fd')                                                                                         # (a long grip under the top, not handles)
    box('steel', HX + 1.455, HX + 2.045, .21, .79, F - .012, F, 'fudlr', b=.003); box('bglass', HX + 1.475, HX + 2.025, .23, .66, F, F + .004, 'fudlr'); S.cyl('steel', (HX + 1.50, .695, F + .035), (HX + 2.0, .695, F + .035), .008, 10); [S.cyl('steel', (x, .695, F), (x, .695, F + .035), .006, 8, caps=False) for x in (HX + 1.53, HX + 1.97)]; box('bglass', HX + 1.475, HX + 2.025, .70, .785, F, F + .003, 'f'); [S.lathe('steel', (x, .742, F + .003), 'z', [(.018, 0), (.018, .018), (.014, .02), (0, .02)], 16) for x in (HX + 1.53, HX + 1.97)]
    sx0, sx1, sz0, sz1 = HX + .66, HX + 1.24, Z0 + .12, Z0 + .50; t0, t1 = .88, .92; E = [(K0 - .02, sx0, Z0, F + .02), (sx1, K1 + .01, Z0, F + .02), (sx0, sx1, Z0, sz0), (sx0, sx1, sz1, F + .02)]
    for a, b, c, d in E: up('stone', a, b, c, d, t1)
    box('stone', K0 - .02, K1 + .01, t0, t1, Z0, F + .02, 'fld')
    for a, b, c, d in ((sx0, sz0, sx1, sz0), (sx1, sz0, sx1, sz1), (sx1, sz1, sx0, sz1), (sx0, sz1, sx0, sz0)): q('steel', (a, t1, b), (c, t1, d), (c, t1 - .19, d), (a, t1 - .19, b)) if 0 else q('steel', (c, t1, d), (a, t1, b), (a, t1 - .19, b), (c, t1 - .19, d))
    up('steel', sx0, sx1, sz0, sz1, t1 - .19); S.lathe('alud', ((sx0 + sx1) / 2, t1 - .189, (sz0 + sz1) / 2), 'y', [(.045, 0), (.045, .002), (0, .002)], 18)
    tx, tz = HX + .95, Z0 + .07; S.lathe('steel', (tx, t1, tz), 'y', [(.026, 0), (.026, .012), (.014, .016)], 16); S.bend('steel', [(tx, t1, tz), (tx, t1 + .26, tz), (tx, t1 + .335, tz + .035), (tx, t1 + .36, tz + .10), (tx, t1 + .335, tz + .165), (tx, t1 + .27, tz + .185)], .0115, 12); S.cyl('steel', (tx + .026, t1 + .05, tz), (tx + .10, t1 + .075, tz), .006, 8)
    box('bglass', HX + 1.47, HX + 2.03, t1, t1 + .006, Z0 + .09, Z0 + .51, 'fudlr', b=.002); [S.lathe('whitem', (x, t1 + .0063, z), 'y', [(r + .002, 0), (r, 0)], 28) for x, z, r in ((HX + 1.61, Z0 + .22, .07), (HX + 1.61, Z0 + .39, .055), (HX + 1.87, Z0 + .22, .055), (HX + 1.87, Z0 + .39, .085))]      # the hob
    q('splash', (K0, t1, Z0 + .008), (K1, t1, Z0 + .008), (K1, 1.6, Z0 + .008), (K0, 1.6, Z0 + .008)); socket(HX + .1, 1.18, Z0 + .009, 'z+', True); socket(HX + 2.18, 1.18, Z0 + .009, 'z+')
    f2 = Z0 + .35; box('cabd', K0, K1, 1.6, BOX, Z0, f2 - .02, 'd'); box('cab', K0 - .018, K0, 1.6, BOX, Z0, f2, 'ld')
    for a, b in ((-.5, .06), (.06, .62), (.62, 1.18), (1.18, 1.47), (2.03, 2.3)): cb(HX + a, HX + b, 1.605, 2.3, f2)
    q('cab', (K0 - .018, 2.3, f2 - .004), (K1, 2.3, f2 - .004), (K1, BOX, f2 - .004), (K0 - .018, BOX, f2 - .004)); cb(HX + 1.47, HX + 2.03, 1.78, 2.3, f2); box('steel', HX + 1.47, HX + 2.03, 1.66, 1.775, Z0 + .01, Z0 + .46, 'fdlr', b=.004); box('black', HX + 1.52, HX + 1.98, 1.657, 1.66, Z0 + .08, Z0 + .40, 'd')      # the hood
    T0, T1 = HX + 2.31, HX + 2.93; box('cabd', T0, T1, .1, 2.4, Z0, F - .02, 'l'); cb(T0, T1, .1, 1.05); cb(T0, T1, 1.05, 2.4); q('cab', (T0, 2.4, F - .004), (T1, 2.4, F - .004), (T1, BOX, F - .004), (T0, BOX, F - .004)); box('black', T0, T1, 0, .1, Z0, F - .06, 'f'); box('grip', T0 + .03, T0 + .045, .78, 1.03, F, F + .028, 'fudlr', b=.003); box('grip', T0 + .03, T0 + .045, 1.08, 1.50, F, F + .028, 'fudlr', b=.003); box('cab', T0 - .0, T0 + .002, 0, BOX, Z0, F, 'l'); wallz('wall', T1, L1, 0, BOX, Z0 + .6, 1) if 0 else None
    for x, h, r, m in ((HX - .36, .20, .045, 'whitem'), (HX - .25, .15, .04, 'oak'), (HX - .30, .09, .05, 'steel')): S.lathe(m, (x, t1, Z0 + .16 + r), 'y', [(r * .9, 0), (r, .01), (r, h * .82), (r * .86, h * .9), (r * .86, h), (0, h)], 16)      # (jars)
    box('oak', HX + .45, HX + .60, t1, t1 + .30, Z0 + .03, Z0 + .05, 'fudlr', b=.004); box('cloth', HX + 1.30, HX + 1.44, .56, .845, F + .001, F + .006, 'flrd')
# ================================================================ the glass wall, the balcony
def frames():
    """his glass: panes from floor to ceiling in aluminium (each his own: every 1.27 m), a flush track of three rails in the floor; the sliding door he goes out by is the chapter's own, before the opening at x -0.7 to 0.8"""
    for a, b in ((L0, L1), (B0, B1)):
        n = round((b - a) / 1.25); X = [a + (b - a) * i / n for i in range(n + 1)]
        box('alu', a, b, 0, .018, Z1 - .075, Z1 + .09, 'fbu', b=.003); [box('alud', a, b, .018, .03, Z1 + o - .004, Z1 + o + .004, 'fbu') for o in (-.045, 0, .045)]; box('alu', a, b, H - .07, H, Z1 - .06, Z1 + .06, 'fbd', b=.004); box('seal', a, b, H - .074, H - .07, Z1 - .012, Z1 + .012, 'd')
        for i, x in enumerate(X):
            w = .028; lo, hi = x - w, x + w; lo, hi = (a, a + .045) if i == 0 else (b - .045, b) if i == n else (lo, hi); box('alu', lo, hi, .018, H - .07, Z1 - .05, Z1 + .05, 'fblr', b=.004); [box('seal', s, s + .004, .03, H - .07, Z1 - .006, Z1 + .006, 'lr') for s in ([hi] if i == 0 else [lo - .004] if i == n else [lo - .004, hi])]
        for x0, x1 in zip(X, X[1:]):
            if a == L0 and x1 > HX - .7 and x0 < HX + .8: continue                                                                                # (the door's own bay: open, his leaf before it)
            box('alu', x0 + .03, x1 - .03, .018, .085, Z1 - .02, Z1 + .02, 'fbu', b=.003); box('alu', x0 + .03, x1 - .03, H - .12, H - .07, Z1 - .02, Z1 + .02, 'fbd', b=.003)
    wallz('wall', L1, B0, 0, H, Z1 - .15, -1) if 0 else None
def balcony():
    y = -.05; up('btile', C0, C1, CZ0, CZ1 - .1, y); q('alu', (C0, y, CZ0), (C1, y, CZ0), (C1, 0, CZ0), (C0, 0, CZ0)); down('soff', C0, C1, CZ0 - .06, CZ1, H); box('outl', C0, C1, y - .0, y + .06, CZ1 - .1, CZ1 + .06, 'fbu', b=.006); box('out', C0, C1, -.38, y + .06, CZ1 + .0, CZ1 + .06, 'fd'); box('out', C0, C1, H, H + .34, CZ1 - .04, CZ1 + .06, 'fbd')
    for x, f in ((C0, 1), (C1, -1)): wallx('outl', CZ0 - .06, CZ1 - .0, y, H, x + f * .125, f); box('outl', x - .125, x + .125, y, H, CZ1 - .02, CZ1 + .06, 'f')
    Xs = [C0 + .16 + (C1 - C0 - .32) * i / 6 for i in range(7)]; zr = CZ1 - .04
    for x in Xs: box('steel', x - .02, x + .02, y + .06, RAIL - .025, zr - .025, zr + .025, 'fblr', b=.004); box('steel', x - .05, x + .05, y + .06, y + .07, zr - .05, zr + .05, 'fbulr')
    for a, b in zip(Xs, Xs[1:]): box('glassr', a + .035, b - .035, y + .11, RAIL - .05, zr - .006, zr + .006, 'fb'); [box('steel', s - .018, s + .018, yy - .025, yy + .025, zr - .016, zr + .016, 'fblr', b=.003) for s in (a + .035, b - .035) for yy in (y + .30, RAIL - .25)]
    S.lathe('steel', (C0 + .12, RAIL, zr), 'x', [(.0, 0), (.026, 0), (.026, C1 - C0 - .24), (0, C1 - C0 - .24)], 18)
    S.lathe('steel', (HX - 4.1, y + .002, CZ0 + .22), 'y', [(.055, 0), (.055, .003), (0, .003)], 18); [box('seal', HX - 4.1 + i * .016 - .003, HX - 4.1 + i * .016 + .003, y + .005, y + .0055, CZ0 + .185, CZ0 + .255, 'u') for i in (-2, -1, 0, 1, 2)]      # the trap in its floor
    for x in (HX - 2.3, HX + 1.2): S.lathe('white', (x, H, CZ0 + .7), 'y', [(.10, 0), (.10, -.045), (.085, -.06), (0, -.06)][::-1], 20)                                       # (its two ceiling lamps, off)
    box('white', C0 + .125, C0 + .135, .35, .47, CZ0 + .5, CZ0 + .64, 'rudfb'); S.cyl('whitem', (C0 + .17, y, CZ0 + .09), (C0 + .17, H, CZ0 + .09), .035, 12, caps=False)
    box('alu', HX + 1.0, HX + 2.85, 2.32, 2.345, CZ0 + .35, CZ0 + .37, 'fbud') if 0 else None
# ================================================================ the passage and the bedroom (his bathroom and its shower stay his)
def inner():
    wallz('wall', P0, P1, 0, H, PZ0, 1); wallz('wall', P0, P1, 0, H, PZ1, -1); down('ceil', P0, P1, PZ0, PZ1, 2.5); [box('skirt', P0, P1, 0, .08, *(((PZ0, PZ0 + .012)) if f == 'f' else (PZ1 - .012, PZ1)), f + 'u') for f in 'fb']; S.lathe('white', ((P0 + P1) / 2, 2.5, 1.0), 'y', [(0, -.03), (.13, -.03), (.14, 0)], 20)
    q('wall', (P1, 2.5, PZ0), (P1, 2.5, PZ1), (P1, H, PZ1), (P1, H, PZ0)) if 0 else None
    up('oak', B0, B1, BZ0, Z1, 0) if 0 else up('tile', B0, B1, BZ0, Z1, 0); up('tile', P1 - .15, B0, .75, 1.65, 0); up('tile', B0, B1, Z1, CZ0, 0)
    wallx('wall', BZ0, Z1, 0, H, B0, 1, [(.75, 0, 1.65, 2.12)]); wallx('wall', PZ0, PZ1, 0, 2.5, P1 - .15, -1, [(.75, 0, 1.65, 2.12)]); wallz('wall', B0, B1, 0, H, BZ0, 1, [(HX + 5.1, 0, HX + 5.8, 2.12)]); wallx('wall', BZ0, Z1, 0, H, B1, -1); down('ceil', B0, B1, BZ0, Z1 - .22, H) if 0 else None
    for z, f in ((.75, 1), (1.65, -1)): q('whitem', *(((B0, 0, z), (P1 - .15, 0, z), (P1 - .15, 2.12, z), (B0, 2.12, z)) if f < 0 else ((P1 - .15, 0, z), (B0, 0, z), (B0, 2.12, z), (P1 - .15, 2.12, z))))
    down('whitem', P1 - .15, B0, .75, 1.65, 2.12)
    down('box', B0, B1, Z1 - .62, Z1 - .22, BOX); q('box', (B1, BOX, Z1 - .62), (B0, BOX, Z1 - .62), (B0, H, Z1 - .62), (B1, H, Z1 - .62)); q('box', (B0, BOX, Z1 - .22), (B1, BOX, Z1 - .22), (B1, H, Z1 - .22), (B0, H, Z1 - .22)); down('ceil', B0, B1, BZ0, Z1 - .62, H); down('ceil', B0, B1, Z1 - .22, Z1, H)
    box('skirt', B0, B0 + .012, 0, .08, BZ0, .70, 'ru'); box('skirt', B0, B0 + .012, 0, .08, 1.70, Z1 - .06, 'ru'); box('skirt', B1 - .012, B1, 0, .08, BZ0, Z1 - .06, 'lu'); box('skirt', B0, HX + 5.05, 0, .08, BZ0, BZ0 + .012, 'fu'); box('skirt', HX + 5.85, B1, 0, .08, BZ0, BZ0 + .012, 'fu')
    for a, b in ((HX + 5.04, HX + 5.10), (HX + 5.80, HX + 5.86)): box('oak', a, b, 0, 2.18, BZ0, BZ0 + .022, 'flr')
    box('oak', HX + 5.04, HX + 5.86, 2.12, 2.18, BZ0, BZ0 + .022, 'fud'); box('alu', B0 + .02, B1 - .02, H - .022, H - .004, Z1 - .19, Z1 - .165, 'fdb')
    for a, b, s in ((B0 + .02, B0 + .46, 5), (B1 - .46, B1 - .02, 6)): folds('drape', a, b, .02, H - .03, Z1 - .175, 7, .026, s)
    socket(HX + 6.1, 1.2, BZ0 + .001, 'z+'); socket(B1 - .001, .62, 1.95, 'x-', True)
    S.lathe('white', ((B0 + B1) / 2, H, .55), 'y', [(0, -.07), (.20, -.07), (.215, -.03), (.215, 0)], 26)
# ================================================================ his own block's face round his windows: the neighbours' balconies beside, over and under his
def block():
    o = lm(.22); lay = [(HX - 16, HX - 4.85), (HX + 8.45, HX + 18), (C0, C1)]
    for k in range(-3, 4):
        y = k * 3.0
        for a, b in lay:
            if k == 0 and a == C0: continue
            box('out', a, b, y - .35, y - .05, CZ0, CZ1 + .06, 'fud'); S.box('steel', a, b, y + RAIL - .02, y + RAIL + .02, CZ1 - .07, CZ1 - .02, 'fbud'); box('glassr', a, b, y + .02, y + RAIL - .04, CZ1 - .046, CZ1 - .034, 'fb'); n = max(1, round((b - a) / 1.27)); q('wall', (a, y - .05, Z1 + .06), (b, y - .05, Z1 + .06), (b, y + 2.65, Z1 + .06), (a, y + 2.65, Z1 + .06)) if 0 else None
            for i in range(n):
                x0, x1 = a + (b - a) * i / n, a + (b - a) * (i + 1) / n; m = ['nwin', 'nwin', 'curt', 'nwin', 'sheer'][(i * 7 + k * 3 + int(a)) % 5]; q('curt' if m == 'sheer' else m, (x0 + .03, y - .05, Z1 + .03), (x1 - .03, y - .05, Z1 + .03), (x1 - .03, y + 2.6, Z1 + .03), (x0 + .03, y + 2.6, Z1 + .03)); box('alu', x0 - .03, x0 + .03, y - .05, y + 2.65, Z1 - .0, Z1 + .08, 'flr')
            box('alu', a, b, y + 2.58, y + 2.65, Z1, Z1 + .08, 'fd')
        if k: n = 3; [q('nwin' if (i + k) % 2 else 'curt', (B0 + (B1 - B0) * i / n + .03, y, Z1 + .03), (B0 + (B1 - B0) * (i + 1) / n - .03, y, Z1 + .03), (B0 + (B1 - B0) * (i + 1) / n - .03, y + 2.7, Z1 + .03), (B0 + (B1 - B0) * i / n + .03, y + 2.7, Z1 + .03)) for i in range(n)]; box('out', B0 - 1.4, B1, y - .3, y, Z1 - .0, Z1 + .14, 'fud')
    for x in (HX - 4.75, HX + 8.35): box('outl', x - .148, x + .148, -12, 12, Z1 + .0, 4.5, 'flr')
    box('outl', L1 + .125, B0, -12, 12, Z1 - .15, Z1 + .15, 'fr'); q('wall', (B0, 0, Z1 - .15), (L1, 0, Z1 - .15), (L1, H, Z1 - .15), (B0, H, Z1 - .15)) if 0 else None
    S.lm = o
S.evened = .2
def build(): S.page = 0; living(); kitchen(); frames(); inner(); S.page = 1; balcony(); block()
def outside():
    """what else shades these rooms, as shade alone: his furniture, his doors, and the blocks across (so much less sky)"""
    S.page = 9; o = lm(.1); b = lambda m, x, z, w, d, h, y=0: box(m, x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2)
    b('wood', HX - 4.29, .35, .62, 1.1, 1.0); b('drape', HX - 2.3, -.95, 2.05, .85, .42, .08); b('drape', HX - 2.3, -1.28, 2.05, .2, .8, .08); b('oak', HX + .75, -.25, 1.6, .98, .04, .65); [b('oak', HX + .75 + sx * .7, -.25 + sz * .4, .05, .05, .65) for sx in (-1, 1) for sz in (-1, 1)]; [(b('oak', HX + .75, z, .45, .45, .05, .42), b('oak', HX + .75, z + s * .22, .45, .04, .42, .47)) for z, s in ((.55, 1), (-1.05, -1))]
    b('cloth', HX + 7.265, .8, 1.87, 1.7, .5, .06); b('oak', HX + 8.12, .8, .08, 1.7, 1.0); b('white', HX + 7.95, 2.05, .32, .32, .45); b('wood', HX - 3.8, Z0 - .08, .8, .05, 2.1); b('wood', HX - 3.4, 3.3, .45, .45, .45); b('wood', HX - 2.6, 3.4, .45, .45, .45); b('dark', HX - 1.6, 3.6, .4, .4, 1.1); b('steel', HX + 1.9, 3.35, 1.2, .4, 1.0)
    for x, z, w, h0 in ((-62, 52, 26, 40), (-40, 82, 24, 20), (-14, 96, 26, 34), (16, 90, 24, 48), (44, 80, 26, 12), (66, 50, 24, 30)): box('out', HX + x - w / 2, HX + x + w / 2, -78, h0, z, z + 14)
    box('out', HX - 16, HX + 18, -14, -12, Z1, 4.2); box('out', HX - 16, HX + 18, -40, 40, -6.5, -4.6); box('out', HX - 16.3, HX - 16, -40, 40, -6, 4); box('out', HX + 18, HX + 18.3, -40, 40, -6, 4); wallz('out', L0 - .2, B1 + .2, -.3, H + .3, Z0 - .16, -1); box('out', HX - 16, HX + 18, 12, 40, -6, 2.6); box('out', HX - 16, HX + 18, -40, -12.1, -6, 2.6); box('out', L0 - .2, B1 + .2, H + .02, H + .2, Z0 - .2, Z1 + .05); box('out', B0, B1 + .2, -.2, H, BZ0 - .2, BZ0 - .17); S.lm = o
MOON = dict(at=(.34, .60, .72), pow=7.0, col=(.74, .82, 1.0), sky=.10, soft=1.6)      # (his nights: in every picture of them his balcony and the floor behind the glass lie bright and cold, 180 of 255, and the walls a tenth of that: a moon high over the blocks across, its light through the glass with the frames' and the rail's shadows in it, and what it throws back into the room; no lamp burns. Sheets of their own: NIGHTS=1)
NTOP = 2.0; LEAN = dict(an=1024, bn=1024)
FILL = ((.46, .43, .39), 2.6); PAGES = 2; SUN = (1.6, 1.0, 3.0); COL = (1, .80, .55); POW = 14.0; SKYK = 1.0; TOP = 3.4;      # (ten past seven, the sun straight in: his floor stands at 255 in it and his kitchen, all it throws back, at 210: a sun four times the sky)
OUT, KEY = 'e5flat', 'ph_e5flat'; ENV = [(HX - 1.4, 1.3, .2)]; ENVX = .0; SIZES = {}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz))
C = dict(a20=at(297.8, .85, .9, -.14, -.10, .98), a80=at(297.8, .75, .9, .0, .0, 1), a115=at(297.8, .6, .7, -.3, -.75, .45), h9=at(297.9, 1.6, -1.9, -.42, -.10, .9), a119=at(300.8, 1.2, .6, 0, .05, -1), h27=at(299.3, 1.6, .3, .45, -.45, -.3), a113=at(296.2, 1.6, -1.7, 0, -.06, -1), a121=at(296.6, 1.1, 1.4, -.76, -.3, -.5), p0=at(HX + 2.2, 1.62, 1.9, -.9, -.06, -.5), p1=at(HX - 3.9, 1.62, -2.0, .85, -.08, .5), p2=at(HX + 1.0, 1.62, 3.4, -.8, -.1, -.55), p3=at(HX + 7.6, 1.62, 1.9, -.7, -.15, -.6), p4=at(HX + 4.8, 1.62, -.4, .6, -.1, .8), p5=at(HX + .6, 1.62, .4, .25, -.1, -1), b0=at(HX + 1.0, 1.62, 3.5, -1, -.35, .25))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
