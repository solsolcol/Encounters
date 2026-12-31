"""condo.py · THE CONDOMINIUM'S GROUNDS AND ITS THREE OTHER BLOCKS, MADE AS REAL ONES (30 Dec 2026; Chad's R363: "it must be a total upgrade, even in buildings, floor, wall, environments, objects, props, etc", R344, R346). Episode 4 chapter 5 opens on them from the walkway: they were flat pictures of storeys with a brown board before each, a lawn, a road and a playground's mat of one paint. Built again on his own lines, his own
colours (brown bands, cream walls, white fins, plain glass: his R108, nothing painted behind it), every bay, path, kerb, bed and bay line where his stands, so that his playground, cars, palms, ixora and lamps stand on it as they did. From photographs of the real kind (Pandan Valley, 1978, its long slab with brick bands: docomomo.sg; old condominiums: stackedhomes.com; never committed): balconies one looks into, a brick parapet
with its coping and rail, sliding doors set back behind it, a lamp in each ceiling, condensers, plants, a rolled chick blind; brick garden walls on the ground; the tank houses and lift rooms on the roof; pavers, kerbs with their drain, worn asphalt, numbered lots with their wheel stops, a poured mat, bark beds, a tiled pool.
   python condo.py look|bake|out|env <camera ...>"""
import sys, os, math; sys.path.insert(0, '/home/user/Encounters/masters/up/ch1/block'); import block as BK; from block import *
M = BK.M; G0 = -5.9; ST = 2.95; NS = 6
M.update(brick=tx('red_brick_pavers', (1.35, 1.35), (.46, .84, .90), 1, .86), band=pt(L_('8a5a3a'), .8, 5), cope=pt(L_('cfc7b6'), .8, 4), creamw=pt(L_('e8dfcc'), .82, 6), fin=pt(L_('efeadd'), .78, 6), sof=pt(L_('e4ddcd'), .88, 5), btile=tx('floor_tiles_06', (1.8, 1.8), (1.0, .86, .74), .6, .55), alu=dict(col=L_('b9bcbc'), rough=.35), bronze=dict(col=L_('4b3a2c'), rough=.45), pane=dict(col=L_('2a3338'), rough=.06, kind='glass', f0=.10), inw=pt(L_('b9ab92'), .9, 5), inf=dict(col=L_('7a6248'), rough=.7),
  sheer=dict(tex=G + 'clean.png', tile=(1.2, 1.2), col=L_('ded8cc'), rough=.95, two=1), drapeA=dict(tex=G + 'clean.png', tile=(1.2, 1.2), col=L_('9a7a56'), rough=.95, two=1), drapeB=dict(tex=G + 'clean.png', tile=(1.2, 1.2), col=L_('6f8086'), rough=.95, two=1), chick=dict(tex=G + 'clean.png', tile=(.5, .5), col=L_('8f7448'), rough=.9, two=1), homeW=dict(col=(1, .72, .42), unlit=1, glow=.95, lamp=0, nlamp=2.6, night=1), homeC=dict(col=(.9, .95, 1), unlit=1, glow=.85, lamp=0, nlamp=2.0, night=1), bulb=dict(col=(1, .86, .62), unlit=1, glow=1.0, lamp=0, nlamp=14.0, night=1),
  grass=tx('leafy', (4, 4)) if False else dict(tex=G + 'grass.png', tile=(5.5, 5.5), col=(.53, .47, 1.13), rough=1), asphalt=tx('clean_asphalt', (4, 4), (1.25, 1.25, 1.32), 1, .9), pave=tx('interlocking_concrete_pavers', (2.0, 2.0), (2.1, 3.2, 4.7), 1, .88), deck=tx('rectangular_paving', (2.4, 2.4), (1.5, 1.9, 2.5), .8, .8), kerbm=tx('concrete_pavement', (2, 2), (.94, .92, .88), .8, .88), lineW=dict(col=L_('d8d5ca'), rough=.7), lineY=dict(col=L_('cfa63a'), rough=.7), mat=dict(tex=G + 'speck.png', tile=(.9, .9), col=L_('b8604a'), rough=.95), matG=dict(tex=G + 'speck.png', tile=(.9, .9), col=L_('3f7f4e'), rough=.95), matC=dict(tex=G + 'speck.png', tile=(.9, .9), col=L_('d8a860'), rough=.95),
  bark=tx('playground_sand', (1.6, 1.6), (.36, .24, .16), 1.4, 1), stone=tx('granite_tile_03', (1.8, 1.8), (1.0, .96, .88), .5, .6), basin=dict(tex=G + 'mosaic.png', tile=(1.2, 1.2), col=(.30, .74, .82), rough=.4), water=dict(col=L_('2f8fa6'), rough=.04, kind='pane', f0=.06), ground=dict(col=L_('5c5a52'), rough=1))
S = BK.S; q, box = S.q, S.box; RN = np.random.default_rng(28541)
def curtain(m, x0, x1, y0, y1, z, folds=9):
    P = [(x0 + (x1 - x0) * i / (folds * 2), z + (.022 if i % 2 else -.022)) for i in range(folds * 2 + 1)]
    for (a, za), (b, zb) in zip(P, P[1:]): q(m, (a, y0, za), (b, y0, zb), (b, y1, zb), (a, y1, za))
def home(u0, w, y, k, st):
    """one home's front: its balcony behind a brick parapet (or, on the ground, its patio behind a garden wall), sliding doors set back under the slab over it"""
    a, b, d, h = u0 + .86, u0 + w - .86, 1.5, ST - .16; zp = .49; o = low(.42)
    F('creamw', u0, a, y, y + ST, 0); F('creamw', b, u0 + w, y, y + ST, 0); q('creamw', (a, y, 0), (a, y, -d), (a, y + h, -d), (a, y + h, 0)); q('creamw', (b, y, -d), (b, y, 0), (b, y + h, 0), (b, y + h, -d)); F('creamw', a, b, y + h - .04, y + ST, 0) if st == NS - 1 else None
    q('btile', (a, y + .02, 0), (b, y + .02, 0), (b, y + .02, -d), (a, y + .02, -d)); q('sof', (a, y + h, -d), (b, y + h, -d), (b, y + h, 0), (a, y + h, 0)); F('creamw', a, b, y, y + h, -d)
    # the doors: aluminium or bronze, plain glass, and behind it a room of its own: its floor, back wall, a curtain drawn aside
    fr = 'bronze' if k % 4 == 1 else 'alu'; n = 4 if k % 3 else 3; x0, x1, y0, y1, z = a + .35, b - .35, y + .03, y + 2.28, -d; r = 2.6
    q('inf', (x0, y0, z), (x1, y0, z), (x1, y0, z - r), (x0, y0, z - r)); q('sof', (x0, y1, z - r), (x1, y1, z - r), (x1, y1, z), (x0, y1, z)); F('inw', x0, x1, y0, y1, z - r); q('inw', (x0, y0, z), (x0, y0, z - r), (x0, y1, z - r), (x0, y1, z)); q('inw', (x1, y0, z - r), (x1, y0, z), (x1, y1, z), (x1, y1, z - r))
    if k % 5 in (0, 2): F('homeW' if k % 2 else 'homeC', x0 + .3, x1 - .3, y0 + .3, y1 - .1, z - r + .04)
    if k % 7 != 3: cm = ('sheer', 'drapeA', 'sheer', 'drapeB')[k % 4]; e = (x1 - x0) * (.16 + .1 * (k % 3)); curtain(cm, x0 + .05, x0 + e, y0 + .02, y1 - .04, z - .16); curtain(cm, x1 - e * .8, x1 - .05, y0 + .02, y1 - .04, z - .16)
    F('pane', x0, x1, y0, y1, z + .03); [box(fr, x - .035, x + .035, y0, y1, z, z + .07, 'flr') for x in np.linspace(x0, x1, n + 1)]; box(fr, x0 - .04, x1 + .04, y1 - .02, y1 + .06, z, z + .09, 'fud'); box(fr, x0 - .04, x1 + .04, y0 - .02, y0 + .05, z, z + .09, 'fu'); [box('inf', x + .5, x + 1.5, y0, y0 + .75, z - r + .1, z - r + .8, 'ful') for x in (x0 + .3,) if k % 2]
    S.lathe('fin', ((a + b) / 2, y + h - .001, -d / 2), 'y', [(0, -.075), (.11, -.065), (.14, -.02), (.14, 0)], 12); F('bulb', 0, .001, 0, .001, -60) if 0 else S.lathe('bulb', ((a + b) / 2, y + h - .002, -d / 2), 'y', [(0, -.082), (.115, -.07), (.146, -.022)], 12)
    if st:
        # the slab's edge, the parapet in brick, its coping, its rail
        box('cope', u0, u0 + w, y - .03, y + .13, -.02, zp + .03, 'fud'); box('brick', u0, u0 + w, y + .13, y + 1.05, zp - .12, zp, 'fb'); box('cope', u0, u0 + w, y + 1.05, y + 1.12, zp - .15, zp + .03, 'fudb', b=.012); q('btile', (u0, y + .131, 0), (u0, y + .131, zp - .12), (u0 + w, y + .131, zp - .12), (u0 + w, y + .131, 0))
        S.tube('steel', [(u0 + .12, y + 1.27, zp - .06), (u0 + w - .12, y + 1.27, zp - .06)], .022, 6); [S.cyl('steel', (x, y + 1.12, zp - .06), (x, y + 1.27, zp - .06), .014, 5, caps=False) for x in np.arange(u0 + .5, u0 + w, 1.5)]; [box('cope', x - .03, x + .03, y - .08, y - .02, zp - .03, zp + .10, 'flrd') for x in (u0 + .35,)]
        if k % 3 == 0: aircon(b - .5, y + .14, -.42)
        if k % 6 == 2: aircon(b - .5, y + .14, -.42); aircon(b - .5, y + .76, -.42)
        if k % 4 in (0, 3):
            for i in range(2 + k % 3): x = a + .35 + i * .42 + .1 * (k % 2); potted(x, y + 1.12, zp - .06, .10, .15, 'pot' if (i + k) % 2 else 'potW'); plant('abcd'[(i + k) % 4], x, y + 1.24, zp - .06, .42 + .1 * ((i * k) % 3), i + k)
        if k % 9 == 4: plant('v', a + 1.2, y + .22, zp + .03, 1.0, 0)
        if k % 5 == 1: xx = a + .05; S.cyl('chick', (xx, y + h - .12, .02), (b - .05, y + h - .12, .02), .06, 8) if k % 2 else [q('chick', (xx, y + 1.5, .03), (b - .1, y + 1.5, .03), (b - .1, y + h - .05, .03), (xx, y + h - .05, .03)), S.cyl('chick', (xx, y + 1.5, .05), (b - .1, y + 1.5, .05), .05, 8)]
        if k % 8 == 5: [(F('pane', u, v, y + 1.12, y + h, .30), [box(fr, x - .025, x + .025, y + 1.12, y + h, .28, .33, 'flr') for x in np.linspace(u, v, 3)], box(fr, u, v, y + h - .06, y + h, .28, .33, 'fd'), box(fr, u, v, y + 1.12, y + 1.17, .28, .33, 'fu')) for u, v in ((u0 + .11, u0 + w * .5), (u0 + w * .5, u0 + w - .11))]      # (a home that has closed its balcony in)
        if k % 7 == 6: [S.cyl('steel', (a + .3, y + yy, -.35 + zz), (a + 2.0, y + yy, -.35 + zz), .01, 5, caps=False) for yy, zz in ((1.35, 0), (1.35, .3), (1.05, -.1))]; [F(c, a + .4 + i * .42, a + .74 + i * .42, y + .72, y + 1.34, -.34 + (i % 2) * .3) for i, c in enumerate(('clA', 'clC', 'clF', 'clG'))]
    else:
        zg = 2.1; box('brick', u0 + .05, u0 + w * .62, y, y + .95, zg - .11, zg, 'fbr'); box('cope', u0, u0 + w * .62 + .03, y + .95, y + 1.02, zg - .14, zg + .03, 'fudbr'); box('brick', u0 + w * .78, u0 + w - .02, y, y + .95, zg - .11, zg, 'fbl'); box('cope', u0 + w * .78 - .03, u0 + w, y + .95, y + 1.02, zg - .14, zg + .03, 'fudbl'); box('brick', u0 - .06, u0 + .06, y, y + 1.5, 0, zg, 'flr'); box('cope', u0 - .09, u0 + .09, y + 1.5, y + 1.56, 0, zg + .02, 'flru')
        q('btile', (u0, y + .03, zg - .11), (u0 + w, y + .03, zg - .11), (u0 + w, y + .03, 0), (u0, y + .03, 0)); gx = u0 + w * .62 + .03; [F('gateK', x - .012, x + .012, y + .06, y + .95, zg - .05) for x in np.linspace(gx + .03, u0 + w * .78 - .06, 9)]; [F('gateK', gx, u0 + w * .78 - .03, yy - .015, yy + .015, zg - .046) for yy in (y + .1, y + .9)]
        for i in range(3 + k % 3): x = u0 + .45 + i * .62; potted(x, y + .03, zg - .5, .15, .24, 'pot' if i % 2 else 'potW'); plant('abcd'[(i * 2 + k) % 4], x, y + .22, zg - .5, .75 + .2 * (i % 2), i + k)
    S.lm = o
def slab(L, seed, front=True):
    r = np.random.default_rng(seed); nb = round(L / 7.0); w = L / nb; top = G0 + NS * ST; D = 12.0
    for st in range(NS):
        for i in range(nb): home(i * w, w, G0 + st * ST, int(r.integers(0, 5040)), st)
    o = low(.5)
    for i in range(nb + 1): x = min(L - .13, max(.13, i * w)); (box('fin', x - .13, x + .13, G0, top, -.02, .60, 'flr', b=.015) if i % 2 == 0 else box('pipe', x - .04, x + .04, G0, top, 0, .08, 'flr'))
    # the roof: its band, coping, rail; tank houses, lift rooms, aerials
    box('brick', -.05, L + .05, top - .10, top + 1.0, .28, .49, 'fbd'); box('cope', -.08, L + .08, top + 1.0, top + 1.08, .24, .53, 'fudb'); q('roof', (0, top + .1, .3), (L, top + .1, .3), (L, top + .1, -D), (0, top + .1, -D)); S.tube('steel', [(0, top + 1.55, .36), (L, top + 1.55, .36)], .024, 6)
    for x, ww, hh in ((L * .22, 7.5, 3.4), (L * .70, 9.0, 4.2)):
        box('creamw', x - ww / 2, x + ww / 2, top + .1, top + hh, -8.6, -3.2, 'flru'); box('fin', x - ww / 2 - .18, x + ww / 2 + .18, top + hh, top + hh + .18, -8.8, -3.0, 'flrdu'); [box('dframe', x + e - .5, x + e + .5, top + 1.5, top + 2.5, -3.22, -3.16, 'flrud') for e in (-ww * .26, ww * .26)]; [[F('grid', x + e - .46, x + e + .46, top + 1.54 + j * .12, top + 1.60 + j * .12, -3.15) for j in range(8)] for e in (-ww * .26, ww * .26)]
        S.cyl('steel', (x + ww * .3, top + hh, -4), (x + ww * .3, top + hh + 2.6, -4), .02, 6); [S.cyl('steel', (x + ww * .3 + e, top + hh + 2.4, -4 - v), (x + ww * .3 + e, top + hh + 2.4, -4 + v), .008, 5, caps=False) for e, v in ((-.6, .4), (-.3, .36), (0, .32), (.3, .28))]
    # its two ends: a band at every storey, small windows, a pipe
    for s, x in ((-1, 0), (1, L)):
        P = lambda m, z0, z1, y0, y1, dx=0.0: q(m, *([(x + s * dx, y0, z0), (x + s * dx, y0, z1), (x + s * dx, y1, z1), (x + s * dx, y1, z0)] if s < 0 else [(x + s * dx, y0, z1), (x + s * dx, y0, z0), (x + s * dx, y1, z0), (x + s * dx, y1, z1)]))
        P('creamw', -D, 0, G0, top); [P('brick', -D, .49, G0 + st * ST + .13, G0 + st * ST + 1.05, .03) for st in range(1, NS)]
        for st in range(NS):
            for z in (-3.0, -8.2): yy = G0 + st * ST + 1.25; P('pane', z - .55, z + .55, yy, yy + 1.0, .02); a9, b9 = sorted((x, x + s * .06)); [box('alu', a9, b9, yy - .03, yy + 1.03, z + c - .03, z + c + .03, 'fb' + ('l' if s < 0 else 'r')) for c in (-.55, 0, .55)]; [box('alu', a9, b9, yy + c - .03, yy + c + .03, z - .58, z + .58, 'ud' + ('l' if s < 0 else 'r')) for c in (0, 1.0)]
        P('brick', -D, .49, top - .1, top + 1.0, .03)
    S.lm = o; q('ground', (L, G0, -D), (0, G0, -D), (0, top, -D), (L, top, -D))
def flat(m, x0, z0, x1, z1, y, k=1.0): o = low(k); q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0)); S.lm = o
def kerb(x0, z0, x1, z1, w=.15, h=.12, m='kerbm'):
    o = low(.5); a, b = min(x0, x1), max(x0, x1); c, d = min(z0, z1), max(z0, z1)
    if b - a < d - c: a, b = a - w / 2, a + w / 2
    else: c, d = c - w / 2, c + w / 2
    box(m, a, b, G0, G0 + h, c, d, 'fblru', b=.018); S.lm = o
def ring(m, cx, cz, rx, rz, y, n=22, k=.5):
    o = low(k); P = [(cx + rx * math.cos(i / n * 2 * math.pi), cz + rz * math.sin(i / n * 2 * math.pi)) for i in range(n)]
    for i in range(n): (x0, z0), (x1, z1) = P[i], P[(i + 1) % n]; q(m, (cx, y, cz), (cx, y, cz), (x0, y, z0), (x1, y, z1)) if 0 else S.poly(m, [(cx, -cz), (x1, -z1), (x0, -z0)], (0, y, 0), (1, 0, 0), (0, 0, -1))
    S.lm = o
def grounds():
    g = G0; [flat('grass', *r9, g, .16) for r9 in ((-60, -52, 60, -37), (-60, -37, 7, -24), (25, -37, 60, -24), (-60, -24, 60, 42))]; flat('ground', -90, 42, 90, 90, g, .02); flat('ground', -90, -90, 90, -52, g, .02)
    # the paths, their edges and the bed's kerb along the block
    for x0, z0, x1, z1 in ((2.4, -18.0, 4.2, 16.5), (4.2, -10.4, 23.3, -8.6), (4.2, 7.4, 23.3, 9.2), (23.3, -18.0, 25.03, 40.0)): flat('pave', x0, z0, x1, z1, g + .026, .45)
    for a in ((4.2, -10.4, 23.3, -10.4), (4.2, -8.6, 23.3, -8.6), (4.2, 7.4, 23.3, 7.4), (4.2, 9.2, 23.3, 9.2), (4.2, -18, 4.2, -10.4), (4.2, -8.6, 4.2, 7.4), (4.2, 9.2, 4.2, 16.5), (23.3, -18, 23.3, -10.4), (23.3, -8.6, 23.3, 7.4), (23.3, 9.2, 23.3, 40)): kerb(*a, w=.09, h=.05)
    kerb(2.32, -18, 2.32, 16.5, .16, .13)
    # the road, its drain and gratings, its lines, the numbered lots with their stops
    flat('asphalt', 25.1, -17.5, 35.4, 40, g + .02, .5); kerb(25.1, -17.5, 25.1, 40, .16, .13); kerb(25.1, -17.5, 35.4, -17.5, .16, .13); kerb(35.4, -17.5, 35.4, 40, .16, .13); o = low(.4); q('kerbm', (25.18, g + .024, 40), (25.52, g + .024, 40), (25.52, g + .024, -17.4), (25.18, g + .024, -17.4))
    for z in (-13, -1.5, 10, 21.5, 33): box('dark', 25.2, 25.5, g + .02, g + .03, z - .35, z + .35, 'u'); [box('steel', 25.2, 25.5, g + .03, g + .038, z + t - .012, z + t + .012, 'u') for t in np.linspace(-.33, .33, 11)]
    y = g + .026; [flat('lineW', 27.73, z, 27.85, z + 2.2, y, .3) for z in np.arange(-15.5, 39, 4.5)]; [flat('lineW', 30.5, z - .05, 35.1, z + .05, y, .3) for z in np.arange(-16.0, 38.7, 2.5)]; flat('lineW', 30.45, -16.0, 30.55, 38.5, y, .3)
    FT = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
    for i, z in enumerate(np.arange(-14.75, 38, 2.5)): S.text('lineW', '%d' % (41 + i), FT, .42, (31.0, y + .002, z + .28), eu=(0, 0, -1), ev=(1, 0, 0), depth=0); box('kerbm', 34.42, 34.56, g + .02, g + .13, z - .85, z + .85, 'fblru', b=.02)
    for x in (26.3, 29.2): S.poly('lineW', [(-.07, -1.1), (.07, -1.1), (.07, .3), (.26, .3), (0, 1.1), (-.26, .3), (-.07, .3)], (x, y + .001, 16 if x < 28 else 24), (1, 0, 0) if x < 28 else (-1, 0, 0), (0, 0, -1) if x < 28 else (0, 0, 1))
    for i in range(10): flat('lineY' if i % 2 else 'dark', 25.6 + i * .485, -7.6, 25.6 + (i + 1) * .485, -7.25, g + .05, .3)      # (a hump before the playground)
    S.lm = o
    # the playground's mat: his green border, his red middle, two pale rounds where feet run; its kerb
    PX, PZ, PW, PD = 14.0, -.6, 8.0, 7.6; flat('matG', PX - PW / 2, PZ - PD / 2, PX + PW / 2, PZ + PD / 2, g + .028, 1.0); flat('mat', PX - PW / 2 + .4, PZ - PD / 2 + .4, PX + PW / 2 - .4, PZ + PD / 2 - .4, g + .038, 1.0); ring('matC', 11.6, 1.7, .85, .85, g + .044, 24, 1.0); ring('matG', 16.4, 1.9, .6, .6, g + .044, 22, 1.0); ring('matC', 16.2, -2.9, .55, .55, g + .044, 22, 1.0)
    for a in ((PX - PW / 2 - .08, PZ - PD / 2 - .08, PX + PW / 2 + .08, PZ - PD / 2 - .08), (PX - PW / 2 - .08, PZ + PD / 2 + .08, PX + PW / 2 + .08, PZ + PD / 2 + .08), (PX - PW / 2 - .08, PZ - PD / 2, PX - PW / 2 - .08, PZ + PD / 2), (PX + PW / 2 + .08, PZ - PD / 2, PX + PW / 2 + .08, PZ + PD / 2)): kerb(*a, w=.16, h=.11)
    # the beds of bark, low green in them
    B9 = [(18.6, -4.4, 20.4, 3.2), (.4, -17.6, 2.24, 16.2)]; [flat('bark', *b, g + .032, .5) for b in B9]; kerb(18.6, -4.4, 18.6, 3.2, .08, .08); kerb(20.4, -4.4, 20.4, 3.2, .08, .08); R9 = [(21.6, -12.1, 1.45, 1.05), (21.6, -6.9, 1.45, 1.05), (21.6, 5.7, 1.45, 1.05), (21.6, 10.9, 1.45, 1.05), (6.5, -12.6, 1.6, 1.2), (6.7, -6.4, 1.6, 1.2), (5, -20, .95, .95), (27, -21, .95, .95)]; [ring('bark', *r, g + .036) for r in R9]
    for cx, cz, rx, rz in R9 + [(19.5, z, .8, .6) for z in (-3.6, -1.6, .4, 2.4)] + [(1.3, z, .75, .9) for z in np.arange(-16, 16, 1.7)]:
        for i in range(9): t, u = RN.uniform(0, 6.28), math.sqrt(RN.uniform(.02, .95)); plant('abcd'[int(RN.integers(4))], cx + rx * u * math.cos(t), g + .03, cz + rz * u * math.sin(t), float(RN.uniform(.22, .48)), float(RN.uniform(0, 3)))
    # hedges against the ground floor's garden walls, a strip of green behind the lots
    flat('bark', 35.5, -17.4, 36 - 2.12 + 2.1, 22, g + .10, .3)
    # the pool: its deck, coping, tiled basin, water
    flat('deck', 2.4, -40, 6.6, -18, g + .035, .3); flat('deck', 25.4, -40, 28, -18, g + .035, .3); flat('deck', 6.6, -23.6, 25.4, -18, g + .035, .3); flat('deck', 6.6, -40, 25.4, -37.4, g + .035, .3); flat('deck', -40, -26, 2.4, -21, g + .035, .3); o = low(.4)
    for x0, x1, z0, z1 in ((6.6, 25.4, -37.4, -37), (6.6, 25.4, -24, -23.6), (6.6, 7, -37, -24), (25, 25.4, -37, -24)): box('stone', x0, x1, g, g + .09, z0, z1, 'fblru', b=.015)
    q('basin', (7, g - 1.2, -24), (25, g - 1.2, -24), (25, g - 1.2, -37), (7, g - 1.2, -37)); q('basin', (7, g - 1.2, -37), (25, g - 1.2, -37), (25, g, -37), (7, g, -37)); q('basin', (25, g - 1.2, -24), (7, g - 1.2, -24), (7, g, -24), (25, g, -24)); q('basin', (7, g - 1.2, -24), (7, g - 1.2, -37), (7, g, -37), (7, g, -24)); q('basin', (25, g - 1.2, -37), (25, g - 1.2, -24), (25, g, -24), (25, g, -37)); q('water', (7, g - .06, -24), (25, g - .06, -24), (25, g - .06, -37), (7, g - .06, -37))
    for x in (9.5, 12.0, 19.8, 22.4): box('fin', x - .32, x + .32, g + .30, g + .36, -22.6, -20.8, 'fblrud', b=.02); S.poly('fin', [(0, 0), (.62, .55), (.60, .60), (-.02, .05)], (x - .32, g + .33, -22.6), (0, 0, -1), (0, 1, 0), depth=.64) if 0 else None; [box('fin', x + e - .025, x + e + .025, g + .03, g + .30, z - .025, z + .025, 'fblr') for e in (-.28, .28) for z in (-22.4, -21.0)]
    for x in (7.6, 24.4): [S.tube('steel', [(x + e, g + .05, -23.3), (x + e, g + .95, -23.3), (x + e, g + 1.0, -23.6), (x + e, g + .95, -24.0), (x + e, g - .6, -24.12)], .02, 6) for e in (-.24, .24)]
    S.lm = o
def build():
    n0 = len(S.C); slab(52, 28541); S.moved(n0, turn=(0, -90, 0), at=(36, 0, -30)); S.page = 1; n0 = len(S.C); slab(56, 28542); S.moved(n0, at=(-30, 0, -52)); n0 = len(S.C); slab(52, 28543); S.moved(n0, turn=(0, 90, 0), at=(-44, 0, 12)); S.page = 0; grounds()      # (two sheets of light: the near block and the grounds on one, the two far blocks on the other)
def outside():
    S.page = 9; box('out', -12.6, -1.0, G0, 11.5, -44, 40, 'fblru'); [box('leafo', x - 2.4, x + 2.4, G0 + 3.2, G0 + 6.6, z - 2.4, z + 2.4, 'fblrud') if 0 else S.lathe('out', (x, G0 + 3.0, z), 'y', [(0, 0), (1.9, .6), (2.5, 1.9), (1.7, 3.2), (0, 3.7)], 10) for x, z in ((12.5, -16.5), (11, 15), (19, -17), (19.5, 15.5), (-14, -30), (-28, -24), (6, -46), (-34, 2))]
    for x, z, ww, dd, hh in ((32.85, 12.75, 1.75, 4.4, 1.35), (32.85, -2.25, 1.75, 4.4, 1.35), (32.85, -9.75, 1.85, 4.6, 1.7), (32.85, 5.25, 1.85, 4.6, 1.7)): box('out', x - dd / 2, x + dd / 2, G0 + .28, G0 + hh, z - ww / 2, z + ww / 2, 'fblrud')
    box('out', 12.1, 13.2, G0 + 1.1, G0 + 3.2, -1.9, -.3, 'fblrud'); box('out', 13.2, 15.8, G0 + 1.1, G0 + 1.4, -1.4, -.5, 'fblrud'); [S.cyl('out', (x, G0, z), (x, G0 + 1.2, z), .06, 6) for x in (12.1, 13.2, 14.6, 15.8) for z in (-1.8, -.4)]; S.page = 0
SUN = (-26, 10.5, 5.5); POW, COL, SKYK, PAGES, TOP, NTOP, ENVX = 3.6, (1, .80, .56), .75, 2, 1.6, 1.0, -.6; OUT = 'condo'; KEY = 'ph_condo'; ENV = (14, G0 + 3.5, 4)
SIZES = {'plants.png': (1024, 1024)}; LEAN = dict(b=1024, an=1024, bn=1024)
C = dict(open=((3.0, 12.0, -.5), (15.5, -5.9, -.8)), open2=((4.2, 12.6, -3.2), (34, 4.5, -7)), walk=((1.2, 1.62, -2.0), (14, -2.2, -34)), lotW=((24.6, G0 + 1.7, 2), (36, G0 + 5, -10)), nearW=((22, G0 + 6, -6), (36, G0 + 6.5, -10)), poolW=((4.5, -1.0, -14), (18, -6, -34)), southW=((-4, 0, -20), (0, 1, -52)))
if __name__ == '__main__': from set import run; run(globals())
