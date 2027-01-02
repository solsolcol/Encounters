"""flat4.py · THE BOY'S HDB FLAT, AS SUCH A FLAT REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R344, R346): episode 1, chapters 4 and 5. The living room, 6.4 by 5.4 metres, 2.6 high; the passage to the two bedrooms; the dark kitchen; and the common corridor outside the front door.
Every wall, opening, door, pane, skirting and lamp stands where his stood (src/chapters/ch4.js, ch5.js, THE WORLD): the window x -2.2 to 1.4, 0.90 to 2.20; the kitchen's doorway z -1.9 to -0.9; the passage's mouth x 1.6 to 2.5; the front door x -2.65 to -1.75. What is his stays his: the doors that move, the fan, the sofa, the table and its four chairs, the
television, the telephone, the altar, the blocks across, the glass; and every free model that furnished it. Those throw their shade here as plain shapes that are not drawn (`gobo`).
From photographs (looked at on the working machine, never committed; StackedHomes' two tours of flats of the 1980s, BiblioAsia's pages on HDB homes of those years, HDB's own MyNiceHome, CityNomads' old flat in Toa Payoh): terrazzo poured in one piece and polished, painted plaster, a plaster box round the ceiling, aluminium casements with bar grilles behind them,
the wires in plastic trunking painted over with the wall, a cream fridge in a tiled kitchen; outside: cement floor with its drain, a plastered parapet with a wide coping, the neighbour's louvred window, a folding steel gate.
Five lamps, each followed by itself, so that his scenes turn them: the ceiling's (and the strip behind the plaster box, on the same switch), the standing lamp, the sky in the window and over the parapet, the passage's, and the altar's red bulb (kept as the place's night: three colours hold three lamps).
   python flat4.py look|bake|out|env|behind [camera ..]"""
import sys, os, math, random; sys.path.insert(0, '/home/user/Encounters/tools/stage'); sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from kit import *; from PIL import Image, ImageDraw
G = '/home/user/gm/'; TX = '/home/user/tx/'; T2 = G + 'tx/'
def lin(h): c = A([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def tint(h, tex): a = np.asarray(Image.open(tex).convert('RGB').resize((64, 64), Image.BOX)).astype(float) / 255; a = np.where(a < .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).mean((0, 1)); return tuple((lin(h) / a).tolist())
def scan(n, h, tile, rough=.8, bump=.7, one=False, **k): f = (T2 + n + '_diff_1k.jpg', T2 + n + '_nor_gl_1k.jpg') if one else (TX + n + '_diff.jpg', TX + n + '_nor_gl.jpg'); return dict(tex=f[0], nor=f[1], tile=(tile, tile), col=tint(h, f[0]), rough=rough, bump=bump, **k)
P = lambda h, rough=.75, t=3.0, **k: scan('painted_plaster_wall', h, t, rough, .45, True, **k); IN = lambda h, rough=.85, **k: scan('smoothplaster', h, 2.4, rough, .6, True, **k); flat = lambda h, rough=.5, **k: dict(col=tuple(lin(h).tolist()), rough=rough, **k); lamp = lambda h, s, lg, glow=1.0, **k: dict(col=tuple(lin(h).tolist()), unlit=True, glow=glow, lamp=s, lg=lg, **k)
def terrazzo():
    """his own floor's stone (makeTerrazzo4: the same grey, the same five chips, 1.6 m to the picture), drawn once, finer: big chips and small, each with its edge, ground flat and polished"""
    f = G + 'flat4stone.png'; r = random.Random(4); n = 1024; W = Image.new('RGB', (n * 2, n * 2), '#7d766b'); d = ImageDraw.Draw(W); C = ['#a49c8e', '#cdc5b4', '#57524a', '#b8a890', '#8d9188']
    px = np.asarray(W).astype(np.int16) + np.random.RandomState(4).randint(-7, 8, (n * 2, n * 2, 1)); W = Image.fromarray(np.clip(px, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(W)
    for k in range(5200):
        R9 = (2.0 + 11.5 * r.random() ** 2.2) * 1.15; x, y, a, el = r.random() * n * 2, r.random() * n * 2, r.random() * math.pi, .5 + .5 * r.random(); m = r.randint(5, 8); pts = [(R9 * (.75 + .35 * r.random()) * math.cos(2 * math.pi * i / m), R9 * el * (.75 + .35 * r.random()) * math.sin(2 * math.pi * i / m)) for i in range(m)]; c = lin(r.choice(C)); c = np.clip(c * (.8 + .4 * r.random()), 0, 1); h = tuple(int(255 * (v * 12.92 if v < .0031308 else 1.055 * v ** (1 / 2.4) - .055)) for v in c)
        for dx in (0, n * 2, -n * 2):
            for dy in (0, n * 2, -n * 2):
                q_ = [(x + dx + u * math.cos(a) - v * math.sin(a), y + dy + u * math.sin(a) + v * math.cos(a)) for u, v in pts]
                if min(p[0] for p in q_) < n * 2 and max(p[0] for p in q_) > 0 and min(p[1] for p in q_) < n * 2 and max(p[1] for p in q_) > 0: d.polygon(q_, fill=h)
    W.resize((n, n), Image.LANCZOS).save(f); return f
STONE = terrazzo()
M = dict(terr=dict(tex=STONE, tile=(1.6, 1.6), rough=.24, envk=.55, dirt=.10), wall=IN('#b0a693', .88, dirt=.10), ceil=IN('#cac4b6', .92), box=IN('#cac4b6', .92), skirt=flat('#7d7466', .5, dirt=.15), sill=dict(tex=STONE, tile=(1.1, 1.1), rough=.3, envk=.4), reveal=IN('#a89e8b', .9), jambw=flat('#a79f8f', .5, dirt=.10), jambd=scan('oak_veneer_01', '#3d2a1d', .9, .45, .35, True, dirt=.1),
         alu=dict(col=tuple(lin('#a3a7a6').tolist()), rough=.38, metal=.4), seal=flat('#1a1c1e', .8), iron=dict(col=tuple(lin('#4a4f57').tolist()), rough=.45, metal=.5), steel=dict(col=(.56, .57, .58), rough=.3, metal=.9), white=flat('#e9e6dc', .38), whitem=flat('#dcd8cc', .6), pvc=flat('#b9af9d', .5, dirt=.12), black=flat('#141516', .6), rim=flat('#b9b4a6', .4),
         ktile=scan('tile30', '#cfc8b6', .9, .25, .5, dirt=.35), cream=flat('#e4ddcb', .28, dirt=.10), cream2=flat('#cfc7b2', .4), void=flat('#0b0a0c', .95), outw=P('#b0a693', .85, 3.0, dirt=.5), outd=P('#8b8375', .8, 3.0, dirt=.6), scree=P('#8b867c', .62, 2.2, dirt=.55), cope=scan('concrete_wall_006', '#9c9486', 2.6, .8, .6, dirt=.7), osoff=P('#b5ae9f', .9, 3.0, dirt=.3), nglass=flat('#20262a', .12, envk=.5), ndoor=scan('oak_veneer_01', '#5b3d2a', .9, .5, .4, True, dirt=.3), mbox=flat('#8f9494', .5, metal=.2, dirt=.4), drain=flat('#4d4a44', .9),
         domel=lamp('#fff2d8', 46.0, 'ceil', 1.0), cove=lamp('#ffb262', 9.0, 'ceil', 1.0), domeu=lamp('#ffe9c4', 620.0, 'ceil', 1.0), domew=lamp('#fff0d6', 95.0, 'ceil', 1.0, oneway=1),      # (an opal dome lights the ceiling far round itself: a ring of light alone, a hand's breadth under it, seen by nobody: his own pool was a metre and a half wide, 2 Jan 2027)
         bulbl=lamp('#ffc98a', 420.0, 'lamp', 2.0), shadel=lamp('#ffcf96', 3.4, 'lamp', .62), corrl=lamp('#fff1dc', 60.0, 'corr', 1.0), altb=lamp('#ff5a30', 900.0, 'alt', 1.0), skyl=lamp('#ffffff', 9.0, 'sky'), skyd=lamp('#ffffff', 3.0, 'sky'), pole=dict(col=tuple(lin('#4a4f57').tolist()), rough=.35, metal=.7),
         gobo=dict(col=(.18, .13, .09), rough=.8, gobo=1))
[M.__setitem__(k, dict(M['wall'])) for k in ('wallw', 'walll', 'wallr', 'walln', 'wallp')]; M['ceilm'] = dict(M['ceil'])
S = Set(M, dens=60, cut=3.0); q, box = S.q, S.box; R0 = random.Random(45)
def lm(k): o, S.lm = S.lm, k; return o
X0, X1, Z0, Z1, H, TH = -3.2, 3.2, -2.6, 2.8, 2.6, .12; WX0, WX1, WY0, WY1 = -2.2, 1.4, .90, 2.20; KZ0, KZ1, KH = -1.9, -.9, 2.05; CX0, CX1, CH = 1.6, 2.5, 2.05; FX0, FX1, FH = -2.65, -1.75, 2.05; PX0, PX1, PZ0, PZ1, PH = 1.31, 2.79, 2.92, 5.86, 2.45; QX0, QX1, QZ0, QZ1, QH = -5.2, -3.32, -2.45, -.35, 2.58; OX0, OX1, OZ0, OZ1, OH = -7.6, 1.17, 2.92, 4.68, 2.55
up = lambda m, x0, x1, z0, z1, y: q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0)); down = lambda m, x0, x1, z0, z1, y: q(m, (x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1))
wz = lambda m, x0, x1, y0, y1, z, f: q(m, *(((x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)) if f > 0 else ((x1, y0, z), (x0, y0, z), (x0, y1, z), (x1, y1, z))))
wx = lambda m, z0, z1, y0, y1, x, f: q(m, *(((x, y0, z1), (x, y0, z0), (x, y1, z0), (x, y1, z1)) if f > 0 else ((x, y0, z0), (x, y0, z1), (x, y1, z1), (x, y1, z0))))
def wallz(m, x0, x1, y0, y1, z, f, holes=()):
    """a wall that faces +z (f 1) or -z, its openings [(x a, y b, x c, y d)]"""
    xs = sorted({x0, x1, *[min(max(v, x0), x1) for h in holes for v in (h[0], h[2])]})
    for a, b in zip(xs, xs[1:]):
        y = y0
        for h in sorted((h for h in holes if h[0] < (a + b) / 2 < h[2]), key=lambda h: h[1]):
            if h[1] > y + .002: wz(m, a, b, y, h[1], z, f)
            y = max(y, h[3])
        if y < y1 - .002: wz(m, a, b, y, y1, z, f)
def wallx(m, z0, z1, y0, y1, x, f, holes=()):
    zs = sorted({z0, z1, *[min(max(v, z0), z1) for h in holes for v in (h[0], h[2])]})
    for a, b in zip(zs, zs[1:]):
        y = y0
        for h in sorted((h for h in holes if h[0] < (a + b) / 2 < h[2]), key=lambda h: h[1]):
            if h[1] > y + .002: wx(m, a, b, y, h[1], x, f)
            y = max(y, h[3])
        if y < y1 - .002: wx(m, a, b, y, y1, x, f)
TURN = {'z+': 0, 'z-': 180, 'x+': 90, 'x-': -90}
def plate(x, y, z, f, n=1, w=.086, kind='switch'):
    n0 = len(S.C); box('white', -w / 2, w / 2, -.043, .043, 0, .009, 'fudlr', b=.0025)
    if kind == 'fan': S.lathe('whitem', (0, 0, .009), 'z', [(.022, 0), (.021, .010), (.019, .0125), (0, .0125)], 20); box('black', -.001, .001, .006, .018, .0212, .0217, 'f')
    elif kind == 'socket': [box('black', a - w_ / 2, a + w_ / 2, b - h_ / 2, b + h_ / 2, .009, .0093, 'f') for a, b, w_, h_ in ((0, .016, .004, .009), (-.011, -.006, .007, .004), (.011, -.006, .007, .004))]; box('whitem', -.030, -.018, .014, .032, .009, .0125, 'fudlr', b=.001)
    else: [box('whitem', a - .011, a + .011, -.017, .017, .009, .0125, 'fudlr', b=.001) for a in np.linspace(-(n - 1) * .017, (n - 1) * .017, n)]
    S.moved(n0, turn=(0, TURN[f], 0), at=(x, y, z))
def skirts(m, runs, h=.09, t=.013):
    for f, a, b, c in runs: box(m, *((a, b, 0, h, c, c + t, 'fulr') if f == 'z+' else (a, b, 0, h, c - t, c, 'bulr') if f == 'z-' else (c, c + t, 0, h, a, b, 'rufb') if f == 'x+' else (c - t, c, 0, h, a, b, 'lufb')), b=.002)
def coffer(x0, x1, z0, z1, h, d, lip, bot, ends=True, slab='ceil'):
    """the plaster box that runs round a ceiling, `d` wide, its underside at `bot`, its lip hiding a strip of light; the slab's own plaster inside it"""
    g, y9 = .10, bot + lip; i0, i1, k0, k1 = (x0 + d, x1 - d, z0 + d, z1 - d) if ends else (x0 + d, x1 - d, z0, z1); r0, r1, s0, s1 = (x0 + d - g, x1 - d + g, z0 + d - g, z1 - d + g) if ends else (x0 + d - g, x1 - d + g, z0, z1)
    down('box', x0, i0, z0, z1, bot); down('box', i1, x1, z0, z1, bot); wx('box', k0, k1, bot, y9, i0, 1); wx('box', k0, k1, bot, y9, i1, -1); wx('box', s0, s1, y9, h, r0, 1); wx('box', s0, s1, y9, h, r1, -1); down(slab, r0, r1, s0, s1, h)
    if ends: down('box', i0, i1, z0, k0, bot); down('box', i0, i1, k1, z1, bot); wz('box', i0, i1, bot, y9, k0, 1); wz('box', i0, i1, bot, y9, k1, -1); wz('box', r0, r1, y9, h, s0, 1); wz('box', r0, r1, y9, h, s1, -1); up('box', r0, r1, s0, k0, y9); up('box', r0, r1, k1, s1, y9)
    up('box', r0, i0, k0 if ends else s0, k1 if ends else s1, y9); up('box', i1, r1, k0 if ends else s0, k1 if ends else s1, y9); w = .035; o = lm(.3)
    up('cove', r0 + .012, r0 + .012 + w, s0 + .02, s1 - .02, y9 + .004); up('cove', r1 - .012 - w, r1 - .012, s0 + .02, s1 - .02, y9 + .004)
    if ends: up('cove', r0 + .06, r1 - .06, s0 + .012, s0 + .012 + w, y9 + .004); up('cove', r0 + .06, r1 - .06, s1 - .012 - w, s1 - .012, y9 + .004)
    S.lm = o
def living():
    up('terr', X0, X1, Z0, Z1, 0); up('terr', CX0, CX1, Z1, PZ0, 0); up('terr', FX0, FX1, Z1, OZ0, 0); coffer(X0, X1, Z0, Z1, H, .40, .035, H - .135, slab='ceilm')
    wallz('wallw', X0, X1, 0, H, Z0, 1, [(WX0, WY0, WX1, WY1)]); wallx('walll', Z0, Z1, 0, H, X0, 1, [(KZ0, 0, KZ1, KH)]); wallx('wallr', Z0, Z1, 0, H, X1, -1); wallz('walln', X0, X1, 0, H, Z1, -1, [(CX0, 0, CX1, CH), (FX0, 0, FX1, FH)])      # (each wall its own paint of the one colour: his game held them at levels of their own, and the chapter says them: FLAT9.tone)
    for a, f in ((CX0, 1), (CX1, -1)): wx('reveal', Z1, PZ0, 0, CH, a, f)                                                              # the passage's mouth and the kitchen's, plastered round
    down('reveal', CX0, CX1, Z1, PZ0, CH); [wz('reveal', QX1, X0, 0, KH, a, f) for a, f in ((KZ0, 1), (KZ1, -1))]; down('reveal', QX1, X0, KZ0, KZ1, KH); up('terr', QX1, X0, KZ0, KZ1, 0)
    for a, b, f in ((FX0, FX0 + .045, 'r'), (FX1 - .045, FX1, 'l')): box('jambd', a - (.02 if f == 'r' else 0), b + (.02 if f == 'l' else 0), 0, FH + .02, Z1 - .012, OZ0 + .012, 'fblr', b=.003) if 0 else None
    for s, x in ((1, FX0), (-1, FX1)):                                                                                                   # the front door's frame: a dark timber lining, its face on the wall in the room and in the corridor
        a, b = sorted((x - s * .055, x)); box('jambd', a, b, 0, FH + .055, Z1 - .016, Z1, 'blr', b=.003); box('jambd', a, b, 0, FH + .055, OZ0, OZ0 + .016, 'flr', b=.003); wx('jambd', Z1, OZ0, 0, FH, x, s)
    box('jambd', FX0, FX1, FH, FH + .055, Z1 - .016, Z1, 'bud', b=.003); box('jambd', FX0, FX1, FH, FH + .055, OZ0, OZ0 + .016, 'fud', b=.003); down('jambd', FX0, FX1, Z1, OZ0, FH); box('steel', FX0, FX1, 0, .006, Z1 + .03, Z1 + .09, 'ufb', b=.002)
    skirts('skirt', [('z+', X0, X1, Z0), ('z-', X0, FX0 - .055, Z1), ('z-', FX1 + .055, CX0, Z1), ('z-', CX1, X1, Z1), ('x+', Z0, KZ0, X0), ('x+', KZ1, Z1, X0), ('x-', Z0, Z1, X1)])
    plate(-1.58, 1.28, Z1 - .0005, 'z-', 3, .146); plate(-1.46, 1.28, Z1 - .0005, 'z-', kind='fan'); plate(1.52, 1.28, Z1 - .0005, 'z-'); [plate(x, .34, z, f, kind='socket') for x, z, f in ((X0 + .0005, 1.10, 'x+'), (.62, Z0 + .0005, 'z+'), (.12, Z1 - .0005, 'z-'), (X1 - .0005, -.34, 'x-'))]
    o = lm(.6); box('pvc', -1.572, -1.548, 1.324, H - .135, Z1 - .014, Z1, 'blr', b=.002); box('pvc', X0, X0 + .013, .384, H - .135, 1.09, 1.11, 'rfb', b=.002); box('pvc', .61, .63, .09, .297, Z0, Z0 + .013, 'flr', b=.002); box('pvc', .11, .13, .09, .297, Z1 - .013, Z1, 'blr', b=.002); box('pvc', X1 - .013, X1, .09, .297, -.35, -.33, 'lfb', b=.002); S.lm = o      # (the wires' plastic trunking, painted over with the wall)
    S.lathe('rim', (.5, H, .2), 'y', [(.175, -.085), (.200, -.072), (.205, -.046), (.172, -.044)], 36); o = lm(1.2); S.lathe('domel', (.5, H, .2), 'y', [(0, -.100), (.07, -.099), (.13, -.093), (.172, -.082)], 36); S.lm = o; S.cyl('rim', (.5, H - .046, .2), (.5, H, .2), .030, 16, caps=False)
def window():
    """his window: one long opening, four leaves of aluminium, each with its own frame, seal, handle and stay; the bars behind them; a polished stone sill; the wall's thickness round it"""
    o = lm(1.2); w = .05; f0, f1 = Z0 - .085, Z0 - .030
    for a, b, c, d, f in ((WX0, WX0 + w, WY0, WY1, 'fbr'), (WX1 - w, WX1, WY0, WY1, 'fbl'), (WX0 + w, WX1 - w, WY0, WY0 + w, 'fbu'), (WX0 + w, WX1 - w, WY1 - w, WY1, 'fbd')): box('alu', a, b, c, d, f0, f1, f, b=.003)
    W = (WX1 - WX0) / 4; t = .042
    for i in range(1, 4): x = WX0 + W * i; box('alu', x - .020, x + .020, WY0 + w, WY1 - w, f0, f1, 'fblr', b=.003)
    for i in range(4):
        a, b = WX0 + W * i + (w if i == 0 else .020) + .003, WX0 + W * (i + 1) - (w if i == 3 else .020) - .003; c, d = WY0 + w + .003, WY1 - w - .003
        for p in ((a, a + t, c, d, 'fblr'), (b - t, b, c, d, 'fblr'), (a + t, b - t, c, c + t, 'fbud'), (a + t, b - t, d - t, d, 'fbud')): box('alu', *p[:4], f0 + .012, f1 - .008, p[4], b=.003)
        for p in ((a + t, a + t + .004, c + t, d - t, 'r'), (b - t - .004, b - t, c + t, d - t, 'l'), (a + t, b - t, c + t, c + t + .004, 'u'), (a + t, b - t, d - t - .004, d - t, 'd')): box('seal', *p[:4], f0 + .025, f1 - .018, p[4] + 'f')
        x = b - t / 2 if i % 2 == 0 else a + t / 2; y = WY0 + .52; box('steel', x - .010, x + .010, y - .035, y + .035, f1 - .008, f1 + .004, 'fudlr', b=.002); S.bend('steel', [(x, y + .010, f1 + .004), (x, y + .010, f1 + .030), (x, y - .075, f1 + .034)], .0065, 8)
    for a, f in ((WX0, 1), (WX1, -1)): wx('reveal', Z0 - .03, Z0, WY0, WY1, a, f); wx('outw', Z0 - TH - .02, Z0 - .085, WY0, WY1, a, f)
    down('reveal', WX0, WX1, Z0 - .03, Z0, WY1); down('outw', WX0, WX1, Z0 - TH - .02, Z0 - .085, WY1); up('cope', WX0, WX1, Z0 - TH - .05, Z0 - .085, WY0 - .01); box('sill', WX0 - .05, WX1 + .05, WY0 - .030, WY0 + .001, Z0 - .03, Z0 + .050, 'fudlr', b=.005)
    S.lm = .7; z = Z0 + .022; n = 17
    for k in range(1, n): x = WX0 + (WX1 - WX0) * k / n; S.cyl('iron', (x, WY0 + .004, z), (x, WY1 - .004, z), .0062, 8, caps=False)
    for y in (WY0 + .045, (WY0 + WY1) / 2, WY1 - .045): box('iron', WX0 + .004, WX1 - .004, y - .010, y + .010, z - .003, z + .003, 'fbud', b=.0015)
    S.lm = o
def standing_lamp():
    x, z = 2.55, 2.15; o = lm(1.0); S.lathe('pole', (x, 0, z), 'y', [(.150, 0), (.150, .012), (.142, .020), (.030, .028), (.012, .045)], 32); S.cyl('pole', (x, .04, z), (x, 1.40, z), .0095, 12, caps=False); S.lathe('pole', (x, 1.38, z), 'y', [(.0095, 0), (.022, .006), (.022, .050), (0, .050)], 16)
    S.lathe('shadel', (x, 1.34, z), 'y', [(.175, 0), (.120, .245)], 36); S.lathe('shadel', (x, 1.34, z), 'y', [(.120, .245), (.175, 0)], 36); [S.cyl('pole', (x, 1.43, z), (x + .15 * math.cos(a), 1.43, z + .15 * math.sin(a)), .002, 6, caps=False) for a in (0, 2.094, 4.189)]; S.lathe('bulbl', (x, 1.43, z), 'y', [(.012, 0), (.030, .022), (.034, .045), (.026, .070), (0, .082)], 16); S.lm = o
def kitchen():
    up('terr', QX0, QX1, QZ0, QZ1, 0); down('ceil', QX0, QX1, QZ0, QZ1, QH); t = 1.62
    wallx('ktile', QZ0, QZ1, 0, t, QX0, 1); wallx('wall', QZ0, QZ1, t, QH, QX0, 1); wallz('ktile', QX0, QX1, 0, t, QZ0, 1); wallz('wall', QX0, QX1, t, QH, QZ0, 1); wallz('ktile', QX0, QX1, 0, t, QZ1, -1); wallz('wall', QX0, QX1, t, QH, QZ1, -1); wallx('ktile', QZ0, QZ1, 0, t, QX1, -1, [(KZ0, 0, KZ1, KH)]); wallx('wall', QZ0, QZ1, t, QH, QX1, -1, [(KZ0, 0, KZ1, KH)])
    a, b, c, d = -5.10, -4.50, -1.08, -.52; box('cream', a, b, .045, 1.50, c + .06, d, 'rlub', b=.018); box('black', a + .02, b - .02, 0, .045, c + .08, d, 'rf'); [box('cream', a, b, y0, y1, c, c + .056, 'bfudlr', b=.016) for y0, y1 in ((.05, 1.03), (1.045, 1.50))]; [box('cream2', b - .065, b - .045, y0, y1, c - .030, c - .010, 'bfudlr', b=.005) for y0, y1 in ((.62, .98), (1.09, 1.34))]; box('steel', a + .07, a + .19, 1.37, 1.40, c - .002, c, 'b')      # the cream fridge, two doors, its handles
def passage():
    up('terr', PX0, PX1, PZ0, PZ1, 0); coffer(PX0, PX1, PZ0, PZ1, PH, .24, .03, PH - .12, ends=False); d0, d1, e0, e1 = 3.37, 4.17, 4.82, 5.62; dh = 1.975
    wallz('wallp', PX0, PX1, 0, PH, PZ0, 1, [(CX0, 0, CX1, CH)]); wallz('wallp', PX0, PX1, 0, PH, PZ1, -1); wallx('wallp', PZ0, PZ1, 0, PH, PX1, -1); wallx('wallp', PZ0, PZ1, 0, PH, PX0, 1, [(d0, 0, d1, dh), (e0, 0, e1, dh)])
    for a, b in ((d0, d1), (e0, e1)):                                                                                                     # the two bedrooms' frames: painted timber, in the wall's thickness
        for s, z in ((1, a), (-1, b)): u, v = sorted((z - s * .050, z)); box('jambw', PX0, PX0 + .016, 0, dh + .05, u, v, 'rfb', b=.003); wz('jambw', PX0 - TH, PX0, 0, dh, z, s)
        box('jambw', PX0, PX0 + .016, dh, dh + .05, a, b, 'rud', b=.003); down('jambw', PX0 - TH, PX0, a, b, dh)
    wx('void', d0, d1, 0, dh, PX0 - TH, 1); up('terr', PX0 - TH, PX0, d0, d1, 0); up('terr', PX0 - .03, PX0, e0, e1, 0); wx('void', e0, e1, 0, dh, PX0 - .03, 1)                    # (the dark of his room, behind his leaf ajar)
    skirts('skirt', [('x-', PZ0, PZ1, PX1), ('z-', PX0, PX1, PZ1), ('x+', PZ0, d0 - .05, PX0), ('x+', d1 + .05, e0 - .05, PX0), ('x+', e1 + .05, PZ1, PX0)]); plate(PX0 + .0005, 1.28, 4.50, 'x+', 2); plate(PX1 - .0005, 1.28, 3.10, 'x-')
    S.lathe('rim', ((PX0 + PX1) / 2, PH, 4.45), 'y', [(.115, -.060), (.132, -.050), (.135, 0)], 30); S.lathe('corrl', ((PX0 + PX1) / 2, PH, 4.45), 'y', [(0, -.072), (.06, -.069), (.112, -.058)], 30)
def landing():
    """the common corridor: cement with its drain along the parapet, a wide coping, a beam over it; the neighbour's louvred window and door; the meters' box; his own gate, folded open"""
    up('scree', OX0, OX1, OZ0, 4.55, 0); up('drain', OX0, OX1, 4.55, OZ1, -.018); wz('scree', OX0, OX1, -.018, 0, 4.55, 1); wz('outd', OX0, OX1, -.018, .12, OZ1, -1); wz('outw', OX0, OX1, .12, 1.05, OZ1, -1); box('cope', OX0, OX1, 1.05, 1.09, OZ1 - .025, 4.845, 'fbud', b=.008); wz('outw', OX0, OX1, -.3, 1.05, 4.82, 1)
    down('osoff', OX0, OX1, OZ0, 4.60, OH); wz('osoff', OX0, OX1, OH - .22, OH, 4.60, -1); down('osoff', OX0, OX1, 4.60, 4.82, OH - .22); wz('outw', OX0, OX1, OH - .22, OH + .25, 4.82, 1)
    nx0, nx1, ny0, ny1, g0, g1 = -5.60, -4.40, 1.02, 2.12, -7.35, -6.45; wallz('outw', OX0, OX1, .12, OH, OZ0, 1, [(FX0, 0, FX1, FH), (nx0, ny0, nx1, ny1), (g0, 0, g1, FH)]); wallz('outd', OX0, OX1, 0, .12, OZ0, 1, [(FX0, 0, FX1, FH), (g0, 0, g1, FH)]); wx('outw', OZ0, OZ1, 0, OH, OX1, -1); wx('outw', 4.82, 6.0, -.3, 2.85, OX1, -1); wx('outw', OZ0, OZ1, 0, OH, OX0, 1)
    for a, f in ((nx0, 1), (nx1, -1)): wx('reveal', OZ0 - .09, OZ0, ny0, ny1, a, f)
    up('cope', nx0, nx1, OZ0 - .09, OZ0 + .02, ny0); down('reveal', nx0, nx1, OZ0 - .09, OZ0, ny1); wz('void', nx0, nx1, ny0, ny1, OZ0 - .09, 1); o = lm(.6)
    for a, b in ((nx0, nx0 + .6), (nx1 - .6, nx1)):
        for p in ((a, a + .035, ny0, ny1, 'fr'), (b - .035, b, ny0, ny1, 'fl'), (a, b, ny0, ny0 + .035, 'fu'), (a, b, ny1 - .035, ny1, 'fd')): box('alu', *p[:4], OZ0 - .08, OZ0 - .04, p[4], b=.003)
        for k in range(8): y = ny0 + .08 + k * .125; q('nglass', (a + .035, y - .045, OZ0 - .035), (b - .035, y - .045, OZ0 - .035), (b - .035, y + .055, OZ0 - .078), (a + .035, y + .055, OZ0 - .078))
    for k in range(1, 9): x = nx0 + (nx1 - nx0) * k / 9; S.cyl('iron', (x, ny0, OZ0 - .012), (x, ny1, OZ0 - .012), .0062, 8, caps=False)
    for y in (ny0 + .18, ny1 - .18): box('iron', nx0, nx1, y - .009, y + .009, OZ0 - .015, OZ0 - .009, 'fud', b=.0015)
    wz('ndoor', g0, g1, 0, FH, OZ0 - .09, 1); [wx('jambd', OZ0 - .09, OZ0, 0, FH, a, f) for a, f in ((g0, 1), (g1, -1))]; down('jambd', g0, g1, OZ0 - .09, OZ0, FH)
    for k in range(9): x = g0 + .03 + (g1 - g0 - .06) * k / 8; box('iron', x - .008, x + .008, .04, FH - .03, OZ0 - .012, OZ0 + .004, 'flr', b=.002)
    for y in (.05, .72, 1.38, FH - .04): box('iron', g0 + .02, g1 - .02, y - .015, y + .015, OZ0 - .004, OZ0 + .010, 'fud', b=.002)
    box('mbox', -1.36, -.90, 1.16, 1.92, OZ0, OZ0 + .05, 'fudlr', b=.004); box('mbox', -1.345, -.915, 1.175, 1.905, OZ0 + .05, OZ0 + .058, 'fudlr', b=.003); [box('black', -1.28, -.98, y, y + .008, OZ0 + .058, OZ0 + .0585, 'f') for y in (1.79, 1.81, 1.83, 1.85)]; S.lathe('steel', (-.945, 1.52, OZ0 + .058), 'z', [(.012, 0), (.012, .006), (0, .006)], 14)
    x = FX1 + .075                                                                                                                       # his gate: folded back against the wall, its flat bars close together, the crossed links between them
    for k in range(6): z = OZ0 + .03 + k * .034; box('iron', x - .010, x + .010, .05, 1.97, z - .004, z + .004, 'fblr', b=.0015)
    for y in np.arange(.22, 1.95, .22): box('iron', x + .010, x + .0135, y - .010, y + .010, OZ0 + .024, OZ0 + .206, 'rud', b=.001)
    box('steel', x - .016, x + .016, .99, 1.07, OZ0 + .196, OZ0 + .212, 'fblrud', b=.003); S.lathe('white', (-3.60, OH, 3.75), 'y', [(0, -.075), (.07, -.072), (.115, -.055), (.13, -.02), (.135, 0)], 26); S.lm = o
def shades():
    """what stands in the flat, as plain shapes that throw a shade and are not drawn: measured off the chapter's own things (each where it stood)"""
    S.page = 9; o = lm(.2); g = lambda x0, x1, y0, y1, z0, z1: box('gobo', x0, x1, y0, y1, z0, z1, 'fbudlr')
    def legs(x0, x1, z0, z1, h, w=.05): [g(a, a + w, 0, h, b, b + w) for a in (x0, x1 - w) for b in (z0, z1 - w)]
    g(.55, 2.05, .735, .772, -1.05, -.15); legs(.61, 1.99, -.99, -.21, .735, .06)                                                         # the table
    for x0, x1, z0, z1, bk in ((1.09, 1.51, .04, .46, 'z1'), (.64, 1.06, -1.43, -1.01, 'z0'), (1.54, 1.96, -1.43, -1.01, 'z0'), (1.70, 2.14, -.29, .19, 'z1')): g(x0, x1, .44, .48, z0, z1); legs(x0 + .01, x1 - .01, z0 + .01, z1 - .01, .44, .04); g(x0, x1, .62, .98, *((z1 - .035, z1) if bk == 'z1' else (z0, z0 + .035)))
    g(2.20, 3.05, .09, .42, .20, 2.10); g(2.82, 3.06, .42, .90, .20, 2.10); g(2.20, 3.05, .42, .62, .20, .34); g(2.20, 3.05, .42, .62, 1.96, 2.10)      # the sofa
    g(-3.10, -2.61, .06, .42, -.15, .95); g(-3.18, -2.70, .44, .94, .09, .71); g(-.68, -.12, .745, .80, 2.38, 2.74); legs(-.66, -.14, 2.40, 2.72, .745, .04); g(-1.55, -.85, .07, .30, 2.47, 2.70)      # the television on its console, the telephone's table, the shoes
    g(-3.13, -2.75, 0, .83, -2.49, -1.80); g(-3.14, -2.78, 1.16, 1.20, -2.60, -1.70); g(-3.14, -2.76, 2.04, 2.10, -2.63, -1.67); g(-1.26, .44, .60, .66, -2.56, -2.23); legs(-1.22, .40, -2.55, -2.24, .60, .05); g(1.69, 3.14, .05, 1.62, -2.58, -2.11); g(-3.18, -2.83, .05, 1.90, 1.38, 2.17)      # the altar's two tiers (open to the front), the long console, the two cabinets
    S.lathe('gobo', (.95, 0, -2.21), 'y', [(.13, 0), (.19, .30), (.06, .34), (.24, .50), (.30, .66), (.12, .86)], 14); g(-2.66, -2.06, .12, 2.38, -2.52, -2.40); g(1.09, 1.55, .12, 2.38, -2.52, -2.41); g(-4.42, -3.69, 0, 1.90, -2.40, -1.87); g(-5.18, -4.55, 0, .86, -2.17, -1.68); S.lm = o
def light():
    """the sky, seen from nowhere in his films: outside the window and over the parapet, brighter above the blocks than below; and the altar's bulb in its shrine"""
    S.page = 9; o = lm(.05); z = Z0 - 6.5; wz('skyl', -10, 10, 1.2, 11, z, 1); wz('skyd', -10, 10, -6, 1.2, z, 1); z = 4.82 + 6.5; wz('skyl', -14, 8, 1.2, 11, z, -1); wz('skyd', -14, 8, -6, 1.2, z, -1); S.lathe('domeu', (.5, H, .2), 'y', [(.06, -.0435), (.170, -.0435)], 30); S.lathe('domew', (.5, H, .2), 'y', [(.16, -.30), (.05, -.30)], 24); S.lathe('altb', (-2.86, 1.84, -2.15), 'y', [(.004, -.022), (.020, -.008), (.022, .006), (.012, .020), (0, .024)], 12); S.lm = o
def build(): S.page = 0; living(); window(); standing_lamp(); S.page = 1; kitchen(); passage(); landing(); S.page = 0
def outside(): shades(); light(); S.page = 0      # (the runner calls it after the pages are laid: what only throws shade or light)
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 2; TOP = {'a': 2.4, 'b': 2.4}; NTOP = [1.2, .6]; NLG = 'alt'; OUT, KEY = 'flat4', 'ph_flat4'; ENV = [(.3, 1.25, .1), (2.05, 1.3, 4.4)]; ENVX = -.6; LG = ['ceil', 'lamp', 'sky', 'corr', 'alt']; SHARE = {'a': (('ceil',), ('lamp',), ('sky',)), 'b': (('corr',), ('ceil', 'lamp'), ('sky',))}; LEAN = dict(am=1024, bm=1024, an=1024, bn=512, b=1024); SIZES = {'flat4stone.png': (1024, 1024)}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz)); C = dict(win=at(1.0, 1.45, 1.6, -.35, -.10, -1), tv=at(1.6, 1.4, .6, -1, -.12, -.05), door=at(.2, 1.5, -1.4, -.45, -.08, 1), pas=at(1.9, 1.5, .9, .03, -.05, 1), hall=at(2.1, 1.5, 3.1, -.12, -.06, 1), kit=at(-1.2, 1.4, .2, -1, -.1, -.75), out=at(-5.2, 1.55, 4.1, 1, -.10, -.45), par=at(-2.2, 1.5, 3.3, -.8, -.25, .6), sofa=at(-1.6, 1.4, -1.6, 1, -.12, .85), up=at(0, .9, 1.8, .1, .5, -1), alt=at(-.8, 1.5, -.3, -1, -.05, -.85))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
