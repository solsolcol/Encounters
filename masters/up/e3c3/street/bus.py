"""bus.py · A SINGAPORE SINGLE-DECKER (29 Dec 2026, Chad's R332: "The props you choose, if its a bus, must fit the singapore bus look."): the twelve-metre low-floor bus of our roads in the public livery's green with its black window band, its two doors on the kerb (left) side, the wheel on the right;
inside: moulded grey seats with their blue cloth and yellow grab rails, yellow stanchions, straps, red bell buttons, the light strips. Laid on the plan of the bus the film had (makeCityBus: its length, floor, every seat, both doors), so his seat, his passengers and the lens are where they were. Front to -x, kerb side +z.
   python bus.py look | bake | out"""
import sys, os, json, math; sys.path.insert(0, '/home/user/Encounters/tools/stage'); from kit import *; import kit
G = '/home/user/gm/'; F = G + 'fonts/'; TX = '/home/user/tx/'; pt = lambda col, rough=.5, t=5, **k: dict(tex=G + 'clean.png', tile=(t, t), col=col, rough=rough, **k)
M = dict(green=pt((.155, .47, .05), .28), black=dict(col=(.012, .013, .015), rough=.25), lining=pt((.47, .48, .48), .5), ceil=pt((.70, .71, .70), .6), floor=dict(tex=G + 'speck.png', tile=(1.2, 1.2), col=(.30, .32, .35), rough=.55), back=pt((.43, .425, .40), .52, t=3), grip=dict(col=(.018, .018, .019), rough=.55), seam=dict(col=(.10, .10, .095), rough=.8), clothr=dict(tex=G + 'cloth.png', tile=(.42, .42), col=(1.6, .20, .18), rough=.95), clothb=dict(tex=G + 'cloth.png', tile=(.42, .42), col=(.55, .75, 1.35), rough=.95), clothp=dict(tex=G + 'cloth.png', tile=(.42, .42), col=(1.0, .62, 1.1), rough=.95), strap=pt((.34, .345, .35), .5), cloth=dict(tex=G + 'cloth.png', tile=(.42, .42), col=(1, 1, 1), rough=.95), yellow=dict(col=(.88, .50, .01), rough=.35), steel=dict(col=(.55, .57, .59), rough=.3, metal=.6),
         joint=dict(col=(.02, .05, .01), rough=.9), rubber=dict(col=(.02, .02, .021), rough=.9), rim=dict(col=(.45, .46, .48), rough=.4, metal=.5), strip=dict(col=(1, .99, .96), unlit=True, glow=1.0, lamp=9.0), red=dict(col=(.55, .02, .02), rough=.35, glow=.35), lamp=dict(col=(.75, .80, .84), rough=.12), amber=dict(col=(.95, .42, .02), rough=.3, glow=.25), out=dict(col=(.05, .065, .075), rough=.05, kind='pane', alpha=.50), inn=dict(col=(.35, .42, .44), rough=.05, kind='pane', alpha=.07), signs=dict(tex=G + 'bussigns.png', uv='cell', unlit=True, glow=1.0), plates=dict(tex=G + 'bussigns.png', uv='cell', rough=.6), road=dict(col=(.12, .12, .125), rough=.95), wallx=dict(col=(.6, .6, .58), rough=.9))
S = Set(M, dens=40, cut=6.0); q, box = S.q, S.box; CEL = json.load(open(G + 'bussigns.json')) if os.path.exists(G + 'bussigns.json') else {}
X0, X1, W, Y0, W0, W1, HT = -6.0, 6.0, 1.275, .30, 1.24, 2.70, 3.08; AX, AR, AY = (-3.3, 2.65), .62, .50; DOORS = ((-5.72, -4.74), (-.58, .56)); ROWS = [-4.4 + .82 * i for i in range(11)]
def cell(m, n, a, b, c, d): u0, v0, u1, v1 = CEL[n]; q(m, a, b, c, d, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def side(s):
    """one flank: the green skirt with its arches, the black band, the glass, the rail over it"""
    z = s * W; P = lambda pts, m, dz=0.0: S.poly(m, pts if s > 0 else [(-u, v) for u, v in pts], (0, 0, z + s * dz), (s, 0, 0), (0, 1, 0)); arc = lambda c: [(c - AR, Y0)] + [(c + AR * math.cos(t), AY + AR * math.sin(t)) for t in np.linspace(math.pi, 0, 15)] + [(c + AR, Y0)]
    cuts = [X0] + [v for d in (DOORS if s > 0 else ()) for v in d] + [X1]
    for a, b in zip(cuts[::2], cuts[1::2]):
        L = [(a, Y0)] + [p for c in AX if a < c < b for p in arc(c)] + [(b, Y0), (b, W0 - .02), (a, W0 - .02)]; P(L, 'green'); xs = (a, b)
        q('green', *([(a, W1 + .06, z), (b, W1 + .06, z), (b, HT - .16, z - s * .03), (a, HT - .16, z - s * .03)] if s > 0 else [(b, W1 + .06, z), (a, W1 + .06, z), (a, HT - .16, z - s * .03), (b, HT - .16, z - s * .03)]))
    for d0, d1 in (DOORS if s > 0 else ()): q('green', (d0, W1 + .06, z), (d1, W1 + .06, z), (d1, HT - .16, z - .03), (d0, HT - .16, z - .03))
    box('black', X0 + .1, X1 - .05, W1, W1 + .06, z - .02, z + s * .004, 'fb'); xb = -5.3
    while xb < 5.0:
        w = min(1.32, 5.25 - xb); a, b = xb, xb + w; xb += w
        if s > 0 and any(a < d1 - .05 and b > d0 + .05 for d0, d1 in DOORS): continue
        g0, g1 = (a + .035, b - .035); out = [(g0, W0, z), (g1, W0, z), (g1, W1, z), (g0, W1, z)]; q('out', *(out if s > 0 else [out[1], out[0], out[3], out[2]])); inn = [(x, y, z - s * .012) for x, y, _ in out]; q('inn', *([inn[1], inn[0], inn[3], inn[2]] if s > 0 else inn))
        for x in (a, b): box('black', x - .035, x + .035, W0 - .02, W1 + .02, z - s * .05, z + s * .006, 'fblr')
        box('black', a, b, W0 - .02, W0 + .012, z - s * .05, z + s * .006, 'fbu'); box('black', a, b, W1 - .012, W1 + .01, z - s * .05, z + s * .006, 'fbd')
        if int((a + 6) / 1.32) % 2: box('black', a + .035, b - .035, 2.33, 2.36, z - s * .02, z + s * .008, 'fbud')                       # the hopper windows' lower edge
        # inside: the panel under the glass, the light post beside it
        box('lining', a, b, .74, W0 - .02, z - s * .07, z - s * .02, 'b' if s > 0 else 'f'); box('lining', b - .06, b + .06, W0 - .02, W1, z - s * .085, z - s * .05, ('b' if s > 0 else 'f') + 'lr')
    for d0, d1 in (DOORS if s > 0 else ()):
        c = (d0 + d1) / 2; y0, y1 = Y0 + .06, W1 + .06
        for a, b in ((d0, c), (c, d1)):
            for x0, x1 in ((a, a + .045), (b - .045, b)): box('black', x0, x1, y0, y1, z - .05, z + .004, 'fblr')
            box('black', a, b, y0, y0 + .10, z - .05, z + .004, 'fbu'); box('black', a, b, y1 - .07, y1, z - .05, z + .004, 'fbd'); q('out', (a + .045, y0 + .10, z - .02), (b - .045, y0 + .10, z - .02), (b - .045, y1 - .07, z - .02), (a + .045, y1 - .07, z - .02)); q('inn', (b - .045, y0 + .10, z - .03), (a + .045, y0 + .10, z - .03), (a + .045, y1 - .07, z - .03), (b - .045, y1 - .07, z - .03))
            S.cyl('yellow', ((a + b) / 2 + (.1 if a < c - .01 else -.1), .95, z - .08), ((a + b) / 2 + (.1 if a < c - .01 else -.1), 1.75, z - .08), .016, 8)
        box('steel', d0 - .02, d1 + .02, Y0 - .01, Y0 + .05, z - .15, z + .03, 'fud')
def shell():
    side(1); side(-1); N = 9; prof = [(W - .03, HT - .16), (W - .10, HT - .05), (W - .28, HT + .02), (0, HT + .05), (-W + .28, HT + .02), (-W + .10, HT - .05), (-W + .03, HT - .16)]
    for (z0, y0), (z1, y1) in zip(prof, prof[1:]): q('green' if abs(z0) > W - .2 and abs(z1) > W - .2 else 'ceil', (X0 + .16, y0, z0), (X1 - .06, y0, z0), (X1 - .06, y1, z1), (X0 + .16, y1, z1))
    box('ceil', -.4, 4.0, HT + .03, HT + .27, -.95, .95, 'fbulr', b=.06); [box('black', .2 + i * .9, .8 + i * .9, HT + .272, HT + .276, -.5, .5, 'u') for i in range(4)]
    for s in (-1, 1):                                                                             # rounded corners fore and aft: turned, so their shine runs round them
        for (xc, r, back) in ((X0 + .22, .22, 0), (X1 - .10, .10, 1)):
            t = math.atan2(0, 1); e = (A([(1. if back else -1.), 0, 0]), A([0, 0, 1.]) * s, A([0, 1., 0])); arc = (0, math.pi / 2); H = [('green', Y0, 1.08), ('green' if back else 'black', 1.08, 2.76), ('green', 2.76, HT - .16)]
            if np.dot(np.cross(e[0], e[1]), e[2]) < 0: e = (e[1], e[0], e[2])
            for m, y0, y1 in H: S.lathe(m, (xc, 0, (W - r) * s), e, [(r, y0), (r, y1)], 7, arc)
    # what a bus's side carries: its panels' joints, the skirt's flaps, small lamps and reflectors, vents
    for s in (-1, 1):
        z = s * W; jn = lambda x0, x1, y0, y1: box('joint', x0, x1, y0, y1, z - s * .004, z + s * .0016, 'f' if s > 0 else 'b'); X = [-4.55, -2.50, -1.35, 1.00, 1.80, 3.42, 4.45, 5.30]
        for x in X:
            if not (s > 0 and any(d0 - .05 < x < d1 + .05 for d0, d1 in DOORS)): jn(x - .004, x + .004, Y0 + .02, W0 - .04)
        for a, b in zip([-4.55, -1.35 if s < 0 else -2.55, 1.00, 3.42], [-4.05, .95 if s < 0 else -.68, 1.90, 5.85]): jn(a, b, .74, .748)
        for x in (-4.0, -1.0 if s < 0 else -2.0, 1.5, 4.2, 5.4): box('amber', x - .05, x + .05, .62, .66, z - s * .01, z + s * .012, 'fudlr' if s > 0 else 'budlr', b=.004)
        for x in (-4.3, 1.75, 5.0): box('red' if x > 4 else 'lamp', x - .035, x + .035, .50, .53, z - s * .01, z + s * .010, 'fudlr' if s > 0 else 'budlr', b=.003)
        for k in range(6): box('black', 3.75, 4.35, .80 + k * .05, .825 + k * .05, z - s * .01, z + s * .006, 'fud' if s > 0 else 'bud')
        jn(X0 + .22, X1 - .1, HT - .175, HT - .168)
    cell('signs', 'dest', (-4.62, 2.38, W + .014), (-3.62, 2.38, W + .014), (-3.62, 2.56, W + .014), (-4.62, 2.56, W + .014))
    w = W - .22; f = lambda m, y0, y1, dx=0.0, z0=-w, z1=w: q(m, (X0 - dx, y0, z0), (X0 - dx, y0, z1), (X0 - dx, y1, z1), (X0 - dx, y1, z0))
    f('green', Y0, 1.08); f('black', 1.08, 1.16); f('out', 1.16, 2.50); q('inn', (X0 + .02, 1.16, w), (X0 + .02, 1.16, -w), (X0 + .02, 2.50, -w), (X0 + .02, 2.50, w)); f('black', 2.50, 2.92); f('green', 2.92, HT - .16); q('green', (X0, HT - .16, -W + .03), (X0, HT - .16, W - .03), (X0 + .16, HT + .02, W - .28), (X0 + .16, HT + .02, -W + .28))
    cell('signs', 'dest', (X0 - .012, 2.56, -.95), (X0 - .012, 2.56, .95), (X0 - .012, 2.86, .95), (X0 - .012, 2.86, -.95)); cell('plates', 'plate', (X0 - .05, .40, -.26), (X0 - .05, .40, .26), (X0 - .05, .53, .26), (X0 - .05, .53, -.26)); box('black', X0 - .045, X0 + .02, Y0 - .04, .58, -W + .1, W - .1, 'ludfb', b=.02)
    for s in (-1, 1):
        S.lathe('lamp', (X0 - .004, .82, s * .92), (A([0, 0, 1.]), A([0, 1., 0]), A([-1., 0, 0])), [(.13, 0), (.13, .02), (0, .045)], 18); S.lathe('lamp', (X0 - .004, .82, s * .62), (A([0, 0, 1.]), A([0, 1., 0]), A([-1., 0, 0])), [(.10, 0), (.10, .02), (0, .04)], 18); box('amber', X0 - .03, X0, .96, 1.02, s * .92 - .12, s * .92 + .12, 'lfbud')
        S.bend('black', [(-5.75, 2.88, s * 1.22), (-6.2, 2.96, s * 1.30), (-6.48, 2.72, s * 1.36), (-6.48, 2.40, s * 1.36)], .024, 8); box('black', -6.56, -6.44, 2.02, 2.42, s * 1.36 - .11, s * 1.36 + .11, 'fbudlr', b=.03)
    for z in (-.5, .5): S.tube('black', [(X0 - .03, 1.15, z), (X0 - .035, 1.85, z + .32)], .012, 6)
    b = lambda m, y0, y1, z0=-W + .10, z1=W - .10, dx=0.0: q(m, (X1 + dx, y0, z1), (X1 + dx, y0, z0), (X1 + dx, y1, z0), (X1 + dx, y1, z1))
    b('green', Y0, 2.0); b('out', 2.0, 2.62, -.85, .85); [b('green', 2.0, 2.62, a, c) for a, c in ((-W + .10, -.85), (.85, W - .10))]; b('green', 2.62, HT - .16); q('green', (X1, HT - .16, W - .03), (X1, HT - .16, -W + .03), (X1 - .06, HT + .02, -W + .28), (X1 - .06, HT + .02, W - .28)); cell('plates', 'rear', (X1 + .006, 1.10, .85), (X1 + .006, 1.10, -.85), (X1 + .006, 1.92, -.85), (X1 + .006, 1.92, .85)); cell('signs', 'route', (X1 + .008, 2.10, .34), (X1 + .008, 2.10, -.34), (X1 + .008, 2.40, -.34), (X1 + .008, 2.40, .34))
    for i in range(7): box('black', X1, X1 + .012, .58 + i * .065, .615 + i * .065, -.8, .8, 'rud')
    cell('plates', 'plate', (X1 + .06, .38, .26), (X1 + .06, .38, -.26), (X1 + .06, .51, -.26), (X1 + .06, .51, .26)); box('black', X1 - .02, X1 + .055, Y0 - .04, .56, -W + .06, W - .06, 'rudfb', b=.02)
    for s in (-1, 1): [S.lathe(m, (X1 + .002, y, s * 1.02), (A([0, 0, 1.]), A([0, -1., 0]), A([1., 0, 0])), [(.075, 0), (.075, .015), (0, .03)], 16) for m, y in (('red', .78), ('amber', .97), ('red', 1.16))]
    q('black', (X0 + .1, Y0, W - .1), (X0 + .1, Y0, -W + .1), (X1 - .1, Y0, -W + .1), (X1 - .1, Y0, W - .1))
    for c in AX:
        for s in (-1, 1):
            e = (A([1., 0, 0]), A([0, 1., 0]) * s, A([0, 0, 1.]) * s); S.lathe('rubber', (c, AY, s * (W - .30)), e, [(.485, .0), (.485, .22), (.44, .27), (.30, .26)], 26); S.lathe('rim', (c, AY, s * (W - .30)), e, [(.30, .26), (.27, .24), (.24, .10), (.10, .15), (.09, .20), (0, .20)], 26)      # (1 Jan 2027: both were turned inside out: from the pavement the bus stood on ten bolts floating in a black arch, no tyre and no rim)
            for i in range(10): t = i * math.pi / 5; S.cyl('steel', (c + .165 * math.cos(t), AY + .165 * math.sin(t), s * (W - .17)), (c + .165 * math.cos(t), AY + .165 * math.sin(t), s * (W - .145)), .014, 6)
            q('black', *((lambda Q: Q if s > 0 else Q[::-1])([(c - AR, Y0, s * (W - .52)), (c + AR, Y0, s * (W - .52)), (c + AR, AY + AR, s * (W - .52)), (c - AR, AY + AR, s * (W - .52))])))
            for a, b2 in zip(np.linspace(0, math.pi, 12), np.linspace(0, math.pi, 12)[1:]): p = lambda t: (c + AR * math.cos(t), AY + AR * math.sin(t)); (xa, ya), (xb, yb) = p(a), p(b2); Q = [(xa, ya, s * W), (xb, yb, s * W), (xb, yb, s * (W - .5)), (xa, ya, s * (W - .5))]; q('black', *(Q if s < 0 else Q[::-1]))
def cabin():
    zi = W - .07; fl = lambda x0, x1, y, z0, z1: q('floor', (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0)); fl(X0 + .1, X1 - .1, .42, -.24, .24); [fl(a, b, .42, .24, zi) for a, b in DOORS]
    for s in (-1, 1):                                                                             # the seats' step on either side of the aisle
        for a, b in (((-4.72, -.60), (.58, 5.7)) if s > 0 else ((-4.72, 5.7),)):
            fl(a, b, .75, *sorted((s * .24, s * zi))); Q = [(a, .42, s * .24), (b, .42, s * .24), (b, .75, s * .24), (a, .75, s * .24)]; q('lining', *(Q[1::-1] + Q[:1:-1] if s > 0 else Q)); box('yellow', a, b, .745, .757, s * .24, s * .28, 'u')
            for x, l in ((a, 'l'), (b, 'r')): box('lining', x - .001, x + .001, .42, .75, s * .24, s * zi, l)
    q('ceil', (X0 + .2, W1 + .05, -.72), (X1 - .1, W1 + .05, -.72), (X1 - .1, W1 + .05, .72), (X0 + .2, W1 + .05, .72))
    for s in (-1, 1): Q = [(X0 + .2, W1 + .05, s * .72), (X1 - .1, W1 + .05, s * .72), (X1 - .1, W1 - .10, s * (zi - .02)), (X0 + .2, W1 - .10, s * (zi - .02))]; q('ceil', *(Q if s > 0 else [Q[1], Q[0], Q[3], Q[2]])); box('strip', X0 + 1.0, X1 - .7, W1 + .025, W1 + .045, s * .56 - .055, s * .56 + .055, 'dfb'); [box('black', -4.2 + i * 1.32, -4.02 + i * 1.32, W1 - .012, W1 - .008, s * .93 - .05, s * .93 + .05, 'd') for i in range(8)]
    for i in range(9): box('lining', X0 + 1.1 + i * 1.32, X0 + 1.112 + i * 1.32, W1 + .043, W1 + .049, -.5, .5, 'd')
    q('lining', (X1 - .1, .75, -zi), (X1 - .1, .75, zi), (X1 - .1, 2.0, zi), (X1 - .1, 2.0, -zi)); box('lining', -4.80, -4.74, .42, 1.95, -zi, -.28, 'lrfu', b=.01); q('inn', (-4.77, 1.95, -.28), (-4.77, 1.95, -zi), (-4.77, 2.6, -zi), (-4.77, 2.6, -.28))
    cell('signs', 'stopping', (-4.70, 2.44, .34), (-4.70, 2.44, -.34), (-4.70, 2.60, -.34), (-4.70, 2.60, .34)); box('black', -4.76, -4.705, 2.41, 2.63, -.37, .37, 'lfbud')
    for x in (-4.0, -1.6, .9, 3.0):
        for z in (-.22, .22):
            S.cyl('steel', (x, .42, z), (x, W1 + .05, z), .0175, 12, caps=False); box('yellow', x - .024, x + .030, 1.50, 1.64, z - .030, z + .030, 'fbudlr', b=.010); box('red', x + .030, x + .036, 1.545, 1.595, z - .018, z + .018, 'rfbud', b=.003)
    for s in (-1, 1):
        S.cyl('steel', (-4.7, W1 - .13, s * .60), (5.4, W1 - .13, s * .60), .0165, 10); [S.cyl('steel', (x, W1 - .13, s * .60), (x, W1 + .05, s * .60), .012, 8, caps=False) for x in (-4.0, -2.2, -.4, 1.4, 3.2, 5.0)]
        for i in range(9): x = -3.6 + i * .98; box('black', x - .014, x + .014, W1 - .34, W1 - .12, s * .60 - .004, s * .60 + .004, 'fblr'); S.bend('strap', [(x - .052, W1 - .455, s * .60), (x - .062, W1 - .440, s * .60), (x - .020, W1 - .345, s * .60), (x + .020, W1 - .345, s * .60), (x + .062, W1 - .440, s * .60), (x + .052, W1 - .455, s * .60), (x - .052, W1 - .455, s * .60)], .0105, 9, closed=True)
def surf(m, g, flip=False):
    """a moulded skin through a grid of points, its light laid along it"""
    g = A(g, float); nv, nu = g.shape[:2]; n = np.cross(np.gradient(g, axis=1), np.gradient(g, axis=0)); n /= np.linalg.norm(n, axis=2, keepdims=True); n = -n if flip else n; lu = np.r_[0, np.cumsum(np.linalg.norm(np.diff(g[nv // 2], axis=0), axis=1))]; lv = np.r_[0, np.cumsum(np.linalg.norm(np.diff(g[:, nu // 2], axis=0), axis=1))]; ix = lambda j, i: j * nu + i
    S.chart(m, g.reshape(-1, 3), [((ix(j, i), ix(j, i + 1), ix(j + 1, i + 1), ix(j + 1, i)) if not flip else (ix(j, i), ix(j + 1, i), ix(j + 1, i + 1), ix(j, i + 1))) for j in range(nv - 1) for i in range(nu - 1)], [(lu[i], lv[j]) for j in range(nv) for i in range(nu)], n.reshape(-1, 3))
def seat():
    """one seat as our buses have it (photographs of a low-floor MAN's saloon, Land Transport Guru): a warm grey moulded back with rounded shoulders, a seam low across it, cloth on its other side, a black arched handle over it; facing -x, its pan's middle at nought"""
    n = len(S.C); V = np.r_[np.linspace(-.17, .50, 11), .54, .57, .592, .606, .612]; U = np.linspace(-1, 1, 13); r = .085; top = .612; g = np.zeros((len(V), 13, 3))
    for j, y in enumerate(V):
        w = .196 + .016 * math.sin(max(0, min(1, (y + .17) / .7)) * math.pi); d = max(0, y - (top - r)); w = w - r + math.sqrt(max(0, r * r - d * d)) if d > 0 else w
        g[j, :, 0] = .268 + .118 * (y + .02) + .020 * math.sin((y + .17) / .78 * math.pi) - .034 * np.abs(U * w / .2) ** 4 - .9 * max(0, y - .56) ** 1.0 * .55; g[j, :, 1] = y; g[j, :, 2] = U * w
    f = g.copy(); f[:, :, 0] -= .036; surf('back', g, flip=True); surf('cloth', f)
    P, Q, N = [], [], []; loop = [(0, i) for i in range(13)] + [(k, 12) for k in range(1, len(V))] + [(len(V) - 1, i) for i in range(11, -1, -1)] + [(k, 0) for k in range(len(V) - 2, 0, -1)]; loop += loop[:1]; c = g.reshape(-1, 3).mean(0); L = 0; T = []
    for a, (k, i) in enumerate(loop): b = loop[a - 1]; L += np.linalg.norm(g[k, i] - g[b[0], b[1]]) if a else 0; P += [g[k, i], f[k, i]]; m = g[k, i] - c; m[0] = 0; N += [unit(m)] * 2; T += [(L, 0), (L, .05)]
    F = [(2 * a, 2 * a + 1, 2 * a + 3, 2 * a + 2) for a in range(len(loop) - 1)]; a, b, d = (A(P[F[20][k]]) for k in (0, 1, 3)); F = F if np.dot(np.cross(b - a, d - a), N[40]) > 0 else [q_[::-1] for q_ in F]; S.chart('back', P, F, T, N)
    ys = .135; x = lambda y, z: .268 + .118 * (y + .02) + .020 * math.sin((y + .17) / .78 * math.pi) - .034 * abs(z / .2) ** 4 + .0022; Z = np.linspace(-.198, .198, 9); surf('seam', [[(x(ys - .003, z), ys - .003, z) for z in Z], [(x(ys + .003, z), ys + .003, z) for z in Z]], flip=True)
    hx = x(.55, 0) - .034; H = [(hx + .004, .535, -.150), (hx + .010, .600, -.163), (hx + .006, .650, -.156), (hx - .002, .684, -.124), (hx - .006, .697, -.070), (hx - .007, .700, 0), (hx - .006, .697, .070), (hx - .002, .684, .124), (hx + .006, .650, .156), (hx + .010, .600, .163), (hx + .004, .535, .150)]; S.bend('grip', H, .0145, 11)
    box('back', -.19, .235, -.085, -.028, -.198, .198, 'fbudlr', b=.024); box('cloth', -.182, .215, -.034, .012, -.182, .182, 'fbulr', b=.016); box('steel', .03, .11, -.43, -.08, -.04, .04, 'fblr'); return n, len(S.C)
def seats():
    a, b = seat(); T = [(x, z) for x in ROWS for z in (-.88, -.44, .44, .88) if not (z > 0 and any(d0 - .42 < x < d1 + .10 for d0, d1 in DOORS))]; CL = ('clothr', 'clothb', 'clothp'); own = list(S.C[a:b]); del S.C[a:b]
    for i, (x, z) in enumerate(T):
        k = CL[0] if x < -2.6 else CL[1 + (int(round((x + 4.4) / .82)) % 2)]; n = len(S.C); S.C += [((k if c[0] == 'cloth' else c[0]), c[1] + A([x, 1.18, z]), *c[2:]) for c in own]
def sheets():
    from PIL import Image; g = np.random.default_rng(3); n = 512
    if not os.path.exists(G + 'cloth.png'):
        a = np.zeros((n, n, 3)); a[:] = (34, 46, 92); a += g.normal(0, 5, (n, n, 1)); yy, xx = np.mgrid[0:n, 0:n]
        for _ in range(150): x, y, r = g.integers(0, n, 2).tolist() + [int(g.integers(5, 13))]; c = [(214, 92, 40), (80, 150, 196), (226, 196, 90), (120, 70, 150)][int(g.integers(0, 4))]; d = np.minimum(abs(xx - x), n - abs(xx - x)) + np.minimum(abs(yy - y), n - abs(yy - y)) * (1.6 if r % 2 else .7); a[d < r] = c
        a *= (.93 + .07 * ((xx // 2 + yy // 2) % 2))[..., None]; Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(G + 'cloth.png'); b = np.full((n, n, 3), 205.) + g.normal(0, 6, (n, n, 1)); [b.__setitem__((slice(y, y + 2), slice(x, x + 2)), v) for x, y, v in zip(g.integers(0, n, 5200), g.integers(0, n, 5200), g.choice([120, 160, 240, 250], 5200))]; Image.fromarray(np.clip(b, 0, 255).astype(np.uint8)).save(G + 'speck.png')
SUN = (-6, 10, 9); AT = (.66, 1.98, -.40)
if __name__ == '__main__':
    what = sys.argv[1]; fresh(); sheets(); shell(); cabin(); seats(); COL = (1, .93, .82); print(len(S.C), 'charts')
    S.pack(int(os.environ.get('SIZE', 1536)), 1); O = dict(a=S.mesh('st_a', lambda c: c[6] == 0)); print('triangles', S.tris)
    if what == 'surf': notes(M, G + 'out/bus.json', {'bussigns.png': (1024, 1024)}); sys.exit()      # (its paints' physical notes alone; what it gives back is the street's: ph_gmcenvx)
    if what in ('look', 'bake'):
        S.page = 9; q('road', (-30, 0, 30), (30, 0, 30), (30, 0, -30), (-30, 0, -30)); q('wallx', (-40, 0, -14), (40, 0, -14), (40, 16, -14), (-40, 16, -14)); S.uv1 += [None] * (len(S.C) - len(S.uv1)); S.mesh('round', lambda c: c[6] == 9); day(SUN, 4.6, sky=G + 'sky2.hdr', k=.8, col=COL)
        for k in ('out', 'inn'):                                                                 # glass lets the light in
            T = bpy.data.materials['mat:' + k].node_tree; t = T.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (.62, .68, .68, 1) if k == 'out' else (1, 1, 1, 1); gl = T.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .03; mx = T.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .16 if k == 'out' else .02; T.links.new(t.outputs[0], mx.inputs[1]); T.links.new(gl.outputs[0], mx.inputs[2]); T.links.new(mx.outputs[0], T.nodes['Material Output'].inputs[0])
    if what == 'look':
        for n, e, a, wh in (('b-seat', AT, (AT[0] - 5, AT[1] + .4, AT[2] - 3.2), (420, 909)), ('b-seat1', AT, (AT[0] - 5, AT[1] + 1.4, AT[2] - 9), (420, 909)), ('b-off', (-3.6, 1.66, 3.9), (.5, 1.5, 1.0), (420, 909)), ('b-side', (-7.5, 2.0, 8.5), (-.5, 1.5, 0), (960, 540)), ('b-rear', (10.5, 1.66, 6.5), (3.5, 1.6, 0), (960, 540))):
            if len(sys.argv) < 3 or n in sys.argv[2:]: look(G + 'look/' + n + '.jpg', e, a, *wh, n=int(os.environ.get('N', 24)), fov=72 if wh[1] > 600 else 40, exposure=-.2)
    if what == 'bake': bake(S, G + 'bake/bus-', O, spp=int(os.environ.get('N', 64)), sun_spp=int(os.environ.get('NS', 32)), sun=SUN, power=4.6, size=S.size)
    if what == 'out':
        from PIL import Image; AS = '/home/user/Encounters/assets/'; RGB, V = sheet(S, G + 'bake/bus-', 'a', (0,), SUN, 4.6, COL); Image.open(G + 'bake/bus-a.png').save(AS + 'ph_sgbusa.webp', quality=86, method=4); sun_out(AS + 'ph_sgbuss.webp', [V]); write(G + 'out/bus.glb', [O['a']]); notes(M, G + 'out/bus.json', {'bussigns.png': (1024, 1024)})
