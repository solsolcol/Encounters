"""deck.py · THE VOID DECK OF BLOCK 464 (1 Jan 2027, Chad's R396: "improve the void deck and the overall environment better ... the offerings near the burner needs to be replaced with real models"; R363, R391): what stands under every older block of ours: a tiled floor, painted pillars with their darker foot, beams under the slab, two lifts, the riser's doors,
the letterboxes on their legs, stone tables with a board laid in, a notice or two of the Town Council's; and round the burner what people lay out in the Seventh Month: mandarins, huat kueh and ang ku kueh on red plates, tea, candles, joss sticks in a tin of ash, gold paper in bundles, folded ingots.
Each pillar, wall and table stands where his stood. Two lights, each followed once: the night (the lamps along the path, a little sky), and the fire, which the game turns up and down as it leaps.
   python deck.py look|bake|out|env [camera ...]      NIGHT=1: by the fire      BURNER=1: the drum by itself (its own sheet: it goes over in one ending)      NEAR=1: only what stands within seven metres of it, for the night as chapter 4 remembers it      BURNER=1 DAY=1: the drum by day, under the edge of chapter 3's tent"""
import sys, os, json, math, random; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, '/home/user/Encounters/tools/stage'); sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from kit import *; G = '/home/user/gm/'; TX = '/home/user/tx/'; SRC = HERE + '/src/'; FT = G + 'fonts/'
BURNER, NEAR, DAY = [bool(os.environ.get(k)) for k in ('BURNER', 'NEAR', 'DAY')]; L_ = lambda h: tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))
pt = lambda col, rough=.72, t=6, **k: dict(tex=G + 'clean.png', tile=(t, t), col=col, rough=rough, **k); tx = lambda n, tile, col=(1, 1, 1), bump=1, rough=.8, **k: dict(tex=TX + n + '_diff.jpg', nor=TX + n + '_nor_gl.jpg', tile=tile, col=col, bump=bump, rough=rough, **k); pc = lambda n, rough=.8, col=(1, 1, 1), **k: dict(tex=G + n + '.png', col=col, rough=rough, **k)
M = dict(floor=tx('grey_tiles', (1.2, 1.2), (1.02, 1.02, 1.04), .7, .33, dirt=.5), band=tx('brown_floor_tiles', (1.2, 1.2), (.85, .62, .52), .6, .36, dirt=.5), soffit=pt(L_('dcd8cb'), .9, 5), beam=pt(L_('d3cec0'), .88, 5), pill=pt(L_('e6dfc9'), .74, 4), dado=pt(L_('6f9a93'), .42, 4), line=pt(L_('2f5f59'), .5, 3), foot=pt(L_('3c4240'), .6, 3), wall=pt(L_('e2dac2'), .78, 5), edge=pt(L_('a9c9b4'), .78, 6),
  steel=dict(col=L_('a7adae'), rough=.34, metal=.6), brushed=dict(col=L_('b9bdbd'), rough=.3, metal=.8), dark=dict(col=(.03, .032, .034), rough=.7), grey=pt(L_('8f979a'), .55, 2), sdoor=pt(L_('5f7f78'), .5, 3), pvc=dict(col=L_('cfcbc0'), rough=.5), cond=dict(col=L_('9aa09f'), rough=.5, metal=.4), red=dict(col=L_('b3261c'), rough=.45), black=dict(col=(.02, .02, .022), rough=.5),
  terr=tx('terrazzo_tiles', (1.2, 1.2), (1.15, 1.18, 1.16), .3, .3, dirt=.3), sign=pc('dksigns', .5, dirt=0), paper=pc('dkpaper', .85, dirt=0, two=1), card=pc('dkcard', .95, dirt=0, two=1), tubeoff=dict(col=(.72, .74, .74), rough=.3), white=pt(L_('e9e8e2'), .5, 3), glassd=dict(col=(.02, .028, .03), rough=.06, kind='glass'),
  rust=tx('rusty_metal_04', (1.3, .95), (.66, .47, .34), 1, .7, dirt=0), soot=tx('rust_coarse_01', (.9, .7), (.20, .17, .15), 1, .85, dirt=0), rim=tx('rust_coarse_01', (.9, .5), (.52, .46, .42), .8, .6, dirt=0), inner=tx('rust_coarse_01', (.9, .7), (.34, .28, .24), 1, .9, dirt=0), brick=pt(L_('8f4a34'), .9, 1.2, dirt=.4), ash=dict(col=(.10, .098, .095), rough=.95, two=1), hole=dict(col=(1, .24, .028), unlit=1, glow=1.0, lamp=0, nlamp=24.0, seen=2.0, night=1), ember=dict(tex=G + 'dkember.png', col=(1, 1, 1), unlit=1, glow=1.0, lamp=0, nlamp=6.0, seen=2.4, night=1),
  china=dict(col=(.80, .80, .77), rough=.2), tea=dict(col=(.30, .12, .02), rough=.1), wax=dict(col=L_('b81e1c'), rough=.4), stick=dict(col=L_('9c2b22'), rough=.7), joss=dict(col=L_('b08a54'), rough=.9), jash=dict(col=L_('b9b4aa'), rough=.95), twine=dict(col=L_('b3261c'), rough=.8), gold=dict(col=L_('d9a93a'), rough=.35, metal=.5), goldk=dict(col=L_('c9b68a'), rough=.8),
  flame=dict(col=(1, .185, .019), unlit=1, glow=0, lamp=0, nlamp=30.0, night=1), cflame=dict(col=(1, .38, .08), unlit=1, glow=1.0, lamp=0, nlamp=620.0, seen=3.0, night=1), tip=dict(col=(1, .20, .025), unlit=1, glow=1.0, lamp=0, nlamp=6.0, seen=2.6, night=1), sod=dict(col=(1, .50, .19), unlit=1, glow=1.0, lamp=13.0, nlamp=0), grass=dict(col=(.030, .050, .022), rough=.95))
S = Set(M, dens=34 if not BURNER else 150, cut=3.0); q, box = S.q, S.box; BX, BZ = -1.0, -7.5; DX, DZ = BX - .2, BZ; PX = [-21.75, -16.75, -11.75, -6.75, -1.75, 3.25, 8.25, 13.25, 18.25]; PZ = [-1.2, -9.8, -18.2]; X0, X1, Z0, Z1, HC = -21.75, 21.75, -19.35, .10, 3.0; YF = .014; R0 = random.Random(464); W0, W1, V0, V1 = (DX - 7, DX + 7, DZ - 7, DZ + 7) if NEAR else (X0, X1, Z0, Z1); PXW, PZW = [x for x in PX if W0 - .4 < x < W1 + .4], [z for z in PZ if V0 - .4 < z < V1 + .4]
SC = json.load(open(G + 'dksigns.json')) if os.path.exists(G + 'dksigns.json') else {}; PP = json.load(open(G + 'dkpaper.json')) if os.path.exists(G + 'dkpaper.json') else {}
def lm(k): o, S.lm = S.lm, k; return o
def cell(m, n, a, b, c, d, C=None): u0, v0, u1, v1 = (C or SC).get(n, (0, 0, 1, 1)); q(m, a, b, c, d, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def F(m, x0, x1, y0, y1, z): q(m, (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z))
def flat(m, x0, x1, z0, z1, y, c=None): q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0))
# ================================================================ THE DECK
def floor():
    N = (BX - 3.4, BX + 3.6, BZ - 2.3, BZ + 4.5); b = .30; a = (W0, W1, V0, V1)      # (round the burner the floor is laid finer: the fire's light and everything's shade lie there)
    if not NEAR: flat('band', X0, X1, Z1 - b, Z1, YF); flat('band', X0, X1, Z0, Z0 + b, YF); flat('band', X0, X0 + b, Z0 + b, Z1 - b, YF); flat('band', X1 - b, X1, Z0 + b, Z1 - b, YF); a = (X0 + b, X1 - b, Z0 + b, Z1 - b)
    for x0, x1, z0, z1 in ((a[0], N[0], a[2], a[3]), (N[1], a[1], a[2], a[3]), (N[0], N[1], a[2], N[2]), (N[0], N[1], N[3], a[3])): flat('floor', x0, x1, z0, z1, YF)
    p, S.page, o = S.page, 1, lm(2.4); flat('floor', N[0], N[1], N[2], N[3], YF); S.page = p; S.lm = o
def pillar(x, z, near):
    r = .30; o = lm(1.3 if near else .8); box('foot', x - r - .006, x + r + .006, YF, .11, z - r - .006, z + r + .006, 'fblru', b=.004); box('dado', x - r, x + r, .07, 1.235, z - r, z + r, 'fblr', b=.016); box('line', x - r - .004, x + r + .004, 1.196, 1.24, z - r - .004, z + r + .004, 'fblrud', b=.004); box('pill', x - r, x + r, 1.20, HC + .02, z - r, z + r, 'fblr', b=.016); S.lm = o
def ceiling():
    x0, x1 = W0, W1; y_ = HC - .025; q('soffit', (x0, y_, V0), (x1, y_, V0), (x1, y_, V1), (x0, y_, V1));      # (a hand under the block's own foot, whose painted edge came through it in a thin line)
    w, h = .15, .34
    for z in PZW:
        o = lm(.9); F('beam', x0, x1, HC - h, HC, z + w); q('beam', (x1, HC - h, z - w), (x0, HC - h, z - w), (x0, HC, z - w), (x1, HC, z - w)); q('beam', (x0, HC - h, z - w), (x1, HC - h, z - w), (x1, HC - h, z + w), (x0, HC - h, z + w)); S.lm = o
    for x in PXW:
        for z0, z1 in ((PZ[0] + w, Z1), (PZ[1] + w, PZ[0] - w), (PZ[2] + w, PZ[1] - w), (Z0, PZ[2] - w)):
            z0, z1 = max(z0, V0), min(z1, V1)
            if z1 - z0 < .05: continue
            hh = h - .05; y = HC - hh; q('beam', (x - .12, y, z0), (x - .12, y, z1), (x - .12, HC, z1), (x - .12, HC, z0)); q('beam', (x + .12, y, z1), (x + .12, y, z0), (x + .12, HC, z0), (x + .12, HC, z1)); q('beam', (x - .12, y, z0), (x + .12, y, z0), (x + .12, y, z1), (x - .12, y, z1))
    if not NEAR: F('edge', X0, X1, HC, HC + .22, Z1)
def services():
    o = lm(.5)
    for z in (-9.55, -17.95): S.tube('cond', [(X0, 2.96, z), (X1, 2.96, z)], .013, 6); [box('grey', x - .05, x + .05, 2.91, 3.0, z - .05, z + .05, 'dflrb') for x in (-19, -14, -9, -4, .8, 5.6, 10.6, 15.6)]
    S.tube('cond', [(X0, 2.94, -1.62), (X1, 2.94, -1.62)], .013, 6)
    for x, z in ((-21.34, -.86), (8.62, -.86), (18.62, -9.44), (-7.15, -9.40)): S.tube('pvc', [(x, YF, z), (x, HC, z)], .052, 9); [S.lathe('pvc', (x, y, z), 'y', [(.052, 0), (.062, .004), (.062, .06), (.052, .064)], 9) for y in (.5, 1.7, 2.7)]
    for x, z in ((-14.2, -5.4), (-9.2, -13.6), (.8, -14.2), (10.8, -5.4), (15.8, -13.6)):      # (the tubes of half the deck are off after midnight, as ours are)
        box('white', x - .62, x + .62, 2.945, 2.995, z - .035, z + .035, 'fblrd', b=.004); S.cyl('tubeoff', (x - .59, 2.925, z), (x + .59, 2.925, z), .013, 7, caps=False); [box('white', x + e - .012, x + e + .012, 2.908, 2.945, z - .02, z + .02, 'fblrd') for e in (-.60, .60)]
    S.lm = o
def letterbank(xc, z, seed):
    o = lm(.9); w, d, y0, y1 = 1.90, .34, .46, 1.74; zf = z + d / 2; [box('brushed', xc + e - .03, xc + e + .03, YF, y0, z - .10, z + .10, 'fblr') for e in (-.72, .72)]; box('brushed', xc - w / 2, xc + w / 2, y0, y1, z - d / 2, zf - .012, 'fbudlr', b=.006); nx, ny = 8, 5; W, H = (w - .06) / nx, (y1 - y0 - .06) / ny
    for i in range(nx):
        for j in range(ny):
            a, b = xc - w / 2 + .03 + i * W + .006, xc - w / 2 + .03 + (i + 1) * W - .006; c, e = y0 + .03 + j * H + .006, y0 + .03 + (j + 1) * H - .006; box('steel', a, b, c, e, zf - .012, zf, 'fudlr'); F('dark', a + .03, b - .03, e - .062, e - .046, zf + .0008); F('black', b - .045, b - .028, (c + e) / 2 - .03, (c + e) / 2 - .013, zf + .0008); cell('sign', 'n%d' % ((i * 7 + j * 3 + seed) % 16), (a + .02, c + .03, zf + .0009), (a + .095, c + .03, zf + .0009), (a + .095, c + .062, zf + .0009), (a + .02, c + .062, zf + .0009))
    S.lm = o
def stonetable(x, z, near=0):
    n = 22 if near else 16; o = lm(.9); S.lathe('terr', (x, YF, z), 'y', [(.27, 0), (.27, .05), (.15, .10), (.115, .30), (.14, .62), (.24, .66), (.42, .66), (.455, .68), (.46, .705), (.445, .73), (0, .735)], n); cell('sign', 'board', (x - .21, YF + .7365, z + .21), (x + .21, YF + .7365, z + .21), (x + .21, YF + .7365, z - .21), (x - .21, YF + .7365, z - .21))
    for k in range(4): a = math.pi / 4 + k * math.pi / 2; X, Z = x + math.cos(a) * .72, z + math.sin(a) * .72; S.lathe('terr', (X, YF, Z), 'y', [(.15, 0), (.15, .03), (.115, .09), (.11, .28), (.165, .36), (.178, .385), (.176, .405), (.16, .42), (0, .425)], max(12, n - 6))
    S.lm = o
def sdoors(xc, name, w=1.5, h=2.14, z=Z0):
    a, b = xc - w / 2, xc + w / 2; box('foot', a - .07, b + .07, YF, h + .07, z, z + .03, 'fulr'); [box('sdoor', u, v, YF + .02, h, z + .03, z + .045, 'fudlr') for u, v in ((a, xc - .004), (xc + .004, b))]; [[box('foot', u, v, y, y + .012, z + .045, z + .058, 'fud') for y in np.arange(.28, .74, .046)] for u, v in ((a + .12, xc - .12), (xc + .12, b - .12))]
    box('steel', xc + .03, xc + .055, .98, 1.14, z + .045, z + .085, 'fudlr'); cell('sign', name, (xc - .36, 1.62, z + .0462), (xc - .06, 1.62, z + .0462), (xc - .06, 1.74, z + .0462), (xc - .36, 1.74, z + .0462))
def lifts(xc, z=Z0):
    o = lm(1.2); box('grey', xc - 2.1, xc + 2.1, YF, 2.55, z, z + .02, 'fulr')
    for s in (-1, 1):
        x = xc + s * 1.0; box('brushed', x - .58, x - .50, YF, 2.22, z + .02, z + .055, 'flr'); box('brushed', x + .50, x + .58, YF, 2.22, z + .02, z + .055, 'flr'); box('brushed', x - .58, x + .58, 2.14, 2.22, z + .02, z + .055, 'fud'); F('brushed', x - .50, x - .004, YF, 2.14, z + .024); F('brushed', x + .004, x + .50, YF, 2.14, z + .024); F('dark', x - .004, x + .004, YF, 2.14, z + .0235)
        box('dark', x - .16, x + .16, 2.28, 2.38, z + .02, z + .04, 'fudlr'); cell('sign', 'G', (x - .03, 2.295, z + .0408), (x + .03, 2.295, z + .0408), (x + .03, 2.365, z + .0408), (x - .03, 2.365, z + .0408))
    box('brushed', xc - .07, xc + .07, .92, 1.34, z + .02, z + .035, 'fudlr', b=.003); [S.lathe('white', (xc, y, z + .035), 'z', [(.022, 0), (.022, .004), (0, .005)], 10) for y in (1.06, 1.18)]; cell('sign', 'fire', (xc - .06, 1.42, z + .0212), (xc + .06, 1.42, z + .0212), (xc + .06, 1.60, z + .0212), (xc - .06, 1.60, z + .0212)); S.lm = o
def backwall():
    for x0, x1 in zip([X0] + PX[1:], PX[1:] + [X1]):
        o = lm(.8); F('foot', x0, x1, YF, .12, Z0 + .004); F('dado', x0, x1, .12, 1.20, Z0); F('line', x0, x1, 1.20, 1.235, Z0 + .002); F('wall', x0, x1, 1.235, HC, Z0); S.lm = o
    lifts(-9.25); sdoors(-14.2, 'riser'); sdoors(.75, 'switch', 1.9); sdoors(10.75, 'bin')
    for xc in (-19.2, 5.7, 15.7):      # (air blocks high in the wall)
        w, h, y0 = 1.9, .56, 2.02; F('dark', xc - w / 2, xc + w / 2, y0, y0 + h, Z0 + .003); [box('wall', xc - w / 2 + i * w / 12 - .018, xc - w / 2 + i * w / 12 + .018, y0, y0 + h, Z0, Z0 + .03, 'flr') for i in range(13)]; [box('wall', xc - w / 2, xc + w / 2, y0 + j * h / 4 - .016, y0 + j * h / 4 + .016, Z0, Z0 + .029, 'fud') for j in range(5)]
    z = Z0 + .02; box('brushed', -5.0, -2.9, 1.02, 2.12, Z0, z + .03, 'fudlr', b=.004); F('white', -4.95, -2.95, 1.07, 2.07, z + .031); [cell('sign', n, (x, y, z + .033), (x + w, y, z + .033), (x + w, y + h, z + .033), (x, y + h, z + .033)) for n, x, y, w, h in (('month', -4.88, 1.30, .48, .68), ('dengue', -4.30, 1.36, .44, .62), ('movie', -3.78, 1.24, .46, .65), ('cat', -3.26, 1.44, .28, .40))]
def notices():      # (not laid any more: Chad's R403, 1 Jan 2027: "there should not be any signs or anything pasted on the pillars of the hdb. These dont exist in real life")
    def on(x, zf, n, w, h, y): cell('sign', n, (x - w / 2, y, zf), (x + w / 2, y, zf), (x + w / 2, y + h, zf), (x - w / 2, y + h, zf))
    zf = PZ[0] + .3022; on(-1.75, zf, 'month', .42, .594, 1.34); on(3.25, zf, 'noball', .44, .44, 1.52); on(-6.75, zf, 'block', .42, .24, 2.10); on(8.25, zf, 'nosmoke', .30, .40, 1.46); on(-1.75, PZ[1] + .3022, 'nosmoke', .30, .40, 1.46); on(-11.75, zf, 'noball', .44, .44, 1.52)
# ================================================================ THE BURNER
def dents(t, h):
    """a steel drum that has been burnt in for years: where it is knocked in (metres), at the angle t and the height h"""
    D = 0
    for t0, h0, a, rt, rh in ((.5, .48, .022, .42, .11), (2.3, .70, .016, .30, .09), (3.9, .30, .020, .36, .12), (5.3, .62, .026, .34, .13), (1.3, .20, .012, .25, .07)): d = (t - t0 + math.pi) % (2 * math.pi) - math.pi; D -= a * math.exp(-(d / rt) ** 2 - ((h - h0) / rh) ** 2)
    return D + .004 * math.sin(3 * t + 1) * math.sin(h * 9)
def drum(x, z, lit=True):
    n0 = len(S.C); o = lm(1.0); R = lambda h: .374 + .046 * h / .9; up = [(R(.07) - .006, .062), (R(.07), .075)]; rib = lambda c: [(R(c) + d, c + e) for d, e in ((0, -.024), (.010, -.016), (.014, 0), (.010, .016), (0, .024))]
    low = up + [(R(h), h) for h in (.12, .17, .22, .27)] + rib(.315); mid = [rib(.315)[-1]] + [(R(h), h) for h in (.38, .43, .48, .53)] + rib(.595); hi = [rib(.595)[-1]] + [(R(h), h) for h in (.66, .70)]; top = [(R(.70), .70)] + [(R(h), h) for h in (.75, .80, .85)]; rim = [(R(.85), .85), (R(.87) + .006, .868), (R(.88) + .012, .880), (R(.88) + .011, .893), (R(.88) + .002, .900), (R(.88) - .008, .897), (R(.88) - .012, .886)]; ins = [(R(.88) - .012, .886)] + [(R(h) - .012, h) for h in (.82, .74, .66, .55)]
    N = 44; HA = math.radians(24); h0, h1 = .115, .445      # (a hatch cut in its front, for the air and for raking the ash out: the fire shows through it and lights what is laid before it)
    def cutp(p, a, b): return [(r, h) for r, h in p if a - 1e-6 <= h <= b + 1e-6]
    side = low[:-1] + mid; lo_ = cutp(side, 0, h0) + [(R(h0), h0)]; md_ = [(R(h0), h0)] + cutp(side, h0 + .004, h1 - .004) + [(R(h1), h1)]; up_ = [(R(h1), h1)] + cutp(side, h1 + .004, 1)
    for m, p in (('rust', lo_), ('rust', up_), ('rust', hi), ('soot', top), ('rim', rim), ('inner', ins)): S.lathe(m, (x, 0, z), 'y', p, N)
    S.lathe('rust', (x, 0, z), 'y', md_, N - 6, arc=(HA, 2 * math.pi - HA)); S.lathe('inner', (x, 0, z), 'y', [(R(h) - .012, h) for h in (.56, .48)] , N); S.lathe('inner', (x, 0, z), 'y', [(R(h) - .012, h) for h in (.48, .36, .24, .10)], N - 6, arc=(HA, 2 * math.pi - HA)); S.lathe('ash', (x, 0, z), 'y', [(R(.07) - .004, .066), (0, .0661)], 24)
    for s_ in (-1, 1): t = s_ * HA; a = A([x + math.sin(t) * (R(.28) + .003), 0, z + math.cos(t) * (R(.28) + .003)]); b = A([x + math.sin(t) * (R(.28) - .014), 0, z + math.cos(t) * (R(.28) - .014)]); P0 = [a + (0, h0, 0), a + (0, h1, 0), b + (0, h1, 0), b + (0, h0, 0)]; q('rim', *(P0 if s_ < 0 else P0[::-1]))
    for h, up3 in ((h0, 1), (h1, 0)):      # (the cut's own edges, above and below)
        for i in range(6): t0, t1 = -HA + 2 * HA * i / 6, -HA + 2 * HA * (i + 1) / 6; f_ = lambda t, r: (x + math.sin(t) * r, h, z + math.cos(t) * r); Q_ = [f_(t0, R(h) + .002), f_(t1, R(h) + .002), f_(t1, R(h) - .014), f_(t0, R(h) - .014)]; q('rim', *(Q_ if up3 else Q_[::-1]))
    for i in range(n0, len(S.C)):      # (knocked in: its points and how it faces)
        C = list(S.C[i]); P, Nn = C[1].copy(), C[5].copy()
        for k in range(len(P)):
            X, Y, Z = P[k][0] - x, P[k][1], P[k][2] - z; r = math.hypot(X, Z)
            if r < 1e-6: continue
            t = math.atan2(X, Z); w = min(1, max(0, (.90 - Y) / .10)); e = 1e-2; d = dents(t, Y) * w; c, g, h = A([X / r, 0, Z / r]), A([Z / r, 0, -X / r]), A([0, 1., 0]); gt = (dents(t + e, Y) - dents(t - e, Y)) * w / (2 * e * r); gh = (dents(t, Y + e) - dents(t, Y - e)) * w / (2 * e); P[k] = P[k] + c * d; v = Nn[k] - (g * gt + h * gh) * (1 if Nn[k] @ c > -.2 else -1); Nn[k] = v / np.linalg.norm(v)
        C[1], C[5] = P, Nn; S.C[i] = tuple(C)
    for j, h in enumerate((.145, .225, .385, .465)):      # (the holes that feed it air)
        for i in range(14):
            t = 2 * math.pi * (i + .5 * (j % 2)) / 14
            if min(t, 2 * math.pi - t) < HA + .10: continue
            r = R(h) + dents(t, h) + .0015; c = A([math.sin(t), 0, math.cos(t)]); e = A([math.cos(t), 0, -math.sin(t)]); P = A([x, h, z]) + c * r; S.lathe('hole' if lit else 'dark', P, (e, A([0, 1., 0]), c), [(.017, 0), (0, .0002)], 9)
    S.lm = o
def bricks(x, z):
    """what it stands on: they stay where they are when he kicks it over"""
    for k in range(4): a = .5 + k * math.pi / 2; m0 = len(S.C); box('brick', -.11, .11, 0, .062, -.05, .05, 'fbulr', b=.004); S.moved(m0, turn=(0, math.degrees(a), 0), at=(x + math.sin(a) * .29, YF, z + math.cos(a) * .29))
def underfire(x, z):
    """what has burnt through: a floor of embers inside, seen through the hatch, and low flames over it"""
    n = 20; P = [(x, .135, z)] + [(x + math.cos(2 * math.pi * j / n) * .355, .115, z + math.sin(2 * math.pi * j / n) * .355) for j in range(n)]; S.chart('ember', P, [(0, (j + 1) % n + 1, j + 1) for j in range(n)], [(.36, .36)] + [(p[0] - x + .36, p[2] - z + .36) for p in P[1:]], A([0, 1., 0]), [(.5, .5)] + [((p[0] - x) * 1.1 + .5, (p[2] - z) * 1.1 + .5) for p in P[1:]])
def emberbed(x, z, y=.715, r=.386):
    """burnt paper, sunk in the middle where it burns hottest, its edges alight"""
    n, k = 30, 6; rg = random.Random(3); H = [[y + (.035 * (i / k) ** 2 - .02) + rg.uniform(-.014, .014) for _ in range(n)] for i in range(k + 1)]; P, L, UV, Nn = [], [], [], []
    for i in range(k + 1):
        for j in range(n + 1): t = 2 * math.pi * j / n; rr = r * i / k; X, Z = math.cos(t) * rr, math.sin(t) * rr; P.append((x + X, H[i][j % n], z + Z)); L.append((X + r, Z + r)); UV.append((X / r * .48 + .5, Z / r * .48 + .5)); Nn.append((0, 1, 0))
    S.chart('ember', P, [(i * (n + 1) + j, i * (n + 1) + j + 1, (i + 1) * (n + 1) + j + 1, (i + 1) * (n + 1) + j) for i in range(k) for j in range(n)], L, A(Nn, float), UV)
def flames(x, z):
    """what stands for the fire while its light is followed (never drawn): tongues over the drum"""
    for dx, dz, r, y0, y1 in ((0, 0, .22, .74, 1.45), (-.14, .06, .13, .76, 1.22), (.15, -.04, .12, .76, 1.28), (.02, .16, .10, .76, 1.12), (-.11, .10, .075, .14, .38), (.06, .13, .085, .14, .42), (.15, -.02, .07, .14, .36)): S.lathe('flame', (x + dx, 0, z + dz), 'y', [(r * .5, y0), (r, y0 + (y1 - y0) * .22), (r * .74, y0 + (y1 - y0) * .5), (r * .34, y0 + (y1 - y0) * .8), (.001, y1)], 12)
# ================================================================ WHAT IS LAID OUT ROUND IT
def sheetof(m, n, cx, cz, w, d, rot, y, amp=.012, curl=.03, seed=1, nx=8, nz=6, C=None):
    """a flattened carton, a page of newspaper: it does not lie quite flat"""
    rg = random.Random(seed); u0, v0, u1, v1 = (C or {}).get(n, (0, 0, 1, 1)); a = math.radians(rot); c, s = math.cos(a), math.sin(a); ph = [rg.uniform(0, 6.28) for _ in range(6)]; P, L, UV = [], [], []
    for j in range(nz + 1):
        for i in range(nx + 1):
            u, v = i / nx, j / nz; X, Z = (u - .5) * w, (v - .5) * d; e = max(abs(u - .5), abs(v - .5)) * 2; h = y + amp * .5 * (1 + math.sin(u * 7 + ph[0]) * math.cos(v * 5 + ph[1])) + curl * max(0, e - .82) / .18 * (.5 + .5 * math.sin(u * 5 + v * 7 + ph[2])); P.append((cx + X * c + Z * s, h, cz - X * s + Z * c)); L.append((u * w, v * d)); UV.append((u0 + (u1 - u0) * u, v1 - (v1 - v0) * v))
    P = A(P, float).reshape(nz + 1, nx + 1, 3); gx, gz = np.gradient(P, axis=1), np.gradient(P, axis=0); Nn = np.cross(gz, gx); Nn /= np.linalg.norm(Nn, axis=2, keepdims=True); W = nx + 1
    S.chart(m, P.reshape(-1, 3), [((j + 1) * W + i, (j + 1) * W + i + 1, j * W + i + 1, j * W + i) for j in range(nz) for i in range(nx)], L, Nn.reshape(-1, 3), UV)
def plate(f, x, z, w, turn, y=.030, tris=2600): S.model('dk' + f, SRC + f + '.glb', at=(x, y, z), turn=(0, turn, 0), w=w, tris=tris, lm=1.0, px=512, nor=True)
def sticks(tips, y=.10):
    for (x, z, lx, lz, h) in tips: a, b = A([x, y, z]), A([x + lx, h, z + lz]); S.cyl('stick', a, a + (b - a) * .42, .0019, 5, caps=False); S.cyl('joss', a + (b - a) * .40, a + (b - a) * .97, .0029, 5, caps=False); S.cyl('jash', a + (b - a) * .97, b, .0026, 5)
def candle(x, z, h):
    S.lathe('wax', (x, YF, z), 'y', [(.030, 0), (.030, .004), (.016, .008), (.0145, .02), (.0145, h - .006), (.013, h), (.006, h - .004), (0, h - .004)], 12); S.cyl('black', (x, YF + h - .004, z), (x + .001, YF + h + .012, z), .0012, 4); S.lathe('cflame', (x, YF + h + .008, z), 'y', [(.002, 0), (.0068, .010), (.0058, .022), (.002, .038), (.0003, .046)], 8)
def cup(x, z): S.lathe('china', (x, YF + .016, z), 'y', [(.018, 0), (.020, .004), (.031, .030), (.034, .046), (.032, .046), (.029, .032), (.027, .030)], 16); S.lathe('tea', (x, YF + .016, z), 'y', [(.0285, .0315), (0, .0316)], 16)
def bundle(x, z, turn, k, seed):
    """gold paper as it is sold: a block of leaves, a strip of red round it"""
    n0 = len(S.C); rg = random.Random(seed); w = .088; h = 0
    for i in range(k): t = .010; e = rg.uniform(-.004, .004); g = rg.uniform(-.004, .004); box('goldk', -w + e, w + e, h, h + t - .0012, -w * .92 + g, w * .92 + g, 'fblr'); h += t
    cell('paper', 'kim' if seed % 3 else 'gin', (-w, h, w * .92), (w, h, w * .92), (w, h, -w * .92), (-w, h, -w * .92), PP); box('twine', -.012, .012, 0, h + .0012, -w * .92 - .003, w * .92 + .003, 'fbu'); S.moved(n0, turn=(0, turn, 0), at=(x, YF + .012, z))
def ingot(x, y, z, turn, k=1.0, silver=False):
    """a folded ingot: a paper boat with a round belly"""
    n0 = len(S.C); L, W, H = .046 * k, .021 * k, .026 * k; m = 'gold' if not silver else 'steel'; n = 6; P = lambda u, s: (u * L, H * (.25 + .75 * abs(u) ** 1.6), s * W * (1 - .55 * abs(u) ** 2))
    for s in (-1, 1):
        for i in range(n): a, b = -1 + 2 * i / n, -1 + 2 * (i + 1) / n; p0, p1 = P(a, s), P(b, s); l0, l1 = (a * L * .62, 0, s * W * .30 * (1 - a * a * .8)), (b * L * .62, 0, s * W * .30 * (1 - b * b * .8)); q(m, *((l0, l1, p1, p0) if s > 0 else (l1, l0, p0, p1)))
    S.lathe(m, (0, H * .22, 0), 'y', [(L * .52, 0), (L * .46, H * .28), (L * .28, H * .52), (0, H * .60)], 8); S.moved(n0, turn=(R0.uniform(-14, 14), turn, R0.uniform(-14, 14)), at=(x, y, z))
def offerings():
    """his three sets, each where it stood, and what people add to them"""
    p, S.page, o = S.page, 1, lm(2.6); X, Z = lambda a: BX + a, lambda a: BZ + a; sheetof('card', 'card', X(-.06), Z(.02), 2.16, 1.72, 2.0, YF + .004, .006, .016, 5, 12, 10); sheetof('card', 'card', X(.50), Z(.42), 1.10, .86, -13, YF + .011, .007, .020, 8)
    sheetof('paper', 'news', X(.60), Z(.31), .58, .44, 9, YF + .020, .004, .010, 2, C=PP); sheetof('paper', 'news2', X(-.78), Z(.36), .56, .42, -22, YF + .012, .004, .010, 3, C=PP); sheetof('paper', 'news', X(.05), Z(-.60), .56, .42, 168, YF + .012, .004, .010, 4, C=PP)
    S.lm = 2.2; plate('oranges', X(.60), Z(.30), .41, -20); plate('oranges', X(-.82), Z(.34), .40, 130, y=.024); plate('huat', X(-.46), Z(.64), .36, 40, y=.018); plate('angku', X(.22), Z(.64), .37, 15, y=.022); plate('huat', X(.22), Z(-.68), .33, 200, y=.024); plate('oranges', X(-.14), Z(-.60), .36, 75, y=.024, tris=1800)
    def spot(px, pz, spin, sc, i): x = (-.17 + i * .09) * sc; z = -.30 * sc; c, s = math.cos(spin), math.sin(spin); return px + x * c + z * s, pz - x * s + z * c
    for (px, pz, spin, sc) in ((.58, .30, -.22, 1.0), (-.80, .34, .55, .94), (.04, -.58, 2.7, .88)):      # (the three sticks of each of his sets, their lit tips where his are, in a tin of ash)
        a = [spot(px, pz, spin, sc, i) for i in range(3)]; c, s = math.cos(spin), math.sin(spin); cx, cz = [(a[0][k] + a[2][k]) / 2 for k in (0, 1)]; plate('josstin', X(cx), Z(cz), .25, 50 * sc + px * 90, y=YF + .004, tris=2600); T = []
        for i in range(3): tx_ = (-.17 + i * .09 + (i - 1) * .015) * sc; tz_ = -.30 * sc; ex, ez = px + tx_ * c + tz_ * s, pz - tx_ * s + tz_ * c; bx_, bz_ = cx + (a[i][0] - cx) * .62, cz + (a[i][1] - cz) * .62; T.append((X(bx_), Z(bz_), ex - bx_, ez - bz_, .56 * sc))
        sticks(T)
        if NEAR: [S.lathe('tip', (x + lx, h - .006, z + lz), 'y', [(.001, 0), (.0042, .003), (.0042, .009), (.001, .014)], 6) for x, z, lx, lz, h in T]      # (in chapter 1 they are his own, and glow and dim)
    bricks(DX, DZ); S.lm = 2.6; [candle(X(a), Z(b), h) for a, b, h in ((-.20, .80, .15), (-.11, .82, .12), (.50, .80, .16), (.86, .52, .14), (-1.02, .62, .15), (-.94, .68, .12), (.72, -.02, .13), (-.62, .12, .13))]; [cup(X(a), Z(b)) for a, b in ((.56, .64), (.645, .67), (.73, .64))]
    [bundle(X(a), Z(b), t, k, sd) for a, b, t, k, sd in ((.94, -.14, 8, 7, 1), (.93, -.33, -14, 6, 2), (.95, -.145, 30, 0, 4), (.78, -.50, 41, 5, 5))]; rg = random.Random(9)
    for i in range(34): r = .17 * math.sqrt(rg.random()); a = rg.uniform(0, 6.28); ingot(X(-.98) + math.cos(a) * r, YF + .010 + (.17 - r) * .42 * rg.uniform(.5, 1), Z(-.32) + math.sin(a) * r * .8, rg.uniform(0, 180), rg.uniform(.85, 1.1), i % 5 == 0)
    for i in range(70):      # (burnt paper blown out of it)
        a = rg.uniform(0, 6.28); r = .46 + abs(rg.gauss(0, .30)); w = rg.uniform(.006, .020); x, z, t = DX + math.cos(a) * r, DZ + math.sin(a) * r, rg.uniform(0, 6.28); c, s = math.cos(t) * w, math.sin(t) * w; y = YF + .026 if r < .9 else YF + .004; q('ash', (x - c, y, z + s), (x + s, y + w * .3, z + c), (x + c, y + .001, z - s), (x - s, y + w * .2, z - c))
    S.page = p; S.lm = o
def build():
    if BURNER: drum(0, 0); underfire(0, 0); emberbed(0, 0); return
    floor(); [pillar(x, z, abs(x + 1) < 7 and z > -12) for x in PXW for z in PZW]; ceiling()
    if NEAR: o = lm(.5); S.tube('cond', [(W0, 2.96, -9.55), (W1, 2.96, -9.55)], .013, 6); S.lm = o; offerings(); return
    services(); backwall(); letterbank(-9.75, -9.52 - .55, 1); letterbank(5.6, -9.52, 6); [stonetable(x, z, i < 2) for i, (x, z) in enumerate(((-15.2, -5.2), (11.0, -5.6), (15.8, -13.4), (-10.6, -14.6)))]; offerings()
def stands():
    """what the game itself stands here (its chairs, a carton, the heap of notes): only their shade is wanted"""
    def leg(x, z, t, *B): n0 = len(S.C); [box('dark', *b, 'fblrud') for b in B]; S.moved(n0, turn=(0, t, 0), at=(x, 0, z))
    heap = (DX + .95, DZ + 1.05) if NEAR else (.15, -5.95); S.lathe('goldk', (heap[0], .035, heap[1]), 'y', [(.33, .0), (.28, .05), (.17, .10), (0, .13)], 12)      # (well inside the heap, and a hand over the floor: a soft shade, never a black patch beside it)
    if NEAR: return
    for x, z, t in ((-12.6, -4.6, 132), (13.4, -6.6, -46)): leg(x, z, t, *[(a - .02, a + .02, 0, .44, b - .02, b + .02) for a in (-.22, .22) for b in (-.22, .22)], (-.24, .24, .42, .45, -.24, .24), (-.22, .22, .45, .88, -.26, -.23))
    leg(-7.5, -1.55, 23, (-.20, .20, 0, .34, -.27, .27)); leg(9.3, -1.42, 0, (-.24, .24, 0, .05, -.10, .22), (-.20, -.17, 0, 1.1, -.06, -.02), (.17, .20, 0, 1.1, -.06, -.02))
    for x, z, r, h in ((13.75, -.62, .26, .42), (-16.75, -1.75, .34, .46), (18.25, -1.75, .22, .36)): S.lathe('dark', (x, 0, z), 'y', [(r * .8, 0), (r, h * .5), (r * .86, h), (0, h)], 12)
def outside():
    """what its light knows of and nobody sees here: the lamps along the path, the grass, the drum and its fire"""
    S.page = 9; S.lm = .1
    for x, z, ax, az in ((8.0, 6.6, 5.5, 3.0), (5.5, 20.5, 3.5, 18.2), (-11.5, 4.6, -9.2, 2.2), (17.5, 12.5, 15.0, 10.2), (-19.0, 16.5, -16.5, 14.0)): d = math.hypot(ax - x, az - z); S.lathe('sod', (x + (ax - x) / d * .9, 5.38, z + (az - z) / d * .9), 'y', [(.001, 0), (.16, .01), (.16, .05), (.02, .09)], 10)
    if DAY: bricks(0, 0); flat('foot', -30, 30, -30, 30, 0); q('wall', (-5, 3.4, -12), (5, 3.4, -12), (5, 3.0, -.6), (-5, 3.0, -.6)); flames(0, 0); return
    if BURNER: bricks(0, 0); flat('floor', -4, 4, -4, 4, 0); [box('pill', x - .3, x + .3, 0, 3, z - .3, z + .3, 'fblr') for x, z in ((-.55, -2.3), (4.45, -2.3), (-.55, 6.3))]; q('soffit', (-6, 3, -6), (6, 3, -6), (6, 3, 6), (-6, 3, 6)); flames(0, 0); return
    flat('grass', -40, 40, Z1, 40, 0); stands()
    if NEAR: [(flat('floor', a, b, c, d, YF - .002), q('soffit', (a, HC + .002, c), (b, HC + .002, c), (b, HC + .002, d), (a, HC + .002, d))) for a, b, c, d in ((X0, W0, Z0, Z1), (W1, X1, Z0, Z1), (W0, W1, Z0, V0), (W0, W1, V1, Z1))]; F('wall', X0, X1, 0, HC, Z0); [box('pill', x - .3, x + .3, 0, HC, z - .3, z + .3, 'fblr') for x in PX for z in PZ if x not in PXW or z not in PZW]
    drum(DX, DZ, True); underfire(DX, DZ); emberbed(DX, DZ); flames(DX, DZ)
TOP, NTOP, PAGES, SKYK, SKYF = (1.0 if DAY else .02), ([8.0] if BURNER else [.30, 3.0]), (1 if BURNER else 2), (1.0 if DAY else .09), G + ('sky.hdr' if DAY else 'dusk.hdr'); SUN, POW, COL = (0, 1, 0), 0.0, (1, 1, 1); FILL = None if DAY else ((.0013, .0017, .0023), 2.6); DIM = not DAY      # (a place in the dark: its even light is kept at the level it really has)
OUT, KEY = ('burnday', 'ph_burnday') if DAY else ('burner', 'ph_burner') if BURNER else ('mem1', 'ph_mem1') if NEAR else ('deck', 'ph_deck'); ENV = [(0, 1.0, 1.6)] if BURNER else [(.6, .9, -4.6)]; ENVX = 0.0; SIZES = {'dksigns.png': (1024, 1024), 'dkpaper.png': (1024, 1024), 'dkcard.png': (1024, 1024), 'dkember.png': (512, 512)}
C = dict(a=((-.4, 1.6, 1.5), (-1, 1.1, -7.5)), b=((.35, 1.6, -4.9), (-1.1, .45, -7.5)), c=((-4.0, 1.6, -5.6), (-1, .6, -7.5)), d=((.35, 1.3, -6.0), (-.75, .1, -7.25)), e=((3, 1.6, -4), (-15, 1.3, -9)), f=((-4.5, 1.6, -5), (16, 1.3, -10)), g=((-5.2, 1.6, 1.6), (-6.9, 1.5, -.9)), h=((-1.5, 1.6, -12.5), (-.5, 1.4, 8)), i=((-6, 1.6, -14), (-10, 1.3, -19.3))) if not BURNER else dict(a=((1.2, 1.5, 2.2), (0, .5, 0)), b=((-.5, 1.7, 1.1), (0, .6, 0)))
if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'pictures':
        import dkpictures; dkpictures.run()
    else:
        import set; set.run(globals())
