"""yard.py · LERSI CHIN'S YARD AND THE WAY TO IT, AS SUCH A COUNTRY COMPOUND REALLY IS (1 Jan 2027, Chad's R391, R363, R392): the red-earth yard with its worn ways, the old teak house on stilts, the waiting sala under its red iron roof, the master's newer concrete room, the gate with its sign, the low wall and the wire, the spirit house,
the shelter by the road, the lane up the dyke, the road with its poles. Every wall, post, roof, step, bench, jar and pole stands where his stood (src/chapters/e4/e4c1.js, buildCompound); his sign, cars, trees, puddles, rice, the tree's dresses, the washing, the hammock, the mat and everybody in it stay his.
From photographs (kept on the working machine only): the vernacular houses of the Sirindhorn centre and of the Thailand Foundation (boards standing in frames between posts, the steep tiled gable with its bargeboards, the stair to the open chan), a cyclist's roads and villages of the north-east (salas with slatted benches and bare rafters under red iron, board houses on posts over grass, a red yard by the road, concrete poles with their brackets).
   python yard.py look|bake|out|env|behind [camera ..]      PART=room: the receiving room's outside, a place of its own (it is set aside while he is inside it)"""
import sys, os, math, random; sys.path.insert(0, '/home/user/Encounters/tools/stage'); sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from kit import *; from PIL import Image
G = '/home/user/gm/'; TX = '/home/user/tx/'; T2 = G + 'tx/'; PART = os.environ.get('PART', 'yard')
def lin(h): c = A([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def tint(h, tex): a = np.asarray(Image.open(tex).convert('RGB').resize((64, 64), Image.BOX)).astype(float) / 255; a = np.where(a < .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).mean((0, 1)); return tuple((lin(h) / a).tolist())
def scan(n, h, tile, rough=.8, bump=.7, one=False, **k): f = (T2 + n + '_diff_1k.jpg', T2 + n + '_nor_gl_1k.jpg') if one else (TX + n + '_diff.jpg', TX + n + '_nor_gl.jpg'); return dict(tex=f[0], nor=f[1], tile=(tile, tile), col=tint(h, f[0]), rough=rough, bump=bump, **k)
P = lambda h, rough=.75, t=3.0, **k: scan('painted_plaster_wall', h, t, rough, .6, True, **k); flat = lambda h, rough=.5, **k: dict(col=tuple(lin(h).tolist()), rough=rough, **k)
M = dict(earth=scan('red_laterite_soil_stones', '#7f4832', 3.3, .95, 1.0, wash=1, dirt=.35), track=scan('red_mud_stones', '#85523d', 3.7, .95, .9, wash=1, dirt=.35), verge=dict(tex=G + 'grass.png', tile=(2.4, 2.4), col=tint('#5c7838', G + 'grass.png'), rough=.95, wash=1, dirt=.3), grass=dict(tex=G + 'grass.png', tile=(3, 3), col=(.80, .62, 1.5), rough=.95, dirt=.4),
         asphalt=scan('worn_asphalt', '#5d5854', 4.4, .9, .9, dirt=.4), lanew=flat('#cfcabb', .8, dirt=.9), laney=flat('#c39a35', .8, dirt=.9), gravel=scan('red_dirt_mud_01', '#8d6a55', 2.2, .95, 1.0, dirt=.3),
         conc=scan('grey_plaster_03', '#9a968d', 2.6, .88, .6), polish=scan('grey_plaster_03', '#d0cdc3', 3.2, .32, .25, dirt=.4, lift=1.9), white=P('#b6b4ab', .72, 2.6), cap=P('#9e2b20', .55, 2.0), green=P('#aed6c9', .78, 3.0), lowg=P('#7f9a8c', .7, 2.5),
         boards=scan('weathered_planks', '#6a5140', 1.7, .85, 1.0, dirt=.6), deck=scan('dark_wooden_planks', '#6b5443', 1.6, .75, .9, dirt=.4), beam=scan('old_planks_02', '#665240', 1.3, .85, .8, dirt=.45), teak=scan('old_planks_02', '#7a5338', 1.2, .6, .6, dirt=.3), hard=scan('old_planks_02', '#8a5d3c', 1.1, .42, .4, dirt=.2),
         tile=scan('clay_roof_tiles', '#7a4a38', 2.3, .85, 1.0, dirt=.8), zinc=scan('corrugated_iron_02', '#a3a6a2', 2.0, .5, 1.0, dirt=.9), zincr=scan('corrugated_iron_02', '#96382a', 2.0, .5, 1.0, dirt=.8), under=scan('corrugated_iron_02', '#8b7f78', 2.0, .6, .8, dirt=.3), ironw=flat('#d8d4c8', .5), ridge=flat('#87301f', .5), cement=flat('#8f8a80', .85),
         steel=dict(col=(.55, .57, .58), rough=.38, metal=.8), dsteel=flat('#565b5e', .5, metal=.4), iron=flat('#2f5c46', .45), rust=scan('rusty_metal_02', '#6b4b38', 1.4, .85, .7, dirt=.2), dark=flat('#15120f', .9), room=flat('#2a211a', .9), black=flat('#1b1c1d', .5), rubber=flat('#181818', .7),
         glass=dict(col=(.05, .075, .08), rough=.08, kind='glass'), louv=flat('#8fa0a2', .18), alu=flat('#a9aeaf', .4, metal=.6), bamboo=scan('old_planks_02', '#a98b55', .9, .55, .4, dirt=.2), jar=flat('#4a2716', .22), jarw=flat('#4f6168', .06), fridge=flat('#d9d3bf', .35), sack=flat('#dcd6c4', .92), porc=flat('#dad6cc', .25), stone=P('#b5ab99', .85, 2.0),
         red=flat('#a02c1e', .6), gold=dict(col=tuple(lin('#c2933a').tolist()), rough=.35, metal=.7), soda=flat('#b3121c', .1), flower=flat('#e9a423', .8), jas=flat('#efe9d6', .8), leafy=flat('#3e5a2c', .8), ash=flat('#77716a', .95), cloth=flat('#a8262b', .9))
S = Set(M, dens=26, cut=6.0); q, box = S.q, S.box; R0 = random.Random(41); X3 = np.cross
FX0, FX1, FZ0, FZ1 = -16, 14, -13, 8; MX0, MX1, MZ0, MZ1 = -18.2, 16.2, -15.2, 9.4; WY = -.40; BK = 2.4; RY, RZ0, RZ1 = .8, 17.6, 24.4; GX = 2.1; GZ = 8.0
def lm(k): o, S.lm = S.lm, k; return o
def up(m, x0, x1, z0, z1, y): q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0))
def down(m, x0, x1, z0, z1, y): q(m, (x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1))
def bar(m, a, b, w, h, top=(0, 1, 0), ends=True):
    """a member from one point to another, its grain along it"""
    a, b = A(a, float), A(b, float); d = unit(b - a); r = unit(X3(d, A(top, float))); u = X3(r, d); K = [(-1, -1), (1, -1), (1, 1), (-1, 1)]; pa = [a + r * w / 2 * s + u * h / 2 * t for s, t in K]; pb = [p + (b - a) for p in pa]; t_ = lambda v: tuple(float(c) for c in v)
    for i in range(4): j = (i + 1) % 4; q(m, t_(pa[j]), t_(pa[i]), t_(pb[i]), t_(pb[j]))
    if ends: q(m, *[t_(pb[i]) for i in (3, 2, 1, 0)]); q(m, *[t_(pa[i]) for i in (0, 1, 2, 3)])
def rects(m, x0, x1, y0, y1, holes, z=0.0):
    """a wall that faces +z with its openings left out"""
    xs = sorted({x0, x1, *[min(max(v, x0), x1) for h in holes for v in (h[0], h[2])]})
    for a, b in zip(xs, xs[1:]):
        y = y0
        for h in sorted((h for h in holes if h[0] < (a + b) / 2 < h[2]), key=lambda h: h[1]):
            if h[1] > y + .002: q(m, (a, y, z), (b, y, z), (b, h[1], z), (a, h[1], z))
            y = max(y, h[3])
        if y < y1 - .002: q(m, (a, y, z), (b, y, z), (b, y1, z), (a, y1, z))
def reveal(h, d, m, fl=None):
    a, b, c, e = h; q(m, (a, b, 0), (a, b, -d), (a, e, -d), (a, e, 0)); q(m, (c, b, -d), (c, b, 0), (c, e, 0), (c, e, -d)); q(fl or m, (a, b, 0), (a, b, -d), (c, b, -d), (c, b, 0)) if 0 else q(fl or m, (a, b, 0), (c, b, 0), (c, b, -d), (a, b, -d)); q(m, (a, e, -d), (c, e, -d), (c, e, 0), (a, e, 0))
def blob(m, x, y, z, w, h, d, p=2.6, turn=0, nu=14, nv=8):
    """a rounded thing (a sack, a cushion, a stone): smooth, `p` how square"""
    sg = lambda v, e: math.copysign(abs(v) ** e, v); V, N, UV, F = [], [], [], []; e = 2 / p
    for j in range(nv + 1):
        t = -math.pi / 2 + math.pi * j / nv
        for i in range(nu + 1): a = 2 * math.pi * i / nu; V.append((w / 2 * sg(math.cos(t), e) * sg(math.cos(a), e), h / 2 * sg(math.sin(t), e), d / 2 * sg(math.cos(t), e) * sg(math.sin(a), e))); N.append(tuple(unit((math.cos(t) * math.cos(a) / w, math.sin(t) / h, math.cos(t) * math.sin(a) / d)))); UV.append((i / nu * (w + d), j / nv * (h + w) / 2))
    for j in range(nv):
        for i in range(nu): a = j * (nu + 1) + i; b = a + 1; c = a + nu + 2; e_ = a + nu + 1; F.append((a, e_, c, b))
    n0 = len(S.C); S.chart(m, V, F, UV, N); S.moved(n0, turn=(0, turn, 0), at=(x, y, z))
def ways(p):
    """WHAT FEET, TYRES AND WATER LEAVE ON RED EARTH: laid into its light (kit.sheet, `wash`): how much of each colour stays, a point at a time"""
    x, z = p[..., 0], p[..., 2]; n1 = lattice(np.stack([x * .9, x * 0 + 3, z * .9], -1).astype(np.float32), 5); n2 = lattice(np.stack([x * 2.7, x * 0 + 9, z * 2.7], -1).astype(np.float32), 7); n3 = lattice(np.stack([x * .23, x * 0 + 1, z * .23], -1).astype(np.float32), 3); k = np.ones(p.shape, np.float32); S_ = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
    def seg(x0, z0, x1, z1): dx, dz = x1 - x0, z1 - z0; L = dx * dx + dz * dz + 1e-9; t = np.clip(((x - x0) * dx + (z - z0) * dz) / L, 0, 1); return np.hypot(x - x0 - t * dx, z - z0 - t * dz)
    def lay(v, c): nonlocal k; k = k * (1 - v[..., None] * (1 - A(c, np.float32)))
    lay(.8 * S_(.35, .75, n3), (.84, .86, .88)); lay(.5 * S_(.5, .9, n1), (1.14, 1.10, 1.02))
    for s, w in (((0, 9.4, 0, 1.0), 1.25), ((1.8, -1.6, 7.5, -4.2), .75), ((-2.2, -1.4, -4.2, -6.0), .68), ((.6, 7.8, 8.6, 5.0), 1.1), ((-1.6, 1.0, -4.8, 5.0), .5)): d = seg(*s) + (n1 - .5) * .7 + (n2 - .5) * .25; lay(.95 * (1 - S_(w * .55, w * 1.15, d)), (1.16, 1.10, 1.04)); lay(.5 * (1 - S_(.0, .30, np.abs(d - w * 1.05))), (.78, .76, .74))      # (trodden: paler and smooth, the loose earth heaped darker along it)
    for o in (-.78, .78): r = np.abs(x - o - .10 * np.sin(z * .6)) + (n2 - .5) * .10; on = S_(7.0, 9.0, z) * (1 - S_(17.2, 18.2, z)); lay(on * (1 - S_(.09, .24, r)), (.66, .64, .62)); lay(on * (1 - S_(.0, .09, np.abs(r - .25))) * .6, (1.18, 1.12, 1.06))      # (two ruts up the lane)
    for px, pz, rx, rz in ((-1.2, 4.2, 1.3, .6), (1.6, 6.4, .9, .45), (-.4, 11.5, 1.5, .7), (5.6, 2.4, 1.1, .5), (-4.2, -.6, .8, .4), (3.6, -5.2, 1.0, .5), (-2.0, 9.4, .7, .35), (1.2, 12.6, 1.2, .55)): lay(1 - S_(.85, 1.75, np.hypot((x - px) / rx, (z - pz) / rz) + (n2 - .5) * .5), (.52, .50, .50))      # (the earth wet round his puddles)
    for tx, tz, r in ((2.4, -10.4, 3.2), (10.6, -.7, 4.2), (-9.2, 2.6, 2.4)): lay(.8 * (1 - S_(r * .3, r, np.hypot(x - tx, z - tz) + (n1 - .5) * 1.4)), (.72, .78, .70))      # (leaf mould under the trees)
    e = np.minimum(np.minimum(x - FX0, FX1 - x), np.minimum(z - FZ0, np.where(np.abs(x) < 3, 9, FZ1 - z))) + (n1 - .5) * 1.1 + (n2 - .5) * .4; lay((z < 9.3) * (1 - S_(.1, 1.3, e)), (.62, .80, .50)); return np.clip(k, .28, 1.45)
S.wash = ways
# ================================================================ THE GROUND, THE LANE, THE ROAD
def bank(m, *p):
    """a sloping piece of ground: it faces up whichever way its corners were named"""
    a, b, c, d = (A(v, float) for v in p); q(m, *(p if X3(b - a, d - a)[1] > 0 else p[::-1]))
def ground():
    o = lm(1.0); up('earth', MX0, MX1, MZ0, MZ1, 0); x0, x1, z0, z1 = MX0, MX1, MZ0, MZ1; S.lm = .5
    bank('verge', (x1, 0, z0), (x0, 0, z0), (x0 - BK, WY, z0 - BK), (x1 + BK, WY, z0 - BK)); bank('verge', (x0, 0, z0), (x0, 0, z1), (x0 - BK, WY, z1 + BK), (x0 - BK, WY, z0 - BK)); bank('verge', (x1, 0, z1), (x1, 0, z0), (x1 + BK, WY, z0 - BK), (x1 + BK, WY, z1 + BK))
    bank('verge', (x0, 0, z1), (-3.6, 0, z1), (-3.6 - BK, WY, z1 + BK), (x0 - BK, WY, z1 + BK)); bank('verge', (3.6, 0, z1), (x1, 0, z1), (x1 + BK, WY, z1 + BK), (3.6 + BK, WY, z1 + BK))
    S.lm = .9; up('track', -3.6, 3.6, z1, 13.5, .003); bank('track', (-3.6, RY, RZ0), (3.6, RY, RZ0), (3.6, .003, 13.5), (-3.6, .003, 13.5)); S.lm = .5
    for s in (-1, 1):
        a, b, c = s * 3.6, s * 5.2, s * (3.6 + BK); W = ((a, 0, z1), (a, 0, 13.5), (b, WY, 13.5), (c, WY, z1 + BK)); V = ((a, 0, 13.5), (a, RY, RZ0), (b, WY, RZ0 - 1.6), (b, WY, 13.5)); [bank('verge', *w) for w in (W, V)]
    for a, b, k in ((-150, -66, .10), (-66, -30, .22), (-30, 30, .5), (30, 66, .22), (66, 150, .10)):
        S.lm = k; up('asphalt', a, b, RZ0 + .30, RZ1 - .30, RY); up('gravel', a, b, RZ0, RZ0 + .30, RY - .004); up('gravel', a, b, RZ1 - .30, RZ1, RY - .004); bank('grass', (a, WY, RZ1 + 1.9), (b, WY, RZ1 + 1.9), (b, RY, RZ1), (a, RY, RZ1)); S.lm = k
        for u, v in ((a, min(b, -3.6)), (max(a, 3.6), b)):
            if v > u: bank('grass', (v, WY, RZ0 - 1.9), (u, WY, RZ0 - 1.9), (u, RY, RZ0), (v, RY, RZ0))
        S.lm = k * .7; [up('lanew', a, b, z - .06, z + .06, RY + .012) for z in (RZ0 + .42, RZ1 - .42)]; x = math.ceil(a / 6) * 6
        while x < b: up('laney', x, min(x + 3, b), 20.95, 21.05, RY + .012); x += 6
    S.lm = o
# ================================================================ THE OLD HOUSE ON STILTS
def post(x, z, h, r=.115): S.lathe('conc', (x, 0, z), 'y', [(r + .11, 0), (r + .10, .10), (r + .04, .15), (r, .16)], 12); S.cyl('beam', (x, .15, z), (x, h, z), r, 12, r2=r * .94, caps=False)
def pakon(L, H, holes, door=None):
    """a wall of the old kind: boards standing between posts, a rail over and under, its openings framed"""
    rects('boards', -L / 2, L / 2, 0, H, holes + ([door] if door else [])); hit = lambda a, b: any(h[0] - .09 < b and h[2] + .09 > a for h in holes + ([door] if door else []))
    for y, h in ((0, .15), (H - .13, .13)): [box('beam', a, b, y, y + h, 0, .034, 'fudlr', b=.004) for a, b in ([(-L / 2, door[0]), (door[2], L / 2)] if door and y == 0 else [(-L / 2, L / 2)])]
    n = max(1, round(L / .8)); [box('beam', x - .032, x + .032, .15, H - .13, 0, .026, 'flr', b=.004) for x in (-L / 2 + L * i / n for i in range(n + 1)) if not hit(x - .032, x + .032)]
    for h in holes + ([door] if door else []):
        a, b, c, e = h; d = .09; reveal(h, d, 'beam'); q('room', (a, b, -.9), (c, b, -.9), (c, e, -.9), (a, e, -.9)); [q('room', *v) for v in (((a, b, -d), (a, b, -.9), (a, e, -.9), (a, e, -d)), ((c, b, -.9), (c, b, -d), (c, e, -d), (c, e, -.9)), ((a, b, -d), (c, b, -d), (c, b, -.9), (a, b, -.9)), ((a, e, -.9), (c, e, -.9), (c, e, -d), (a, e, -d)))]
        [box('teak', *u, 0, .048, 'fudlr', b=.006) for u in ((a - .08, a, b - .02, e + .08), (c, c + .08, b - .02, e + .08), (a, c, e, e + .08))]
        if h is door: continue
        box('teak', a - .12, c + .12, b - .07, b, 0, .09, 'fudlr', b=.008); n = 6; w = (c - a) / n      # (the sill; the low balustrade in the window's foot)
        bar('teak', (a, b + .34, -.045), (c, b + .34, -.045), .035, .035, ends=False); [S.lathe('teak', (a + w * (i + .5), b, -.045), 'y', [(.014, 0), (.014, .05), (.024, .12), (.012, .18), (.024, .24), (.014, .30), (.014, .33)], 7) for i in range(n)]
def leaf(w, h, x, y, z, turn, side):
    """a window's or a door's wing, hung at its edge, two panels sunk in it"""
    n0 = len(S.C); a, b = (0, w) if side > 0 else (-w, 0); box('teak', a, b, 0, h, -.018, .018, 'fbudlr', b=.004)
    for s in (1, -1):
        for y0, y1 in ((.07, h * .47), (h * .53, h - .07)): n1 = len(S.C); q('boards', (a + .07, y0, .0195), (b - .07, y0, .0195), (b - .07, y1, .0195), (a + .07, y1, .0195)); [box('teak', *u, .018, .030, 'fudlr') for u in ((a + .06, a + .075, y0, y1), (b - .075, b - .06, y0, y1), (a + .06, b - .06, y1, y1 + .015), (a + .06, b - .06, y0 - .015, y0))]; S.moved(n1, turn=(0, 180, 0), about=((a + b) / 2, 0, 0)) if s < 0 else None
    S.moved(n0, turn=(0, turn, 0), at=(x, y, z))
def house():
    x0, x1, z0, z1, fl, ev, rd, vx = -13.4, -8.6, -10.9, -4.3, 2.5, 5.1, 7.5, -6.6; xc = (x0 + x1) / 2; zc = (z0 + z1) / 2; zs = (-10.75, -8.55, -6.45, -4.45); o = lm(.8)
    for x in (-13.25, -11.65, -10.05, -8.75): [post(x, z, fl - .2) for z in zs]
    for x in (-7.6, -6.7): [post(x, z, fl - .2, .09) for z in (-6.45, -4.45)]
    for z in zs: bar('beam', (x0 - .3, fl - .10, z), (vx + .25 if z > -7 else x1 + .3, fl - .10, z), .15, .20)
    for i in range(9): x = x0 + .1 + i * .58; bar('beam', (x, fl + .03, z0 - .25), (x, fl + .03, z1 + .25), .07, .10)
    down('deck', x0 - .2, x1 + .2, z0 - .2, z1 + .2, fl + .045); box('teak', x0 - .22, x1 + .22, fl + .04, fl + .16, z0 - .22, z1 + .22, 'fblr', b=.01); up('deck', x0 - .2, x1 + .2, z0 - .2, z1 + .2, fl + .14)
    n = 16; w = 2.6 / n; [box('deck', x1, vx + .06, fl + .05, fl + .12, -6.75 + i * w + .004, -6.75 + (i + 1) * w - .004, 'udfbr', b=.004) for i in range(n)]; [bar('beam', (x, fl + .0, -6.78), (x, fl + .0, -4.12), .08, .10) for x in (-8.3, -7.5, -6.72)]      # (the open chan, board by board)
    R = [((x1 + .1, -4.18), (vx, -4.18)), ((vx, -4.18), (vx, -5.40)), ((vx, -6.60), (vx, -6.74)), ((vx, -6.74), (x1 + .1, -6.74))]
    for (a, c), (b, d) in R:
        L = math.hypot(b - a, d - c); k = max(1, round(L / .17)); [bar('beam', (e, fl + .1, f), (e, fl + 1.02, f), .075, .075) for e, f in ((a, c), (b, d))]; bar('teak', (a, fl + .98, c), (b, fl + .98, d), .07, .05); bar('teak', (a, fl + .24, c), (b, fl + .24, d), .05, .04)
        for i in range(1, k): t = i / k; bar('teak', (a + (b - a) * t, fl + .25, c + (d - c) * t), (a + (b - a) * t, fl + .96, c + (d - c) * t), .03, .03, ends=False)
    for s in (-6.52, -5.48): bar('beam', (vx + .02, fl - .02, s), (vx + 2.62, .02, s), .055, .20)      # the stair
    for i in range(9): x = vx + .25 + i * .28; y = fl - (i + 1) * fl / 9 + .02; box('teak', x - .16, x + .16, y - .02, y + .02, -6.52, -5.48, 'fbudlr', b=.006)
    for s in (-6.55, -5.45): bar('teak', (vx, fl + .98, s), (vx + 2.45, .98, s), .05, .06); [bar('teak', (vx + t * 2.5, fl * (1 - t) + .02, s), (vx + t * 2.5, fl * (1 - t) + .96, s), .045, .045, ends=False) for t in (.33, .66, .97)]
    wy = fl + .14; wh = ev - wy
    for L, holes, door, turn, at in ((6.6, [(-1.6, .9, -.6, 2.0), (.8, .9, 1.8, 2.0)], None, -90, (x0, wy, zc)), (6.6, [(.8, .9, 1.8, 2.0)], (-2.6, 0, -1.7, 2.0), 90, (x1, wy, zc)), (4.8, [(-1.6, .9, -.6, 2.0), (.6, .9, 1.6, 2.0)], None, 0, (xc, wy, z1)), (4.8, [], None, 180, (xc, wy, z0))): n0 = len(S.C); pakon(L, wh, holes, door); S.moved(n0, turn=(0, turn, 0), at=at)
    for x, s in ((-12.6, -1), (-11.6, 1), (-10.4, -1), (-9.4, 1)): leaf(.5, 1.08, x, wy + .91, z1 + .055, (170 if s < 0 else -170) * 1, -s)
    leaf(.88, 1.98, x1 + .06, wy + .01, zc + 2.60, 8, 1)
    # the roof: steep, hollowed a little as the old ones are, tiles; rafters under its feet; the bargeboards with their flame at the foot; the gable boarded
    oz = .5; hw = xc - (x0 - .7); ye = ev - .25; prof = [(1.0, 0.0), (.80, .145), (.58, .33), (.34, .575), (.14, .82), (0, 1.0)]; PT = [(hw * a, ye + (rd - ye) * b) for a, b in prof]; S.lm = .7
    for s in (-1, 1):
        for (a, ya), (b, yb) in zip(PT, PT[1:]):
            p = [(xc + s * a, ya, z1 + oz), (xc + s * a, ya, z0 - oz), (xc + s * b, yb, z0 - oz), (xc + s * b, yb, z1 + oz)]; q('tile', *(p if s > 0 else [p[1], p[0], p[3], p[2]])); d = [(u, v - .07, w_) for u, v, w_ in p]; q('deck', *([d[1], d[0], d[3], d[2]] if s > 0 else d))
        a, ya = PT[0]; q('beam', *([(xc + s * a, ya - .07, z1 + oz), (xc + s * a, ya - .07, z0 - oz), (xc + s * a, ya, z0 - oz), (xc + s * a, ya, z1 + oz)] if s > 0 else [(xc + s * a, ya - .07, z0 - oz), (xc + s * a, ya - .07, z1 + oz), (xc + s * a, ya, z1 + oz), (xc + s * a, ya, z0 - oz)]))
        for i in range(12): z = z0 - .3 + i * (z1 - z0 + .6) / 11; bar('beam', (xc + s * (PT[0][0] - .04), PT[0][1] - .12, z), (xc + s * (x1 - xc - .05), PT[1][1] - .10, z), .05, .09)
        for f, zf in ((1, z1 + oz + .005), (-1, z0 - oz - .005)):
            out = [(a + .07, y + .03) for a, y in PT]; inn = [(a - .11, y - .13) for a, y in PT]; inn[-1] = (0, PT[-1][1] - .30); out[-1] = (0, PT[-1][1] + .14); pts = out + inn[::-1]; pts = [(a + .30, ya + .30) for a, ya in PT[:1]] + [(PT[0][0] + .17, PT[0][1] + .09)] + pts[1:-1] + [(PT[0][0] - .05, PT[0][1] - .18), (PT[0][0] + .15, PT[0][1] - .10), (PT[0][0] + .24, PT[0][1] + .06)]
            pts = [(s * f * a, y - ye) for a, y in pts]; S.poly('teak', pts if sum(a[0] * b[1] - a[1] * b[0] for a, b in zip(pts, pts[1:] + pts[:1])) > 0 else pts[::-1], (xc, ye, zf + f * .045), (f, 0, 0), (0, 1, 0), depth=.05, back=True)
    bar('cement', (xc, rd + .045, z0 - oz), (xc, rd + .045, z1 + oz), .24, .10)
    for f, zf in ((1, z1), (-1, z0)):
        n0 = len(S.C); W = (x1 - x0) / 2; H = rd - ev - .1; T = [(-W - .35, -.28), (W + .35, -.28), (W * .62, H * .38), (W * .30, H * .70), (0, H), (-W * .30, H * .70), (-W * .62, H * .38)]; S.poly('boards', T, (0, 0, .004), (1, 0, 0), (0, 1, 0)); box('beam', -W - .25, W + .25, -.06, .09, 0, .06, 'fud', b=.006)
        for a in (-60, -32, 0, 32, 60): r = math.radians(a); L = H * (.94 if a == 0 else .80 if abs(a) < 40 else .78); bar('beam', (0, .08, .02), (math.sin(r) * L, .08 + math.cos(r) * L * .93, .02), .05, .035, top=(0, 0, 1), ends=False)
        S.lathe('beam', (0, .09, .02), 'z', [(.30, 0), (.28, .025), (.0, .03)], 14, arc=(0, math.pi)); S.moved(n0, turn=(0, 0 if f > 0 else 180, 0), at=(xc, ev, zf))
    S.lm = o; under()
def jar(x, z, k=1.0):
    S.lathe('jar', (x, 0, z), 'y', [(a * k, b * k) for a, b in ((.20, 0), (.21, .02), (.30, .16), (.355, .34), (.36, .44), (.325, .56), (.25, .655), (.215, .68), (.235, .705), (.235, .725), (.20, .72))], 22); S.lathe('alu', (x, .725 * k, z), 'y', [(.255 * k, 0), (.255 * k, .012), (.20 * k, .035), (.05 * k, .055), (.035 * k, .075), (.0, .08)], 20)
def under():
    """where the family lives in the day: the bamboo bed, the jars, the old refrigerator, the television's cabinet, sacks of rice"""
    o = lm(1.2); cx, cz = -11.0, -7.6
    for a, b in ((-.88, -.38), (.88, -.38), (-.88, .38), (.88, .38)): S.cyl('bamboo', (cx + a, 0, cz + b), (cx + a, .47, cz + b), .042, 9)
    for b in (-.38, .38): S.cyl('bamboo', (cx - .95, .40, cz + b), (cx + .95, .40, cz + b), .036, 9)
    for a in (-.88, 0, .88): S.cyl('bamboo', (cx + a, .435, cz - .47), (cx + a, .435, cz + .47), .028, 8)
    n = 20; [box('bamboo', cx - .95, cx + .95, .462, .478, cz - .47 + .94 * i / n + .004, cz - .47 + .94 * (i + 1) / n - .004, 'fbudlr', b=.005) for i in range(n)]
    jar(-13.0, -5.0); jar(-12.4, -4.7, .85); jar(-6.2, -9.6, .9)
    x, z = -13.0, -10.4; box('fridge', x - .31, x + .31, .07, 1.50, z - .31, z + .27, 'fbulr', b=.02); box('fridge', x - .31, x + .31, .07, 1.06, z + .28, z + .325, 'fudlr', b=.022); box('fridge', x - .31, x + .31, 1.075, 1.50, z + .28, z + .325, 'fudlr', b=.022); box('black', x - .28, x + .28, 0, .07, z - .28, z + .25, 'flr'); [box('steel', x + .24, x + .262, a, b, z + .325, z + .36, 'fudlr', b=.006) for a, b in ((.78, 1.0), (1.13, 1.32))]
    x, z = -8.95, -10.45; box('teak', x - .45, x + .45, .06, .54, z - .22, z + .225, 'udlrfb', b=.008); [box('teak', x + a + .01, x + a + .43, .09, .50, z + .225, z + .245, 'fudlr', b=.006) for a in (-.44, 0)]; [S.lathe('steel', (x + a, .30, z + .245), 'z', [(.012, 0), (.014, .012), (0, .018)], 8) for a in (-.05, .05)]; [box('black', x + a - .03, x + a + .03, 0, .06, z - .2, z + .2, 'flr') for a in (-.4, .4)]
    box('black', x - .33, x + .33, .55, 1.01, z - .17, z + .165, 'udlrb', b=.02); rects('black', x - .33, x + .33, .55, 1.01, [(x - .265, .625, x + .265, .955)], z + .187); [box('black', *u, z + .165, z + .187, 'udlr') for u in ((x - .33, x + .33, .55, .625), (x - .33, x + .33, .955, 1.01), (x - .33, x - .265, .625, .955), (x + .265, x + .33, .625, .955))]
    for a, b, c, t in ((-6.95, .14, -10.2, 4), (-6.95, .14, -9.78, -6), (-6.97, .41, -10.0, 9)): blob('sack', a, b, c, .74, .29, .44, 3.2, t)
    for a, b, c, t in ((-7.6, -8.9, .5, 20), (-7.2, -8.6, .42, -15)): S.lathe('bamboo', (a, 0, b), 'y', [(c * .30, 0), (c * .42, .10), (c * .5, .20), (c * .46, .205), (c * .38, .10), (0, .03)], 16)      # (two winnowing baskets)
    for s in (-13.6, -8.4): bar('beam', (s, 0, -11.9), (s, 2.12, -11.9), .07, .07)      # (the washing line's two poles; the line and the washing are his)
    S.lm = o
# ================================================================ THE WAITING SALA
def sala():
    x0, x1, z0, z1, h = -3.0, 3.0, -4.0, 0.0, .32; o = lm(1.0); box('conc', x0, x1, 0, h, z0, z1, 'ufblr', b=.014); up('polish', x0 + .03, x1 - .03, z0 + .03, z1 - .03, h + .004); [box('conc', -1.1, 1.1, 0, y, a, a + .30, 'ufblr', b=.012) for y, a in ((.22, z1), (.11, z1 + .30))]; [down('conc', x0, x1, z0, z1, 0)] if 0 else None
    for x in (x0 + .15, 0, x1 - .15):
        for z in (z0 + .15, z1 - .15): box('white', x - .09, x + .09, h, 2.86, z - .09, z + .09, 'fblr', b=.012); box('conc', x - .125, x + .125, h, h + .16, z - .125, z + .125, 'ufblr', b=.014); box('white', x - .115, x + .115, 2.76, 2.84, z - .115, z + .115, 'udfblr', b=.008)
    for z in (z0 + .15, z1 - .15): box('white', x0 - .1, x1 + .1, 2.84, 3.0, z - .06, z + .06, 'fbudlr', b=.008)
    for x in (x0 + .15, 0, x1 - .15): box('white', x - .06, x + .06, 2.84, 3.0, z0 + .21, z1 - .21, 'udlr', b=.006)
    ey, ry, a, b, c, d, r0, r1, zc = 3.0, 4.1, -3.6, 3.6, -4.6, .6, -1.6, 1.6, -2.0; rf = .024; S.lm = .9
    for p in (((a, ey, d), (b, ey, d), (r1, ry, zc), (r0, ry, zc)), ((b, ey, c), (a, ey, c), (r0, ry, zc), (r1, ry, zc)), ((a, ey, c), (a, ey, d), (r0, ry, zc)), ((b, ey, d), (b, ey, c), (r1, ry, zc))):
        if len(p) == 4: L = math.dist(p[0], p[1]); H = math.dist(((p[0][0] + p[1][0]) / 2, p[0][1], p[0][2]), ((p[2][0] + p[3][0]) / 2, p[2][1], p[2][2])); t = (L - math.dist(p[2], p[3])) / 2; uv = [(0, 0), (L, 0), (L - t, H), (t, H)]; q('zincr', *p, uv=uv); q('under', *[(x, y - rf, z) for x, y, z in (p[1], p[0], p[3], p[2])], uv=[uv[1], uv[0], uv[3], uv[2]])
        else: L = math.dist(p[0], p[1]); H = math.dist((p[0][0], ey, zc), p[2]); S.chart('zincr', [A(v, float) for v in p], [(0, 1, 2)], [(0, 0), (L, 0), (L / 2, H)], tuple(unit(X3(A(p[1]) - A(p[0]), A(p[2]) - A(p[0]))))); w = [(x, y - rf, z) for x, y, z in (p[1], p[0], p[2])]; S.chart('under', [A(v, float) for v in w], [(0, 1, 2)], [(L, 0), (0, 0), (L / 2, H)], tuple(unit(X3(A(w[1]) - A(w[0]), A(w[2]) - A(w[0])))))
    lo = lambda v, k=.075: (v[0], v[1] - k, v[2])
    for x, z, r in ((a, d, r0), (a, c, r0), (b, d, r1), (b, c, r1)): bar('ironw', lo((x, ey, z)), lo((r, ry, zc)), .05, .09); S.cyl('ridge', (x, ey + .012, z), (r, ry + .012, zc), .055, 8)
    S.cyl('ridge', (r0 - .05, ry + .012, zc), (r1 + .05, ry + .012, zc), .065, 8); bar('ironw', lo((r0, ry, zc)), lo((r1, ry, zc)), .05, .10)
    for x in (-1.55, -.52, .52, 1.55):
        for z in (c, d): bar('ironw', lo((x, ey, z)), lo((x, ry, zc)), .045, .08)
    for k in (.27, .55, .82):
        y = ey + (ry - ey) * k - .045; zA, zB = d + (zc - d) * k, c + (zc - c) * k; xA, xB = a + (r0 - a) * k, b + (r1 - b) * k; [bar('ironw', (xA, y, z), (xB, y, z), .035, .05, ends=False) for z in (zA, zB)]; [bar('ironw', (x, y, zB), (x, y, zA), .035, .05, ends=False) for x in (xA, xB)]
    for z in (c, d): box('white', a, b, ey - .13, ey + .005, z - .015, z + .015, 'fbudlr')
    for x in (a, b): box('white', x - .015, x + .015, ey - .13, ey + .005, c + .015, d - .015, 'udlr')
    S.cyl('ironw', (0, ry - .12, zc), (0, 3.33, zc), .012, 6); S.lathe('ironw', (0, 3.20, zc), 'y', [(.0, 0), (.06, .01), (.10, .04), (.10, .10), (.05, .135), (.0, .14)], 16)      # the ceiling fan
    for k in range(3): n0 = len(S.C); S.poly('ironw', [(.10, -.03), (.30, -.06), (.64, -.065), (.66, .0), (.64, .065), (.30, .06), (.10, .03)], (0, 0, 0), (1, 0, 0), (0, .12, -1), depth=.008, back=True); S.moved(n0, turn=(0, 120 * k + 20, 0), at=(0, 3.255, zc))
    for x in (-1.6, .4):      # the two benches: slats on two frames
        [box('hard', x - .21 + i * .145, x - .21 + i * .145 + .13, h + .415, h + .445, -3.5, -.9, 'fbudlr', b=.008) for i in range(3)]
        for z in (-3.30, -2.2, -1.10): [bar('teak', (x + s * .20, h, z), (x + s * .15, h + .415, z), .055, .055) for s in (-1, 1)]; bar('teak', (x - .19, h + .385, z), (x + .19, h + .385, z), .05, .06); bar('teak', (x - .17, h + .14, z), (x + .17, h + .14, z), .035, .045)
        bar('teak', (x, h + .14, -3.30), (x, h + .14, -1.10), .04, .05)
    x, z = -2.6, -3.6; box('porc', x - .16, x + .16, h, h + .95, z - .16, z + .16, 'ufblr', b=.016); box('black', x - .11, x + .11, h + .60, h + .84, z + .16, z + .164, 'f'); [S.cyl(m_, (x + a, h + .70, z + .165), (x + a, h + .70, z + .215), .012, 7) for a, m_ in ((-.05, 'soda'), (.05, 'louv'))]; box('dsteel', x - .09, x + .09, h + .50, h + .512, z + .16, z + .23, 'fudlr')      # (the water machine; its bottle and its cups stay his)
    S.lm = o
# ================================================================ THE GATE, THE WALL, THE WIRE
def gate():
    o = lm(1.1)
    for s in (-1, 1):
        x = s * GX; box('white', x - .21, x + .21, 0, 2.5, GZ - .21, GZ + .21, 'fblr', b=.016); box('white', x - .25, x + .25, 0, .22, GZ - .25, GZ + .25, 'ufblr', b=.02); box('white', x - .245, x + .245, 2.30, 2.36, GZ - .245, GZ + .245, 'udfblr', b=.012)
        box('cap', x - .29, x + .29, 2.50, 2.58, GZ - .29, GZ + .29, 'udfblr', b=.02); box('cap', x - .22, x + .22, 2.58, 2.65, GZ - .22, GZ + .22, 'ufblr', b=.015); S.lathe('cap', (x, 2.64, GZ), 'y', [(.115, 0), (.13, .03), (.125, .07), (.085, .13), (.045, .18), (.02, .24), (.006, .30)], 16); n0 = len(S.C)      # (a lotus bud on each)
        [box('iron', *u, -.02, .02, 'fbudlr', b=.005) for u in ((-1.78, .0, 1.46, 1.50), (-1.78, 0, .20, .24), (-1.78, -1.74, .16, 1.54), (-.04, 0, .16, 1.54))]; [S.cyl('iron', (-1.78 + .174 * i, .24, 0), (-1.78 + .174 * i, 1.46, 0), .010, 6, caps=False) for i in range(1, 10)]; [S.lathe('iron', (-1.78 + .174 * i, 1.50, 0), 'y', [(.010, 0), (.020, .03), (.012, .07), (.002, .13)], 6) for i in range(1, 10)]; bar('iron', (-1.76, .25, 0), (-.03, 1.45, 0), .03, .012, top=(0, 0, 1))
        S.moved(n0, turn=(0, (180 if s > 0 else 0) + s * 5, 0), at=(s * (GX + .27), 0, GZ - .34))      # (folded back inside, along the wall, as his stood)
    box('white', -GX - .3, GX + .3, 3.02, 3.14, GZ - .08, GZ + .08, 'fbudlr', b=.012); [bar('dsteel', (s * 1.1, 2.80, GZ + .05), (s * 1.1, 3.04, GZ + .05), .05, .03) for s in (-1, 1)]; [box('white', s * GX - .07, s * GX + .07, 2.64, 3.02, GZ - .06, GZ + .06, 'fblr', b=.008) for s in (-1, 1)] if 0 else None
    box('ironw', -1.35, 1.35, 2.18, 3.06, GZ + .035, GZ + .083, 'fbudlr', b=.006); [box('beam', -1.33, 1.33, y, y + .07, GZ - .005, GZ + .035, 'bud', b=.004) for y in (2.26, 2.90)]; [box('beam', x - .035, x + .035, 2.20, 3.04, GZ - .005, GZ + .034, 'blr', b=.004) for x in (-1.28, 0, 1.28)]      # the sign's board: painted iron sheet on a wooden frame, seen from the yard; its face is his
    for a, b in ((GX + .21, FX1), (FX0, -GX - .21)):      # the low wall with its coping, a pier every two and a half metres
        box('white', a, b, 0, .665, FZ1 - .09, FZ1 + .09, 'fblr', b=.008); box('conc', a, b, .64, .70, FZ1 - .125, FZ1 + .125, 'udfblr', b=.012)
    x = FX0
    while x <= FX1 + .01:
        if abs(x) > GX + .3: box('conc', x - .07, x + .07, 0, 1.5, FZ1 - .07, FZ1 + .07, 'ufblr', b=.01)
        x += 2.5
    S.lm = .8; runs = (((FX0, FZ1), (FX0, FZ0)), ((FX0, FZ0), (FX1, FZ0)), ((FX1, FZ0), (FX1, FZ1)))
    for (a, c), (b, d) in runs:
        L = math.hypot(b - a, d - c); n = max(1, round(L / 2.5)); [box('conc', a + (b - a) * i / n - .06, a + (b - a) * i / n + .06, 0, 1.5 + .03 * R0.random(), c + (d - c) * i / n - .06, c + (d - c) * i / n + .06, 'ufblr', b=.01) for i in range(n)]
        for y in (.45, .80, 1.15, 1.42): S.cyl('dsteel', (a, y, c), (b, y, d), .0042, 4, caps=False)
        for i in range(round(L / .42)): t = (i + .5) * .42 / L; y = (.45, .80, 1.15, 1.42)[i % 4]; x, z = a + (b - a) * t, c + (d - c) * t; bar('dsteel', (x - .02, y - .02, z - .02), (x + .02, y + .02, z + .02), .004, .004, ends=False)
    S.lm = o
# ================================================================ THE SPIRIT HOUSE, THE SHELTER, THE POLES
def spirit():
    x, z = -5.4, 5.4; o = lm(1.6); S.lathe('stone', (x, 0, z), 'y', [(.30, 0), (.30, .06), (.24, .10), (.24, .15), (.15, .24), (.125, .40), (.125, .92), (.15, 1.02), (.24, 1.16), (.30, 1.26), (.30, 1.30)], 8, smooth=False)      # a lotus pillar
    box('stone', x - .45, x + .45, 1.30, 1.38, z - .45, z + .45, 'udfblr', b=.014); box('stone', x - .41, x + .41, 1.38, 1.415, z - .41, z + .41, 'ufblr', b=.006)
    for a, b in (((-.42, -.42), (-.42, .42)), ((.42, -.42), (.42, .42)), ((-.42, -.42), (.42, -.42)), ((-.42, .42), (-.16, .42)), ((.16, .42), (.42, .42))):
        L = math.dist(a, b); n = max(1, round(L / .10)); bar('red', (x + a[0], 1.535, z + a[1]), (x + b[0], 1.535, z + b[1]), .022, .022); [S.lathe('gold', (x + a[0] + (b[0] - a[0]) * i / n, 1.415, z + a[1] + (b[1] - a[1]) * i / n), 'y', [(.010, 0), (.016, .03), (.008, .06), (.014, .09), (.008, .115)], 6) for i in range(n + 1)]
    Z = z - .12; box('stone', x - .25, x + .25, 1.415, 1.47, Z - .22, Z + .24, 'ufblr', b=.006); box('red', x - .21, x + .21, 1.47, 1.80, Z - .18, Z + .10, 'blr', b=.004); rects('red', x - .21, x + .21, 1.47, 1.80, [(x - .085, 1.47, x + .085, 1.72)], Z + .10); q('dark', (x - .085, 1.47, Z + .03), (x + .085, 1.47, Z + .03), (x + .085, 1.72, Z + .03), (x - .085, 1.72, Z + .03)); [box('gold', *u, Z + .10, Z + .112, 'fudlr') for u in ((x - .10, x - .085, 1.47, 1.735), (x + .085, x + .10, 1.47, 1.735), (x - .085, x + .085, 1.72, 1.735))]; [S.cyl('gold', (x + a, 1.47, Z + .20), (x + a, 1.80, Z + .20), .013, 8) for a in (-.19, .19)]
    for k, (w, y0, h, dz) in enumerate(((.33, 1.79, .20, .30), (.26, 1.90, .25, .235))):      # a roof in two tiers, gilt along its edges, a horn at the ridge
        for s in (-1, 1): p = [(x + s * w, y0, Z + dz), (x + s * w, y0, Z - dz), (x, y0 + h, Z - dz), (x, y0 + h, Z + dz)]; q('red', *(p if s > 0 else [p[1], p[0], p[3], p[2]])); d = [(a, b - .012, c) for a, b, c in p]; q('gold', *([d[1], d[0], d[3], d[2]] if s > 0 else d)); [bar('gold', (x + s * (w + .03), y0 - .015, Z + f * dz), (x, y0 + h + .012, Z + f * dz), .016, .028) for f in (-1, 1)]; bar('gold', (x + s * w, y0 - .006, Z - dz), (x + s * w, y0 - .006, Z + dz), .016, .022)
        [S.poly('red' if k else 'gold', [(-w * .8, .0), (w * .8, .0), (0, h * .82)], (x, y0 + .01, Z + f * (dz - .02)), (f, 0, 0), (0, 1, 0)) for f in (-1, 1)]; [S.lathe('gold', (x, y0 + h, Z + f * dz), 'y', [(.014, 0), (.012, .04), (.018, .07), (.006, .13), (.001, .18)], 6) for f in (-1, 1)]
    bar('gold', (x, 2.155, Z - .24), (x, 2.155, Z + .24), .02, .024)
    S.lathe('glass', (x + .22, 1.416, z + .25), 'y', [(.020, 0), (.022, .02), (.022, .10), (.012, .135), (.011, .165)], 10); S.cyl('soda', (x + .22, 1.42, z + .25), (x + .22, 1.52, z + .25), .0195, 10); S.cyl('jas', (x + .22, 1.50, z + .25), (x + .238, 1.635, z + .25), .0028, 5)      # (the red soda with its straw, water, rice, incense, marigolds)
    S.lathe('glass', (x - .20, 1.416, z + .26), 'y', [(.022, 0), (.026, .06), (.024, .06), (.020, .004)], 10); S.lathe('gold', (x, 1.416, z + .27), 'y', [(.03, 0), (.055, .018), (.062, .035), (.05, .028), (0, .022)], 14); S.lathe('jas', (x, 1.436, z + .27), 'y', [(.045, 0), (.03, .015), (0, .020)], 10)
    S.lathe('gold', (x - .09, 1.416, z + .33), 'y', [(.025, 0), (.036, .02), (.036, .045), (.030, .045)], 12); S.lathe('ash', (x - .09, 1.455, z + .33), 'y', [(.032, 0), (0, .004)], 10); [S.cyl('red', (x - .09 + (i - 2) * .006, 1.45, z + .33), (x - .09 + (i - 2) * .018, 1.62, z + .33 + (i % 2) * .008), .0016, 4) for i in range(5)]
    for i in range(22): t = i / 21; S.lathe('flower' if i % 5 else 'red', (x - .24 + t * .48, 1.765 - math.sin(t * math.pi) * .07, Z + .215), 'z', [(.0, -.012), (.011, -.006), (.011, .006), (0, .012)], 6)
    S.lm = o
def shelter():
    x, z = 6.0, 15.4; o = lm(1.0); box('conc', x - 1.3, x + 1.3, 0, .12, z - .8, z + .8, 'ufblr', b=.014); [box('white', x + s * 1.15 - .05, x + s * 1.15 + .05, .12, 2.42, z + t * .65 - .05, z + t * .65 + .05, 'fblr', b=.008) for s in (-1, 1) for t in (-1, 1)]; [box('conc', x + s * 1.15 - .08, x + s * 1.15 + .08, .12, .22, z + t * .65 - .08, z + t * .65 + .08, 'ufblr', b=.01) for s in (-1, 1) for t in (-1, 1)]
    box('conc', x - 1.1, x + 1.1, .42, .48, z + .2, z + .6, 'fbudlr', b=.014); [box('conc', x + s * .9 - .05, x + s * .9 + .05, .12, .42, z + .25, z + .55, 'fblr', b=.01) for s in (-1, 1)]; e, r, w = 2.4, 2.85, 1.4
    for t in (-1, 1):
        p = [(x - w, e, z + t * .95), (x + w, e, z + t * .95), (x + w, r, z), (x - w, r, z)]; q('zincr', *(p if t > 0 else [p[1], p[0], p[3], p[2]])); d = [(a, b - .02, c) for a, b, c in p]; q('under', *([d[1], d[0], d[3], d[2]] if t > 0 else d)); box('white', x - w, x + w, e - .09, e + .004, z + t * .95 - .012, z + t * .95 + .012, 'fbudlr'); [bar('zincr', (x + a, e - .008, z + t * .95), (x + a, r - .008, z), .016, .034) for a in (-w, w)]
        [bar('ironw', (x + a, e - .05, z + t * .95), (x + a, r - .05, z), .04, .06) for a in (-1.15, 0, 1.15)]; bar('ironw', (x - w + .05, (e + r) / 2 - .04, z + t * .475), (x + w - .05, (e + r) / 2 - .04, z + t * .475), .035, .045); box('white', x - 1.2, x + 1.2, 2.34, 2.42, z + t * .65 - .04, z + t * .65 + .04, 'fbudlr')
    S.cyl('ridge', (x - w - .02, r + .012, z), (x + w + .02, r + .012, z), .055, 8); S.lm = o
def pole(x, y, z, h, arm, big=True):
    """a concrete pole of the country kind: tapered, square, a row of slots up two sides, its brackets and insulators"""
    a, b = .13, .085; C = [(-1, -1), (1, -1), (1, 1), (-1, 1)]; B, T = [(x + s * a, y, z + t * a) for s, t in C], [(x + s * b, y + h, z + t * b) for s, t in C]
    for i in range(4): j = (i + 1) % 4; q('conc', B[j], B[i], T[i], T[j])
    q('conc', *T[::-1]); n = int((h - 2.2) / .62)
    for i in range(n): u = (1.4 + i * .62) / h; w = a + (b - a) * u; [box('dark', x - .028, x + .028, y + 1.4 + i * .62, y + 1.4 + i * .62 + .15, z + f * (w - .004) - .006, z + f * (w - .004) + .008 * f + (.0 if f > 0 else .0), 'f' if f > 0 else 'b') for f in (-1, 1)] if 0 else [q('dark', *([(x - .03, y + 1.4 + i * .62, z + f * (w + .003)), (x + .03, y + 1.4 + i * .62, z + f * (w + .003)), (x + .03, y + 1.56 + i * .62, z + f * (w + .002)), (x - .03, y + 1.56 + i * .62, z + f * (w + .002))][::f])) for f in (-1, 1)]
    if big:
        box('dsteel', x - .86, x + .86, arm - .05, arm + .05, z - .05, z + .05, 'fbudlr', b=.006); [bar('dsteel', (x + s * .55, arm - .04, z + .02), (x + s * .09, arm - .50, z + .06), .035, .012) for s in (-1, 1)]
        for d in (-.75, 0, .75): S.lathe('porc', (x + d, arm + .05, z), 'y', [(.02, 0), (.02, .04), (.055, .045), (.05, .065), (.025, .07), (.065, .085), (.055, .11), (.03, .115), (.045, .13), (.035, .165), (.0, .175)], 10)
        for k in range(4): S.cyl('porc', (x, arm - 1.0 - k * .2, z - .10), (x, arm - 1.0 - k * .2 - .07, z - .10), .035, 8)
        box('dsteel', x - .025, x + .025, arm - 1.75, arm - .92, z - .135, z - .11, 'fbudlr')
def poles():
    o = lm(.35)
    for x in (-114, -76, -38, 0, 38, 76, 114): S.lm = .35 if abs(x) < 50 else .15; pole(x, RY - .3, RZ1 + .6, 8.6, RY + 8.0)
    S.lm = .5; x, z = 4.4, 15.8; pole(x, 0, z, 7.2, 6.8, big=False); box('dsteel', x - .42, x + .42, 6.76, 6.84, z - .05, z + .05, 'fbudlr', b=.006); [S.cyl('porc', (x + d, 6.84, z), (x + d, 6.95, z), .03, 8) for d in (-.35, 0, .35)]; box('dsteel', x + .12, x + .46, 5.55, 6.05, z - .15, z + .15, 'fbudlr', b=.014); [S.cyl('dsteel', (x + .12, y, z), (x - .02, y, z), .02, 6) for y in (5.68, 5.92)]
    S.cyl('dsteel', (x + .10, 1.2, z + .02), (x + .07, 5.6, z + .02), .018, 6); box('alu', x - .09, x + .09, 1.5, 1.78, z + .12, z + .20, 'fbudlr', b=.01); q('glass', (x - .06, 1.60, z + .2025), (x + .06, 1.60, z + .2025), (x + .06, 1.74, z + .2025), (x - .06, 1.74, z + .2025)); S.lm = o      # (the yard's own meter)
# ================================================================ THE RECEIVING ROOM, FROM OUTSIDE
def rroom():
    x0, x1, z0, z1, b, t = 5.6, 11.4, -11.4, -6.4, .5, 3.4; xc, zc = (x0 + x1) / 2, (z0 + z1) / 2; DX, dw, dh = 7.9, .9, 2.05; o = lm(1.0); H = t - b; W, D = x1 - x0, z1 - z0
    box('conc', x0 - .06, x1 + .06, 0, b, z0 - .06, z1 + .06, 'ufblr', b=.016)
    def wall(L, holes, turn, at, win=()):
        n0 = len(S.C); rects('green', -L / 2, L / 2, .46, H, holes); rects('lowg', -L / 2, L / 2, 0, .46, [h for h in holes if h[1] < .4]); [box('lowg', a, c, .46, .485, 0, .012, 'fud') for a, c in ([(-L / 2, holes[0][0]), (holes[0][2], L / 2)] if holes and holes[0][1] < .4 else [(-L / 2, L / 2)])]
        for h in win:
            a, y0, c, y1 = h; reveal(h, .10, 'green', 'conc'); [box('alu', *u, -.07, -.025, 'fudlr', b=.004) for u in ((a, a + .045, y0, y1), (c - .045, c, y0, y1), (a + .045, c - .045, y0, y0 + .045), (a + .045, c - .045, y1 - .045, y1), ((a + c) / 2 - .02, (a + c) / 2 + .02, y0 + .045, y1 - .045))]; q('room', (a, y0, -.60), (c, y0, -.60), (c, y1, -.60), (a, y1, -.60)); [q('room', *v) for v in (((a, y0, -.10), (a, y0, -.60), (a, y1, -.60), (a, y1, -.10)), ((c, y0, -.60), (c, y0, -.10), (c, y1, -.10), (c, y1, -.60)), ((a, y0, -.10), (c, y0, -.10), (c, y0, -.60), (a, y0, -.60)), ((a, y1, -.60), (c, y1, -.60), (c, y1, -.10), (a, y1, -.10)))]
            n = 10; hh = (y1 - y0 - .11) / n
            for u0, u1 in ((a + .05, (a + c) / 2 - .025), ((a + c) / 2 + .025, c - .05)): [bar('louv', (u0, y0 + .06 + hh * (i + .5), -.050), (u1, y0 + .06 + hh * (i + .5), -.050), .006, hh * 1.12, top=(0, 1, .62), ends=False) for i in range(n)]
            box('conc', a - .10, c + .10, y0 - .07, y0, 0, .10, 'fudlr', b=.01); m = 7      # (the sill; the iron bars every such window wears)
            [S.cyl('ironw', (a + (c - a) * i / m, y0 + .01, .018), (a + (c - a) * i / m, y1 - .01, .018), .0065, 6, caps=False) for i in range(1, m)]; [bar('ironw', (a - .02, y, .018), (c + .02, y, .018), .018, .010, top=(0, 0, 1)) for y in (y0 + .30, y1 - .30)]
        S.moved(n0, turn=(0, turn, 0), at=at)
    d = (DX - xc - dw / 2, 0, DX - xc + dw / 2, dh); wall(W, [d], 0, (xc, b, z1)); w1 = (-1.1, .96, .4, 2.16); wall(D, [(zc * -1 - 8.2 - .75, .96, -zc - 8.2 + .75, 2.16)] if 0 else [(-8.2 - zc - .75, .96, -8.2 - zc + .75, 2.16)], -90, (x0, b, zc), [(-8.2 - zc - .75, .96, -8.2 - zc + .75, 2.16)])
    k = -(-8.0 - zc); wall(D, [(k - .75, .96, k + .75, 2.16)], 90, (x1, b, zc), [(k - .75, .96, k + .75, 2.16)]); k = -(x0 + 2.8 - xc); wall(W, [(k - .6, .96, k + .6, 2.16)], 180, (xc, b, z0), [(k - .6, .96, k + .6, 2.16)])
    for x, z in ((x0, z0), (x1, z0), (x0, z1), (x1, z1)): box('green', x - .11, x + .11, b, t, z - .11, z + .11, 'fblr', b=.008)      # (its four concrete posts stand a little out of the walls)
    for a, c, h0, h1 in ((DX - dw / 2 - .07, DX - dw / 2, b, b + dh + .07), (DX + dw / 2, DX + dw / 2 + .07, b, b + dh + .07), (DX - dw / 2, DX + dw / 2, b + dh, b + dh + .07)): box('teak', a, c, h0, h1, z1 - .09, z1 + .06, 'fudlr', b=.006)
    for i in range(3): box('conc', DX - .75, DX + .75, 0, b * (3 - i) / 3, z1 + .06 + i * .29, z1 + .06 + (i + 1) * .29, 'ufblr', b=.012)
    q('zinc', (DX - 1.0, 2.70, z1 + 1.1), (DX + 1.0, 2.70, z1 + 1.1), (DX + 1.0, 2.95, z1 + .02), (DX - 1.0, 2.95, z1 + .02)); q('under', (DX + 1.0, 2.685, z1 + 1.1), (DX - 1.0, 2.685, z1 + 1.1), (DX - 1.0, 2.935, z1 + .02), (DX + 1.0, 2.935, z1 + .02))      # the iron awning on its brackets
    bar('zinc', (DX - 1.0, 2.692, z1 + 1.1), (DX + 1.0, 2.692, z1 + 1.1), .014, .03); [bar('zinc', (DX + s * 1.0, 2.692, z1 + 1.1), (DX + s * 1.0, 2.942, z1 + .02), .014, .03) for s in (-1, 1)]
    for s in (-1, 1): x = DX + s * .85; bar('dsteel', (x, 2.66, z1 + 1.05), (x, 2.90, z1 + .03), .035, .035); bar('dsteel', (x, 2.62, z1 + .92), (x, 2.35, z1 + .02), .03, .03)
    [bar('dsteel', (DX - .98, 2.665 + .115 * i, z1 + 1.05 - .5 * i), (DX + .98, 2.665 + .115 * i, z1 + 1.05 - .5 * i), .03, .03) for i in (0, 1)]; S.lm = .8
    oy, ry, oz, ox = t, t + .8, .55, .45
    for s, ze in ((1, z1 + oz), (-1, z0 - oz)):
        p = [(x0 - ox, oy - .05, ze), (x1 + ox, oy - .05, ze), (x1 + ox, ry, zc), (x0 - ox, ry, zc)]; q('zinc', *(p if s > 0 else [p[1], p[0], p[3], p[2]])); d = [(a, y - .025, c) for a, y, c in p]; q('under', *([d[1], d[0], d[3], d[2]] if s > 0 else d)); bar('zinc', (x0 - ox, oy - .062, ze), (x1 + ox, oy - .062, ze), .016, .04); [bar('zinc', (x, oy - .062, ze), (x, ry - .012, zc), .016, .04) for x in (x0 - ox, x1 + ox)]; bar('ironw', (x0 - ox + .03, oy - .10, ze - s * .03), (x1 + ox - .03, oy - .10, ze - s * .03), .03, .10)
        for i in range(8): x = x0 - ox + .08 + i * (W + 2 * ox - .16) / 7; bar('dsteel', (x, oy - .115, ze - s * .04), (x, oy - .115 + .85 / (D / 2 + oz) * .50, z1 - .0 if s > 0 else z0), .04, .06)
    S.cyl('zinc', (x0 - ox - .02, ry + .01, zc), (x1 + ox + .02, ry + .01, zc), .08, 8)
    for s, x in ((-1, x0), (1, x1)):
        n0 = len(S.C); S.poly('green', [(-D / 2, 0), (D / 2, 0), (0, ry - oy - .03)], (0, 0, 0), (1, 0, 0), (0, 1, 0)); [rects('dark', -.26 + i * .18, -.10 + i * .18, .18, .34, [], .004) for i in range(3)]; [box('conc', -.27 + i * .18, -.09 + i * .18, y, y + .016, .0, .022, 'fud') for i in range(3) for y in (.17, .222, .274, .328)]; S.moved(n0, turn=(0, 90 * s, 0), at=(x, oy, zc))
    S.lm = 1.2; jar_x = DX + 1.25; S.lathe('jar', (jar_x, 0, z1 + .5), 'y', [(.18, 0), (.19, .02), (.28, .15), (.315, .30), (.30, .42), (.245, .50), (.25, .53), (.27, .55), (.25, .56), (.235, .53)], 20); S.lathe('jarw', (jar_x, .50, z1 + .5), 'y', [(.245, 0), (0, .001)], 18); S.lathe('alu', (jar_x + .12, .51, z1 + .48), 'y', [(.02, 0), (.055, .015), (.07, .05), (.066, .05), (.05, .018), (0, .006)], 12)      # the jar to wash the feet, its dipper on the water
    box('ironw', DX - .35, DX + .35, b + dh + .18, b + dh + .235, z1 + .02, z1 + .075, 'fbudlr', b=.01); S.cyl('porc', (DX - .30, b + dh + .165, z1 + .055), (DX + .30, b + dh + .165, z1 + .055), .014, 8)      # (the tube over the door)
    box('alu', DX + .95, DX + 1.13, b + 1.45, b + 1.75, z1, z1 + .09, 'fudlr', b=.012); S.cyl('porc', (DX + 1.04, b + 1.75, z1 + .03), (DX + 1.04, t - .05, z1 + .03), .012, 6); S.lm = o
S.evened = .2
def parts(k):
    if k == 'yard':
        S.page = 0; ground(); gate(); poles(); shelter(); S.page = 1; house(); sala(); spirit()
    else: rroom()
def build(): parts(PART); S.page = 0
def outside():
    """what else shades this place, as shade alone: the other part of it, his trees' crowns, the cars"""
    S.page = 9; o = lm(.1)
    for k in ('yard', 'room'):
        if k != PART: n = len(S.C); parts(k); S.C[n:] = [tuple(9 if i == 6 else v for i, v in enumerate(c)) for c in S.C[n:]]
    S.page = 9
    for x, y, z, r, h in ((2.4, 12.5, -10.4, 3.1, 4.6), (10.6, 8.2, -.7, 3.6, 2.6), (-9.2, 4.6, 2.6, 1.5, 2.0)):      # (a crown lets a good third of the light through: a smaller solid one stands for it)
        blob('leafy', x, y, z, r * 2, h, r * 2, 2.2); S.cyl('beam', (x, 0, z), (x, y, z), .4 if r > 3 else .18, 8)
    for x, z, w, h, d in ((8.3, 3.6, 1.8, 1.35, 4.3), (10.6, 3.4, 1.9, 1.75, 5.1), (12.9, 3.7, 1.9, 1.65, 4.6)): blob('black', x, h / 2 + .15, z, w, h, d, 4.0)
    S.lm = o
FILL = ((.17, .165, .16), 5.0); PAGES = 2 if PART == 'yard' else 1; SUN = (-30, 9, 14); COL = (1, .74, .46); POW = 4.6; SKYK = .8; TOP = 1.9; OUT, KEY = ('yard', 'ph_yard') if PART == 'yard' else ('yroom', 'ph_yroom'); ENV = [(0, 1.6, 4.5)] if PART == 'yard' else [(7.9, 1.7, -4.2)]; ENVX = -.7; SIZES = {}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz))
C = dict(g62=at(-1.3, 2.4, 19.2, -.25, -.06, -.96), g66=at(1.7, 1.5, 12.7, -.25, -.06, -.96), a42=at(7.9, 2.1, -6.0, -.16, -.35, .92), a53=at(5.3, 1.6, 1.0, -.49, -.09, .87), c30=at(.7, 1.6, 8.9, .34, -.06, -.94), c26=at(7.9, 1.6, -4.3, -.34, .0, .94), d30=at(4.1, 1.6, 3.2, .15, -.03, .99), d37=at(5.6, 1.3, 15.8, -.07, .01, -1.0), d40=at(5.6, 1.3, 15.8, 1, -.02, .08), r63=at(-7.0, 2.1, 25.6, -1, 0, -.05), b78=at(-2.5, 1.8, 20.9, 1, 0, -.01), i63=at(-24.5, 2.4, 19.2, .86, -.05, -.5),
         p0=at(0, 1.62, 6.0, 0, 0, -1), p1=at(0, 1.62, 6.0, -.8, 0, -.6), p2=at(1.5, 1.62, 3.5, .75, 0, -.66), p3=at(-3.5, 1.62, -1.5, -.75, .12, -.6), p4=at(-1.6, 1.25, -2.2, 1, .10, -.10), p5=at(6.5, 1.62, -2.5, .25, 0, -.96), p6=at(-3.0, 1.62, 3.8, -.83, -.05, .55), p7=at(-9.9, 1.5, -2.6, -.1, -.08, -1), p8=at(3.5, 1.62, -7.2, .8, .05, -.5), p9=at(12.6, 1.62, 6.4, -.75, -.02, -.65))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import runpy; sys.modules.pop('set', None); import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
