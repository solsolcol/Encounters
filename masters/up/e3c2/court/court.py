"""court.py · THE TEMPLE'S FRONT AND ITS FORECOURT BY NIGHT (1 Jan 2027, Chad's R391, R363; PLAN.md beside this): the porch of polished slabs on its moulded white base, the facade with its gilded doorway, shutters and carved gable, four redented pillars with lotus capitals, the flight; then the court: a path of granite slabs with a dark border, clipped hedges, clipped trees in big pots, six cast posts with one opal globe each, eight boundary stones, a low white wall in panels with lotus-bud posts,
a gate under its own small tiled roof, and beyond it the lane and two of the monks' houses with a window lit. Every wall, step, lamp, pillar and pier stands where his stood (src/chapters/e3/e3c2.js); his roofs, the two naga on their cheek walls, the lotus bowls, the slippers, his trees and the white chedi stay as they are. Looked at: six temples' courts on photodharma.net (Wat Suthat's above all).
   python court.py look|bake|out|env [camera ...]"""
import sys, os, json, math, random; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, '/home/user/Encounters/tools/stage'); sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from kit import *; G = '/home/user/gm/'; TX = '/home/user/tx/'; SRC = HERE + '/src/'
L_ = lambda h: tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4)); pt = lambda col, rough=.72, t=6, **k: dict(tex=G + 'clean.png', tile=(t, t), col=col, rough=rough, **k); tx = lambda n, tile, col=(1, 1, 1), bump=1, rough=.8, **k: dict(tex=TX + n + '_diff.jpg', nor=TX + n + '_nor_gl.jpg', tile=tile, col=col, bump=bump, rough=rough, **k)
M = dict(path=tx('granite_tile_04', (3.0, 3.0), (1.75, 1.62, 1.46), .6, .28, dirt=.35), band=tx('granite_tile_03', (1.8, 1.2), (.60, .55, .54), .6, .34, dirt=.3), apron=tx('concrete_pavement', (2.4, 2.4), (1.15, 1.08, .99), .8, .5, dirt=.5), earth=tx('worn_asphalt', (4, 4), (.75, .72, .70), .8, .9, dirt=.4), grass=dict(tex=G + 'grass.png', tile=(2.4, 2.4), col=(.62, .72, .50), rough=.95),
  white=pt(L_('f0eadf'), .6, 4, dirt=.35), cream=pt(L_('dfd4c0'), .55, 4, dirt=.35), stair=pt(L_('e4d9c6'), .32, 3, dirt=.3), riser=pt(L_('cdbfa6'), .45, 3, dirt=.5), red=pt(L_('7d1c14'), .38, 3, dirt=.1), lacq=pt(L_('5d120e'), .30, 2.5, dirt=.1), gold=dict(col=L_('dba53c'), rough=.32, metal=.8), goldp=pt(L_('d8a03a'), .4, 2, dirt=.2), dark=dict(col=(.03, .028, .026), rough=.7), iron=dict(col=L_('2a2622'), rough=.45, metal=.35),
  carve=dict(tex=G + 'wtcarving.png', tile=(1.5, 1.5), col=(1.05, 1, .92), rough=.42, dirt=0), roof=tx('clay_roof_tiles_03', (1.7, 1.7), (1.15, .98, .80), 1, .55, dirt=.3), leaf=dict(tex=G + 'hedgelf.png', tile=(.55, .55), col=(.80, .84, .70), rough=.8, dirt=0), soil=dict(col=(.045, .03, .02), rough=.95), stone=tx('grey_plaster_03', (1.4, 1.4), (1.25, 1.18, 1.06), .8, .8, dirt=.5), wood=pt(L_('4a2c1a'), .6, 2, dirt=.3), kwall=pt(L_('d9cfbb'), .8, 4, dirt=.6),
  globe=dict(col=(1, .76, .46), unlit=1, glow=1.0, lamp=26.0, seen=5.0), lant=dict(col=(1, .74, .42), unlit=1, glow=1.0, lamp=22.0, seen=5.0), win=dict(col=(1, .60, .26), unlit=1, glow=1.0, lamp=3.2, seen=2.2), door=dict(col=(1, .62, .30), unlit=1, glow=0, lamp=2.6), far=dict(col=(1, .58, .24), unlit=1, glow=1.0, lamp=60.0, seen=5.0))
for k_, f_ in {'stair': (.56, .50, 1.0), 'riser': (.56, .50, 1.0), 'path': (.70, .66, .62), 'band': (.80, .76, .74), 'apron': (.70, .66, .62), 'grass': (.70, .46, .80), 'leaf': (.85, .74, .85)}.items(): M[k_]['col'] = tuple(a * b for a, b in zip(M[k_]['col'], f_))      # (his own colours for the steps, the path and the lawn, by measure beside his game of 26 December: R360; laid in ph_court.glb the same way without a new bake)
S = Set(M, dens=58, cut=3.0); q, box = S.q, S.box; YD, ZF, ZP, ZW, XW = -1.4, 2.48, 6.45, 27.0, 16.0; R0 = random.Random(32)
def lm(k): o, S.lm = S.lm, k; return o
def F(m, x0, x1, y0, y1, z, uv=None): q(m, (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z), uv=uv)
def N_(m, x0, x1, y0, y1, z, uv=None): q(m, (x1, y0, z), (x0, y0, z), (x0, y1, z), (x1, y1, z), uv=uv)
def flat(m, x0, x1, z0, z1, y): q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0))
def under(m, x0, x1, z0, z1, y): q(m, (x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1))
def PY(m, pts, *a, uv=None, **k): pts = pts if sum(cr(pts[i], pts[(i + 1) % len(pts)]) for i in range(len(pts))) > 0 else pts[::-1]; S.poly(m, pts, *a, uv=[uv(p) for p in pts] if uv else None, **k)
def run(m, prof, x0, x1, z, s=1):
    """a moulding drawn along x: (how far out, height) from its foot up; s: toward +z or -z"""
    for (a, y0), (b, y1) in zip(prof, prof[1:]):
        if s > 0: q(m, (x0, y0, z + a), (x1, y0, z + a), (x1, y1, z + b), (x0, y1, z + b))
        else: q(m, (x1, y0, z - a), (x0, y0, z - a), (x0, y1, z - b), (x1, y1, z - b))
def redent(m, x, z, r, y0, y1, k=.72, b=.008):
    """a square shaft whose corners are stepped back, as every white pillar of a Thai hall is"""
    for a, c in ((r, r * k), (r * k, r), (r * .87, r * .87)): box(m, x - a, x + a, y0, y1, z - c, z + c, 'fblr', b=b)
def ring(m, x, z, r, y, h, out=.02, k=.72):
    for a, c in ((r, r * k), (r * k, r), (r * .87, r * .87)): box(m, x - a - out, x + a + out, y, y + h, z - c - out, z + c + out, 'fblr', b=min(.006, h * .2))
    a, c, e = r + out, r * k + out, r * .87 + out; P = [(a, -c), (a, c), (e, c), (e, e), (c, e), (c, a)]; P = P + [(-v, u) for u, v in P] + [(-u, -v) for u, v in P] + [(v, -u) for u, v in P]; S.poly(m, P, (x, y + h, z), (1, 0, 0), (0, 0, -1)); S.poly(m, P, (x, y, z), (1, 0, 0), (0, 0, 1))      # (one lid over all three: three lids in one plane came out black)
def petals(m, x, z, r, y, h, n=5):
    """a lotus capital: pointed petals opening outward on the four sides"""
    for k in range(4):
        n0 = len(S.C)
        for i in range(n):
            w = 2 * r / n; a = -r + i * w; c = a + w / 2; q(m, (a, y, r), (a + w, y, r), (a + w * 1.02, y + h * .62, r + h * .34), (a - w * .02, y + h * .62, r + h * .34)); S.chart(m, [(a - w * .02, y + h * .62, r + h * .34), (a + w * 1.02, y + h * .62, r + h * .34), (c, y + h, r + h * .30)], [(0, 1, 2)], [(0, 0), (w, 0), (w / 2, h * .4)], (0, .1, .99))
        S.moved(n0, turn=(0, 90 * k, 0), at=(x, 0, z))
def bud(x, z, y, s=1.0, m='gold', n=10): S.lathe(m, (x, y, z), 'y', [(.045 * s, 0), (.085 * s, .03 * s), (.10 * s, .075 * s), (.085 * s, .135 * s), (.05 * s, .20 * s), (.018 * s, .255 * s), (.004 * s, .31 * s)], n)
# ================================================================ THE PORCH AND THE FLIGHT
BASE = [(.17, -1.40), (.17, -1.22), (.12, -1.17), (.12, -1.11), (.05, -1.00), (.015, -.84), (0, -.62), (.01, -.42), (.05, -.28), (.10, -.22), (.10, -.15), (.15, -.11), (.15, -.03), (.13, 0)]
def porch():
    o = lm(1.0); flat('band', -8.13, 8.13, ZP - .30, ZP + .13, .004); [flat('band', *e, ZF, ZP - .30, .004) for e in ((-8.13, -7.7), (7.7, 8.13))]; flat('path', -7.7, 7.7, ZF, ZP - .30, .004)
    for a, b in ((-8.0, -3.05), (3.05, 8.0)): run('white', BASE, a, b, ZP - .02); [F('goldp', a, b, y, y + .03, ZP - .02 + w + .003) for y, w in ((-1.165, .12), (-.20, .10))]
    for s in (-1, 1): n0 = len(S.C); run('white', BASE, -4.0, 0, 0); S.moved(n0, turn=(0, 90 * s, 0), at=(s * 8.02, 0, ZP if s > 0 else ZP - 4.0))
    for i in range(6):
        t, z0, z1 = -.2 - i * .2, 6.42 + .36 * i, 6.78 + .36 * i; flat('stair', -2.5, 2.5, z0 - .02, z1 - .052, t); box('gold', -2.5, 2.5, t - .020, t + .002, z1 - .052, z1 + .014, 'fu', b=.005); box('stair', -2.5, 2.5, t - .055, t - .020, z1 - .02, z1 + .008, 'fd', b=.004); F('riser', -2.5, 2.5, t - .2, t - .055, z1 - .006)
    F('riser', -2.5, 2.5, -.2, -.02, ZP - .025); box('gold', -2.5, 2.5, -.022, .006, ZP - .05, ZP + .012, 'fu', b=.005); S.lm = o
def crown(x, y, w, h, z, d=.07):
    """the pointed crown over a door or a window: a flame-edged leaf in carved gilt, a red ground seen round it"""
    k = [(-.50, 0), (-.50, .09), (-.43, .16), (-.45, .25), (-.35, .30), (-.34, .41), (-.24, .47), (-.20, .60), (-.11, .68), (-.07, .82), (0, 1.0)]; P = [(a * w, b * h) for a, b in k]; P = P + [(-a, b) for a, b in P[-2::-1]]
    S.poly('goldp', P, (x, y, z + d), (1, 0, 0), (0, 1, 0), depth=d, side='gold'); Q = [(a * .74, .05 * h + b * .74) for a, b in P]; PY('carve', Q, (x, y, z + d + .012), (1, 0, 0), (0, 1, 0), depth=.012, side='gold', uv=lambda p: (p[0] / w + .5, p[1] / h * .9 + .02))
def frame(x0, x1, y0, y1, z, w, d, m='gold'): box(m, x0 - w, x0, y0, y1 + w, z, z + d, 'flru', b=.012); box(m, x1, x1 + w, y0, y1 + w, z, z + d, 'flru', b=.012); box(m, x0, x1, y1, y1 + w, z, z + d, 'fud', b=.012)
def facade():
    o = lm(.8); X = 6.95; W = [(-X, -2.86), (-1.84, -1.31), (1.31, 1.84), (2.86, X)]
    for a, b in W: F('cream', a, b, .52, 5.6, ZF)
    for s in (-1, 1): F('cream', *sorted((s * 1.84, s * 2.86)), .52, .88, ZF); F('cream', *sorted((s * 1.84, s * 2.86)), 2.96, 5.6, ZF)
    F('cream', -1.31, 1.31, 3.91, 5.6, ZF)
    for s in (-1, 1): a, b = sorted((s * 1.31, s * X)); run('red', [(.06, .004), (.06, .07), (.035, .09), (.035, .42), (.05, .45), (.05, .50), (.02, .52), (0, .53)], a, b, ZF); F('gold', a, b, .455, .495, ZF + .052); F('gold', a, b, .072, .088, ZF + .049)
    S.lm = 1.3; frame(-1.15, 1.15, 0, 3.75, ZF, .17, .11); frame(-1.15, 1.15, 0, 3.75, ZF + .10, .09, .04); crown(0, 3.93, 3.0, 1.62, ZF, .09)
    for s in (-1, 1):
        x = s * 2.35; box('lacq', x - .43, x + .43, 1.0, 2.90, ZF - .05, ZF - .004, 'f'); [box('lacq', x + e - .205, x + e + .205, 1.04, 2.86, ZF - .004, ZF + .018, 'fudlr', b=.006) for e in (-.215, .215)]
        for e in (-.215, .215): u = .0 if e < 0 else .5; F('carve', x + e - .165, x + e + .165, 1.12, 2.78, ZF + .0195, uv=[(u, .02), (u + .5, .02), (u + .5, .98), (u, .98)]); frame(x + e - .165, x + e + .165, 1.12, 2.78, ZF + .018, .014, .010); box('gold', x + e - .179, x + e + .179, 1.106, 1.12, ZF + .018, ZF + .028, 'fud')
        frame(x - .43, x + .43, 1.0, 2.90, ZF, .10, .07); run('gold', [(.03, .78), (.12, .84), (.12, .90), (.07, .94), (.07, 1.0)], x - .60, x + .60, ZF); flat('gold', x - .60, x + .60, ZF, ZF + .07, 1.0); crown(x, 2.99, 1.22, .98, ZF, .06)
    S.lm = o
def pillars():
    o = lm(.9); z = 6.0
    for x in (-6.6, -3.2, 3.2, 6.6):
        ring('white', x, z, .36, .004, .16, .04); ring('white', x, z, .33, .16, .14, .02); ring('gold', x, z, .30, .30, .045, .03); redent('white', x, z, .27, .34, 4.62)
        for y, h in ((.84, .06), (2.69, .05), (4.28, .05), (4.40, .03)): ring('gold', x, z, .27, y, h, .012)
        petals('gold', x, z, .25, 4.52, .26, 4); petals('gold', x, z, .30, 4.70, .28, 5); ring('gold', x, z, .40, 4.95, .07, .0)
    for a, b in ((-7.0, 7.0),): box('red', a, b, 5.11, 5.47, 5.80, 6.20, 'fbdlr', b=.01); [box('gold', a - .01, b + .01, y, y + .035, 5.785, 6.215, 'fbudlr') for y in (5.10, 5.445)]
    n = 28; w = 14.0 / n      # (a fringe of gilt drops under the beam)
    for i in range(n):
        c = -7.0 + w * (i + .5); S.chart('goldp', [(c - w / 2, 5.10, 6.19), (c + w / 2, 5.10, 6.19), (c + w * .34, 5.02, 6.19), (c, 4.90, 6.19), (c - w * .34, 5.02, 6.19)], [(4, 3, 2, 1, 0)], [(0, .2), (w, .2), (w * .84, .12), (w / 2, 0), (w * .16, .12)], (0, 0, 1))
    for x in (-6.6, -3.2, 3.2, 6.6): box('red', x - .2, x + .2, 5.11, 5.47, ZF, 5.80, 'dlr')
    S.lm = .5; under('lacq', -6.9, 6.9, ZF, 6.2, 5.49); S.lm = .9
    for x in (-5.5, -4.0, -1.8, 0, 1.8, 4.0, 5.5):
        for zz in (3.3, 4.3, 5.3): S.lathe('gold', (x, 5.488, zz), 'y', [(.17, 0), (.15, -.012), (.05, -.018), (.0, -.03)], 8, smooth=False)
    for s in (-1, 1):      # the two lanterns over the threshold
        x, zz = s * 1.9, 4.2; S.cyl('iron', (x, 5.48, zz), (x, 4.66, zz), .007, 5); S.lathe('gold', (x, 4.58, zz), 'y', [(.17, 0), (.165, .03), (.07, .07), (.02, .10), (0, .11)], 8, smooth=False); S.lathe('lant', (x, 4.28, zz), 'y', [(.095, 0), (.125, .15), (.13, .30)], 8, smooth=False); S.lathe('gold', (x, 4.22, zz), 'y', [(0, -.07), (.03, -.03), (.115, .03), (.115, .06)], 8, smooth=False)
        for k in range(8): a = math.radians(22.5 + 45 * k); S.cyl('gold', (x + math.cos(a) * .098, 4.28, zz + math.sin(a) * .098), (x + math.cos(a) * .134, 4.58, zz + math.sin(a) * .134), .006, 4, caps=False)
    S.lm = o
def gable():
    """the porch's gable: carved and gilt on red, in a gilt frame, under the edge of his own roof"""
    z, hw, e, r = 6.90, 7.34, 5.62, 8.13; o = lm(.7); PY('carve', [(-hw, 0), (hw, 0), (0, r - e)], (0, e, z), (1, 0, 0), (0, 1, 0), uv=lambda p: (p[0] / 3.0 + .5, p[1] / 3.0 + .02)); L = math.hypot(hw, r - e); a = math.degrees(math.atan2(r - e, hw))
    nx, ny = (r - e) / L, hw / L
    for s_ in (-1, 1):
        for w0, w1, d in ((0, .17, .055), (.21, .25, .03)): P = [(s_ * (hw - w0 / nx), 0), (0, r - e - w0 / ny), (0, r - e - w1 / ny), (s_ * (hw - w1 / nx), 0)]; S.poly('gold', P, (0, e, z + d), (1, 0, 0), (0, 1, 0), depth=d)
    box('gold', -hw, hw, e - .02, e + .09, z, z + .06, 'fud', b=.01); S.lm = o
# ================================================================ THE COURT
def ground():
    o = lm(1.0); z0 = 8.56; flat('path', -1.2, 1.2, 10.06, ZW + .3, YD + .012); [flat('band', *e, 10.06, ZW + .3, YD + .012) for e in ((-1.50, -1.2), (1.2, 1.50))]; [box('stone', x - .05, x + .05, YD, YD + .055, 10.16, ZW - .2, 'ulr', b=.01) for x in (-1.55, 1.55)]
    S.lm = .7; flat('apron', -XW, XW, z0 - 2.2, 9.86, YD + .006); flat('band', -XW, XW, 9.86, 10.06, YD + .010); S.lm = .34; [flat('grass', *sorted((s * 1.58, s * 15.6)), 10.06, ZW - .5, YD + .020) for s in (-1, 1)]; [flat('band', *sorted((s * 15.6, s * XW)), 9.86, ZW, YD + .012) for s in (-1, 1)]; [flat('band', *sorted((s * 1.58, s * 15.6)), ZW - .5, ZW, YD + .012) for s in (-1, 1)]; S.lm = o
def hedge(x, z0, z1, h=.50, w=.42):
    """a clipped hedge: its faces pushed in and out a finger's width, so that its edge is a plant's and no ruler's"""
    o = lm(.8); n = max(3, int((z1 - z0) / .16)); R = random.Random(int(x * 100 + z0 * 10)); H = [(-w / 2, 0), (-w / 2 - .02, h * .5), (-w / 2, h - .05), (-w / 4, h), (w / 4, h), (w / 2, h - .05), (w / 2 + .02, h * .5), (w / 2, 0)]
    P = [[(x + a + R.uniform(-.022, .022), YD + .02 + b + (R.uniform(-.022, .022) if b > .1 else 0), z0 + (z1 - z0) * i / n + (R.uniform(-.03, .03) if 0 < i < n else 0)) for a, b in H] for i in range(n + 1)]; V = []; T = []; U = []; L = []; k = len(H); arc = np.cumsum([0] + [math.hypot(H[j + 1][0] - H[j][0], H[j + 1][1] - H[j][1]) for j in range(k - 1)])
    for i in range(n + 1):
        for j in range(k): V.append(P[i][j]); U.append((P[i][j][2] / .55, arc[j] / .55)); L.append((P[i][j][2] - z0, arc[j]))
    for i in range(n):
        for j in range(k - 1): a = i * k + j; T.append((a, a + 1, a + k + 1, a + k))
    V_ = A(V); NN = np.zeros_like(V_)
    for f in T:
        c = np.cross(V_[f[1]] - V_[f[0]], V_[f[3]] - V_[f[0]])
        for v in f: NN[v] += c
    NN /= np.maximum(np.linalg.norm(NN, axis=1, keepdims=True), 1e-9); mid = V_ - A([x, YD + h * .45, 0]); mid[:, 2] = 0
    if (NN * mid).sum() < 0: NN = -NN; T = [f[::-1] for f in T]
    S.chart('leaf', V, T, L, NN, U)
    for i, s in ((0, -1), (n, 1)): E = [P[i][j] for j in range(k)]; f = tuple(range(k)); S.chart('leaf', E, [f if s < 0 else f[::-1]], [(p[0] - x, p[1] - YD) for p in E], (0, 0, s), [((p[0] - x) / .55, (p[1] - YD) / .55) for p in E])
    S.lm = o
def tree(x, z, turn, h): S.lathe('stone', (x, YD + .01, z), 'y', [(.40, 0), (.40, .05), (.375, .07), (0, .07)], 18); S.model('wtmaidat', SRC + 'maidat.glb', at=(x, YD + .078, z), turn=(0, turn, 0), h=h, tris=3400, lm=.9, px=1024, nor=True)
def post(x, z):
    o = lm(.8); S.lathe('stone', (x, YD, z), 'y', [(.20, 0), (.20, .05), (.16, .07), (0, .07)], 12); S.lathe('iron', (x, YD + .07, z), 'y', [(.13, 0), (.13, .03), (.10, .07), (.095, .22), (.115, .25), (.075, .31), (.052, .42), (.060, .46), (.046, .50), (.040, 1.6), (.036, 2.78), (.052, 2.80), (.052, 2.84), (.030, 2.88), (.045, 2.94), (.115, 3.00), (.125, 3.04), (.10, 3.05)], 12); [S.lathe('gold', (x, YD + y, z), 'y', [(r, 0), (r + .008, .012), (r, .024)], 12) for y, r in ((.48, .060), (2.87, .052), (3.09, .120))]
    S.lathe('globe', (x, YD + 3.30, z), 'y', [(.10, -.165), (.155, -.10), (.182, 0), (.155, .10), (.10, .155), (.05, .175)], 14); S.lathe('gold', (x, YD + 3.46, z), 'y', [(.075, 0), (.06, .025), (.02, .04), (.028, .065), (.018, .10), (.002, .16)], 10); S.lm = o
def sema(x, z, turn):
    """a boundary stone: a carved leaf of stone on its own small stepped throne"""
    n0 = len(S.C); o = lm(.9); [ring(m, 0, 0, r, y, h, 0) for m, r, y, h in (('white', .36, .0, .10), ('white', .31, .10, .07), ('white', .25, .17, .13), ('white', .30, .30, .06), ('gold', .315, .36, .03), ('white', .28, .39, .05))]; K = [(-.17, 0), (-.20, .06), (-.245, .30), (-.25, .45), (-.20, .60), (-.11, .72), (-.04, .82), (0, .93)]; P = K + [(-a, b) for a, b in K[-2::-1]]
    S.poly('stone', P, (0, .44, .055), (1, 0, 0), (0, 1, 0), depth=.11, back=True); Q = [(a * .76, .07 + b * .78) for a, b in P]
    for s in (1, -1): S.poly('stone', Q, (0, .44, s * .069), (s, 0, 0), (0, 1, 0), depth=.014); S.poly('goldp', [(a * .36, .20 + b * .50) for a, b in P], (0, .44, s * .077), (s, 0, 0), (0, 1, 0), depth=.008)
    S.moved(n0, turn=(0, turn, 0), at=(x, YD, z)); S.lm = o
def wallrun(L, n, gold=True):
    """a stretch of the low wall, along x from 0, seen from both its sides"""
    w = L / n
    for s in (1, -1):
        P = [(.19, 0), (.19, .14), (.15, .18), (.12, .22), (.12, 1.02), (.15, 1.06), (.19, 1.12), (.19, 1.18), (.15, 1.22), (.06, 1.30), (0, 1.31)]; run('white', P, 0, L, 0, s); fa = F if s > 0 else N_; fa('goldp', 0, L, 1.125, 1.175, s * .193)
        for i in range(n): a, b = i * w + .30, (i + 1) * w - .30; fa('cream', a, b, .36, .90, s * .126); [fa('goldp', *e, s * .128) for e in ((a, b, .36, .378), (a, b, .882, .90), (a, a + .018, .378, .882), (b - .018, b, .378, .882))]
    for i in range(n + 1): x = i * w; redent('white', x, 0, .19, 0, 1.36, .74); ring('white', x, 0, .22, 0, .16, .03); ring('white', x, 0, .19, 1.34, .05, .04); ring('gold', x, 0, .19, 1.39, .03, .02); bud(x, 0, 1.42, 1.15, 'white'); S.lathe('gold', (x, 1.42, 0), 'y', [(.06, 0), (.066, .012), (.06, .024)], 10)
def wall():
    o = lm(.55)
    for s in (-1, 1): n0 = len(S.C); wallrun(13.6, 6); S.moved(n0, at=(2.35 if s > 0 else -15.95, YD, ZW))
    S.lm = .3
    for s in (-1, 1): n0 = len(S.C); wallrun(20.4, 8); S.moved(n0, turn=(0, 90, 0), at=(s * XW, YD, ZW - .05))
    S.lm = o
def tier(hw, e, r, z0, z1, over=.16):
    """one roof of the gate: two slopes of clay tiles with their gilt edge and a horn at the peak, a carved gable to each side of it"""
    L = math.hypot(hw, r - e); a = math.atan2(r - e, hw); nx, ny = math.sin(a), math.cos(a); t = .055
    for s in (-1, 1):
        A_, B_ = (s * hw, e), (0, r); up = (A_[0] + s * nx * t, A_[1] + ny * t); top = (B_[0], B_[1] + t / ny); za, zb = z0 - over, z1 + over; c = [(up[0], up[1], za), (up[0], up[1], zb), (top[0], top[1], zb), (top[0], top[1], za)]; uv = [(0, 0), ((zb - za) / 1.7, 0), ((zb - za) / 1.7, L / 1.7), (0, L / 1.7)]
        q('roof', *(c if s < 0 else [c[1], c[0], c[3], c[2]]), uv=uv); d = [(A_[0], A_[1], za), (A_[0], A_[1], zb), (B_[0], B_[1], zb), (B_[0], B_[1], za)]; q('red', *(d[::-1] if s < 0 else [d[0], d[1], d[2], d[3]])); k = [(A_[0], A_[1]), up]; q('gold', *((lambda v: v if s > 0 else v[::-1])([(k[0][0], k[0][1], zb), (k[0][0], k[0][1], za), (k[1][0], k[1][1], za), (k[1][0], k[1][1], zb)])))
        for zz, f in ((za, -1), (zb, 1)):      # the barge boards, their gilt blades, the tail at the eave
            w = .10; P = [(A_[0] - s * .10, A_[1] - .07), (A_[0] + s * nx * w, A_[1] + ny * w), (0, r + w / ny), (0, r - .02)]; P = P if s > 0 else P[::-1]; S.poly('gold', [(p[0] * f, p[1]) for p in (P if f > 0 else P[::-1])], (0, 0, zz + f * .03), (f, 0, 0), (0, 1, 0), depth=.06, back=True); m = max(5, int(L / .17))
            for i in range(1, m): u = i / m; bx, by = A_[0] * (1 - u) + s * nx * w, A_[1] + (r - e) * u + ny * w; S.chart('goldp', [(bx - .045, by - s * 0, zz), (bx + .045, by, zz), (bx + s * .05, by + .15, zz)], [(0, 1, 2)], [(0, 0), (.09, 0), (.05, .15)], (0, 0, 1)); S.chart('goldp', [(bx + .045, by, zz - .001), (bx - .045, by, zz - .001), (bx + s * .05, by + .15, zz - .001)], [(0, 1, 2)], [(0, 0), (.09, 0), (.05, .15)], (0, 0, -1))
            S.tube('gold', [(A_[0], A_[1] + .04, zz), (A_[0] + s * .16, A_[1] + .04, zz), (A_[0] + s * .26, A_[1] + .14, zz), (A_[0] + s * .25, A_[1] + .30, zz), (A_[0] + s * .31, A_[1] + .42, zz)], .026, 6)
    for zz, f in ((za, -1), (zb, 1)): S.tube('gold', [(0, r + .06, zz), (0, r + .20, zz + f * .06), (0, r + .31, zz + f * .16), (0, r + .42, zz + f * .15), (0, r + .54, zz + f * .04)], .024, 6)
    for zz, f in ((z0, -1), (z1, 1)): P = [(-hw + .02, 0), (hw - .02, 0), (0, r - e - .02)]; PY('carve', P, (0, e, zz), (f, 0, 0), (0, 1, 0), uv=lambda p: (p[0] / (2 * hw) * 1.1 + .5, p[1] / (2 * hw) * 1.1 + .03)); box('gold', -hw + .05, hw - .05, e - .03, e + .05, zz - .03, zz + .03, 'fbud')
    S.cyl('goldp', (0, r + .07, za + .1), (0, r + .07, zb - .1), .045, 7)
def gate():
    o = lm(1.0); z = ZW
    for s in (-1, 1):
        x = s * 1.8; ring('white', x, z, .44, YD, .16, .03); ring('white', x, z, .40, YD + .16, .12, .01); ring('gold', x, z, .37, YD + .28, .04, .02); redent('white', x, z, .33, YD + .31, 1.72)
        for y, h in ((YD + .86, .05), (YD + .98, .025), (1.18, .05), (1.30, .025)): ring('gold', x, z, .33, y, h, .012)
        petals('gold', x, z, .30, 1.44, .22, 4); petals('gold', x, z, .35, 1.60, .24, 5); ring('gold', x, z, .44, 1.82, .06, 0)
    box('white', -2.45, 2.45, 1.88, 2.22, z - .34, z + .34, 'fbudlr', b=.015); [box('gold', -2.47, 2.47, y, y + .045, z - .36, z + .36, 'fbudlr') for y in (1.87, 2.19)]; [fa('carve', -1.38, 1.38, 1.93, 2.18, z + f * .342, uv=[(.1, .35), (2.3, .35), (2.3, .55), (.1, .55)]) for fa, f in ((F, 1), (N_, -1))]
    n = 9; w = 2.8 / n
    for i in range(n):
        for f in (1, -1): c = -1.4 + w * (i + .5); V = [(c - w / 2, 1.87, z + f * .30), (c + w / 2, 1.87, z + f * .30), (c + w * .34, 1.80, z + f * .30), (c, 1.66, z + f * .30), (c - w * .34, 1.80, z + f * .30)]; S.chart('goldp', V, [(4, 3, 2, 1, 0) if f > 0 else (0, 1, 2, 3, 4)], [(0, .2), (w, .2), (w * .84, .12), (w / 2, 0), (w * .16, .12)], (0, 0, f))
    tier(2.75, 2.28, 3.72, z - .52, z + .52); box('white', -1.35, 1.35, 3.02, 3.34, z - .30, z + .30, 'fblr'); tier(1.72, 3.30, 4.42, z - .36, z + .36, .12); S.lm = o
    for s in (-1, 1):      # its two leaves, folded back against the wall
        n0 = len(S.C); box('lacq', 0, 1.34, .10, 1.52, -.025, .025, 'fbudlr', b=.006); [box('gold', a, b, c, d, -.032, .032, 'fbudlr') for a, b, c, d in ((.02, 1.32, .12, .17), (.02, 1.32, 1.45, 1.50), (.02, .07, .17, 1.45), (1.27, 1.32, .17, 1.45), (.07, 1.27, .78, .82))]; S.moved(n0, turn=(0, 14 if s > 0 else 166, 0), at=(s * 2.16, YD, z + .30))
def kuti(x, z, turn, w, d, lit):
    """a monk's house beyond the wall: white below, boards above, clay tiles, a window or two lit"""
    n0 = len(S.C); o = lm(.35); h = 2.5; box('kwall', -w / 2, w / 2, 0, h, -d / 2, d / 2, 'fblr'); e, r = h - .05, h + d * .36
    for s in (-1, 1): a = [(-w / 2 - .5, e, s * (d / 2 + .55)), (w / 2 + .5, e, s * (d / 2 + .55)), (w / 2 + .5, r, 0), (-w / 2 - .5, r, 0)]; q('roof', *(a if s > 0 else [a[1], a[0], a[3], a[2]])); b = [(p[0], p[1] - .06, p[2]) for p in a]; q('wood', *((b if s > 0 else [b[1], b[0], b[3], b[2]])[::-1]))
    for s in (-1, 1): S.chart('wood', [(s * w / 2, h, -d / 2), (s * w / 2, h, d / 2), (s * w / 2, r - .05, 0)], [(0, 1, 2) if s < 0 else (1, 0, 2)], [(0, 0), (d, 0), (d / 2, r - h)], (s, 0, 0))
    S.cyl('roof', (-w / 2 - .5, r + .02, 0), (w / 2 + .5, r + .02, 0), .07, 6)
    for i, k in enumerate((-.30, .02, .32)):
        u = k * w; N_('win' if i in lit else 'dark', u - .42, u + .42, 1.0, 2.0, -d / 2 - .004); [box('wood', a, b, c, e_, -d / 2 - .05, -d / 2, 'blrud') for a, b, c, e_ in ((u - .48, u - .42, .94, 2.06), (u + .42, u + .48, .94, 2.06), (u - .42, u + .42, 2.0, 2.06), (u - .42, u + .42, .94, 1.0), (u - .02, u + .02, 1.0, 2.0))]; [box('wood', u + e - .006, u + e + .006, 1.0, 2.0, -d / 2 - .02, -d / 2 - .006, 'blr') for e in (-.28, -.14, .14, .28)]
    S.moved(n0, turn=(0, turn, 0), at=(x, YD, z)); S.lm = o
def beyond():
    o = lm(.12); flat('earth', -40, 40, ZW, 31.0, YD - .01); flat('earth', -40, 40, 31.0, 36.0, YD - .03); flat('grass', -40, 40, 36.0, 62.0, YD - .01); [flat('earth', *sorted((s * XW, s * 40)), 0, ZW, YD - .01) for s in (-1, 1)]; S.lm = o
    kuti(-7.4, 41.0, 16, 6.2, 4.4, (1,)); kuti(8.6, 50.0, -12, 7.0, 4.6, (0, 1)); kuti(19.5, 40.0, -28, 6.0, 4.4, (1,)); kuti(-21.5, 46.0, 24, 6.6, 4.6, (2,)); kuti(1.2, 58.0, 4, 6.4, 4.4, (2,))
    for x, z in ((3.9, 31.2), (-17.5, 31.2)): S.cyl('iron', (x, YD, z), (x, 4.9, z), .055, 7, r2=.038); S.tube('iron', [(x, 4.85, z), (x, 5.05, z + .2), (x, 5.1, z + 1.0)], .025, 5); box('iron', x - .09, x + .09, 5.05, 5.13, z + .9, z + 1.5, 'fbudlr'); under('far', x - .07, x + .07, z + .98, z + 1.46, 5.046)
def build():
    porch(); facade(); pillars(); gable(); ground(); wall(); gate(); beyond()
    for s in (-1, 1): [hedge(s * 2.05, a, b) for a, b in ((10.40, 11.40), (12.60, 16.40), (17.60, 21.40), (22.60, 26.10))]
    for i, (z, t, h) in enumerate(((12.0, 20, 1.95), (17.0, 200, 2.10), (22.0, 110, 1.90))): tree(-2.05, z, t, h); tree(2.05, z, t + 150, h * .97)
    for x, z in ((3.4, 11.4), (1.78, 15.5), (1.78, 20.5)): post(x, z); post(-x, z)
    bz = 2.0 + 7.6
    for x, z, t in ((-9.55, bz - .4, 0), (9.55, bz - .4, 0), (-4.6, bz + 1.3, 0), (4.6, bz + 1.3, 0), (-9.55, -10.1, 90), (9.55, -10.1, 90), (-9.55, -24.65, 0), (9.55, -24.65, 0)): sema(x, z, t)
def outside():
    """what its light knows of: the hall itself and its roofs, the light of the open doors, the cheek walls, the trees"""
    S.page = 9; S.lm = .1; box('cream', -7, 7, YD, 7.2, -22.4, 2.0, 'fblru'); F('door', -1.15, 1.15, .02, 3.75, ZF + .004)
    for s in (-1, 1): q('red', (s * 7.6, 5.5, 3.3), (s * 7.6, 5.5, 7.0), (0, 8.2, 7.0), (0, 8.2, 3.3)); S.poly('white', [(6.22, 0), (9.53, 0), (9.53, .5), (8.58, .5), (6.42, 1.9), (6.22, 1.9)], (s * 2.5 + (.55 if s > 0 else 0), YD, 0), (0, 0, 1), (0, 1, 0), depth=.55, back=True)
    for x, z, r in ((-13, 18, 2.4), (-7, 21, 2.2), (6.5, 21.5, 2.4), (12.5, 19, 2.6), (-14, 8, 2.4), (14, 6, 2.6), (-12, 33, 2.8), (13, 34, 3.0)): S.lathe('dark', (x, YD + 2.4, z), 'y', [(.01, 0), (r, 1.2), (r * .9, 3.0), (.01, 5)], 8); S.cyl('dark', (x, YD, z), (x, YD + 3, z), .18, 6)
TOP, PAGES, SKYK, SKYF = .13, 1, .10, G + 'dusk.hdr'; SUN, POW, COL = (0, 1, 0), 0.0, (1, 1, 1); FILL = ((.0016, .0020, .0032), 3.2); DIM = True
OUT, KEY = 'court', 'ph_court'; ENV = [(0, .6, 15.0)]; ENVX = 0.0; SIZES = {'wtcarving.png': (1024, 1024), 'hedgelf.png': (512, 512), 'grass.png': (1024, 1024)}
C = dict(a=((0, 1.62, 5.7), (0, -.9, 13.0)), b=((0, 1.62, 5.7), (0, 2.1, 27.0)), c=((0, .55, 14.5), (0, 2.6, 2.5)), d=((.4, .2, 18.5), (-1.6, .1, 26.5)), e=((-.5, .2, 11.2), (2.2, -.6, 14.4)), f=((1.0, 1.6, 5.2), (-2.6, 2.4, 2.5)), g=((0, 1.7, 21.5), (0, 2.6, 27)), h=((3.2, .2, 9.4), (4.6, -.6, 11.2)))
if __name__ == '__main__': import set; set.run(globals())
