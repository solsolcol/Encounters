"""play.py · THE PLAYGROUND OF THE FIRST FILM, as an estate's own is on a hot afternoon (30 Dec 2026, Chad's R363). His set of September was one orange sheet, a yellow box for a slide, two blocks with their windows painted on, and a lawn that ended four metres behind a tree. Built again on his own lines (the apron he walks along at z -.5 to 1.9, .12 high; its kerb; the mat behind it in his two oranges;
the sand; the slide at 3.2, -5.5, the swings at -4.2, the dome at 7.4, the seesaw, the rider; the long block at z -10.9 and the one on the right at x 11.9), from photographs of estate playgrounds and slab blocks (remembersingapore.org, stackedhomes.com, docomomo.sg; never committed): rubber tiles of coloured grit, steel tube, a drain with its grating, windows one can look into, hedges, a road.
   python play.py look|bake|out|env <camera ...>"""
import sys, os; sys.path.insert(0, '/home/user/Encounters/masters/up/ch1/block'); import block as B, garden as GA; from block import *; OUT = 'firstpl'; KEY = 'ph_1pl'; os.environ.setdefault('SIZE', '2048'); CE = json.load(open(G + 'first.json'))
M.update({k: GA.M[k] for k in ('grass', 'path', 'earth', 'trees', 'slat', 'post', 'lamp', 'lampd') if k in GA.M}); M.update(kerb=tx('concrete_pavement', (2.4, 2.4), (1.02, 1.0, .95), 1, .84), apron=tx('concrete_pavement', (2.4, 2.4), (.98, .965, .91), 1, .84), rubber=dict(tex=G + 'rubber.png', tile=(2, 2), col=(1, 1, 1), rough=.95), sand=tx('playground_sand', (1.6, 1.6), (1.35, 1.32, 1.22), 1, .95), road=tx('asphalt_02', (3, 3), (.72, .72, .74), 1, .9),
  mint=pt(L_('e8dcc4'), .84, 6), cream=pt(L_('d3c5a6'), .82, 6), cream2=pt(L_('e4d8bf'), .84, 6), green=pt(L_('3a8a4a'), .7, 5), red=dict(col=L_('c4382a'), rough=.38, f0=.05), yellow=dict(col=L_('f0bd2c'), rough=.40, f0=.05), blue=dict(col=L_('2a5db0'), rough=.40, f0=.05), greenp=dict(col=L_('2f9a4a'), rough=.42, f0=.05), tube=dict(col=(.60, .62, .64), rough=.32, f0=.24), chain=dict(col=(.42, .44, .45), rough=.4, f0=.2), black=dict(col=(.030, .030, .032), rough=.8),
  paper=dict(tex=G + 'first.png', col=(1, 1, 1), rough=.75, cut=1), void=pt((.34, .33, .30), .9, 4), deck=tx('grey_tiles', (2.4, 2.4), (.72, .68, .62), .6, .45), white=pt(L_('efece2'), .74, 6), line=dict(col=(.72, .72, .68), rough=.8))
M['trees'] = {**M['trees'], 'two': 1}      # (a hedge is seen from this side and from that)
S = Set(M, dens=30, cut=6.0); q, box = S.q, S.box
for m_ in (B, GA): m_.S, m_.q, m_.box = S, q, box
SUN = (-6.0, 17.0, 8.0); POW, COL = 4.2, (1, .94, .84); PAGES = 1; TOP = 1.8; SKYK = 1.15
F = lambda m, x0, x1, y0, y1, z, **k: q(m, (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z), **k); g = lambda m, x0, x1, z0, z1, y=0.0: q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0))
def low(k=.35): S.lm, o = k, S.lm; return o
def ring(m, cx, cz, r, y): g_ = np.linspace(0, 2 * math.pi, 40); S.poly(m, [(cx + r * math.cos(t), -(cz + r * math.sin(t))) for t in g_[:-1][::-1]] if False else [(cx + r * math.cos(t), -cz + r * math.sin(t)) for t in g_[:-1]], (0, y, 0), (1, 0, 0), (0, 0, -1))
def front(x0, x1, n, zf, seed, deck=2.9, h=2.53, floors=3, deep=2.6):
    """a stretch of slab block, its windows to +z at zf: a void deck on pillars, the storeys, the roof's edge"""
    w = (x1 - x0) / n
    for f in range(floors):
        y = deck + f * h
        for i in range(n): bay_(x0 + i * w, x0 + (i + 1) * w, y, h, zf, seed + f * 5 + i * 3, left=bool((i + f) % 2))
        o = low(.5); box('green', x0, x1, y - .02, y + .10, zf - .02, zf + .05, 'fud'); S.lm = o
    yt = deck + floors * h; box('cream2', x0 - .1, x1 + .1, yt, yt + .95, zf - .30, zf + .04, 'flrub'); box('white', x0 - .16, x1 + .16, yt + .95, yt + 1.03, zf - .36, zf + .10, 'flrudb'); g('void', x0, x1, zf - 9, zf - .3, yt + .2)
    q('soffit', (x0, deck - .02, zf - 9), (x1, deck - .02, zf - 9), (x1, deck - .02, zf), (x0, deck - .02, zf)); g('deck', x0 - .1, x1 + .1, zf - 9, zf + .25, .10); box('apron', x0 - .1, x1 + .1, 0, .10, zf + .20, zf + .28, 'fu'); F('cream2', x0, x1, .10, deck, zf - 9); [q('cream2', *(P if s > 0 else P[::-1])) for x, s in ((x0, -1), (x1, 1)) for P in ([(x, deck, zf), (x, deck, zf - 9), (x, yt, zf - 9), (x, yt, zf)],)]
    for i in range(n + 1): x = x0 + i * w; box('cream', x - .17, x + .17, .10, deck, zf - .42, zf - .08, 'fblr', b=.015); box('cream', x - .17, x + .17, .10, deck, zf - 5.2, zf - 4.86, 'fblr'); box('green', x - .175, x + .175, .10, .62, zf - .425, zf - .075, 'fblr')
    o = low(.45); [B.tubeLamp(x0 + (i + .5) * w, deck - .02, zf - 2.4, False) for i in range(n)]; [S.tube('pipe', [(x0 + (i + .97) * w, .3, zf + .06), (x0 + (i + .97) * w, yt + .5, zf + .06)], .045, 8) for i in range(0, n, 2)]
    for i in range(0, n, 2): xc = x0 + (i + .5) * w; S.lathe('kerb', (xc, .10, zf - 2.6), 'y', [(.13, 0), (.13, .66), (.46, .68), (.46, .75), (0, .75)], 18); [S.lathe('kerb', (xc + .78 * math.cos(a), .10, zf - 2.6 + .78 * math.sin(a)), 'y', [(.16, 0), (.19, .42), (0, .42)], 12) for a in (.6, 2.2, 3.8, 5.3)]      # (the round table and stools every void deck has)
    box('dframe', x0 + 1.0, x0 + 2.6, .9, 2.0, zf - 8.99, zf - 8.93, 'fudlr'); S.lm = o
def bay_(x0, x1, y, h, z, k, left): B.bay(x0, x1, y, h, z, k + 1 if k % 4 == 2 else k, left)      # (no washing on poles here: seen from below at this size it reads as flags)
def build():
    R = np.random.default_rng(11)
    # the ground: the apron he walks along, in its bays; its kerb; the mat; the sand in its ring; the lawn
    S.lm = 1.7; X = [-8, -5.6, -3.2, -.8, 1.6, 4.0, 6.4, 8.0]
    for a, b in zip(X, X[1:]): box('apron', a + .004, b - .004, -.02, .12, -.46, 1.9, 'uflr')
    S.lm = .5; [box('apron', a, b, -.02, .118, -.46, 1.9, 'uf') for a, b in ((-24, -8), (8, 24))]; S.lm = 1.2; [box('kerb', a + .003, a + 1.197, -.02, .14, -.64, -.46, 'fublr', b=.010) for a in np.arange(-9.6, 9.5, 1.2)]; g('void', -8, 8, -.47, 1.9, .108)
    S.lm = 1.3; g('rubber', -9, 9, -9.9, -.64, .03); S.lm = .8; ring('sand', 3.2, -4.4, 2.62, .040); n0 = len(S.C); o = low(.7)
    for i in range(26): t0, t1 = 2 * math.pi * i / 26, 2 * math.pi * (i + .94) / 26; P = [(3.2 + r * math.cos(t), -4.4 + r * math.sin(t)) for r, t in ((2.60, t0), (2.60, t1), (2.76, t1), (2.76, t0))]; q('kerb', *[(x, .085, z) for x, z in P[::-1]]); q('kerb', (P[0][0], .03, P[0][1]), (P[1][0], .03, P[1][1]), (P[1][0], .085, P[1][1]), (P[0][0], .085, P[0][1])); q('kerb', (P[2][0], .03, P[2][1]), (P[3][0], .03, P[3][1]), (P[3][0], .085, P[3][1]), (P[2][0], .085, P[2][1]))
    S.lm = .9; g('grass', -9, 9, 2.32, 6.2); S.lm = .42; g('grass', -30, -9, 2.32, 6.2); g('grass', 9, 30, 2.32, 6.2); g('grass', -30, 30, 6.2, 8.2); g('grass', -30, 30, 9.9, 21.0); g('grass', -30, -9, -12, -.64); g('grass', 9, 11.7, -12, -.64); [g('grass', a, b, -.46, 2.32, -.004) for a, b in ((-30, -24), (24, 30))]; S.lm = .14; g('grass', -70, -30, -40, 60); g('grass', 30, 70, -40, 60); g('grass', -30, 30, 28.4, 60)
    S.lm = .5; [box('path', a, a + 1.98, -.02, .035, 8.2, 9.9, 'fub') for a in np.arange(-30, 29, 2.0)]; g('road', -40, 40, 21.6, 27.8, -.05); box('kerb', -40, 40, -.05, .07, 21.0, 21.6, 'fub'); box('kerb', -40, 40, -.05, .07, 27.8, 28.4, 'fub'); [g('line', a, a + 1.9, 24.65, 24.75, -.045) for a in np.arange(-38, 38, 4.2)]
    # the drain along the apron's far side, its grating; an earth edge
    S.lm = .9; box('kerb', -8, 8, -.02, .10, 1.92, 2.00, 'fub'); box('kerb', -8, 8, -.02, .10, 2.24, 2.32, 'fub'); g('dark', -8, 8, 2.0, 2.24, .02); [box('grid', x, x + .03, .06, .09, 2.0, 2.24, 'uf') for x in np.arange(-7.98, 8, .075) if abs(x) < 6]; g('earth', -9, 9, 2.32, 2.46, .004)
    # the two blocks
    S.lm = .55; front(-8, 8, 5, -10.93, 2); n0 = len(S.C); front(0, 10, 3, 0, 8); S.moved(n0, turn=(0, -90, 0), at=(11.93, 0, -6.5))
    # the things to play on: the swings
    S.lm = .8; x, z = -4.2, -5.6; S.cyl('red', (x - 1.8, 2.4, z), (x + 1.8, 2.4, z), .045, 14); [S.bend('red', [(x + e, 2.42, z), (x + e * 1.06, 1.2, z + s * .36), (x + e * 1.10, 0.03, z + s * .74)], .040, 12) for e in (-1.7, 1.7) for s in (-1, 1)]; [S.cyl('red', (x + e * 1.06, .9, z - .45), (x + e * 1.06, .9, z + .45), .022, 8, caps=False) for e in (-1.7, 1.7)]; [S.lathe('yellow', (x + e, 2.4, z), 'x', [(.075, -.07), (.075, .07)], 14) for e in (-1.7, 1.7)]
    for sx in (-.7, .7):
        for cx in (-.22, .22): S.cyl('chain', (x + sx + cx, .60, z), (x + sx + cx * .96, 2.36, z), .010, 5, caps=False); S.cyl('tube', (x + sx + cx, 2.33, z), (x + sx + cx, 2.41, z), .024, 8)
        S.bend('black', [(x + sx - .25, .63, z), (x + sx - .16, .565, z), (x + sx, .545, z), (x + sx + .16, .565, z), (x + sx + .25, .63, z)], .011, 6); q('black', (x + sx - .22, .60, z + .085), (x + sx + .22, .60, z + .085), (x + sx + .22, .60, z - .085), (x + sx - .22, .60, z - .085)) if False else box('black', x + sx - .21, x + sx + .21, .535, .565, z - .085, z + .085, 'fbudlr', b=.008)
    # the dome: three rings, six ribs, and the struts between
    x, z = 7.4, -2.4; RI = [(1.5, .06), (1.3, .72), (.78, 1.28)]; [S.bend('tube', [(x + r * math.cos(t), y, z + r * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 25)], .021, 8, k=2) for r, y in RI]; [S.bend('tube', [(x + r * math.cos(t), y, z + r * math.sin(t)) for r, y in ((1.5, .03), (1.44, .42), (1.3, .72), (1.08, 1.03), (.78, 1.28), (.42, 1.44), (0, 1.5))], .021, 8) for t in np.arange(12) * math.pi / 6]
    # the seesaw
    n0 = len(S.C); box('blue', -.16, .16, 0, .46, -.17, .17, 'flrbu', b=.02); S.cyl('tube', (0, .50, -.24), (0, .50, .24), .035, 12); n1 = len(S.C); box('yellow', -1.45, 1.45, .52, .575, -.14, .14, 'fbudlr', b=.012)
    for e in (-1, 1): box('red', *sorted((e * 1.02, e * 1.40)), .575, .60, -.17, .17, 'fbudlr', b=.008); S.bend('tube', [(e * .92, .56, -.13), (e * .92, .86, -.13), (e * .92, .90, 0), (e * .92, .86, .13), (e * .92, .56, .13)], .016, 8); S.lathe('black', (e * 1.30, .44, 0), 'y', [(.09, 0), (.09, .08), (0, .08)], 10)
    S.moved(n1, turn=(0, 0, 9.7), about=(0, .50, 0)); S.moved(n0, turn=(0, 20, 0), at=(-1.0, 0, -8.0))
    # the rider on its spring: a little horse cut out of green board
    x, z = .8, -3.0; S.bend('chain', [(x + .085 * math.cos(t), .05 + t * .0117, z + .085 * math.sin(t)) for t in np.linspace(0, 2 * math.pi * 5, 61)], .016, 6, k=1); S.lathe('tube', (x, .03, z), 'y', [(.17, 0), (.17, .012), (0, .012)], 16); box('tube', x - .11, x + .11, .41, .43, z - .16, z + .16, 'fbudlr')
    H_ = [(-.40, .44), (-.12, .43), (.20, .43), (.34, .52), (.36, .66), (.47, .78), (.60, .80), (.66, .92), (.56, 1.03), (.40, 1.12), (.26, 1.02), (.18, .86), (.02, .77), (-.16, .77), (-.34, .84), (-.44, .74), (-.42, .58)]; [S.poly('greenp', H_, (x + s, 0, z), (0, 0, 1), (0, 1, 0), depth=.022, back=True, side='white') for s in (-.075, .075)]; box('yellow', x - .13, x + .13, .74, .775, z - .16, z + .14, 'fbudlr', b=.01); S.cyl('red', (x - .20, .93, z + .28), (x + .20, .93, z + .28), .014, 10); S.cyl('red', (x - .20, .54, z + .06), (x + .20, .54, z + .06), .014, 10)
    # round it: benches, a bin, the lamp, the sign, hedges
    [GA.bench(a, 2.95, 180) for a in (-3.6, 4.4)]; o = low(.6); S.lathe('greenp', (6.0, .02, 2.75), 'y', [(.20, 0), (.23, .74), (.24, .78), (.19, .80), (.17, .74), (0, .74)], 18); S.lm = o; GA.lampPost(-5.6, -1.05); S.cyl('tube', (-6.6, 0, -.95), (-6.6, 2.06, -.95), .035, 12); box('white', -7.05, -6.15, 1.42, 2.00, -.99, -.965, 'fbudlr', b=.004); u0, v0, u1, v1 = CE['play']; F('paper', -7.04, -6.16, 1.43, 1.99, -.963, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)]); q('paper', (-6.16, 1.43, -.992), (-7.04, 1.43, -.992), (-7.04, 1.99, -.992), (-6.16, 1.99, -.992), uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    GA.hedge(-22, -1.6, 7.3, .95, 21); GA.hedge(1.8, 22, 7.3, .92, 22); GA.hedge(-30, 30, 20.2, 1.15, 23, .8); GA.hedge(8.9, 11.4, -9.4, .9, 24)
def outside():
    S.page = 9
    for x, z, s in ((-10.5, -3.5, 1.35), (10.8, -6.2, 1.25), (-12.5, 10.5, 1.2), (12.8, 10.0, 1.3), (-15.5, 1.5, 1.1), (15.5, 6.6, 1.15), (-14.0, -8.0, 1.28), (15.5, -11.5, 1.18), (-17.5, 6.5, 1.22), (17.0, 7.0, 1.12), (-8.5, 14.0, 1.3), (8.0, 14.5, 1.24), (0.0, 16.5, 1.16), (-18.0, -3.0, 1.08), (24.0, -2.0, 1.26)): GA.card('1' if x < 0 else '4', x, z, 6.6 * s, x)
    S.thing('/home/user/gm/plain/w5playground.glb', 3.2, .03, -5.9, 0, k=1.0); S.page = 0
P3 = lambda ex, ey, ez, yaw, pit, d=3: ((ex, ey, ez), (ex + math.sin(math.radians(yaw)) * math.cos(math.radians(pit)) * d, ey + math.sin(math.radians(pit)) * d, ez + math.cos(math.radians(yaw)) * math.cos(math.radians(pit)) * d))
C = dict(p26=P3(-2.95, .34, -1.55, 44, -5), p29=P3(-.98, .32, -1.36, 30, -6), p32=P3(-1.64, .77, .94, 112, -9), p35=P3(.87, .42, -.05, -82, -45), p26W=P3(-2.95, .34, -1.55, 44, -5), p29W=P3(-.98, .32, -1.36, 30, -6), p32W=P3(-1.64, .77, .94, 112, -9), airW=((-9, 9, 12), (2, 0, -3))); ENV = (1.0, 1.4, 1.0)
if __name__ == '__main__': sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from set import run; run(globals())
