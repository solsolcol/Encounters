"""square.py · THE PARADE SQUARE AND THE COMPANY BLOCK AS THEY ARE (30 Dec 2026, Chad's R320: "i think you made the bmtc building look too old. I suggest you compare to some real photos"): from photographs taken there: clean cream blocks of five floors, bright yellow frames standing out from ground to roof with white sunshades between them, open corridors behind their
parapets, a red tile roof over the ground floor and over the top, a pale tiled stair tower, bridges to the next block, red-brown pavers along the foot; and the square itself a car park's asphalt with its painted bays, at his own word (v8.9: "parade square ground should be like a carpark ground"). The block, the tower and the bays stand where the film had them.
   python square.py look|bake|out|env"""
import sys, os, json, math; sys.path.insert(0, '/home/user/Encounters/tools/stage'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from kit import *; G = '/home/user/gm/'; TK = G + 'tk/'; TX = '/home/user/tx/'; pt = lambda col, rough=.6, t=6, **k: dict(tex=G + 'clean.png', tile=(t, t), col=col, rough=rough, **k); tx = lambda n, tile, col=(1, 1, 1), bump=1, rough=.8, **k: dict(tex=TX + n + '_diff.jpg', nor=TX + n + '_nor_gl.jpg', tile=tile, col=col, bump=bump, rough=rough, **k)
M = dict(cream=pt((.80, .72, .56), .8, 7, grey=.6), white=pt((.84, .83, .79), .7, 6, grey=.4), yellow=pt((.86, .56, .015), .42, 4), tile=tx('clay_roof_tiles_03', (2.4, 2.4), (.95, .74, .66), 1, .85), wtile=tx('tile30', (2.4, 2.4), (.95, .91, .82), .7, .35), shade=pt((.55, .50, .42), .85, 5, grey=.5), asphalt=tx('asphalt_04', (4.2, 4.2), (.46, .465, .485), .8, .9), pave=tx('red_brick_pavers', (1.6, 1.6), (1.25, 1.0, .88), 1, .8), paint=dict(tex=G + 'worn.png', tile=(3, 3), col=(.70, .70, .66), rough=.8), kerb=pt((.60, .59, .55), .85, 4), drain=dict(col=(.09, .09, .09), rough=.8), glass=dict(col=(.025, .07, .095), rough=.05, kind='glass'), dglass=dict(col=(.012, .016, .02), rough=.08, kind='glass'), frame=dict(col=(.05, .055, .06), rough=.4), green=pt((.05, .17, .11), .5, 3), door=pt((.14, .30, .33), .5, 2), dark=dict(col=(.02, .022, .025), rough=.8), steel=dict(col=(.60, .62, .63), rough=.35, metal=.8), signs=dict(tex=TK + 'tksigns.png', uv='cell', rough=.6), grass=dict(tex=G + 'grass.png', tile=(3, 3), col=(.62, .74, .44), rough=.95), leaf=pt((.07, .14, .04), .9, 1), wood=pt((.30, .17, .08), .6, 1.4), red=pt((.50, .035, .03), .5, 2), lamp=dict(col=(.95, .96, .9), rough=.4), ochre=pt((.62, .30, .10), .7, 4), hull=pt((.82, .83, .82), .45, 4))
S = Set(M, dens=26, cut=9.0); q, box = S.q, S.box; CEL = json.load(open(TK + 'tksigns.json')) if os.path.exists(TK + 'tksigns.json') else {}
def cell(m, n, a, b, c, d): u0, v0, u1, v1 = CEL[n]; q(m, a, b, c, d, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
FL = [3.6 + 3.0 * k for k in range(4)]; ROOF = 15.6; P0 = 3.5
def face(xa, xb, zf, detail=1, seed=0, fins='yellow'):
    """a block's front, floor by floor, facing -z: x from xa to xb; the front of its slabs at zf"""
    n = max(1, round((xb - xa) / P0)); w = (xb - xa) / n; R = np.random.default_rng(seed); zc = zf + 1.75; back = lambda m, x0, x1, y0, y1, z: q(m, (x1, y0, z), (x0, y0, z), (x0, y1, z), (x1, y1, z))
    # the ground floor: doors, louvred windows, a plinth; the red tiled roof that leans over it
    back('cream', xa, xb, 0, 3.6, zf); box('kerb', xa, xb, 0, .16, zf - .05, zf, 'bu')
    for i in range(n):
        x = xa + (i + .5) * w; k = (i + seed) % 4
        if k == 1: box('white', x - .55, x + .55, 0, 2.28, zf - .05, zf, 'budlr'); back('door', x - .47, x + .47, .02, 2.20, zf - .055); box('steel', x + .30, x + .40, 1.0, 1.05, zf - .10, zf - .05, 'budlr')
        else:
            a, b = x - 1.02, x + 1.02; box('white', a - .07, b + .07, .92, 2.36, zf - .06, zf, 'budlr'); back('dglass' if k else 'glass', a, b, .99, 2.29, zf - .062); [box('frame', a + (b - a) * t - .02, a + (b - a) * t + .02, .99, 2.29, zf - .085, zf - .06, 'blr') for t in (0, .25, .5, .75, 1)]; [box('frame', a, b, y - .018, y + .018, zf - .08, zf - .06, 'bud') for y in (.99, 1.42, 1.86, 2.29)]
        if detail and k == 2: [box('wood', x - .85, x + .85, .40 + t * .0, .44, zf - .62 + d, zf - .53 + d, 'udlrfb') for t, d in ((0, 0), (0, .12), (0, .24))]; [box('dark', x + e - .03, x + e + .03, 0, .40, zf - .60, zf - .28, 'blrf') for e in (-.6, .6)]
    y0, y1, z1 = 2.78, 3.52, zf - 1.75; q('tile', (xb + .15, y0, z1), (xa - .15, y0, z1), (xa - .15, y1, zf), (xb + .15, y1, zf)); q('white', (xa - .15, y0 - .05, z1), (xb + .15, y0 - .05, z1), (xb + .15, y1 - .10, zf), (xa - .15, y1 - .10, zf)); box('white', xa - .15, xb + .15, y0 - .12, y0 + .01, z1 - .04, z1, 'budlr'); S.tube('hull', [(xa - .1, y0 - .02, z1 - .09), (xb + .1, y0 - .02, z1 - .09)], .055, 8)
    if detail: [S.tube('white', [(xa + i * w, 2.15, zf - .02), (xa + i * w, y0 - .06, z1 + .35)], .04, 6) for i in range(n + 1)]
    # four floors of open corridor: slab, parapet, the rooms' doors and windows set back behind it
    for k, y in enumerate(FL):
        box('white', xa, xb, y - .22, y + .04, zf - .06, zf + .10, 'bud'); back('cream', xa, xb, y + .04, y + 1.05, zf); box('white', xa, xb, y + 1.05, y + 1.12, zf - .05, zf + .13, 'budf'); q('cream', (xa, y, zf + .10), (xb, y, zf + .10), (xb, y + 1.05, zf + .10), (xa, y + 1.05, zf + .10)) if 0 else None
        back('shade', xa, xb, y, y + 2.78, zc); q('kerb', (xa, y, zf + .1), (xa, y, zc), (xb, y, zc), (xb, y, zf + .1)); yy = y + 2.78; q('white', (xa, yy, zf), (xb, yy, zf), (xb, yy, zc), (xa, yy, zc)); q('cream', (xa + .03, y, zf), (xa + .03, yy, zf), (xa + .03, yy, zc), (xa + .03, y, zc)); q('cream', (xb - .03, y, zc), (xb - .03, yy, zc), (xb - .03, yy, zf), (xb - .03, y, zf)); back('white', xa, xb, yy, yy + .02 if k < 3 else ROOF, zf) if k == 3 else None
        for i in range(n):
            x = xa + (i + .5) * w; t = (i * 5 + k * 3 + seed) % 7; a, b = (x - 1.35, x - .45), (x - .15, x + 1.35); back('door', a[0], a[1], y, y + 2.08, zc - .03); box('white', a[0] - .06, a[1] + .06, y, y + 2.14, zc - .028, zc, 'blru'); back('glass' if t % 3 else 'dglass', b[0], b[1], y + .95, y + 2.12, zc - .035); [box('frame', u - .02, u + .02, y + .95, y + 2.12, zc - .06, zc - .03, 'blr') for u in (b[0], (b[0] + b[1]) / 2, b[1])]; [box('frame', b[0], b[1], v - .02, v + .02, zc - .06, zc - .03, 'bud') for v in (y + .95, y + 1.32, y + 2.12)]
            if t == 2: back('glass', xa + i * w + .12, xa + (i + 1) * w - .12, y + 1.12, y + 2.70, zf + .02); [box('hull', u - .025, u + .025, y + 1.12, y + 2.72, zf, zf + .06, 'blr') for u in np.linspace(xa + i * w + .12, xa + (i + 1) * w - .12, 4)]; box('hull', xa + i * w + .12, xa + (i + 1) * w - .12, y + 1.66, y + 1.71, zf, zf + .06, 'bud')
    # the yellow frames, ground to roof, and the white sunshades they carry
    for i in range(n + 1):
        x = xa + i * w; box(fins, x - .13, x + .13, 3.45, ROOF - .1, zf - .62, zf - .36, 'budlrf', b=.015); [box(fins, x - .07, x + .07, y - .12, y + .02, zf - .37, zf, 'udlr') for y in FL]; box('white', x - .16, x + .16, 3.6, ROOF, zf - .02, zf + .16, 'blr')
        if detail and i % 4 == 2: S.tube('hull', [(x + .28, ROOF - .1, zf - .10), (x + .28, .2, zf - .10)], .055, 7)
    for y in FL:
        for d in (0, .14, .28, .42): box('white', xa, xb, y + 2.52, y + 2.56, zf - .98 + d, zf - .90 + d, 'udbf')
        [box('white', xa + i * w - .03, xa + i * w + .03, y + 2.49, y + 2.60, zf - 1.0, zf - .36, 'udlrb') for i in range(n + 1)]
def gabled(xa, xb, zf, d=11.0):
    """its roof and its ends"""
    e = 1.0; zr = zf + d / 2; yr = ROOF + 2.5; q('tile', (xb + e, ROOF, zf - e), (xa - e, ROOF, zf - e), (xa - e, yr, zr), (xb + e, yr, zr)); q('tile', (xa - e, ROOF, zf + d + e), (xb + e, ROOF, zf + d + e), (xb + e, yr, zr), (xa - e, yr, zr)); q('shade', (xa - e, ROOF - .10, zf - e), (xb + e, ROOF - .10, zf - e), (xb + e, ROOF - .10, zf + .1), (xa - e, ROOF - .10, zf + .1)); box('ochre', xa - e, xb + e, ROOF - .14, ROOF + .03, zf - e - .05, zf - e, 'budlr')
    for u, v in ((xa - e, xa), (xb, xb + e)): q('shade', (u, ROOF - .10, zf - e), (v, ROOF - .10, zf - e), (v, yr - .10, zr), (u, yr - .10, zr)); q('shade', (u, yr - .10, zr), (v, yr - .10, zr), (v, ROOF - .10, zf + d + e), (u, ROOF - .10, zf + d + e))      # (under the eaves at its ends, and the boards that close them)
    for x, s in ((xa - e, -1), (xb + e, 1)):
        for (za, ya), (zb, yb) in (((zf - e, ROOF), (zr, yr)), ((zr, yr), (zf + d + e, ROOF))): Q = [(x, ya - .16, za), (x, yb - .16, zb), (x, yb + .02, zb), (x, ya + .02, za)]; q('ochre', *(Q if s < 0 else Q[::-1]))
    for x, s in ((xa, -1), (xb, 1)):
        P = [(x, 0, zf), (x, 0, zf + d), (x, ROOF, zf + d), (x, ROOF, zf)]; q('cream', *(P if s < 0 else P[::-1])); T = [(zf, ROOF), (zf + d, ROOF), (zr, yr - .2)]; S.poly('cream', T if s < 0 else [(-u, v) for u, v in T], (x, 0, 0), (0, 0, -s) if s > 0 else (0, 0, 1), (0, 1, 0)); [box('white', *sorted((x, x + s * .06)), y - .2, y, zf, zf + d, 'udlr') for y in FL]
        for y in [1.0] + [f + 1.0 for f in FL]:
            for z in (zf + 3.4, zf + 7.6): box('white', *sorted((x, x + s * .05)), y - .06, y + 1.26, z - .66, z + .66, 'udlrfb'); Q = [(x + s * .052, y, z - .6), (x + s * .052, y, z + .6), (x + s * .052, y + 1.2, z + .6), (x + s * .052, y + 1.2, z - .6)]; q('glass', *(Q if s < 0 else Q[::-1])); [box('frame', *sorted((x + s * .05, x + s * .075)), y, y + 1.2, z + c - .02, z + c + .02, 'lrfb') for c in (-.6, 0, .6)]
def tower(xa, xb, zf, h, words=None):
    """a stair tower in pale tiles, its landings open to the air"""
    n = 2; w = (xb - xa) / n; holes = []; Y = [2.2 + 3.0 * k for k in range(int((h - 2.4) // 3.0))]
    for y in Y: holes += [(xa + (i + .5) * w - .95, xa + (i + .5) * w + .95, y, y + 1.35) for i in range(n)]
    ys = sorted({0, h, *[c[2] for c in holes], *[c[3] for c in holes]}); B = lambda m, a, b, c, d, z=zf: q(m, (b, c, z), (a, c, z), (a, d, z), (b, d, z))
    for c, d in zip(ys, ys[1:]):
        cut = sorted((u, v) for u, v, y0, y1 in holes if y0 < d - 1e-6 and y1 > c + 1e-6); u = xa
        for a, b in cut: B('wtile', u, a, c, d); u = b
        B('wtile', u, xb, c, d)
    for a, b, c, d in holes: B('shade', a, b, c, d, zf + .9); q('white', (b, c, zf), (a, c, zf), (a, c, zf + .9), (b, c, zf + .9)) if 0 else q('white', (a, c, zf), (a, c, zf + .9), (b, c, zf + .9), (b, c, zf)); q('shade', (a, d, zf), (b, d, zf), (b, d, zf + .9), (a, d, zf + .9)); q('wtile', (a, c, zf + .9), (a, c, zf), (a, d, zf), (a, d, zf + .9)); q('wtile', (b, c, zf), (b, c, zf + .9), (b, d, zf + .9), (b, d, zf)); [S.tube('hull', [(a, c + v, zf + .08), (b, c + v, zf + .08)], .022, 6) for v in (.35, .7, 1.0)]
    for x, s in ((xa, -1), (xb, 1)): P = [(x, 0, zf), (x, 0, zf + 9), (x, h, zf + 9), (x, h, zf)]; q('wtile', *(P if s < 0 else P[::-1]))
    box('white', xa - .15, xb + .15, h - .02, h + .30, zf - .15, zf + 9, 'budlr'); B('white', xa, xb, h, h + .02)
    if words: S.text('green', words, '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', 1.0, ((xa + xb) / 2, h - 1.75, zf), eu=(-1, 0, 0), depth=.05, width=3.0)
def ground():
    S.lm = .24; q('asphalt', (-90, 0, 11.2), (90, 0, 11.2), (90, 0, -70), (-90, 0, -70)); S.lm = .8; q('pave', (-34, .05, 16.6), (44, .05, 16.6), (44, .05, 11.2), (-34, .05, 11.2)); box('kerb', -34, 44, -.02, .055, 11.05, 11.2, 'ub'); box('drain', -34, 44, .001, .004, 10.62, 10.98, 'u'); [box('steel', x, x + .02, .004, .006, 10.62, 10.98, 'u') for x in np.arange(-24, 24, .16)]; S.lm = .12
    for a, b in ((-90, -34), (44, 90)): q('grass', (a, .03, 60), (b, .03, 60), (b, .03, 11.2), (a, .03, 11.2))
    q('grass', (-90, .0, 90), (90, .0, 90), (90, .0, 27.5), (-90, .0, 27.5)); S.lm = .5
    for m in range(4):                                                                             # the bays, as they were laid
        b = -46 + 16 * m
        for z0 in (b, b + 5):
            if z0 > 5.5: continue
            [box('paint', x - .055, x + .055, .002, .006, z0, z0 + 5, 'u') for x in np.arange(-40, 40.1, 2.5)]; box('paint', -40, 40, .002, .0085, z0 + 4.945, z0 + 5.055, 'u')
    [box('paint', x - .06, x + .06, .003, .0105, -25, 10.4, 'u') for x in (-18, 0, 18)]; box('paint', -24, 24, .003, .012, 9.6, 9.72, 'u'); S.lm = 1.0
def dress():
    for x in (-13.4, 6.6):
        [S.tube('steel', [(x + e, 0, 12.3), (x + e, 2.05, 12.3)], .03, 7) for e in (-.86, .86)]; box('steel', x - .84, x + .84, 1.17, 2.04, 12.27, 12.31, 'fbudlr'); n = 'assembly' if x < 0 else 'board'; h = .40 if x < 0 else .80; y = 1.42 if x < 0 else 1.20; w = .81; (box('green', x - .82, x + .82, 1.19, 2.02, 12.266, 12.27, 'b') if x < 0 else None); cell('signs', n, (x + w, y, 12.252), (x - w, y, 12.252), (x - w, y + h, 12.252), (x + w, y + h, 12.252))
    for x in (-24.5, 24.5): S.cyl('hull', (x, 0, 11.6), (x, 8.0, 11.6), .075, 8, r2=.05); S.tube('hull', [(x, 7.9, 11.6), (x - np.sign(x) * .9, 8.15, 11.1), (x - np.sign(x) * 1.7, 8.15, 10.7)], .035, 6); box('hull', x - np.sign(x) * 2.0 - .16, x - np.sign(x) * 2.0 + .22, 8.08, 8.20, 10.4, 10.8, 'udlrfb', b=.02)
    S.cyl('hull', (12.6, 0, 11.2), (12.6, 9.6, 11.2), .055, 10, r2=.035); S.lathe('kerb', (12.6, 0, 11.2), 'y', [(.55, 0), (.55, .22), (.40, .22), (.40, .42), (0, .42)], 20)
    for a, b in ((-33, -24.6), (24.6, 25.9)): box('kerb', a, b, 0, .38, 13.6, 15.2, 'udlrfb', b=.02); box('leaf', a + .1, b - .1, .38, .95, 13.7, 15.1, 'ulrfb', b=.10)
    for x, y in ((-11.6, 4.6), (8.4, 7.6), (15.4, 4.6)): box('hull', x - .42, x + .42, y, y + .50, 16.22, 16.52, 'budlrf', b=.02); S.lathe('dark', (x - .1, y + .25, 16.218), (A([-1., 0, 0]), A([0, 1., 0]), A([0, 0, -1.])), [(.18, 0), (0, .004)], 18)
def bridge(xa, xb, z0, z1):
    for y in FL[1:]: box('white', xa, xb, y - .25, y, z0, z1, 'budf'); [q('cream', (xb, y, z), (xa, y, z), (xa, y + 1.05, z), (xb, y + 1.05, z)) for z in (z0,)]; box('white', xa, xb, y + 1.05, y + 1.12, z0 - .05, z0 + .1, 'budf'); box('white', xa, xb, y + 2.55, y + 2.75, z0 - .3, z1, 'budf'); S.tube('hull', [(xa, y + 1.4, z0 + .05), (xb, y + 1.4, z0 + .05)], .025, 6)
def build():
    ground(); face(-23, -6.5, 16.5, seed=0); face(2.5, 23, 16.5, seed=2); gabled(-23, 23, 16.5); tower(-6.5, 2.5, 15.9, 18.9, 'BLK 3'); bridge(23, 27, 18.0, 20.0); tower(27, 36, 14.6, 19.6); dress(); S.page = 1; S.lm = .55
    for (xa, xb, at, turn, sd) in ((-15, 15, (-47, 0, 12), -26, 1), (-15, 15, (53, 0, 13), 24, 3)): n = len(S.C); face(xa, xb, 0, 0, sd, 'ochre' if sd == 1 else 'yellow'); gabled(xa, xb, 0, 9); S.moved(n, turn=(0, turn, 0), at=at)
    S.lm = 1.0; S.page = 0
PAGES = 2; SUN = (.74, .52, -.42); COL = (1, .93, .82); POW = 4.6; OUT, KEY = 'square', 'ph_tksq'
def outside(): S.page = 9
E1, E2 = (-13, 1.62, -15), (7, 1.62, -12); C = {'s-1': (E1, (-10.2, 2.0, -7)), 's-2': ((-3, 1.62, -13.6), (-1.9, 1.68, -3)), 's-3': (E2, (3.5, 1.5, -5.8)), 's-1W': (E1, (-10.2, 2.0, -7)), 's-3W': (E2, (3.5, 1.5, -5.8))}; ENV = (0, 1.7, 0)
if __name__ == '__main__':
    import set; set.run(globals())
