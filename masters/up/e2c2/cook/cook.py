"""cook.py · THE COOKHOUSE AT TEKONG, AS SUCH A HALL REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R346 "Many of them lack proper textures and details and geometry", R363, R454). Episode 2 chapter 2: the whole of play and of its four endings, in a hall of plain boxes. It is the same hall, eighteen
metres by fourteen and 4.20 high (src/chapters/e2/e2c2.js, build: x -9 to 9, z -7 to 7): both long sides open to the camp between pillars every three metres, the servery along the wall at -x with his warmers on it, four rows of pink tables with their benches fixed to them, the two racks for the trays, the board, the clock, the
sergeant's corner at +x, -z: every one of them stands where his stood, in his own colours. What a real one has: a floor of speckled tiles two hands wide polished by mops, green glazed tiles along the walls with a pale joint, table tops of pink laminate in lengths with a dark seam between them and rounded edges, black steel under them with its feet and
brackets, a counter of brushed steel with a rail for the trays, thin battens with one bare tube, conduit, a gutter and a fascia outside.
From photographs (looked at on the working machine, never committed): the army's own magazine, Pioneer, on the cookhouses at BMTC (22 Dec 2021: recruits at pink laminate tables with steel rails, white pillars behind, full daylight from the side) and on the new menus (13 Sep 2024: the servery's row of deep steel trays under lamps, staff in aprons
behind it; steel cabinets; a wall of glass brick); MustShareNews and Mothership on the same halls (Christmas 2020, October 2021: brown trays, cream plates, mugs, packets of sauce).
   python cook.py look|bake|out|env|surf [camera ..]"""
import os, sys, math, random
D9 = os.path.dirname(os.path.abspath(__file__)); YARD = '/home/user/Encounters/masters/up/e4c1/yard/yard.py'; __file__ = YARD; src_ = open(YARD, encoding='utf-8').read(); exec(compile(src_[:src_.index('def ways(p):')], 'yard.py', 'exec'), globals()); __file__ = D9 + '/cook.py'
X0, X1, Z0, Z1, H9 = -9.0, 9.0, -7.0, 7.0, 4.2; ROWS = (-4.6, -1.55, 1.55, 4.6); TX0, TX1, TW, TTOP, BEN, SEAT, BW = -2.9, 4.1, .80, .76, .68, .46, .32; CNX, CND, CNZ, CNH = -7.4, .8, 4.2, .92; R9 = random.Random(22)
hash9 = lambda i, s: (lambda v: v - math.floor(v))(math.sin(i * 127.1 + s * 311.7) * 43758.5453)      # (the chapter's own dice: every tray of his racks lies where it lay)
def pics():
    """the hall's own pictures: speckled floor tiles, glazed wall tiles, two laminates"""
    def nz(n, r, seed): f = np.fft.fftfreq(n) * 2 * math.pi; k = np.exp(-.5 * (f * r) ** 2); a = np.real(np.fft.ifft2(np.fft.fft2(np.random.default_rng(seed).standard_normal((n, n))) * k[:, None] * k[None, :])); return a / a.std()
    hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float); save = lambda a, f: Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(G + f)
    def grid(n, k, w):
        x = (np.arange(n) + .5) / n * k; d = np.minimum(x % 1, 1 - x % 1) * n / k; D = np.minimum(d[None, :], d[:, None]); return np.clip(D - w / 2 + .5, 0, 1)[..., None], np.floor(x).astype(int)
    if not os.path.exists(G + 'ckfloor.png'):
        n = 1024; a = np.ones((n, n, 3)) * hx('#beb8a9'); g, c = grid(n, 2, 3.0); dice = np.random.default_rng(5).uniform(-1, 1, (2, 2)); a *= (1 + .018 * dice[c[:, None], c[None, :]])[..., None]; a *= 1 + .012 * nz(n, 40, 1)[..., None]
        for r, t, h, s in ((1.1, 1.55, '#8f887a', 2), (1.1, 1.7, '#ddd7c9', 3), (1.7, 1.9, '#9c8a70', 4), (1.5, 2.1, '#6f6b64', 6), (2.3, 2.2, '#cfc6b2', 7)): m = np.clip((nz(n, r, s) - t) * 3, 0, 1)[..., None] * .85; a = a * (1 - m) + hx(h) * m
        save(a * g + hx('#8b8578') * (1 - g), 'ckfloor.png')
    for f, h, j, s in (('ckgreen.png', '#6f8f6a', '#b3b5a6', 11), ('ckcream.png', '#dfd9c9', '#aaa698', 12)):
        if os.path.exists(G + f): continue
        n = 1024; g, c = grid(n, 8, 2.2); dd = np.random.default_rng(s).normal(0, 1, (8, 8, 3)); k = 1 + .035 * dd[..., 0][c[:, None], c[None, :]]; a = np.ones((n, n, 3)) * hx(h) * k[..., None]; a[..., 0] *= 1 + .012 * dd[..., 1][c[:, None], c[None, :]]; a *= 1 + .014 * nz(n, 22, s + 1)[..., None]; save(a * g + hx(j) * (1 + .05 * nz(n, 30, s + 2)[..., None]) * (1 - g), f)
    for f, h, s in (('ckpink.png', '#d98ba1', 21), ('ckbench.png', '#c46f86', 24)):
        if os.path.exists(G + f): continue
        n = 1024; fx = np.fft.fftfreq(n) * 2 * math.pi; w = np.random.default_rng(s).standard_normal((n, n)); th = lambda a, b: (lambda q: q / q.std())(np.real(np.fft.ifft2(np.fft.fft2(w) * np.exp(-.5 * (fx * a) ** 2)[:, None] * np.exp(-.5 * (fx * b) ** 2)[None, :])))
        a = np.ones((n, n, 3)) * hx(h) * (1 + .016 * th(.7, 14)[..., None] + .016 * th(14, .7)[..., None] + .010 * nz(n, 60, s + 1)[..., None]); m = np.clip((nz(n, 1.0, s + 2) - 2.5) * 2, 0, 1)[..., None] * .35; save(a * (1 - m) + 250 * m, f)      # (a linen print under the gloss, and his white flecks)
pics()
M.update(floor9=dict(tex=G + 'ckfloor.png', tile=(1.2, 1.2), rough=.20, dirt=.06), green=dict(tex=G + 'ckgreen.png', tile=(1.6, 1.6), rough=.14, dirt=.10), creamt=dict(tex=G + 'ckcream.png', tile=(1.6, 1.6), rough=.15, dirt=.12), pink=dict(tex=G + 'ckpink.png', tile=(.9, .9), rough=.26), bench=dict(tex=G + 'ckbench.png', tile=(.9, .9), rough=.30), seam=flat('#4a2f38', .6),
    wall9=scan('smoothplaster', '#e6dfcd', 2.4, .80, .7, True, dirt=.08), ceil9=scan('smoothplaster', '#d9d6cc', 3.0, .9, .6, True, dirt=.05), beam9=scan('smoothplaster', '#cfcbbf', 2.2, .85, .7, True, dirt=.08), pil=scan('smoothplaster', '#d8d2c0', 2.0, .75, .7, True, dirt=.12), cap9=flat('#e8e8e2', .55, dirt=.3), skirt9=flat('#4c5a4a', .30, dirt=.3), trim=flat('#e5e1d2', .22), blackst=flat('#26292c', .42, metal=.0), rub=flat('#141414', .8), bolt9=dict(col=(.55, .56, .57), rough=.35, metal=1.0),
    steel9=dict(col=(.60, .61, .62), rough=.30, metal=1.0), steeld=dict(col=(.46, .47, .48), rough=.38, metal=1.0), rackst=dict(col=(.44, .46, .47), rough=.42, metal=.9), glass9=dict(col=(.72, .80, .82), rough=.05, kind='glass'), alu9=dict(col=(.70, .71, .72), rough=.36, metal=1.0), slat=dict(col=(.52, .54, .55), rough=.45, metal=.9), dark9=flat('#17181a', .85),
    pvc9=flat('#dcd9cf', .45), batten=flat('#eeeeea', .38), tube9=dict(col=(1, .965, .90), unlit=True, glow=1.45, lamp=45.0), strip9=dict(col=(1, .965, .90), unlit=True, glow=1.45, lamp=260.0), tray9=flat('#5b3a28', .42), trayr=flat('#4c2f20', .42), chil=flat('#b3261a', .30), chilc=flat('#2f6b34', .35), soy=flat('#1d120c', .16), soyc=flat('#a3221b', .35), tiss=flat('#eceae4', .55), tisp=flat('#f6f5f1', .95), labl=flat('#e9dfc2', .5), bin9=flat('#5f6668', .5), binl=flat('#3c4244', .45), red9=flat('#a5281e', .35), fanw=flat('#dcdad2', .4), roof9=scan('clay_roof_tiles_03', '#8e5a48', 2.4, .85, .8), walk=scan('concrete_wall_006', '#a7a398', 3.0, .9, .6),
    outg=flat('#8d9478', .95), outt=flat('#77776f', .95), outb=flat('#d9d1bc', .9))
def hall():
    """the floor, the two end walls with their tiles, the ceiling with its beams, the pillars, the low walls and what the roof does outside"""
    o = lm(.9); up('floor9', X0, X1, Z0, Z1, 0); D = Z1 - Z0
    def endwall(turn, at, kitchen):
        n0 = len(S.C); hz = [(-.6, .95, 2.6, 2.55)] if kitchen else []      # (the hatch: z -2.6 to 0.6; the wall is drawn from its other end)
        rects('green', -7, 7, .10, 1.10, [(a, b, c, min(d, 1.10)) for a, b, c, d in hz]); box('skirt9', -7, 7, 0, .10, 0, .012, 'fu', b=.0); box('trim', -7, 7, 1.10, 1.145, 0, .012, 'fud', b=.004) if not kitchen else [box('trim', a, b, 1.10, 1.145, 0, .012, 'fud', b=.004) for a, b in ((-7, -.6), (2.6, 7))]
        if kitchen: rects('creamt', -7, 7, 1.145, 2.345, [(a, 1.145, c, 2.345) for a, b, c, d in hz]); [box('trim', a, b, 2.345, 2.375, 0, .010, 'fud', b=.003) for a, b in ((-7, -.6), (2.6, 7))]; rects('wall9', -7, 7, 2.375, H9, [(a, 2.375, c, d) for a, b, c, d in hz])
        else: rects('wall9', -7, 7, 1.145, H9, [])
        S.moved(n0, turn=(0, turn, 0), at=at)
    endwall(90, (X0, 0, 0), True); endwall(-90, (X1, 0, 0), False)
    # the ceiling: a slab with his five beams across it, a fillet where they meet
    S.lm = .55; bx = (-6, -3, 0, 3, 6); xs = [X0] + [v for b in bx for v in (b - .13, b + .13)] + [X1]; [down('ceil9', a, b, Z0, Z1, H9) for a, b in zip(xs[::2], xs[1::2])]; [box('beam9', b - .13, b + .13, H9 - .24, H9 + .03, Z0, Z1, 'dlr', b=.012) for b in bx]
    for s in (-1, 1):
        zi = s * 7.0; f = 'b' if s > 0 else 'f'; of = 'f' if s > 0 else 'b'; S.lm = .9; za, zb = sorted((zi, s * 7.25))
        box('pil', X0, X1, 0, 1.05, za, zb, f + of); box('skirt9', X0, X1, 0, .10, *sorted((zi - s * .012, zi)), f + 'u'); box('cap9', X0, X1, 1.05, 1.11, *sorted((s * 6.955, s * 7.295)), 'fbud', b=.010); S.lm = .6; box('beam9', X0, X1, H9 - .5, H9, *sorted((s * 6.925, s * 7.325)), 'fbd', b=.014); S.lm = .9
        for i in range(7):
            x = X0 + 3 * i; a, b = max(X0, x - .18), min(X1, x + .18); z = sorted((s * 6.945, s * 7.305)); box('pil', a, b, 1.11, H9 - .5, *z, 'fb' + ('' if a == X0 else 'l') + ('' if b == X1 else 'r'), b=.016); box('pil', a, b, 0, 1.05, *sorted((s * 6.945, zi)), f + ('' if a == X0 else 'l') + ('' if b == X1 else 'r'), b=.016)
            box('skirt9', a, b, 0, .10, *sorted((s * 6.933, s * 6.945)), f + 'u')
        # outside: the roof over the walk, its boarded underside, the fascia, a gutter with its pipes, the walk
        S.lm = .25; zo = s * 9.5; q('ceil9', *(((X0, H9 - .02, s * 7.3), (X1, H9 - .02, s * 7.3), (X1, H9 - .20, zo), (X0, H9 - .20, zo)) if s > 0 else ((X1, H9 - .02, s * 7.3), (X0, H9 - .02, s * 7.3), (X0, H9 - .20, zo), (X1, H9 - .20, zo)))); box('cap9', X0 - .3, X1 + .3, H9 - .30, H9 + .10, *sorted((zo, zo + s * .03)), 'fbud', b=.004)
        S.tube('pvc9', [(X0 - .2, H9 - .16, zo + s * .10), (X1 + .2, H9 - .16, zo + s * .10)], .065, 8); [S.tube('pvc9', [(x, H9 - .18, zo + s * .10), (x, H9 - .42, zo + s * .06), (x, H9 - .62, s * 7.42), (x, 0, s * 7.42)], .045, 8) for x in (-6.0, 6.0)]
        up('walk', X0 - .5, X1 + .5, *sorted((s * 7.25, zo + s * .3)), -.02)
    S.lm = o
def tables():
    """his four rows: tops in four lengths with a seam between, laminate with its edge rolled over, black square steel under them, the benches hung from the same feet"""
    o = lm(1.35); L = (TX1 - TX0) / 4; cx = (TX0 + TX1) / 2; legs = (TX0 + .35, cx, TX1 - .35)
    for z in ROWS:
        for i in range(4): a, b = TX0 + i * L + (.002 if i else 0), TX0 + (i + 1) * L - (.002 if i < 3 else 0); box('pink', a, b, TTOP - .04, TTOP, z - TW / 2, z + TW / 2, 'fbudlr', b=.009); [box('bench', a, b, SEAT - .02, SEAT + .02, z + s * BEN - BW / 2, z + s * BEN + BW / 2, 'fbudlr', b=.009) for s in (-1, 1)]
        for i in range(1, 4): x = TX0 + i * L; box('seam', x - .003, x + .003, TTOP - .038, TTOP - .003, z - TW / 2 + .004, z + TW / 2 - .004, 'fbu')
        S.lm = .8
        for s in (-1, 1): box('blackst', TX0 + .12, TX1 - .12, TTOP - .085, TTOP - .04, z + s * .30 - .015, z + s * .30 + .015, 'fbd', b=.002)      # the rail under each long edge
        for x in legs:
            box('blackst', x - .018, x + .018, TTOP - .08, TTOP - .04, z - .36, z + .36, 'dlrfb', b=.002); box('blackst', x - .025, x + .025, .095, .145, z - .78, z + .78, 'fbudlr', b=.003)
            for s in (-1, 1):
                box('blackst', x - .025, x + .025, .145, TTOP - .04, z + s * .25 - .025, z + s * .25 + .025, 'fblr', b=.003); box('blackst', x - .025, x + .025, .145, SEAT - .05, z + s * BEN - .025, z + s * BEN + .025, 'fblr', b=.003); box('blackst', x - .05, x + .05, SEAT - .05, SEAT - .02, z + s * BEN - .13, z + s * BEN + .13, 'fbdlr', b=.002)
                S.lathe('rub', (x, 0, z + s * .70), 'y', [(.030, 0), (.030, .018), (.022, .024), (.010, .026)], 12); S.cyl('bolt9', (x, .022, z + s * .70), (x, .10, z + s * .70), .008, 7, caps=False); S.poly('blackst', [(0, 0), (.11, 0), (0, .11)], (x - .003, .145, z + s * (.25 + .025)), (0, 0, s), (0, 1, 0), .006, back=True) if 0 else None
                # a gusset from the post to the foot, where it is always welded
                p = [(x + .003, .145, z + s * .275), (x + .003, .145, z + s * .375), (x + .003, .245, z + s * .275)]; r = [(x - .003, a, b) for _, a, b in p]; S.chart('blackst', p + r, [(0, 1, 2) if s < 0 else (2, 1, 0), (5, 4, 3) if s < 0 else (3, 4, 5)], [(0, 0), (.1, 0), (0, .1)] * 2, [(1, 0, 0)] * 3 + [(-1, 0, 0)] * 3)
        S.lm = 1.6; y = TTOP; c = cx      # the sauces and the tissues, where his stood
        S.lathe('chil', (c - .10, y, z), 'y', [(.028, 0), (.031, .004), (.031, .105), (.028, .122), (.018, .134), (.014, .138)], 16); S.lathe('labl', (c - .10, y + .030, z), 'y', [(.0314, 0), (.0314, .055)], 16); S.lathe('chilc', (c - .10, y + .136, z), 'y', [(.016, 0), (.016, .014), (.006, .022), (.004, .040), (.0, .041)], 12)
        S.lathe('soy', (c + .02, y, z + .05), 'y', [(.026, 0), (.029, .004), (.029, .110), (.022, .138), (.012, .158), (.011, .176)], 16); S.lathe('labl', (c + .02, y + .030, z + .05), 'y', [(.0294, 0), (.0294, .060)], 16); S.lathe('soyc', (c + .02, y + .172, z + .05), 'y', [(.013, 0), (.013, .016), (.011, .019), (.0, .019)], 12)
        box('tiss', c + .08, c + .24, y, y + .085, z - .11, z - .01, 'fbudlr', b=.004); box('dark9', c + .115, c + .205, y + .0853, y + .0856, z - .068, z - .052, 'u'); n = 6; P9, F9 = [], []
        for i in range(n + 1): t = i / n; P9 += [(c + .120 + .080 * t, y + .085, z - .060 + .010 * math.sin(t * 9)), (c + .128 + .066 * t, y + .125 + .012 * math.sin(t * 5 + z), z - .060 + .030 * math.sin(t * 7 + z))]
        for i in range(n): F9 += [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1)]
        uv = [(k // 2 * .02, k % 2 * .04) for k in range(len(P9))]; S.chart('tisp', P9, F9, uv, [(0, .3, .95)] * len(P9)); S.chart('tisp', P9, [f[::-1] for f in F9], uv, [(0, .3, -.95)] * len(P9)); S.lm = 1.35
    S.lm = o
def servery():
    """his counter: brushed steel in twelve bays, a foot kicked back in shadow, the rail the trays slide along, the pane over the food on its posts; behind it the hatch with its shutter down, the sink, the shelf"""
    o = lm(1.0); xf, xb = CNX + CND / 2, CNX - CND / 2; n = 12; w = 2 * CNZ / n; box('dark9', xb + .06, xf - .07, 0, .10, -CNZ + .03, CNZ - .03, 'lrfb'); box('steel9', xb, xf - .004, .10, CNH, -CNZ, CNZ, 'lfbd', b=.003); q('dark9', (xf - .006, .10, CNZ), (xf - .006, .10, -CNZ), (xf - .006, CNH, -CNZ), (xf - .006, CNH, CNZ))
    for i in range(n):
        a, b = -CNZ + i * w + .003, -CNZ + (i + 1) * w - .003; box('steel9', xf - .006, xf, .105, CNH - .03, a, b, 'rfbud', b=.0025)
        if i % 2 == 0: S.cyl('steeld', (xf + .018, .62, b - .06), (xf + .018, .74, b - .06), .006, 8); [S.cyl('steeld', (xf, y, b - .06), (xf + .018, y, b - .06), .004, 6, caps=False) for y in (.63, .73)]
    box('steel9', xb - .05, xf + .05, CNH, CNH + .04, -CNZ - .05, CNZ + .05, 'fbudlr', b=.006); [S.tube('steel9', [(xf + .07 + k * .075, .845, -CNZ), (xf + .07 + k * .075, .845, CNZ)], .0125, 9) for k in range(4)]
    for i in range(9): z = -CNZ + .1 + i * (2 * CNZ - .2) / 8; box('steel9', xf, xf + .315, .815, .833, z - .015, z + .015, 'udfbr', b=.002); bar('steel9', (xf + .28, .818, z), (xf + .002, .60, z), .024, .010)
    gx = CNX + .3; S.lm = .8; [(S.cyl('steel9', (gx, CNH + .04, z), (gx, 1.80, z), .014, 10), S.lathe('steel9', (gx, CNH + .04, z), 'y', [(.038, 0), (.038, .006), (.016, .010)], 14)) for z in (-4.15, -2.1, 0, 2.1, 4.15)]; box('steel9', gx - .016, gx + .016, 1.795, 1.818, -4.17, 4.17, 'fbudlr', b=.003)
    for a, b in ((-4.13, -2.12), (-2.08, -.02), (.02, 2.08), (2.12, 4.13)): box('glass9', gx - .003, gx + .003, 1.315, 1.765, a, b, 'lr'); [box('steeld', gx - .014, gx + .014, y, y + .03, z - .0, z + .03, 'fbudlr', b=.002) for y in (1.36, 1.68) for z in (a - .012, b - .018)]
    # the hatch: a lined opening with its roller shutter down on a steel sill
    S.lm = 1.0; x = X0; za, zb, ya, yb = -2.6, .6, .95, 2.55; d = .10
    for z, k in ((za, 1), (zb, -1)): p = [(x, ya, z), (x - d, ya, z), (x - d, yb, z), (x, yb, z)]; q('steeld', *(p if k > 0 else p[::-1]))
    down('steeld', x - d, x, za, zb, yb); box('steel9', x - d, x + .12, ya - .03, ya, za - .04, zb + .04, 'urdfb', b=.004); [box('steeld', x, x + .035, *e, 'rudfb', b=.004) for e in ((ya, yb + .05, za - .05, za), (ya, yb + .05, zb, zb + .05), (yb, yb + .05, za, zb))]; ns = 20; h = (yb - .18 - ya) / ns
    for i in range(ns): y = ya + i * h; q('slat', (x - .050, y, zb), (x - .050, y, za), (x - .036, y + h * .30, za), (x - .036, y + h * .30, zb)); q('slat', (x - .036, y + h * .30, zb), (x - .036, y + h * .30, za), (x - .036, y + h * .85, za), (x - .036, y + h * .85, zb)); q('slat', (x - .036, y + h * .85, zb), (x - .036, y + h * .85, za), (x - .050, y + h, za), (x - .050, y + h, zb))
    box('steeld', x - .09, x + .005, yb - .18, yb, za, zb, 'rd', b=.006); box('steeld', x - .046, x - .024, ya, ya + .05, za, zb, 'ru', b=.003)
    # the sink on its legs, its tap, a splash of steel behind; the shelf over it on brackets
    z0, z1 = -3.85, -2.75; box('steel9', x + .02, x + .66, .86, .90, z0, z1, 'fbudlr', b=.005); box('steel9', x + .012, x + .03, .90, 1.10, z0, z1, 'rfbu', b=.003); box('steeld', x + .12, x + .56, .8995, .9005, z0 + .16, z1 - .28, 'u'); box('dark9', x + .15, x + .53, .9006, .9010, z0 + .19, z1 - .31, 'u') if 0 else None
    a, b, c, e = x + .13, x + .55, z0 + .17, z1 - .29; q('steeld', (a, .902, c), (a, .902, e), (a + .03, .70, e - .03), (a + .03, .70, c + .03)) if 0 else None; box('steeld', x + .10, x + .58, .66, .86, z0 + .14, z1 - .26, 'fbdlr', b=.01)
    [S.cyl('steel9', (px, 0, pz), (px, .86, pz), .019, 9, caps=False) for px in (x + .06, x + .62) for pz in (z0 + .04, z1 - .04)]; [S.tube('steel9', [(x + .06, .16, pz), (x + .62, .16, pz)], .012, 7) for pz in (z0 + .04, z1 - .04)]; S.tube('steel9', [(x + .62, .16, z0 + .04), (x + .62, .16, z1 - .04)], .012, 7)
    S.bend('steel9', [(x + .07, .90, -3.2), (x + .07, 1.16, -3.2), (x + .10, 1.22, -3.2), (x + .22, 1.22, -3.2), (x + .25, 1.19, -3.2), (x + .25, 1.13, -3.2)], .011, 9); S.lathe('steel9', (x + .07, .90, -3.2), 'y', [(.026, 0), (.026, .012), (.013, .020)], 12); [S.cyl('steel9', (x + .07, .93, -3.2 + s * .03), (x + .07, .93, -3.2 + s * .085), .007, 7) for s in (-1, 1)]
    box('steel9', x + .02, x + .54, 2.40, 2.42, -4.62, -2.58, 'fbudlr', b=.003); box('steel9', x + .53, x + .54, 2.42, 2.445, -4.62, -2.58, 'rul', b=.002); [(bar('steeld', (x + .48, 2.398, z), (x + .01, 2.11, z), .024, .012), box('steeld', x, x + .012, 2.07, 2.40, z - .018, z + .018, 'rfb')) for z in (-4.45, -3.6, -2.75)]
    # a trolley at the counter's end with the clean trays on it, the steel boiler by the far wall, the bin with its swinging lid
    tx, tz = -6.62, -4.62; box('steel9', tx - .30, tx + .30, CNH - .02, CNH, tz - .22, tz + .22, 'fbudlr', b=.004); box('steel9', tx - .28, tx + .28, .30, .315, tz - .20, tz + .20, 'fbudlr', b=.003); [(S.cyl('steel9', (tx + a, .09, tz + b), (tx + a, CNH - .02, tz + b), .013, 8, caps=False), S.lathe('rub', (tx + a, .0, tz + b - .012), 'y', [(.0, 0), (.024, .004), (.032, .045), (.024, .086), (.0, .09)], 10)) for a in (-.27, .27) for b in (-.19, .19)]; [tray(tx, CNH + .002 + k * .0175, tz, 90 + R9.uniform(-2, 2)) for k in range(19)]
    bx, bz = -8.40, 6.0; box('steel9', bx - .225, bx + .225, .10, 1.50, bz - .225, bz + .225, 'fbudlr', b=.010); box('dark9', bx - .20, bx + .20, 0, .10, bz - .20, bz + .20, 'fblr'); xr = bx + .225; box('steeld', xr, xr + .17, .88, .90, bz - .17, bz + .17, 'fbudr', b=.003); [(S.cyl('steel9', (xr, 1.06, bz + s * .09), (xr + .07, 1.06, bz + s * .09), .010, 8), S.cyl('steel9', (xr + .062, 1.06, bz + s * .09), (xr + .062, 1.00, bz + s * .09), .009, 8), box('red9' if s < 0 else 'rub', xr + .045, xr + .078, 1.07, 1.085, bz + s * .09 - .009, bz + s * .09 + .009, 'fbudlr', b=.003)) for s in (-1, 1)]; box('dark9', xr, xr + .003, 1.20, 1.34, bz - .12, bz + .12, 'r'); [box('dark9', xr, xr + .002, .22 + k * .03, .232 + k * .03, bz - .14, bz + .14, 'r') for k in range(7)]
    bx, bz = 8.42, 6.2; box('bin9', bx - .24, bx + .24, .02, .62, bz - .24, bz + .24, 'fblr', b=.03); box('binl', bx - .25, bx + .25, .62, .68, bz - .25, bz + .25, 'fbudlr', b=.012); box('binl', bx - .19, bx + .19, .68, .80, bz - .19, bz + .19, 'fbudlr', b=.045); S.lm = o
def tray(x, y, z, turn):
    """a brown tray, its floor a little sunk, its rim turned up all round"""
    n0 = len(S.C); a, b, h = .21, .15, .016; i = .014; box('tray9', -a + i, a - i, 0, .004, -b + i, b - i, 'ud')
    for p, r in (((-a + i, .004, b - i), (a - i, .004, b - i)), ((a - i, .004, -b + i), (-a + i, .004, -b + i)), ((a - i, .004, b - i), (a - i, .004, -b + i)), ((-a + i, .004, -b + i), (-a + i, .004, b - i))):
        k = lambda v: (v[0] * a / (a - i), h, v[2] * b / (b - i)); q('trayr', p, r, k(r), k(p)); q('tray9', r, p, k(p), k(r))
    S.moved(n0, turn=(0, turn, 0), at=(x, y, z))
def racks():
    """the two racks where the trays come back: square steel, five open shelves with a lip, his own trays as they lay; over each the frame of its sign"""
    o = lm(1.1); W, D = .6, 1.6; RX = 8.4
    for z in (4.0, -2.2):
        for sx in (-1, 1):
            for sz in (-1, 1): px, pz = RX + sx * (W / 2 - .02), z + sz * (D / 2 - .02); box('rackst', px - .018, px + .018, .015, 1.79, pz - .018, pz + .018, 'fblru', b=.003); S.lathe('rub', (px, 0, pz), 'y', [(.024, 0), (.024, .014), (.016, .017)], 10)
        for li, y in enumerate((.22, .60, .98, 1.36, 1.74)):
            box('steel9', RX - W / 2, RX + W / 2, y - .012, y + .0125, z - D / 2, z + D / 2, 'fbudlr', b=.003); box('rackst', RX - W / 2 - .002, RX - W / 2 + .010, y - .016, y + .045, z - D / 2 + .038, z + D / 2 - .038, 'lrud', b=.002); box('rackst', RX + W / 2 - .010, RX + W / 2 + .002, y - .016, y + .045, z - D / 2 + .038, z + D / 2 - .038, 'lrud', b=.002)
            if li in (0, 4): continue
            for k in range(2 + li % 2):
                tz = z - D / 2 + .28 + k * .5 + (hash9(li * 3 + k, 17) - .5) * .06; st = 1 + math.floor(hash9(li + k * 5, 19) * 3)
                for t in range(st): tray(RX - .03, y + .0135 + t * .0175, tz, R9.uniform(-3, 3))
    # the frames of what hangs on the walls: his signs, his board, his menu, his clock: the pictures are his own and hang where they hung
    S.lm = .9; x = X1
    def framed(x, s, z, y, w, h, t=.022, d=.030, m='alu9'): [box(m, *sorted((x, x - s * d)), *e, ('l' if s > 0 else 'r') + 'fbud', b=.003) for e in ((y - h / 2 - t, y - h / 2, z - w / 2 - t, z + w / 2 + t), (y + h / 2, y + h / 2 + t, z - w / 2 - t, z + w / 2 + t), (y - h / 2, y + h / 2, z - w / 2 - t, z - w / 2), (y - h / 2, y + h / 2, z + w / 2, z + w / 2 + t))]
    framed(X1, 1, 4.0, 2.1, 1.4, .35); framed(X1, 1, -2.2, 2.1, 1.4, .35); framed(X1, 1, .6, 1.6, 1.4, .95); framed(X0, -1, 2.4, 2.2, 2.0, 1.2, .03, .034); framed(X0, -1, 2.4, 1.35, 1.6, .4)
    S.lathe('blackst', (X1, 3.0, -2.2), 'x', [(.190, 0), (.190, -.030), (.182, -.038), (.172, -.038), (.170, -.022)], 32); S.lm = o
def above():
    """the battens with one tube each where his twelve hung, the conduit to them, the fans on the pillars with their cages (the blades are his own and turn)"""
    o = lm(.6)
    for z in (-4.2, 0, 4.2):
        for x in (-6.5, -2.2, 2.2, 6.5):
            y = H9; box('batten', x - .62, x + .62, y - .055, y, z - .032, z + .032, 'fbdlr', b=.006); S.cyl('tube9', (x - .585, y - .088, z), (x + .585, y - .088, z), .0145, 10, caps=False); [box('batten', x + s * .603 - .018, x + s * .603 + .018, y - .108, y - .05, z - .020, z + .020, 'fbdlr', b=.004) for s in (-1, 1)]
        ze = z + .32 if z else .32; zz = z + .10; S.lm = .4; [S.tube('pvc9', [(a, H9 - .012, zz), (b, H9 - .012, zz)], .010, 7) for a, b in zip([X0] + [v + .13 for v in (-6, -3, 0, 3, 6)], [v - .13 for v in (-6, -3, 0, 3, 6)] + [X1])]
        for b in (-6, -3, 0, 3, 6): S.tube('pvc9', [(b - .14, H9 - .012, zz), (b - .145, H9 - .252, zz), (b + .145, H9 - .252, zz), (b + .14, H9 - .012, zz)], .010, 7)
        S.lm = .6
    for s in (-1, 1):
        for x in (-6, 0, 6):
            z = s * 6.945; zi = s * (7.0 - .25); f = -s; y = 2.55; box('fanw', x - .05, x + .05, y - .07, y + .07, *sorted((z, z + f * .02)), 'fbudlr', b=.004); S.tube('fanw', [(x, y, z + f * .02), (x, y, zi + f * .06)], .018, 9); S.lathe('fanw', (x, y, zi + f * .04), 'z', [(.0, 0), (.060, .004 * f), (.068, .03 * f), (.068, .10 * f), (.050, .125 * f), (.0, .128 * f)][::(1 if f > 0 else 1)], 16)
            c = zi + f * .19
            for r, dz in ((.255, 0), (.235, .045), (.235, -.045), (.15, .062), (.15, -.055), (.06, .066)): S.bend('steeld', [(x + r * math.cos(t), y + r * math.sin(t), c + f * dz) for t in np.linspace(0, 2 * math.pi, 21)[:-1]], .0032 if r < .25 else .006, 5, closed=True, k=1)
            for k in range(18): t = k * math.pi / 9; u, v = math.cos(t), math.sin(t); S.tube('steeld', [(x + .05 * u, y + .05 * v, c + f * .067), (x + .16 * u, y + .16 * v, c + f * .061), (x + .237 * u, y + .237 * v, c + f * .044), (x + .255 * u, y + .255 * v, c), (x + .237 * u, y + .237 * v, c - f * .044), (x + .07 * u, y + .07 * v, c - f * .060)], .0017, 4)
    # his line for the queue: posts on round feet, two rails
    S.lm = 1.0; RXQ = CNX + 1.35; [(S.cyl('steel9', (RXQ, 0, z), (RXQ, .965, z), .021, 12), S.lathe('steel9', (RXQ, 0, z), 'y', [(.085, 0), (.085, .008), (.030, .014), (.022, .030)], 18), S.lathe('steel9', (RXQ, .962, z), 'y', [(.021, 0), (.020, .010), (.0, .018)], 12)) for z in (-4, -2, 0, 2, 4)]; [S.tube('steel9', [(RXQ, y, -4.0), (RXQ, y, 4.0)], .015, 10) for y in (.95, .55)]; S.lm = o
S.evened = .12
def build(): S.page = 0; hall(); S.page = 1; tables(); servery(); racks(); S.page = 0; above()
def outside():
    """what throws light in and keeps it out: the ground, the roof, the block across on one side, trees"""
    S.page = 9; o = lm(.08)
    for s in (-1, 1): z = sorted((s * 9.8, s * 46)); up('outg' if s < 0 else 'outt', -40, 40, *z, -.12)
    box('outb', -26, 4, 0, 12.5, -30, -22, 'f'); box('outb', -40, -12.5, 0, 3.0, -8, 8, 'r'); box('outb', 12.5, 40, 0, 3.0, -8, 8, 'l'); box('roof9', X0 - .6, X1 + .6, H9 + .11, H9 + .30, -9.6, 9.6, 'fbudlr'); box('outb', X0 - .18, X0 - .11, 0, H9, Z0, Z1, 'l'); box('outb', X1 + .02, X1 + .18, 0, H9, Z0, Z1, 'r')
    for z in (-4.2, 0, 4.2):      # (a tube under its white batten throws its light down, on the tables and the floor, as his own hall is lit: what it throws, drawn for the light only)
        for x in (-6.5, -2.2, 2.2, 6.5): box('strip9', x - .585, x + .585, H9 - .1045, H9 - .1040, z - .045, z + .045, 'd', b=0)
    S.lm = o
FILL = ((.36, .37, .36), 1.8); PAGES = 2; SUN = (14, 20, 8); COL = (1, .94, .84); POW = 3.4; SKYK = .5; TOP = 3.2; OUT, KEY = 'cook', 'ph_cook'; ENV = [(-.5, 1.45, 0)]; ENVX = -.4; SIZES = {'ckfloor.png': (1024, 1024), 'ckgreen.png': (1024, 1024), 'ckcream.png': (512, 512), 'ckpink.png': (512, 512), 'ckbench.png': (512, 512)}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz))
C = dict(play=at(-5, 1.62, 0, 1, 0, 0), a=at(-5, 1.62, 0, .913, .04, -.406), o46=at(-4.976, 1.62, 0, .985, -.02, -.173), c7=at(6.64, 1.6, -5.174, .909, .1, -.404), back=at(-2, 1.62, .2, -1, -.06, .05), serv=at(-5.4, 1.5, 3.6, -.75, -.25, -1), rack=at(6.2, 1.45, 2.6, 1, -.12, .55), tab=at(-3.9, 1.25, 3.0, .8, -.35, -1.0), up=at(-5, 1.62, 1.0, .7, .55, .3), sink=at(-6.9, 1.5, -2.2, -1, -.2, -.5))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import runpy; sys.modules.pop('set', None); import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
