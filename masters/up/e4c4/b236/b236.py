"""b236.py · BLOCK 236 BY NIGHT AND THE TWO BLOCKS BESIDE IT, MADE AS REAL ONES (31 Dec 2026; Chad's R363: "it must be a total upgrade, even in buildings, floor, wall, environments, objects, props, etc", R344, R346). Episode 4 chapter 5's neighbour chapter, e4c4, opens on them across the road from her corridor: their homes were twelve drawn pictures laid behind the parapets. Built again on his own lines, in his own paints
(terracotta, teal, sage; the household walls cream, white, green, pink, blue), storey by storey: corridors one looks into, each with its homes' windows in their frames and grilles, doors standing in their frames behind iron gates (some open on a lit room), meter boxes, risers, shoe racks, plants, washing along the parapets; the lift lobbies tiled, their steel doors in their frames; the stairs behind their screens;
the void deck on its columns; the roof's parapet, its lift room with the number, its pitched frames, tanks and masts. From photographs of long corridor blocks by night and by day (mothership.sg 2021/11 and 2026/05; docomomo.sg; described only, never committed). Its light: every corridor's tubes followed ray by ray (the night pages), and the night sky's own on its faces (the day pages), so the chapter sets each at his level.
   python b236.py look|bake|out|env <camera ...>"""
import sys, os, math; sys.path.insert(0, '/home/user/Encounters/masters/up/ch1/block'); import block as BK; from block import *
M = BK.M; G0 = -20.4; SH = 2.85; NS = 13; PI_, PO_ = 1.9, 2.05; BAY = 10.2; TB = dict(col=(1, .97, .90), unlit=1, glow=1.0, lamp=0, nlamp=17.0)
M.update(bA=pt(L_('a59a89'), .84, 6), tA=pt(L_('b4583f'), .8, 6), cA=pt(L_('cfc6b4'), .8, 5), fA=pt(L_('978b7a'), .84, 6), bW=pt(L_('98a1a6'), .84, 6), tW=pt(L_('3f8795'), .8, 6), cW=pt(L_('ccd0d2'), .8, 5), fW=pt(L_('8b9499'), .84, 6), bE=pt(L_('a7a18a'), .84, 6), tE=pt(L_('7c9a58'), .8, 6), cE=pt(L_('d0cab6'), .8, 5), fE=pt(L_('98927c'), .84, 6),
  h0=pt(L_('e9e3d2'), .84, 5), h1=pt(L_('eceae2'), .84, 5), h2=pt(L_('cfe0cf'), .84, 5), h3=pt(L_('ecd3c8'), .84, 5), h4=pt(L_('cfd8e6'), .84, 5), h5=pt(L_('eddcb4'), .84, 5), corf=tx('smooth_concrete_floor', (3, 3), (.95, .92, .86), .5, .72), ceilc=pt(L_('d9d6cc'), .88, 5), dado=tx('grey_tiles', (2.4, 2.4), (1.1, 1.0, .9), .6, .45), lob=tx('long_white_tiles', (1.6, 1.6), (.95, .95, .93), .6, .35), lift=dict(col=L_('b4b8bb'), rough=.28, f0=.45), liftf=dict(col=L_('6f7376'), rough=.35), ind=dict(col=(1, .34, .20), unlit=1, glow=1.0, lamp=0, nlamp=1.2, night=1), num6=dict(col=L_('eee7d6'), rough=.6), core=pt(L_('5c554d'), .85, 5), coreb=pt(L_('8f4c39'), .82, 5),
  tubeN=TB, altar=dict(col=(1, .22, .12), unlit=1, glow=1.0, lamp=0, nlamp=2.5, night=1), stairW=pt(L_('cfc8b6'), .85, 5), void=pt(L_('cfcabd'), .86, 5), night0=dict(col=L_('23242a'), rough=1))
M['tube'].update(lamp=0, nlamp=17.0)
S = BK.S; q, box = S.q, S.box; FAR = False      # (FAR: the two blocks eighty metres off: no grilles and no shoe racks, which nobody could see there)
def win(a, b, y, R, z=0.0):
    """a window of a home on the corridor: frame, panes, what hangs behind them, its grille"""
    h0, h1 = y + .92, y + 2.08; o = low(.45); lk = ['litW', 'litC', None, None, 'litW', None, None, 'litC', 'litW', None][int(R.integers(10))]; F('dark', a, b, h0, h1, z + .012)
    if lk: F(lk, a + .04, b - .04, h0 + .04, h1 - .04, z + .016)
    c = ['curtA', 'curtB', 'curtC', None][int(R.integers(4))]; w = b - a
    if c: s = float(R.uniform(.18, .5)); F(c, a + .04, a + w * s, h0 + .04, h1 - .03, z + .022); F(c, b - w * s * .7, b - .04, h0 + .04, h1 - .03, z + .022)
    n = max(2, round(w / .8)); [F('frame', x - .026, x + .026, h0, h1, z + .034) for x in np.linspace(a + .02, b - .02, n + 1)]; box('frame', a - .03, b + .03, h1 - .03, h1 + .05, z, z + .06, 'fdu'); box('frame', a - .05, b + .05, h0 - .06, h0 + .02, z, z + .09, 'fdu')
    if R.random() < .62 and not FAR: g = ['gateW', 'gateW', 'gateK'][int(R.integers(3))]; [F(g, x - .013, x + .013, h0 - .02, h1 + .02, z + .10) for x in np.arange(a + .02, b, .155)]; [F(g, a, b, yy - .012, yy + .012, z + .104) for yy in (h0 + .02, (h0 + h1) / 2, h1 - .02)]
    S.lm = o
def home(u0, y, R):
    """one flat's front on its corridor (her own plan): three windows, the door behind its gate, what people keep outside"""
    flip = R.random() < .5; e = (lambda s, t: (u0 + BAY - t, u0 + BAY - s)) if flip else (lambda s, t: (u0 + s, u0 + t)); p = 'h%d' % int(R.integers(6)); ce = SH - .25; F(p, u0, u0 + BAY, y, y + ce, 0)
    if R.random() < .4: F('dado', u0, u0 + BAY, y, y + .85, .008)
    [win(*e(*w), y, R) for w in ((.25, 2.6), (4.75, 6.5), (6.85, 9.7))]; a, b = e(3.45, 4.4); o = low(.5); op = R.random() < .30; dm = ['door1', 'door2', 'door3'][int(R.integers(3))]
    box('white', a - .08, a, y, y + 2.16, 0, .05, 'flr'); box('white', b, b + .08, y, y + 2.16, 0, .05, 'flr'); box('white', a - .08, b + .08, y + 2.08, y + 2.16, 0, .05, 'fud'); F('litW' if op else dm, a, b, y, y + 2.08, .014)
    if op: F('inf2' if 'inf2' in M else 'door2', a + .10, b - .24, y + .02, y + .8, .018)
    g = ['gateK', 'gateW', 'gateB', 'gateT'][int(R.integers(4))]; [F(g, x - .012, x + .012, y + .03, y + 2.05, .085) for x in np.linspace(a + .03, b - .03, 8)]; [F(g, a, b, yy - .016, yy + .016, .09) for yy in (y + .06, y + .98, y + 2.02)]
    mx = e(2.95, 3.2)[0]; box('meter', mx, mx + .30, y + 1.25, y + 1.75, 0, .13, 'fudlr'); px = e(4.52, 4.56)[0]; S.tube('pipe', [(px, y, .05), (px, y + ce, .05)], .032, 5)
    r = R.random()
    if r < .22: box('red', mx + .02, mx + .20, y + .92, y + 1.10, 0, .10, 'fudlr'); F('altar', mx + .05, mx + .17, y + .95, y + 1.07, .102)
    if R.random() < .62 and not FAR:
        x = e(4.9, 5.7)[0]; box('rust', x, x + .78, y + .50, y + .53, .05, .36, 'fud'); box('rust', x, x + .78, y + .26, y + .28, .05, .36, 'fu'); [box('rust', x + d, x + d + .02, y, y + .52, .33, .35, 'flr') for d in (0, .76)]; [box(['dark', 'door2', 'clA', 'clC', 'clB'][int(R.integers(5))], x + .05 + i * .14, x + .15 + i * .14, y + j, y + j + .07, .10, .32, 'fu') for i in range(5) for j in (.03, .285)]
    for i in range(int(R.integers(0, 4))): x, zz = u0 + float(R.uniform(.5, 9.6)), float(R.uniform(1.45, 1.72)); hh = float(R.uniform(.45, 1.0)); potted(x, y, zz, .15, .26, 'pot' if i % 2 else 'potW'); plant('abcd'[int(R.integers(4))], x, y + .24, zz, hh + .3, x)
    if R.random() < .20: x = u0 + float(R.uniform(1, 7)); washing(x, x + float(R.uniform(1.4, 2.8)), y + 2.12, 1.55, int(R.integers(999)))
    S.lm = o
def lobby(u0, y, s, R):
    """the lifts' lobby: tiled walls, two steel doors in their frames, the call plate, the storey's number, brighter tubes"""
    F('lob', u0, u0 + BAY, y, y + SH - .25, 0); o = low(.6)
    for lx in (u0 + 3.0, u0 + 5.4): box('liftf', lx - .12, lx, y, y + 2.24, 0, .07, 'flr'); box('liftf', lx + 1.1, lx + 1.22, y, y + 2.24, 0, .07, 'flr'); box('liftf', lx - .12, lx + 1.22, y + 2.12, y + 2.24, 0, .07, 'fud'); F('lift', lx, lx + .545, y, y + 2.12, .02); F('lift', lx + .555, lx + 1.1, y, y + 2.12, .02); F('dark', lx + .545, lx + .555, y, y + 2.12, .021); box('liftf', lx + .30, lx + .80, y + 2.30, y + 2.46, 0, .04, 'fudlr'); F('ind', lx + .42, lx + .68, y + 2.33, y + 2.43, .042)
    box('lift', u0 + 4.62, u0 + 4.80, y + 1.0, y + 1.32, 0, .03, 'fudlr'); F('ind', u0 + 4.68, u0 + 4.74, y + 1.14, y + 1.20, .032); S.text('teal', '%d' % s, '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', .85, (u0 + 1.0, y + 1.1, .012), depth=0); box('meter', u0 + 8.3, u0 + 9.5, y + .1, y + 2.1, 0, .05, 'fudlr'); F('dark', u0 + 8.895, u0 + 8.905, y + .1, y + 2.1, .052)
    potted(u0 + 7.4, y, .4, .2, .3, 'pot'); plant('a', u0 + 7.4, y + .28, .4, 1.1, 1); S.lm = o
def slab(L, k, seed, ub, nb, lob=None, stair=0.0, lamps=7.0):
    """a block of thirteen storeys, its corridor side to her: k its paint's letter; nb homes a storey from ub on; lob: which bay the lifts stand in"""
    R = np.random.default_rng(seed); top = G0 + NS * SH; body, band, cop, fin = 'b' + k, 't' + k, 'c' + k, 'f' + k; LEN = [(x, min(L, x + 10.2)) for x in np.arange(0, L - .01, 10.2)]
    for s in range(1, NS):
        y = G0 + s * SH; ce = y + SH - .25
        for a, b in LEN:
            q('corf', (a, y, PI_), (b, y, PI_), (b, y, 0), (a, y, 0)); q('ceilc', (a, ce, 0), (b, ce, 0), (b, ce, PO_), (a, ce, PO_)); F(body, a, b, y - .04, y + .96, PO_); q('ceilc', (b, y, PI_), (a, y, PI_), (a, y + .96, PI_), (b, y + .96, PI_)); box(band, a, b, y + .34, y + .52, PO_, PO_ + .025, 'fud'); box(cop, a, b, y + .96, y + 1.03, PI_ - .03, PO_ + .05, 'fudb'); box('edge2' if 'edge2' in M else fin, a, b, y - .30, y - .04, PO_ - .06, PO_ - .02, 'fd')
        for i in range(nb): (lobby(ub + i * BAY, y, s + 1, R) if i == lob else home(ub + i * BAY, y, R))
        if ub > .05: F('stairW', 0, ub, y, ce, 0); F('stairW', ub + nb * BAY, L, y, ce, 0) if L - ub - nb * BAY > .05 else None
        o = low(.4)
        for x in np.arange(3.5, L, lamps): box('white', x - .64, x + .64, ce - .05, ce, 1.0, 1.1, 'fdblr'); box('tubeN', x - .60, x + .60, ce - .085, ce - .05, 1.03, 1.07, 'fdb')
        if lob is not None: [box('tubeN', x - .6, x + .6, ce - .085, ce - .05, .55, .59, 'fdb') for x in (ub + lob * BAY + 3.0, ub + lob * BAY + 7.0)]
        for i in range(nb): x = ub + i * BAY + .5; S.tube('pipe', [(x, y - .30, PO_ + .04), (x, y + .02, PO_ + .04)], .035, 5); q('ceilc', (x - .5, ce - .22, 0), (x - .3, ce - .22, 0), (x - .3, ce - .22, PO_ - .05), (x - .5, ce - .22, PO_ - .05)); box('ceilc', x - .5, x - .3, ce - .22, ce, 0, PO_ - .05, 'lr')
        S.lm = o
    # the fins between the homes, ground to roof
    for i in range(0, nb + 1, 1 if lob is not None else 2): x = ub + i * BAY; [box(fin, x - .20, x + .20, a, b, 0, PO_ + .35, 'flr', b=.02) for a, b in ((G0, G0 + 12), (G0 + 12, G0 + 24), (G0 + 24, top + .6))]; o = low(.4); box(band, x + .10, x + .16, G0, top + .6, PO_ + .35, PO_ + .365, 'flr'); S.lm = o
    # the stairs behind their screens at the ends
    if stair:
        for x in (stair / 2, L - stair / 2):
            hw = stair / 2 - .02; zf = PO_ + 1.0; A9, B9 = x - hw, x + hw; box(fin, A9, A9 + .5, G0, top + 1.4, -2, zf, 'fl'); box(fin, B9 - .5, B9, G0, top + 1.4, -2, zf, 'fr')
            for s in range(NS):
                y = G0 + s * SH; F(body, A9 + .5, B9 - .5, y - .2, y + 1.0, zf - .02); box(cop, A9 + .5, B9 - .5, y + 1.0, y + 1.07, zf - .16, zf + .04, 'fub'); F('stairW', A9 + .5, B9 - .5, y + 1.0, y + SH - .2, -1.6); q('ceilc', (A9 + .5, y + SH - .2, -1.6), (B9 - .5, y + SH - .2, -1.6), (B9 - .5, y + SH - .2, zf), (A9 + .5, y + SH - .2, zf)); o = low(.4); box('tubeN', x - .6, x + .6, y + SH - .30, y + SH - .26, .4, .46, 'fdb')
                w9 = (B9 - A9 - 1.0); m = 9; r9 = 4; cw = w9 / m; ch = (SH - 1.27) / r9
                for i in range(m + 1): box(body, A9 + .5 + i * cw - .035, A9 + .5 + i * cw + .035, y + 1.07, y + SH - .2, zf - .10, zf - .03, 'flr')
                for j in range(1, r9): box(body, A9 + .5, B9 - .5, y + 1.07 + j * ch - .035, y + 1.07 + j * ch + .035, zf - .10, zf - .03, 'fud')
                [box('stairW', A9 + .7 + i * .55, A9 + 1.25 + i * .55, y + i * .285, y + i * .285 + .14, -1.4, -.2, 'fdu') for i in range(min(10, int(w9 / .55) - 1))] if s else None; S.lm = o
    # the void deck
    d = 12.0; y = G0
    for a, b in LEN: q('corf', (a, y + .05, PO_), (b, y + .05, PO_), (b, y + .05, -d), (a, y + .05, -d)); q('void', (a, y + SH - .3, -d), (b, y + SH - .3, -d), (b, y + SH - .3, PO_), (a, y + SH - .3, PO_)); F('void', a, b, y, y + SH - .3, -d * .62); F(body, a, b, y + SH - .3, y + SH + .0, PO_)
    o = low(.4); [box('void', x - .3, x + .3, y, y + SH - .3, PO_ - .75, PO_ - .15, 'fblr', b=.03) for x in np.arange(2.5, L - 2.0, 5.1)]; [(box('white', x - .64, x + .64, y + SH - .35, y + SH - .3, zz, zz + .1, 'fdblr'), box('tubeN', x - .6, x + .6, y + SH - .385, y + SH - .35, zz + .03, zz + .07, 'fdb')) for x in np.arange(5.05, L - 3, 10.2) for zz in (-1.5, -5.5)]
    if lob is not None:
        x = ub + lob * BAY + 2.6; box('liftf', x, x + 4.4, y + .4, y + 2.0, -.95, -.55, 'fudlr'); [F('lift', x + .06 + i * .27, x + .30 + i * .27, y + .46 + j * .25, y + .68 + j * .25, -.545) for i in range(16) for j in range(6)]
    S.lm = o
    # the roof: parapet, slab, tanks, masts, the period's pitched frames
    for a, b in LEN: box(body, a, b, top - .3, top + 1.05, PO_ - .15, PO_, 'fb'); box(band, a, b, top + .45, top + .63, PO_, PO_ + .025, 'fud'); box(cop, a, b, top + 1.05, top + 1.12, PO_ - .2, PO_ + .05, 'fudb'); q('grey', (a, top + .1, PO_), (b, top + .1, PO_), (b, top + .1, -d), (a, top + .1, -d))
    o = low(.4); P = lambda x, m, z0, z1, y0, y1, s: q(m, *([(x, y0, z0), (x, y0, z1), (x, y1, z1), (x, y1, z0)] if s < 0 else [(x, y0, z1), (x, y0, z0), (x, y1, z0), (x, y1, z1)])); [P(x, body, -d, PO_, G0, top + 1.05, s) for x, s in ((-.002, -1), (L + .002, 1))]
    c = ub + lob * BAY + 5.1 if lob is not None else L / 2; zf = PO_ + .60 if lob is not None else .9; box('core', c - 2.4, c + 2.4, top + .1, top + 6.5, -3.0, zf, 'flrb'); box('coreb', c - 2.42, c + 2.42, top + 6.1, top + 6.5, -3.0, zf + .02, 'flr'); box(cop, c - 2.75, c + 2.75, top + 6.5, top + 6.8, -3.3, zf + .35, 'fblrud'); box('core', c + 4.2, c + 9.8, top + .1, top + 3.0, -7.5, -4.0, 'fblru'); [box(fin, c + 4.0, c + 10.0, top + 3.0, top + 3.15, -7.7, -3.8, 'fblrud')]
    for x in ((12, 34, L - 30, L - 10) if lob is not None else (L * .2, L * .8)):
        for zz in (-2, -10): [S.cyl(cop, (x + e, top + .9, zz), (x, top + 4.2, zz), .13, 5, caps=False) for e in (-4, 4)]
        S.cyl(cop, (x, top + 4.2, -10), (x, top + 4.2, -2), .12, 5); [S.cyl(cop, (x + e * .5, top + 2.55, -10), (x + e * .5, top + 2.55, -2), .06, 5, caps=False) for e in (-4, 4)]
    for x in (22, L - 22, c - 9): S.cyl('steel', (x, top + 1, -4), (x, top + 6.4, -4), .035, 5); [S.cyl('steel', (x + e, top + 5.9 - .25 * i, -4), (x + e + .01, top + 5.9 - .25 * i, -4.01), .01, 4, caps=False) for i in range(0)]; [box('steel', x - .7 + i * .12, x + .7 - i * .12, top + 6.1 - i * .22, top + 6.12 - i * .22, -4.01, -3.99, 'fud') for i in range(4)]
    if lob is not None: FT = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'; [S.text('num6', t, FT, 1.55, (c - .43, top + 6.1 - 1.62 * (i + 1) - .12, zf + .012), depth=.04) for i, t in enumerate('236')]
    S.lm = o
def build():
    n0 = len(S.C); slab(105, 'A', 270, 6.6, 9, lob=4, stair=6.6); S.moved(n0, at=(-60, 0, -42)); S.page = 1; globals()['FAR'] = True
    for (x0, z0, x1, z1), k, sd in (((-128, -8, -74, -46), 'W', 7121), ((66, -52, 118, -20), 'E', 7122)):
        L = math.hypot(x1 - x0, z1 - z0); nb = int((L - 2) // BAY); n0 = len(S.C); slab(L, k, sd, (L - nb * BAY) / 2, nb); S.moved(n0, turn=(0, math.degrees(math.atan2(-(z1 - z0), x1 - x0)), 0), at=(x0, 0, z0))
    S.page = 0
def outside(): S.page = 9; box('night0', -27, 27, G0, 16, 0, 12, 'fblru'); q('night0', (-160, G0, 60), (160, G0, 60), (160, G0, -150), (-160, G0, -150)); S.page = 0
SUN = (0, 1, 0); POW, COL, SKYK, PAGES, TOP, NTOP, ENVX = .0005, (1, 1, 1), 1.0, 2, 1.0, 1.6, -.6; OUT = 'b236'; KEY = 'ph_b236'; ENV = (0, 1.5, -20)
SIZES = {'plants.png': (1024, 1024)}; LEAN = dict(a=512, b=512, bn=1024)
C = dict(face=((0, 1.5, -2.2), (-9, 6, -42)), faceW=((0, 1.5, -2.2), (-9, 4, -42)), near=((-14, 1.6, -26), (-16, 2.4, -42)), nearW=((-14, 1.6, -26), (-16, 2.4, -42)), leftW=((0, 1.5, -2.2), (-100, 0, -26)))
if __name__ == '__main__': from set import run; run(globals())
