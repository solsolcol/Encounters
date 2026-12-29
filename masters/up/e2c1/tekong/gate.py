"""gate.py · TEKONG'S GATE AND THE WAY IN, AS THEY ARE (30 Dec 2026, Chad's R320): from photographs taken on the walkway: dark green steel beams running the length of it under a pale ribbed roof, the cream gable across its end with WELCOME TO PULAU TEKONG in raised brown letters, peach pillars, white railings, a concrete floor with its bands of red tile; past it the covered way
between white buildings with tinted windows, to the terminal. All of it where the film had it: 7 m wide, pillars at 3.1 each 4 m, the words at z 10, the building at z 32.
   python gate.py look|bake|out|env"""
import sys, os, json, math; sys.path.insert(0, '/home/user/Encounters/tools/stage'); from kit import *; G = '/home/user/gm/'; TK = G + 'tk/'; TX = '/home/user/tx/'; FN = G + 'fonts/'; pt = lambda col, rough=.6, t=6, **k: dict(tex=G + 'clean.png', tile=(t, t), col=col, rough=rough, **k); tx = lambda n, tile, col=(1, 1, 1), bump=1, rough=.8, **k: dict(tex=TX + n + '_diff.jpg', nor=TX + n + '_nor_gl.jpg', tile=tile, col=col, bump=bump, rough=rough, **k)
M = dict(green=pt((.030, .105, .070), .42, 3), roof=pt((.86, .85, .80), .7, 5), seam=dict(col=(.10, .10, .09), rough=.9), cream=pt((.88, .79, .62), .8, 5), creamw=pt((.80, .77, .69), .8, 7), peach=pt((.80, .47, .27), .55, 3), brown=dict(col=(.075, .022, .012), rough=.45), rail=pt((.74, .75, .74), .4, 3), white=pt((.82, .82, .80), .75, 8, lift=.46), conc=tx('concrete_pavement', (3.2, 3.2), (1.7, 1.66, 1.58), .8, .7), terra=tx('red_brick_pavers', (1.6, 1.6), (1.75, 1.55, 1.35), 1, .7), pave=tx('red_brick_pavers', (1.6, 1.6), (1.6, 1.55, 1.45), 1, .8, lift=.46), kerb=pt((.62, .61, .57), .85, 4), yellow=dict(col=(.72, .47, .02), rough=.7), lamp=dict(col=(1, .99, .95), unlit=True, glow=1.15, lamp=5.0), dark=dict(col=(.03, .033, .036), rough=.6), steel=dict(col=(.60, .62, .63), rough=.3, metal=.8), glass=dict(col=(.018, .045, .06), rough=.05, kind='glass', lift=.46), frame=dict(col=(.05, .055, .06), rough=.4), tile=tx('clay_roof_tiles_03', (2.4, 2.4), (.85, .72, .66), 1, .85, lift=.46), signs=dict(tex=TK + 'tksigns.png', uv='cell', rough=.6), grass=dict(tex=G + 'grass.png', tile=(3, 3), col=(.70, .80, .52), rough=.95, lift=.46), leaf=pt((.09, .17, .05), .9, 1), wood=pt((.33, .19, .09), .6, 1.4), sea=dict(col=(.035, .09, .10), rough=.35), red=dict(col=(.50, .02, .015), rough=.4), blue=pt((.05, .12, .26), .5, 4), hull=pt((.80, .81, .80), .4, 5, lift=.6))
S = Set(M, dens=30, cut=8.0); q, box = S.q, S.box; CEL = json.load(open(TK + 'tksigns.json')) if os.path.exists(TK + 'tksigns.json') else {}
def cell(m, n, a, b, c, d): u0, v0, u1, v1 = CEL[n]; q(m, a, b, c, d, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def ibz(m, x, y, z0, z1, h=.24, w=.13, t=.016): box(m, x - w / 2, x + w / 2, y - t, y, z0, z1, 'udlrfb'); box(m, x - w / 2, x + w / 2, y - h, y - h + t, z0, z1, 'udlrfb'); box(m, x - t / 2, x + t / 2, y - h + t, y - t, z0, z1, 'lr')
def column(x, z, r, h, m='peach', foot=True):
    S.lathe(m, (x, 0, z), 'y', [(r, .0), (r, h)], 20)
    if foot: S.lathe('kerb', (x, 0, z), 'y', [(r + .10, 0), (r + .10, .20), (r + .06, .24), (r, .24)], 20)
ROOFH = lambda x: 4.60 - abs(x) * (1.20 / 3.75)
def walkway():
    Z0, Z1 = -13.0, 10.0; q('conc', (-3.5, 0, Z1), (3.5, 0, Z1), (3.5, 0, Z0), (-3.5, 0, Z0))
    for z in (-9, -4, 1, 6): q('terra', (-3.5, .006, z + .35), (3.5, .006, z + .35), (3.5, .006, z - .35), (-3.5, .006, z - .35))
    for z in np.arange(Z0 + 2, Z1, 2.5): box('seam', -3.5, 3.5, .002, .0045, z - .006, z + .006, 'u')
    for s in (-1, 1): box('kerb', *sorted((s * 3.36, s * 3.56)), -.4, .10, Z0, Z1, 'ulr', b=.015); box('yellow', *sorted((s * 3.22, s * 3.32)), .003, .005, Z0, Z1, 'u')
    for s in (-1, 1):                                                                             # the roof: two slopes, ribbed across, on beams that run its length
        a, b = (s * 3.95, ROOFH(3.95)), (0, 4.60); Q = [(a[0], a[1], Z0), (a[0], a[1], Z1 + .3), (0, b[1], Z1 + .3), (0, b[1], Z0)]; q('roof', *(Q[::-1] if s < 0 else Q)); T = [(x, y + .05, z) for x, y, z in Q]; q('roof', *(T if s < 0 else T[::-1]))
        for z in np.arange(Z0 + .3, Z1, .30): k = [(a[0], a[1] - .012, z - .02), (a[0], a[1] - .012, z + .02), (0, b[1] - .012, z + .02), (0, b[1] - .012, z - .02)]; q('roof', *(k[::-1] if s < 0 else k))
        for z in np.arange(Z0 + 1.5, Z1, 3.0): k = [(a[0], a[1] - .016, z - .012), (a[0], a[1] - .016, z + .012), (0, b[1] - .016, z + .012), (0, b[1] - .016, z - .012)]; q('seam', *(k[::-1] if s < 0 else k))
        ibz('green', s * .14, 4.55, Z0, Z1, .26, .12); ibz('green', s * 1.62, ROOFH(1.62) - .02, Z0, Z1); ibz('green', s * 3.10, ROOFH(3.10) - .02, Z0, Z1, .30, .16); box('green', *sorted((s * 3.86, s * 4.0)), ROOFH(3.95) - .10, ROOFH(3.95) + .06, Z0, Z1, 'udlrf')
        for z in range(-12, 9, 4):
            column(s * 3.1, z, .15, 3.33); S.tube('green', [(s * 3.1, 3.02, z + .02), (s * 2.35, ROOFH(2.35) - .06, z + .02)], .045, 6); S.tube('green', [(s * 3.1, 3.02, z), (s * 3.1, 3.28, z + .75)], .035, 6); S.tube('green', [(s * 3.1, 3.02, z), (s * 3.1, 3.28, z - .75)], .035, 6)
        for z in np.arange(-10.5, 9, 3.6): box('hull', s * 1.62 - .05 - s * .10, s * 1.62 + .05 - s * .10, ROOFH(1.62) - .33, ROOFH(1.62) - .27, z - .62, z + .62, 'udlrfb', b=.01); S.cyl('lamp', (s * 1.52, ROOFH(1.62) - .355, z - .58), (s * 1.52, ROOFH(1.62) - .355, z + .58), .016, 8)
        S.tube('dark', [(s * 1.70, ROOFH(1.62) - .27, Z0), (s * 1.70, ROOFH(1.62) - .27, Z1)], .012, 6)
        railing(s * 3.02, Z0 + 1, Z1 - .3)
    for z in (-8, 0):                                                                             # trusses across
        box('green', -3.1, 3.1, 3.26, 3.34, z - .04, z + .04); [S.tube('green', [(x0, 3.30, z), (x1, ROOFH(x1) - .10, z)], .028, 6) for x0, x1 in ((-2.6, -1.62), (-.9, -1.62), (-.9, -.14), (.9, .14), (.9, 1.62), (2.6, 1.62))]
def railing(x, z0, z1, along='z', y=.10):
    P = (lambda u, v, d=0.0: (x + d, v, u)) if along == 'z' else (lambda u, v, d=0.0: (u, v, x + d)); S.tube('rail', [P(z0, y + 1.0), P(z1, y + 1.0)], .030, 10); [S.tube('rail', [P(z0, y + v), P(z1, y + v)], .014, 6) for v in (.88, .12)]
    n = max(1, round((z1 - z0) / 2.0)); w = (z1 - z0) / n
    for i in range(n + 1): S.cyl('rail', P(z0 + i * w, y - .1), P(z0 + i * w, y + 1.0), .026, 8, caps=False)
    m = max(1, round((z1 - z0) / .38)); w = (z1 - z0) / m
    for i in range(m): a, b = z0 + i * w, z0 + (i + 1) * w; [S.tube('rail', [P(*p), P(*r)], .0085, 5) for p, r in (((a, y + .12), (b, y + .50)), ((b, y + .50), (a, y + .88)), ((b, y + .12), (a, y + .50)), ((a, y + .50), (b, y + .88)))]
def gable():
    z = 10.0; W = 4.1; out = [(-W, 2.42), (W, 2.42), (W, ROOFH(W) + .02), (0, 4.62), (-W, ROOFH(W) + .02)]; S.poly('cream', [(-u, v) for u, v in out], (0, 0, z), (-1, 0, 0), (0, 1, 0), depth=.26); S.poly('cream', out, (0, 0, z + .26), (1, 0, 0), (0, 1, 0))
    for t, y, h, w in (('WELCOME', 3.78, .30, 1.72), ('TO', 3.41, .27, .44), ('PULAU TEKONG', 3.00, .31, 2.95)): S.text('brown', t, '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', h, (0, y, z), eu=(-1, 0, 0), depth=.045, width=w)
    for s in (-1, 1): [column(s * x, z + dz, .19, 2.44) for x, dz in ((2.72, .13), (3.62, .13))]; box('hull', *sorted((s * 1.9, s * 2.02)), 2.34, 2.42, z - .9, z - .1, 'dlrfb'); S.tube('rail', [(s * 2.90, 2.30, z - .02), (s * 2.90, .3, z - .02)], .03, 8)
def link():
    """past the gate: the covered way between the buildings, to the terminal"""
    Z0, Z1 = 10.26, 31.6; q('conc', (-2.9, .0, Z1), (2.9, .0, Z1), (2.9, .0, Z0 - .3), (-2.9, .0, Z0 - .3)); [q('terra', (-2.9, .006, z + .3), (2.9, .006, z + .3), (2.9, .006, z - .3), (-2.9, .006, z - .3)) for z in (12, 17, 22, 27)]
    box('creamw', -3.3, 3.3, 3.12, 3.34, Z0, Z1, 'udlrfb'); [box('green', *sorted((s * 3.3, s * 3.42)), 3.05, 3.42, Z0, Z1, 'udlrf') for s in (-1, 1)]
    for z in np.arange(11.8, 31, 4.0):
        box('creamw', -2.9, 2.9, 2.90, 3.12, z - .12, z + .12, 'dfb'); [column(s * 2.62, z, .17, 2.95) for s in (-1, 1)]; box('hull', -.62, .62, 3.05, 3.12, z + 1.6, z + 1.72, 'dfblr', b=.008); S.cyl('lamp', (-.58, 3.035, z + 1.66), (.58, 3.035, z + 1.66), .018, 8)
    box('steel', -1.72, 1.72, 2.36, 2.84, 13.9, 13.96, 'fbudlr'); cell('signs', 'keep', (1.70, 2.38, 13.888), (-1.70, 2.38, 13.888), (-1.70, 2.82, 13.888), (1.70, 2.82, 13.888)); [S.cyl('steel', (x, 2.84, 13.93), (x, 3.12, 13.93), .008, 5) for x in (-1.5, 1.5)]
    for s in (-1, 1): [railing(s * 2.75, a, b) for a, b in ((12.1, 15.5), (16.1, 19.5))]; [(box('kerb', *sorted((s * 3.5, s * 4.6)), 0, .42, a, b, 'udlrfb', b=.02), hedge(*sorted((s * 3.6, s * 4.5)), .42, 1.05, a + .1, b - .1)) for a, b in ((20.6, 25.4), (26.2, 30.6))]
def hedge(x0, x1, y0, y1, z0, z1): box('leaf', x0, x1, y0, y1, z0, z1, 'ulrfb', b=.08)
def windows(axis, at, sgn, u0, u1, y, n, w=1.1, h=1.25):
    """a row of tinted windows in a wall that faces along `axis`, set back in it"""
    P = (lambda u, v, d: (at - sgn * d, v, u)) if axis == 'x' else (lambda u, v, d: (u, v, at - sgn * d)); st = (u1 - u0) / n
    for i in range(n):
        c = u0 + (i + .5) * st; a, b = c - w / 2, c + w / 2; F = lambda m, p, r, s_, t: q(m, *((p, r, s_, t) if (axis == 'z') == (sgn > 0) else (r, p, t, s_))); R = lambda m, p, r, s_, t: q(m, *((p, r, s_, t) if (axis == 'z') == (sgn > 0) else (t, s_, r, p)))
        F('glass', P(a, y, .10), P(b, y, .10), P(b, y + h, .10), P(a, y + h, .10)); R('white', P(a, y, 0), P(b, y, 0), P(b, y, .10), P(a, y, .10)); R('white', P(a, y + h, .10), P(b, y + h, .10), P(b, y + h, 0), P(a, y + h, 0)); R('white', P(a, y, .10), P(a, y + h, .10), P(a, y + h, 0), P(a, y, 0)); R('white', P(b, y, 0), P(b, y + h, 0), P(b, y + h, .10), P(b, y, .10))
        for u in (a, c, b): lo, hi = P(u - .022, y, .098), P(u + .022, y + h, .06); box('frame', lo[0], hi[0], lo[1], hi[1], lo[2], hi[2])
        for v in (y, y + h * .30, y + h): lo, hi = P(a, v - .022, .098), P(b, v + .022, .062); box('frame', lo[0], hi[0], lo[1], hi[1], lo[2], hi[2])
        lo, hi = P(a - .06, y - .07, 0), P(b + .06, y - .01, -.06); box('white', lo[0], hi[0], lo[1], hi[1], lo[2], hi[2])
def holed(m, axis, at, sgn, u0, u1, y0, y1, holes):
    """a wall with its window holes left open: strips round them"""
    P = (lambda u, v: (at, v, u)) if axis == 'x' else (lambda u, v: (u, v, at)); F = lambda a, b, c, d: q(m, *((P(a, c), P(b, c), P(b, d), P(a, d)) if (axis == 'z') == (sgn > 0) else (P(b, c), P(a, c), P(a, d), P(b, d)))); ys = sorted({y0, y1, *[h[2] for h in holes], *[h[3] for h in holes]})
    for c, d in zip(ys, ys[1:]):
        cut = sorted((h[0], h[1]) for h in holes if h[2] < d - 1e-6 and h[3] > c + 1e-6); u = u0
        for a, b in cut: (F(u, a, c, d) if a > u + 1e-6 else None); u = max(u, b)
        if u < u1 - 1e-6: F(u, u1, c, d)
def row(u0, u1, n, y, w=1.1, h=1.25): st = (u1 - u0) / n; return [(u0 + (i + .5) * st - w / 2, u0 + (i + .5) * st + w / 2, y, y + h) for i in range(n)]
def building(s):
    """the white offices on either side of the way in: two floors of tinted windows under a red tile roof"""
    x = s * 7.4; Z0, Z1 = 11.0, 30.0; q('pave', *((lambda Q: Q)([(min(s * 2.9, x), -.004, Z1 + 1.6), (max(s * 2.9, x), -.004, Z1 + 1.6), (max(s * 2.9, x), -.004, Z0 - 1), (min(s * 2.9, x), -.004, Z0 - 1)]))); H = 6.6; R1, R2 = row(Z0, Z1, 7, .95), row(Z0, Z1, 7, 4.2)
    holed('white', 'x', x, -s, Z0, Z1, .0, H, R1 + R2); windows('x', x, -s, Z0, Z1, .95, 7); windows('x', x, -s, Z0, Z1, 4.2, 7); xb = x + s * 9; R3, R4 = row(min(x, xb), max(x, xb), 4, .95), row(min(x, xb), max(x, xb), 4, 4.2); holed('white', 'z', Z0, -1, min(x, xb), max(x, xb), 0, H, R3 + R4); [windows('z', Z0, -1, min(x, xb), max(x, xb), y, 4) for y in (.95, 4.2)]
    box('kerb', *sorted((x, x - s * .04)), 0, .28, Z0, Z1, 'lru'); box('peach', *sorted((x, x - s * .05)), 3.10, 3.42, Z0 - .05, Z1, 'udlrfb'); box('peach', min(x, xb), max(x, xb), 3.10, 3.42, Z0 - .05, Z0, 'udlrfb')
    e = x - s * .9; r = x + s * 4.5; Q = [(e, H - .02, Z0 - .9), (e, H - .02, Z1 + .9), (r, H + 2.0, Z1 + .9), (r, H + 2.0, Z0 + 2.0)]; q('tile', *(Q if s > 0 else Q[::-1])); q('tile', *((lambda T: T if s > 0 else T[::-1])([(xb, H - .02, Z0 - .9), (e, H - .02, Z0 - .9), (r, H + 2.0, Z0 + 2.0), (r, H + 2.0, Z0 + 2.0)]))); D = [(e, H - .05, Z0 - .9), (x, H - .05, Z0), (x, H - .05, Z1), (e, H - .05, Z1 + .9)]; q('white', *(D if s > 0 else D[::-1])); box('white', *sorted((e, e - s * .05)), H - .16, H + .02, Z0 - .9, Z1 + .9, 'lrudfb'); D = [(xb, H - .05, Z0 - .9), (xb, H - .05, Z0), (x, H - .05, Z0), (e, H - .05, Z0 - .9)]; q('white', *(D if s > 0 else D[::-1])); box('white', min(e, xb), max(e, xb), H - .16, H + .02, Z0 - .95, Z0 - .9, 'budlr')
    for z in (14.2, 21.0, 27.6): box('hull', *sorted((x - s * .42, x)), 3.55, 4.02, z - .42, z + .42, 'udlrfb', b=.02); S.lathe('dark', (x - s * .425, 3.79, z), (A([0, 0, 1.]), A([0, 1., 0]) * -s, A([-s, 0, 0.])), [(.17, 0), (0, .004)], 18); S.tube('rail', [(x - s * .05, 3.55, z + .3), (x - s * .05, .3, z + .3)], .018, 6)
    z = 12.9 if s < 0 else 16.4; box('steel', *sorted((x - s * .05, x)), 1.05, 1.95, z - .75, z + .75, 'lrudfb'); u0, v0, u1, v1 = CEL['board']; B = [(x - s * .062, 1.09, z - .71), (x - s * .062, 1.09, z + .71), (x - s * .062, 1.91, z + .71), (x - s * .062, 1.91, z - .71)]; q('signs', *(B if s > 0 else [B[1], B[0], B[3], B[2]]), uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def terminal():
    """the building the way runs into: its opening, pillars, windows and name board where they stood"""
    z = 32.0; H = 5.8; RL, RR_ = row(-13.5, -3.3, 6, 1.0, 1.2, 1.5), row(3.3, 13.5, 6, 1.0, 1.2, 1.5); holed('white', 'z', z, -1, -13.5, 13.5, 0, H, RL + RR_ + [(-2.6, 2.6, 0, 3.0)]); windows('z', z, -1, -13.5, -3.3, 1.0, 6, 1.2, 1.5); windows('z', z, -1, 3.3, 13.5, 1.0, 6, 1.2, 1.5)
    box('peach', -13.6, 13.6, 3.35, 3.65, z - .10, z, 'bud'); box('tile', -14.2, 14.2, H - .06, H + .10, z - 1.2, z + 9, 'fblrud'); q('tile', (14.2, H + .1, z - 1.2), (-14.2, H + .1, z - 1.2), (-14.2, H + 2.4, z + 4), (14.2, H + 2.4, z + 4)); [column(x, z - .95, .2, H - .06) for x in (-12, -8, -4, 4, 8, 12)]
    zb = z + 7.5; q('white', (2.6, 0, zb), (2.6, 3.0, zb), (2.6, 3.0, z), (2.6, 0, z)); q('white', (-2.6, 0, z), (-2.6, 3.0, z), (-2.6, 3.0, zb), (-2.6, 0, zb)); q('conc', (-2.6, .002, zb), (2.6, .002, zb), (2.6, .002, z), (-2.6, .002, z)); q('creamw', (-2.6, 3.0, z), (2.6, 3.0, z), (2.6, 3.0, zb), (-2.6, 3.0, zb)); q('creamw', (2.6, 0, zb), (-2.6, 0, zb), (-2.6, 3.0, zb), (2.6, 3.0, zb)); [box('lamp', -.6, .6, 2.985, 2.998, z + 1 + i * 2.2, z + 1.12 + i * 2.2, 'd') for i in range(3)]; box('frame', -1.3, 1.3, 0, 2.3, zb - .05, zb, 'budlr'); [q('glass', (x + 1.18, .06, zb - .055), (x, .06, zb - .055), (x, 2.22, zb - .055), (x + 1.18, 2.22, zb - .055)) for x in (-1.22, .04)]
    x = -7.6; [box('rail', x + d - .05, x + d + .05, 0, 2.1, 29.35, 29.45) for d in (-1.9, 1.9)]; box('white', x - 2.6, x + 2.6, 1.45, 2.55, 29.42, 29.50, 'fbudlr', b=.01); cell('signs', 'term', (x + 2.5, 1.70, 29.408), (x - 2.5, 1.70, 29.408), (x - 2.5, 2.30, 29.408), (x + 2.5, 2.30, 29.408))
def hut():
    """the guard's post by the side way, and its barrier"""
    x, z = 5.95, 25.4; box('white', x - .85, x + .85, 0, .95, z - .85, z + .85, 'fblr'); box('white', x - .85, x + .85, 2.05, 2.45, z - .85, z + .85, 'fblrud'); [box('white', x + a * .80 - .05, x + a * .80 + .05, .95, 2.05, z + b * .80 - .05, z + b * .80 + .05, 'fblr') for a in (-1, 1) for b in (-1, 1)]; box('glass', x - .80, x + .80, .95, 2.05, z - .80, z + .80, 'fblr'); box('green', x - 1.05, x + 1.05, 2.45, 2.56, z - 1.05, z + 1.05, 'fblrud'); box('kerb', x - .95, x + .95, 0, .12, z - .95, z + .95, 'fblru')
    box('dark', 4.72, 4.86, 0, 1.02, 23.7, 23.84, 'fblru', b=.01); [box('red' if i % 2 else 'hull', 4.86 + i * .40, 5.26 + i * .40, .90, .98, 23.73, 23.81, 'fbudlr') for i in range(6)]
def shore():
    S.lm = .30; [q('pave', (a, -.006, 34), (b, -.006, 34), (b, -.006, 9.6), (a, -.006, 9.6)) for a, b in ((-34, -7.4), (7.4, 34))]; [q('grass', (a, -.03, 60), (b, -.03, 60), (b, -.03, 9.4), (a, -.03, 9.4)) for a, b in ((-90, -34), (34, 90))]; box('kerb', -90, 90, -1.6, .02, 9.2, 9.6, 'ub'); S.lm = 1.0
    for a, b in ((-33, -3.8), (3.8, 33)): railing(9.45, a, b, along='x')
    S.lm = .5; box('kerb', -3.7, 3.7, -.42, -.02, -13, 9.3, 'dlrb'); [S.cyl('kerb', (s * 2.9, -1.6, z), (s * 2.9, -.4, z), .22, 10, caps=False) for s in (-1, 1) for z in range(-12, 9, 4)]; S.lm = 1.0
    for x, z, s in ((-2.86, 2.4, 1), (2.86, 5.9, -1)): box('steel', *sorted((x, x - s * .03)), 1.30, 2.10, z - .42, z + .42); u0, v0, u1, v1 = CEL['protect']; B = [(x + s * .012, 1.32, z + .40), (x + s * .012, 1.32, z - .40), (x + s * .012, 2.08, z - .40), (x + s * .012, 2.08, z + .40)]; q('signs', *(B if s > 0 else [B[1], B[0], B[3], B[2]]), uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    for s, z in ((-1, -6), (1, 0), (-1, 6)):                                                      # benches where they were
        a = s * 2.55; [box('wood', *sorted((a + d, a + d + .10)), .43, .465, z - .85, z + .85, 'udlrfb', b=.006) for d in (-.22, -.10, .02, .14)]; [box('dark', a - .20, a + .22, .02, .43, z + e - .03, z + e + .03) for e in (-.6, .6)]; [box('wood', *sorted((a + s * .25, a + s * .275)), .55 + k * .13, .65 + k * .13, z - .85, z + .85, 'udlrfb', b=.005) for k in range(3)]
def boat():
    """the ferry alongside, as she looks from the walkway"""
    cx, cz = -12.5, -3.0; bx = lambda m, w, h, d, x, y, z, f='fbudlr', b=0: box(m, cx + x - w / 2, cx + x + w / 2, y - h / 2, y + h / 2, cz + z - d / 2, cz + z + d / 2, f, b=b); S.lm = .6
    bx('hull', 17, 2.0, 5.2, 0, .1, 0, 'fbulr', .12); bx('blue', 17.04, .34, 5.24, 0, .80, 0, 'fblr'); bx('hull', 12.4, .85, 4.5, -.5, 1.55, 0, 'fblr', .04); bx('hull', 12.4, .45, 4.5, -.5, 3.42, 0, 'fbulr', .06); bx('glass', 12.2, 1.25, 4.3, -.5, 2.57, 0, 'fblr'); [bx('hull', .16, 1.25, 4.5, -6.6 + i * 1.7, 2.57, 0, 'fblr') for i in range(8)]; bx('hull', 3.8, .6, 3.4, 3.2, 3.95, 0, 'fblr', .05); bx('glass', 3.7, .8, 3.3, 3.2, 4.62, 0, 'fblr'); bx('hull', 4.0, .16, 3.6, 3.2, 5.08, 0, 'fbudlr', .04); S.cyl('rail', (cx + 2, 5.1, cz), (cx + 2, 7.6, cz), .035, 6); [S.lathe('dark', (cx - 7 + i * 2.8, .25, cz + 2.62), 'z', [(.28, 0), (.28, .16), (.14, .16), (.14, 0)], 14) for i in range(6)]; S.lm = 1.0
def build(): walkway(); gable(); link(); [building(s) for s in (-1, 1)]; terminal(); hut(); shore(); boat()
SUN = (-.50, .60, .62); COL = (1, .93, .82); POW = 4.6; OUT, KEY = 'gate', 'ph_tkgate'
def outside(): S.page = 9; q('sea', (-300, -1.0, 9.2), (300, -1.0, 9.2), (300, -1.0, -300), (-300, -1.0, -300))
C = {'g-in': ((0, 1.62, -3.6), (.25, 2.15, 1.4)), 'g-on': ((.10, 1.62, -.2), (.0, 1.42, 5)), 'g-inW': ((0, 1.62, -3.6), (.25, 1.95, 1.4))}; ENV = (0, 1.6, 6)
if __name__ == '__main__':
    import set; set.run(globals())
