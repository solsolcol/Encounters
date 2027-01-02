"""bunk.py · THE RECRUITS' BUNK ON TEKONG AND ITS WASHROOM, AS SUCH A BUNK REALLY IS (2 Jan 2027, Chad's R319, R344, R346, R391, R392, R454). Episode 2: chapter 1's film, play and endings, and chapter 2's night, both stand in it (masters/up/e2c1/parts/world.js, masters/up/e2c2/parts/world_night.js: one room on the same numbers), and every wall, floor and ceiling of it was a flat painted face.
It is the same room: twelve metres by eight, three high, its four beams, the five windows over the bed heads, the opening to the balcony, the washroom's door at x -3.3, the washroom behind it with its four showers; in his own colours. What a real one has: ground stone poured in bays with a strip between them, gloss paint to the shoulder with a dark line over it, plaster
rolled over blockwork, deep painted beams, the wires in steel conduit with their boxes, black window frames set into the wall's thickness with louvres of glass over two leaves, a sill that falls outward, pressed steel door frames; in the washroom white tiles to the ceiling with grey joints, a strip of louvres under the slab, tiled screens with their edges in metal, small
rough tiles underfoot, a steel trough with its taps and a mirror over it.
From photographs (looked at on the working machine, never committed): the training centre's own pictures of recruits' first night, in MustShareNews (the lockers, the bent tube ends of the beds, gloss green walls, beams), a visitors' tour of the living quarters, and The Smart Local's page with a barrack room by day and its showers (battens under a beamed ceiling, black frames, steel lockers, speckled white
tiles, soap holders).
His beds, lockers, tables, chairs, boots, clock, boards, fans, lamps' fittings, taps, doors and everything on the walls stay his and stand in this light. Lamps, each followed by itself: the four twin battens, the washroom's tube (always on), what comes from outside (day, dusk or night), and the lamp on the balcony.
   python bunk.py look|bake|out|env|surf|behind [camera ..]"""
import os, sys, math, random
DB = os.path.dirname(os.path.abspath(__file__)); MF = '/home/user/Encounters/masters/up/e4c4/flat/mala.py'; __file__ = MF; srcm = open(MF, encoding='utf-8').read(); exec(compile(srcm[:srcm.index("FT = tiles('mala30b.png'")], 'mala.py', 'exec'), globals()); __file__ = DB + '/bunk.py'
def bays(f, base, C, n9, seed):
    """poured stone with the strip that parts one day's pour from the next, along two sides of each bay"""
    f = G + f
    if os.path.exists(f): return f
    p = stone('bunk0.png', base, C, n9, seed, 7.0); a = np.asarray(Image.open(p).convert('RGB')).astype(float); n = a.shape[0]; g = np.random.default_rng(seed); a *= (1 + .05 * (cloud(g, n, 6) - .5) + .04 * (cloud(g, n, 23) - .5))[..., None]
    for k, c in ((0, 74), (1, 92), (2, 88), (3, 76)): a[k] = c; a[:, k] = c
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(f); return f
BS = bays('bunkstone.png', '#b0aa9b', [(196, 190, 176), (142, 136, 124), (110, 106, 98), (206, 200, 190), (160, 150, 132)], 6400, 77); T25 = tiles('bunktile25.png', 4, (226, 228, 223), .030, 2.3, (150, 153, 149), .14, 98); T15 = tiles('bunkfloor15.png', 4, (168, 171, 166), .07, 3.0, (92, 94, 90), .5, 99)
M = dict(terr=dict(tex=BS, tile=(1.2, 1.2), rough=.26, envk=.5, dirt=.22), wall=P('#d9d1bc', .88, 3.2, dirt=.16), dado=P('#5d5a4c', .36, 3.2, dirt=.15), line=flat('#3f3d33', .4), ceil=IN('#d6d2c8', .94, dirt=.08), beam=IN('#d6d2c8', .92, dirt=.08), cond=dict(col=tuple(lin('#a9a89c').tolist()), rough=.45, metal=.35), black=flat('#141516', .5), white=flat('#e6e3d9', .38), whitem=flat('#d8d4c8', .6),
         jamb=dict(col=tuple(lin('#7f8a84').tolist()), rough=.42, metal=.15, dirt=.2), frame=dict(col=tuple(lin('#22262a').tolist()), rough=.42, metal=.35), blade=flat('#5d7076', .07, envk=.9), sill=scan('concrete_wall_006', '#9a958a', 2.4, .8, .6, dirt=.5), steel=dict(col=(.55, .56, .57), rough=.28, metal=.9), outw=P('#cfc8b6', .88, 3.0, dirt=.5), nose=dict(col=tuple(lin('#8c8f90').tolist()), rough=.4, metal=.7),
         wtile=dict(tex=T25, tile=(1.0, 1.0), rough=.13, envk=.5, dirt=.22), wfloor=dict(tex=T15, tile=(.6, .6), rough=.40, envk=.35, dirt=.45), alu=dict(col=tuple(lin('#a9acad').tolist()), rough=.34, metal=.7), mirror=dict(col=(.62, .64, .65), rough=.04, metal=1.0), void=flat('#0a0b0e', .95), cap=flat('#cfd1cc', .4),
         tubel=lamp('#fff1dc', 170.0, 'tubes', 1.0), blockl=lamp('#e4ecff', 190.0, 'block', 1.0), dayl=lamp('#ffffff', 7.0, 'out'), balcl=lamp('#ffb060', 900.0, 'balc'), gobo=dict(col=(.18, .13, .09), rough=.8, gobo=1))
S = Set(M, dens=60, cut=3.0); q, box = S.q, S.box
a_, b_ = src_.index('def lm(k):'), src_.index('def living():'); helpers = src_[a_:b_].replace(src_[src_.index('X0, X1, Z0, Z1, H, TH = '):src_.index('up = lambda m')], ''); exec(compile(helpers, 'flat4.py', 'exec'), globals())
RX, RZ, H, W = 6.0, 4.0, 3.0, .16; WZ = [-3.0, -1.5, 0.0, 1.5, 3.0]; WW, WY = .65, (1.07, 2.37); DX0, DX1, DH = -3.75, -2.85, 2.05; OZ0, OZ1, OH = -1.2, 1.2, 2.2; BX0, BX1, BZ0, BZ1 = -6.0, -.5, 4.16, 7.5; BEAMS = (-4.25, -1.42, 1.42, 4.25); D = 1.02; LX = ((-2.6, -2.4), (2.6, -2.4), (-2.6, 2.0), (2.6, 2.0))
def bands(fn, a, b, c, f, holes=()):
    """gloss to the shoulder, its line, the wall's own paint over it"""
    fn('dado', a, b, 0, D, c, f, holes); fn('line', a, b, D, D + .026, c, f, holes); fn('wall', a, b, D + .026, H, c, f, holes)
def window(z):
    """a black frame set a hand's breadth into the wall: two leaves below, four blades of glass either side above, the sill falling outward"""
    x, d = -RX, .105; z0, z1, y0, y1 = z - WW, z + WW, *WY; o = lm(1.1); wz('wall', x - d, x, y0, y1, z0, 1); wz('wall', x - d, x, y0, y1, z1, -1); down('wall', x - d, x, z0, z1, y1); q('sill', (x - d, y0 - .004, z0), (x - d, y0 - .004, z1), (x + .018, y0 + .004, z1), (x + .018, y0 + .004, z0)); wx('sill', z0, z1, y0 - .030, y0 + .004, x + .018, 1); down('sill', x, x + .018, z0, z1, y0 - .030)
    u0, u1 = x - d + .008, x - d + .052; t = .042
    for p in ((z0, z0 + t, y0, y1, 'rbf'), (z1 - t, z1, y0, y1, 'rbf'), (z - .024, z + .024, y0 + t, y1 - t, 'rbf')): box('frame', u0, u1, p[2], p[3], p[0], p[1], p[4], b=.003)
    for a, b in ((y0, y0 + t), (y1 - t, y1), (1.80, 1.845)): box('frame', u0, u1, a, b, z0 + t, z1 - t, 'rud', b=.003)
    for s in (-1, 1):
        a, b = (z0 + t, z - .024) if s < 0 else (z + .024, z1 - t); i0, i1 = a + .004, b - .004
        for p in ((i0, i0 + .034, y0 + t + .004, 1.796), (i1 - .034, i1, y0 + t + .004, 1.796)): box('frame', u0 + .006, u1 + .010, p[2], p[3], p[0], p[1], 'rbf', b=.003)
        for c, e in ((y0 + t + .004, y0 + t + .038), (1.762, 1.796)): box('frame', u0 + .006, u1 + .010, c, e, i0 + .034, i1 - .034, 'rud', b=.003)
        h = i1 - .017 if s < 0 else i0 + .017; box('steel', u1 + .010, u1 + .022, 1.40, 1.46, h - .010, h + .010, 'rudfb', b=.002); S.bend('steel', [(u1 + .022, 1.445, h), (u1 + .040, 1.440, h), (u1 + .042, 1.345, h)], .0062, 8)
        for k in range(4): y = 1.895 + k * .118; n0 = len(S.C); box('blade', -.050, .050, -.003, .003, a + .006, b - .006, 'udlr', b=.001); S.moved(n0, turn=(0, 0, 38), at=(x - d + .040, y, 0))
        for e in (a + .003, b - .003): box('nose', x - d + .020, x - d + .060, 1.85, y1 - t, e - .003, e + .003, 'rfb', b=.001)
    S.lm = o
def shell():
    up('terr', -RX, RX, -RZ, RZ, 0); up('terr', DX0, DX1, RZ, BZ0, 0); up('terr', RX, RX + W, OZ0, OZ1, 0); down('ceil', -RX, RX, -RZ, RZ, H)
    bands(wallz, -RX, RX, -RZ, 1); bands(wallz, -RX, RX, RZ, -1, [(DX0, 0, DX1, DH)]); bands(wallx, -RZ, RZ, -RX, 1, [(z - WW, WY[0], z + WW, WY[1]) for z in WZ]); bands(wallx, -RZ, RZ, RX, -1, [(OZ0, 0, OZ1, OH)])
    for x in BEAMS: box('beam', x - .12, x + .12, H - .21, H, -RZ, RZ, 'lrd', b=.014)
    [window(z) for z in WZ]
    for z, f in ((OZ0, 1), (OZ1, -1)): wz('wall', RX, RX + W, 0, OH, z, f)                                                                     # the way out to the balcony: the wall's thickness, a steel nosing on the step
    down('wall', RX, RX + W, OZ0, OZ1, OH); box('nose', RX + W - .05, RX + W + .006, 0, .006, OZ0, OZ1, 'url', b=.002)
    wallx('outw', -RZ - 1.9, RZ + 1.9, 0, H, RX + W, 1, [(OZ0, 0, OZ1, OH)])
    for z0, z1, f, m in ((RZ, RZ - .014, -1, 'b'), (BZ0, BZ0 + .014, 1, 'f')):                                                                 # the washroom's pressed steel frame, through the wall and lapping it on both sides
        a, b = sorted((z0, z1)); box('jamb', DX0 - .05, DX0, 0, DH + .05, a, b, m + 'lr', b=.003); box('jamb', DX1, DX1 + .05, 0, DH + .05, a, b, m + 'lr', b=.003); box('jamb', DX0, DX1, DH, DH + .05, a, b, m + 'ud', b=.003)
    wx('jamb', RZ, BZ0, 0, DH, DX0, 1); wx('jamb', RZ, BZ0, 0, DH, DX1, -1); down('jamb', DX0, DX1, RZ, BZ0, DH); box('nose', DX0, DX1, 0, .006, RZ + .03, RZ + .13, 'ufb', b=.002)
    o = lm(.7); r = .0125                                                                                                                      # the wires: steel conduit under the slab, round the beams' feet, with a box at every lamp and every turn
    for x in (-2.6, 2.6): S.cyl('cond', (x, H - r, -RZ + .10), (x, H - r, 2.0), r, 10); [S.lathe('cond', (x, H, z), 'y', [(0, -.040), (.034, -.038), (.036, -.030), (.036, 0)], 18) for z in (-RZ + .10, -1.10, .60)]
    S.cyl('cond', (-4.12, H - r, -RZ + .10), (-1.55, H - r, -RZ + .10), r, 10); S.cyl('cond', (-1.29, H - r, -RZ + .10), (1.29, H - r, -RZ + .10), r, 10); S.cyl('cond', (1.55, H - r, -RZ + .10), (4.12, H - r, -RZ + .10), r, 10)
    S.cyl('cond', (1.02, H, -RZ + r), (1.02, 1.17, -RZ + r), r, 10); [box('cond', 1.02 - .026, 1.02 + .026, y - .008, y + .008, -RZ, -RZ + .010, 'fudlr', b=.002) for y in (2.55, 2.05, 1.55)]; plate(1.02, 1.12, -RZ + .0005, 'z+', 3, .146)
    S.cyl('cond', (-2.62, H, RZ - r), (-2.62, 1.35, RZ - r), r, 10); [box('cond', -2.62 - .026, -2.62 + .026, y - .008, y + .008, RZ - .010, RZ, 'budlr', b=.002) for y in (2.55, 2.05, 1.65)]; plate(-2.62, 1.30, RZ - .0005, 'z-', 2); [plate(x, .34, z, f, kind='socket') for x, z, f in ((-5.2, -RZ + .0005, 'z+'), (4.9, -RZ + .0005, 'z+'), (RX - .0005, 2.75, 'x-'))]
    for a, b in ((-4.13, -1.54), (-1.30, 1.30), (1.54, 4.13), (4.37, RX), (-RX, -4.37)): S.cyl('cond', (a, 2.62, RZ - .032), (b, 2.62, RZ - .032), .0235, 12, caps=False)      # the water main along the washroom's wall, through each beam
    for x in (-5.4, -3.6, -2.0, -.3, .9, 2.3, 3.6, 5.2): box('cond', x - .011, x + .011, 2.585, 2.655, RZ - .060, RZ, 'bdulr', b=.002)
    S.lm = o
def wash():
    """the washroom: tiles to the slab on every side, a strip of louvres under it, screens between the showers, small tiles falling to the drains, a steel trough and its mirror"""
    LV = (-5.55, 2.42, -.95, 2.82); up('wfloor', BX0, BX1, BZ0, BZ1, .002); down('ceil', BX0, BX1, BZ0, BZ1, H); wallz('wtile', BX0, BX1, 0, H, BZ0, 1, [(DX0, 0, DX1, DH)]); wallx('wtile', BZ0, BZ1, 0, H, BX0, 1); wallx('wtile', BZ0, BZ1, 0, H, BX1, -1); wallz('wtile', BX0, BX1, 0, H, BZ1, -1, [LV])
    x0, y0, x1, y1 = LV; o = lm(.9); d = .10                                                                                                    # the louvres under the slab
    for a, f in ((x0, 1), (x1, -1)): wx('wtile', BZ1, BZ1 + d, y0, y1, a, f)
    up('wtile', x0, x1, BZ1, BZ1 + d, y0); down('wtile', x0, x1, BZ1, BZ1 + d, y1); wz('void', x0, x1, y0, y1, BZ1 + d, -1); n = 4; w = (x1 - x0) / n
    for i in range(n + 1): x = x0 + w * i; box('frame', max(x0, x - .018), min(x1, x + .018), y0, y1, BZ1 + .030, BZ1 + .070, 'blr', b=.002)
    for a, b in ((y0, y0 + .030), (y1 - .030, y1)): box('frame', x0, x1, a, b, BZ1 + .030, BZ1 + .070, 'bud', b=.002)
    for i in range(n):
        for k in range(3): n0 = len(S.C); box('blade', x0 + w * i + .020, x0 + w * (i + 1) - .020, -.003, .003, -.055, .055, 'udbf', b=.001); S.moved(n0, turn=(-36, 0, 0), at=(0, y0 + .085 + k * .115, BZ1 + .050))
    S.lm = 1.0
    for i in range(3):                                                                                                                          # his three screens, tiled both sides, their edges in a metal strip
        x = BX0 + 1.35 * (i + 1) - .02; wx('wtile', 6.40, BZ1, .002, 2.0, x - .03, -1); wx('wtile', 6.40, BZ1, .002, 2.0, x + .03, 1); box('alu', x - .034, x + .034, .002, 2.006, 6.390, 6.404, 'blr', b=.003); box('alu', x - .034, x + .034, 1.996, 2.008, 6.404, BZ1, 'ulr', b=.003)
    for i in range(4): hx = BX0 + .65 + 1.35 * i; box('wtile', hx - .33, hx - .17, 1.18, 1.19, BZ1 - .075, BZ1, 'budlr', b=.003); box('steel', hx - .33, hx - .17, 1.214, 1.219, BZ1 - .078, BZ1 - .073, 'budlr', b=.001)      # a ledge for the soap in each
    a, b, c, e, t = BX1 - .44, BX1 - .004, 4.52, 6.22, .84; k = .006                                                                             # the trough: a pressed rim, its sloping bowl, the waste, two brackets, a splash back; the mirror over it
    for p in ((a, a + .035, c, e), (b - .06, b, c, e), (a + .035, b - .06, c, c + .035), (a + .035, b - .06, e - .035, e)): up('steel', p[0], p[1], p[2], p[3], t)
    wx('steel', c, e, t - .17, t, a, -1); wz('steel', a, b, t - .17, t, c, -1); wz('steel', a, b, t - .17, t, e, 1); down('steel', a, b, c, e, t - .17); wx('steel', c + .035, e - .035, t - .15, t, a + .035, 1); wx('steel', c + .035, e - .035, t - .15, t, b - .06, -1); wz('steel', a + .035, b - .06, t - .15, t, c + .035, 1); wz('steel', a + .035, b - .06, t - .15, t, e - .035, -1); up('steel', a + .035, b - .06, c + .035, e - .035, t - .15); S.lathe('black', ((a + b) / 2, t - .149, c + .28), 'y', [(.040, 0), (.034, .002), (0, .002)], 16)
    box('steel', b - .010, b, t, t + .16, c, e, 'lufb', b=.002); S.bend('steel', [((a + b) / 2, t - .17, c + .28), ((a + b) / 2, .46, c + .28), ((a + b) / 2, .38, c + .28), ((a + b) / 2 + .08, .36, c + .28), (b, .36, c + .28)], .020, 12); [box('jamb', b - .34, b, t - .205, t - .17, z - .016, z + .016, 'dlfb', b=.003) for z in (c + .25, e - .25)]
    for z in (c + .30, (c + e) / 2, e - .30): S.lathe('steel', (b, t + .215, z), 'x', [(0, -.024), (.020, -.020), (.024, 0)][::-1][::-1], 16); S.cyl('steel', (b - .02, t + .215, z), (b - .13, t + .215, z), .0105, 12); S.bend('steel', [(b - .125, t + .215, z), (b - .150, t + .210, z), (b - .155, t + .165, z)], .0105, 12); S.lathe('steel', (b - .075, t + .228, z), 'y', [(.014, 0), (.018, .010), (.018, .026), (0, .030)], 14)
    box('alu', b - .012, b + .004, 1.24, 1.92, c + .06, e - .06, 'lufbd', b=.003); wx('mirror', c + .075, e - .075, 1.255, 1.905, b - .0125, -1)
    S.cyl('cond', (-3.2, H - .0125, BZ0), (-3.2, H - .0125, 5.0), .0125, 10); S.lm = o
def light():
    """what gives light and is not drawn: the tubes in his own fittings, the sky outside the five windows and the balcony, the lamp out there"""
    S.page = 9; o = lm(.05)
    for x, z in LX: [S.cyl('tubel', (x - .58, H - .062, z + s), (x + .58, H - .062, z + s), .0135, 10) for s in (-.075, .075)]
    S.cyl('blockl', (-3.78, H - .062, 5.6), (-2.62, H - .062, 5.6), .0135, 10); wx('dayl', -6.5, 6.5, .2, 5.2, -RX - 1.4, 1); wx('dayl', -6.5, 6.5, .1, 4.6, RX + 4.2, -1); S.lathe('balcl', (8.0, 2.60, 0), 'y', [(0, -.045), (.040, -.020), (.045, .010), (.020, .045), (0, .050)], 12); S.lm = o
def furniture():
    if os.path.exists(DB + '/occ-bunk.npz'): stand_occ(DB + '/occ-bunk.npz')
def build(): S.page = 0; shell(); S.page = 1; wash(); S.page = 0
def outside(): furniture(); light(); S.page = 0
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 2; TOP = 2.6; FILL = ((.016, .017, .019), 1.6); FILLTO = 'block'; OUT, KEY = 'bunk', 'ph_bunk'; ENV = [(0.0, 1.5, 0.0), (-3.2, 1.5, 5.6)]; ENVX = .4; LG = ['tubes', 'out', 'balc', 'block']; SHARE = dict(a=(('tubes',), ('out',), ('balc', 'block')), b=(('block',), ('tubes',), ('out', 'balc')))
LEAN = dict(a=2048, b=2048, am=1024, bm=1024); SIZES = {'bunkstone.png': (1024, 1024), 'bunktile25.png': (1024, 1024), 'bunkfloor15.png': (512, 512)}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz)); C = dict(play=at(0, 1.55, -3.3, .02, -.03, 1), encik=at(.4, 1.5, 3.2, -.10, .02, -1), win=at(-1.6, 1.5, .6, -1, -.02, -.28), balc=at(1.2, 1.5, -2.2, 1, -.04, .55), up=at(1.9, .9, -2.0, -.35, .8, .75), door=at(-2.2, 1.5, 1.2, -.28, -.04, 1), wash=at(-3.3, 1.55, 4.45, .10, -.10, 1), trough=at(-3.9, 1.5, 6.1, 1, -.16, -.26), bed=at(-4.9, .9, 2.2, 1, .22, -.25))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
