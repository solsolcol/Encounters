"""set.py · BEACH ROAD AND THE GOLDEN MILE COMPLEX, FROM THE STREET (29 Dec 2026, Chad's R321, R324, R327, R328, R330), for the opening of episode 3 chapter 3. Modelled from his six photographs and eleven more
(kept on the working machine: /home/user/ref/gmc): from Beach Road the building is NOT its stepped side (that looks over Nicoll Highway); it is a ribbed grey podium with a yellow band and round yellow windows over a shaded
arcade of shops, white bands of office windows, golden columns before the flats' galleries, four dark stair pods with yellow caps, a white top floor of round windows, and a tall grey tiled lift tower with a red star at each end.
In the film's own metres (MALLX: x along the road, y up, z toward the road): his bus, his walk, his cars and every camera of his stand as they were.
   python set.py look <shots> | bake | out"""
import sys, os, json, math, random; sys.path.insert(0, '/home/user/Encounters/tools/stage'); from kit import *; import kit
G = '/home/user/gm/'; TX = '/home/user/tx/'; F = G + 'fonts/'; CEL = json.load(open(G + 'signs.json')); R = random.Random(5001)
def tx(n, tile, col=(1, 1, 1), rough=.85, nor=True, **k): return dict(tex=TX + n + '_diff.jpg', nor=(TX + n + '_nor_gl.jpg') if nor else None, tile=tile, col=col, rough=rough, **k)
M = dict(
    white=dict(tex=G + 'paint.png', tile=(9, 9), col=(.83, .83, .81), rough=.75), rib=dict(tex=G + 'paint.png', tile=(7, 7), col=(.66, .675, .695), rough=.5), grey=dict(tex=G + 'paint.png', tile=(9, 9), col=(.27, .285, .30), rough=.7),
    yellow=dict(tex=G + 'paint.png', tile=(9, 9), col=(.88, .42, .008), rough=.55), tower=tx('long_white_tiles', (2.4, 2.4), (.66, .70, .76), .45, turn=True, bump=.5), joint=dict(col=(.22, .23, .24), rough=.9),
    pod=dict(col=(.045, .05, .058), rough=.35), glass=dict(tex=G + 'office.png', tile=(1, 1), col=(.9, .95, 1.), rough=.12, kind='glass'), dark=dict(col=(.02, .024, .03), rough=.12, kind='glass'), frame=dict(col=(.16, .165, .17), rough=.5, metal=.6), steel=dict(col=(.52, .54, .56), rough=.42, metal=.7),
    gold=dict(col=(.50, .29, .075), rough=.38, metal=.55), goldlit=dict(col=(1., .70, .27), unlit=True, glow=1.15), star=dict(tex=G + 'paint.png', tile=(5, 5), col=(.46, .105, .135), rough=.5), soffit=dict(tex=G + 'paint.png', tile=(9, 9), col=(.70, .69, .66), rough=.9), tube=dict(col=(1, .98, .94), unlit=True, glow=2.2),
    road=tx('asphalt_04', (4.2, 4.2), (.30, .305, .315), .93, bump=.7), brick=tx('red_brick_pavers', (2.0, 2.0), (1.15, .92, .82), .85), pave=tx('concrete_pavement', (3.0, 3.0), (.88, .90, .94), .9), floor=tx('terrazzo_tiles', (2.4, 2.4), (.86, .88, .90), .35, bump=.4), kerb=dict(tex=G + 'paint.png', tile=(3, 3), col=(.56, .55, .52), rough=.95),
    ky=dict(tex=G + 'paint.png', tile=(3, 3), col=(.72, .43, .03), rough=.85), kb=dict(tex=G + 'paint.png', tile=(3, 3), col=(.035, .035, .037), rough=.85), soil=dict(col=(.075, .055, .035), rough=1), lawn=dict(tex=G + 'grass.png', tile=(3, 3), rough=1),
    signs=dict(tex=G + 'signs.png', unlit=True, glow=.95, uv='cell'), boards=dict(tex=G + 'signs.png', rough=.6, uv='cell'), rooms=dict(tex=G + 'rooms.png', unlit=True, glow=.92, uv='cell'), shutter=tx('painted_metal_shutter', (1.6, 1.6), (1.0, 1.0, .98), .5, bump=1), rubber=dict(col=(.03, .03, .03), rough=.9),
    halllight=dict(col=(1, .975, .93), unlit=True, glow=1, lamp=1.9), beige=dict(tex=G + 'paint.png', tile=(9, 9), col=(.66, .47, .20), rough=.8), brown=dict(tex=G + 'paint.png', tile=(9, 9), col=(.235, .165, .12), rough=.8), brick2=dict(tex=G + 'paint.png', tile=(9, 9), col=(.40, .115, .075), rough=.8), pink=dict(tex=G + 'paint.png', tile=(9, 9), col=(.74, .55, .47), rough=.8),
    lane=dict(tex=G + 'worn.png', tile=(3, 3), col=(.78, .78, .76), rough=.8, cut=True), laney=dict(tex=G + 'worn.png', tile=(3, 3), col=(.80, .50, .03), rough=.8, cut=True), awning=dict(col=(.74, .42, .04), rough=.8), red=dict(col=(.42, .03, .025), rough=.45))
for k, v in dict(signs=0, rooms=0, tube=0, boards=.25, star=.55, gold=.2, floor=.45, road=.55, lane=.35, laney=.35, soffit=.8, red=.5, awning=.6, lawn=.5, soil=.4).items(): M[k]['dirt'] = v
S = Set(M, dens=16.0, cut=24.0); q, box = S.q, S.box
X0, X1 = -64.0, 30.0; PF = 3.3; YA = 4.55; Y1, Y2, Y3, Y4, Y5 = 5.95, 9.35, 13.10, 14.35, 15.55          # the podium's front, the arcade's ceiling, and the bands over it
def cell(m, name, a, b, c, d): u0, v0, u1, v1 = CEL[name]; q(m, a, b, c, d, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def sign(m, name, x0, x1, y0, y1, z): cell(m, name, (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z))
def ribs(x0, x1, y0, y1, z, hole=None, pitch=.27, w=.135, d=.032):
    """the podium's ribbed sheet: a flat ground and its raised ribs; `hole`: (x, y, r) a round part left smooth"""
    q('rib', (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)); n = int((x1 - x0) / pitch); o = (x1 - x0 - (n - 1) * pitch) / 2
    for i in range(n):
        x = x0 + o + i * pitch; parts = [(y0 + .04, y1 - .04)]
        if hole and abs(x - hole[0]) < hole[2]:
            c = math.sqrt(hole[2] ** 2 - (x - hole[0]) ** 2); parts = [(a, b) for a, b in ((y0 + .04, min(y1 - .04, hole[1] - c)), (max(y0 + .04, hole[1] + c), y1 - .04)) if b - a > .1]
        for a, b in parts: box('rib', x - w / 2, x + w / 2, a, b, z, z + d, 'flr', b=.014)
def ring(x, y, z, r=.86, R0=1.12, out=.62):
    """a round yellow window: its deep rim, its dark glass"""
    S.lathe('yellow', (x, y, z), 'z', [(R0, 0), (R0, out - .05), (R0 - .05, out), (r + .05, out), (r, out - .05), (r, .06)], 28); S.lathe('dark', (x, y, z + .07), 'z', [(r, 0), (0, 0)][::-1], 28)
def star(x, y, z, k=1.0, m='star', depth=.36):
    ro, h, g, r0 = 2.62 * k, .80 * k, .065 * k, .80 * k
    for i in range(5):
        a = math.radians(90 + 72 * i); b = a + math.radians(72); d, e = np.array([math.cos(a), math.sin(a)]), np.array([math.cos(b), math.sin(b)]); n, p = np.array([-d[1], d[0]]), np.array([e[1], -e[0]]); s = h / math.sin(math.radians(36)); mid = np.array([math.cos((a + b) / 2), math.sin((a + b) / 2)])
        S.poly(m, [tuple(v) for v in (d * r0 + n * g, d * ro + n * g, d * (ro - .42 * k) + n * h, mid * s, e * (ro - .42 * k) + p * h, e * ro + p * g, e * r0 + p * g)][::1], (x, y, z + depth), (1, 0, 0), (0, 1, 0), depth)
def aircon(x, y, z): box('white', x - .42, x + .42, y, y + .58, z - .1, z + .30, 'fudlr', b=.02); S.lathe('dark', (x + .08, y + .29, z + .303), 'z', [(0, 0), (.21, 0)], 12); box('steel', x - .45, x + .45, y - .05, y, z - .2, z + .3, 'fudlr')
def podium():
    S.page = 0; bz = -30.0
    hx, hy, hr = 14.0, 9.45, 3.12                                                                # the smooth round under the star
    # the name's block stands a hand forward of the rest, as its corner does; to its left the round windows run
    B0 = 7.4; FZ = PF + .55
    for x0, x1, z, nm in ((X0, B0, PF, 0), (B0, X1, FZ, 1)):
        box('white', x0, x1, YA, Y1, z - .35, z, 'fd', b=0); q('white', (x0, Y1 - .0, z), (x1, Y1, z), (x1, Y1 + .16, z - .02), (x0, Y1 + .16, z - .02))
        hole = (hx, hy, hr) if nm else None; op = [(-37.5, -9.5)] if not nm else [(19.6, 24.6)]                    # where the second floor's shops show
        sp = [x0] + [v for o in op for v in o] + [x1]
        for a, b in zip(sp[::2], sp[1::2]): ribs(a, b, Y1 + .16, Y2, z, hole)
        q('white', (x0, Y2, z), (x1, Y2, z), (x1, Y2 + .18, z), (x0, Y2 + .18, z)); ribs(x0, x1, Y2 + .18, Y3, z, hole); q('yellow', (x0, Y3, z + .03), (x1, Y3, z + .03), (x1, Y4, z + .03), (x0, Y4, z + .03)); q('white', (x0, Y3 - .02, z), (x1, Y3 - .02, z), (x1, Y3, z + .03), (x0, Y3, z + .03))
        q('grey', (x0, Y4, z + .03), (x1, Y4, z + .03), (x1, Y5, z + .03), (x0, Y5, z + .03)); box('white', x0, x1, Y5, Y5 + .12, z - .55, z + .08, 'fudlr', b=.02); q('grey', (x1, Y4, z - .5), (x0, Y4, z - .5), (x0, Y5, z - .5), (x1, Y5, z - .5))
        for a, b in op:                                                                       # the gallery of the second floor, its shops lit behind the glass
            dz = 2.4 if not nm else .55; y0, y1 = Y1 + .16, Y2
            q('soffit', (a, y1, z), (a, y1, z - dz), (b, y1, z - dz), (b, y1, z)); q('floor', (a, y0, z - dz), (a, y0, z), (b, y0, z), (b, y0, z - dz)); q('white', (a, y0, z - dz), (a, y1, z - dz), (a, y1, z), (a, y0, z)); q('white', (b, y0, z), (b, y1, z), (b, y1, z - dz), (b, y0, z - dz))
            n = max(1, round((b - a) / 4.6)); w = (b - a) / n
            for i in range(n):
                c = a + (i + .5) * w; k = (['grocery', 'clothes', 'phones', 'travel', 'massage', 'grocery'] if not nm else ['grocery'])[i % 6 if not nm else 0]; S.room('rooms', ROOM[k][0], c, w - .3, y0, y1 - y0 - .75, z - dz, ROOM[k][1])
                box('frame', c - w / 2 - .06, c - w / 2 + .15, y0, y1, z - dz - .02, z - dz + .10, 'fr'); box('frame', c - .03, c + .03, y0, y1 - .75, z - dz + .02, z - dz + .08, 'flr'); box('frame', c + w / 2 - .15, c + w / 2 + .06, y0, y1, z - dz - .02, z - dz + .10, 'fl')
                sign('signs', 'super' if (nm or i % 3 == 0) else ['clothes', 'hair', 'gold', 'amulets', 'phones'][i % 5], c - w / 2 + .16, c + w / 2 - .16, y1 - .74, y1 - .04, z - dz + .10)
            for yy in (1.05, .55): S.tube('steel', [(a, y0 + yy, z - .06), (b, y0 + yy, z - .06)], .028)
            for i in range(int((b - a) / 1.5) + 1): x = a + i * (b - a) / int((b - a) / 1.5); S.cyl('steel', (x, y0, z - .06), (x, y0 + 1.05, z - .06), .022, 6, caps=False)
    q('rib', (B0, YA, PF), (B0, YA, FZ), (B0, Y3, FZ), (B0, Y3, PF)); q('yellow', (B0, Y3, PF), (B0, Y3, FZ + .03), (B0, Y4, FZ + .03), (B0, Y4, PF)); q('grey', (B0, Y4, PF), (B0, Y4, FZ + .03), (B0, Y5, FZ + .03), (B0, Y5, PF))
    S.lathe('white', (hx, hy, FZ + .012), 'z', [(hr - .02, 0), (0, 0)], 48); star(hx, hy, FZ + .01); S.text('gold', '5001 GOLDEN MILE COMPLEX', F + 'Jost.ttf', .74, (13.62, YA + .44, FZ), width=7.9, depth=.09, space=1.12); S.text('gold', '黄金坊', F + 'NotoSansSC-gmc.ttf', .62, (18.62, YA + .42, FZ), width=1.5, depth=.09)
    for i in range(16):                                                                         # the round windows
        x = -60.6 + i * 4.32
        if x < B0 - 2: ring(x, 11.2, PF)
    for x in (26.2, 28.6): ring(x, 11.2, FZ, .74, .98)
    # its end wall, over the open arcade, and its roof
    for (x, s, z1) in ((X1, 1, FZ), (X0, -1, PF)):
        a, b = (z1, -9.0) if s > 0 else (-9.0, z1); W = lambda m, y0, y1, dx=0: q(m, (x + s * dx, y0, a), (x + s * dx, y0, b), (x + s * dx, y1, b), (x + s * dx, y1, a)); W('white', YA, Y1); W('rib', Y1, Y3); W('yellow', Y3, Y4, .03); W('grey', Y4, Y5, .03)
        n = int((z1 + 9) / .3)
        for i in range(n):
            z = z1 - .15 - i * .3
            for y0, y1 in ((Y1 + .2, Y2), (Y2 + .18, Y3 - .04)): box('rib', x, x + s * .05, y0, y1, z - .065, z + .065, ('r' if s > 0 else 'l') + 'fb')
    q('grey', (X0, Y4 + .4, PF - .5), (X1, Y4 + .4, PF - .5), (X1, Y4 + .4, -9), (X0, Y4 + .4, -9))
ROOMS = ['grocery', 'travel', 'kitchen', 'money', 'phones', 'massage', 'clothes']; BACK = dict(grocery=.47, travel=.62, kitchen=.60, money=.76, phones=.42, massage=.50, clothes=.48)
ROOM = {k: ((((i % 4) * .25 + .003), 1 - (i // 4) * .5 - .497, ((i % 4) * .25 + .247), 1 - (i // 4) * .5 - .003), BACK[k]) for i, k in enumerate(ROOMS)}
PB = 4.5304                                                                                     # a shop's width along the row, as his seven stood
def shop(xc, kind, name, z=0.0, shut=0.0, w=3.86):
    """one shop of the row: the room behind, its frame, its sign over it, its shutter part way or down"""
    y1 = 3.15; zz = z - .02; p = (PB - w) / 2
    if shut < 1: S.room(*(('mart', (0, 0, 1, 1)) if name == 'mart' else ('rooms', ROOM[kind][0])), xc, w, .03, y1 - .03, zz, ROOM[kind][1])
    for sx in (-1, 1): box('white', xc + sx * (w / 2 + p / 2) - p / 2, xc + sx * (w / 2 + p / 2) + p / 2, 0, YA, zz - .05, z + .16, 'flr', b=.02); box('steel', xc + sx * (w / 2) - .035, xc + sx * (w / 2) + .035, 0, y1, zz - .05, z + .07, 'flr')
    box('steel', xc - w / 2, xc + w / 2, y1 - .02, y1 + .08, zz - .05, z + .09, 'fd'); box('white', xc - w / 2, xc + w / 2, y1 + .05, YA, zz - .05, z + .02, 'f'); box('frame', xc - 2.06, xc + 2.06, y1 + .19, y1 + 1.05, z + .02, z + .24, 'udlr', b=.0); sign('signs', name, xc - 2.06, xc + 2.06, y1 + .19, y1 + 1.05, z + .245)
    if shut > 0: h = y1 * shut; q('shutter', (xc - w / 2, y1 - h, z + .0), (xc + w / 2, y1 - h, z + .0), (xc + w / 2, y1, z + .0), (xc - w / 2, y1, z + .0)); box('steel', xc - w / 2, xc + w / 2, y1 - h - .07, y1 - h, z - .02, z + .03, 'fd')
    return xc
def entrance(xc=0.0):
    """THE WAY IN (1 Jan 2027, Chad's R399: he goes in from the street with no cut): where the crossing leads, between the eating shop and the coach tickets, the mouth of the hall (inside.py HALL=1 is the hall itself, the game stands it behind this); the building's name over it"""
    w = 3.86; p = (PB - w) / 2; y1 = 3.15; z = 0.0
    for sx in (-1, 1): box('white', xc + sx * (w / 2 + p / 2) - p / 2, xc + sx * (w / 2 + p / 2) + p / 2, 0, YA, z - .05, z + .22, 'flr', b=.02); box('steel', *sorted((xc + sx * (w / 2 - .09), xc + sx * (w / 2 + .02))), 0, y1, z - .05, z + .12, 'flr', b=.008)
    box('steel', xc - w / 2, xc + w / 2, y1 - .02, y1 + .09, z - .05, z + .12, 'fd', b=.006); box('white', xc - w / 2, xc + w / 2, y1 + .05, YA, z - .05, z + .02, 'f'); box('frame', xc - 2.10, xc + 2.10, y1 + .17, y1 + 1.07, z + .02, z + .30, 'fudlr', b=.02); [box('gold', xc - 2.06, xc + 2.06, y, y + .018, z + .30, z + .306, 'fud', b=0) for y in (y1 + .225, y1 + .997)]
    S.text('goldlit', 'GOLDEN MILE COMPLEX', F + 'Jost.ttf', .34, (xc - .28, y1 + .47, z + .30), width=3.10, depth=.035, space=1.1); S.text('goldlit', '黄金坊', F + 'NotoSansSC.ttf', .32, (xc + 1.66, y1 + .47, z + .30), width=.66, depth=.035); pg = S.page; S.page = 9; q('halllight', (xc - 1.8, .1, z - .5), (xc + 1.8, .1, z - .5), (xc + 1.8, 3.0, z - .5), (xc - 1.8, 3.0, z - .5)); S.page = pg
def arcade():
    S.page = 1; q('soffit', (X0, YA, PF + .0), (X0, YA, -.1), (X1, YA, -.1), (X1, YA, PF + .0)); q('soffit', (7.4, YA, PF + .55), (7.4, YA, PF), (X1, YA, PF), (X1, YA, PF + .55))
    q('floor', (X0, .03, -.02), (X0, .03, 3.42), (X1, .03, 3.42), (X1, .03, -.02)); box('kerb', X0, X1, -.02, .03, 3.42, 3.56, 'fu')
    C7 = [('travel', 'tickets'), ('money', 'money'), ('kitchen', 'kitchen'), ('grocery', 'mart'), ('travel', 'travel'), ('grocery', 'snacks'), ('massage', 'massage')]
    for i, (k, n) in enumerate(C7): shop((i - 3) * PB, k, n) if i != 3 else entrance()
    W = [('clothes', 'clothes', 0), ('phones', 'phones', 0), ('travel', 'tours', 0), ('money', 'remit', 0), ('massage', 'hair', .55), ('grocery', 'amulets', 1), ('clothes', 'gold', 1), ('travel', 'karaoke', 1), ('phones', 'super', 0), ('kitchen', 'kitchen', .4)]
    for i, (k, n, s) in enumerate(W): shop(-(i + 4) * PB, k, n, shut=s)
    a = 3.5 * PB; b = a + 7.6                                                                   # the car park's mouth, as in his third and sixth photographs, then the changer's corner
    q('road', (a, .035, -9), (a, .035, 3.42), (b, .035, 3.42), (b, .035, -9)); box('white', a - .1, a + .35, 0, YA, -.3, 3.2, 'flr', b=.02); box('white', b - .35, b + .1, 0, YA, -.3, .2, 'flr', b=.02); q('pod', (a, 0, -9), (b, 0, -9), (b, YA, -9), (a, YA, -9)); q('white', (a + .35, 0, -9), (a + .35, YA, -9), (a + .35, YA, 0), (a + .35, 0, 0)); q('white', (b - .35, 0, 0), (b - .35, YA, 0), (b - .35, YA, -9), (b - .35, 0, -9)); q('soffit', (a, 3.4, 0), (a, 3.4, -9), (b, 3.4, -9), (b, 3.4, 0))
    box('frame', a + .35, b - .35, 2.62, 3.72, -.12, .04, 'udlr'); sign('boards', 'inout', a + .35, b - .35, 2.66, 3.68, .05); sign('boards', 'limit', a - .02, a + .28, 1.75, 2.05, 3.212)
    for i in range(14): x = a + .4 + i * (b - a - .8) / 13; box('red' if i % 2 else 'white', x - .25, x + .25, 2.44, 2.56, .02, .08, 'fud')
    for x in (a + 2.6, b - 2.6): box('tube', x - .06, x + .06, 3.36, 3.39, -7, -5.4, 'd'); box('tube', x - .06, x + .06, 3.36, 3.39, -3.4, -1.8, 'd')
    shop(b + PB / 2 + .1, 'money', 'money', shut=0); q('white', (b + PB + .1, 0, 0), (X1, 0, 0), (X1, YA, 0), (b + PB + .1, YA, 0))
    for i in range(18):                                                                          # the white columns along the edge, a yellow board on every other one
        x = X0 + .75 + i * 5.5
        if x > X1: break
        if abs(x - (a + b) / 2) < 3.0: continue
        box('white', x - .26, x + .26, 0, YA, 2.60, 3.12, 'fblr', b=.035); box('kerb', x - .29, x + .29, .03, .16, 2.57, 3.15, 'fblru', b=.01)
        if i % 2 == 0: nm = 'board1' if i % 4 == 0 else 'board2'; box('frame', x - .36, x + .36, 1.95, 3.40, 3.12, 3.17, 'udlr'); sign('boards', nm, x - .36, x + .36, 1.95, 3.40, 3.175)
    for i in range(34):
        x = X0 + 1.4 + i * 2.75
        if x < X1 - 1: box('tube', x - .6, x + .6, YA - .055, YA - .02, 1.86, 1.94, 'fbd')
def bands():
    """the offices: white bands and dark ribbon windows, an air-conditioner here and there; the deck over them"""
    S.page = 2; a, b = -55.4, 23.4; z = -3.3; q('dark', (a, Y4, z - .5), (b, Y4, z - .5), (b, 17.7, z - .5), (a, 17.7, z - .5))
    for i in range(27): x = a + 1.4 + i * 2.9; box('white', x - .16, x + .16, Y4 + .3, 17.7, z - .45, z - .1, 'flr')
    y = 17.7
    for k in range(4):
        h = 1.28 if k < 3 else 1.45; box('white', a, b, y, y + h, z - .5, z + (.0 if k < 3 else .9), 'fud', b=0)
        if k == 3: break
        n = int((b - a) / 1.22)
        for i in range(n):
            x0, x1 = a + i * (b - a) / n, a + (i + 1) * (b - a) / n; c, r = R.randrange(8), R.randrange(3); u, v = c / 8, r / 3
            q('glass', (x0 + .03, y + h, z - .34), (x1 - .03, y + h, z - .34), (x1 - .03, y + h + 1.92, z - .34), (x0 + .03, y + h + 1.92, z - .34), uv=[(u + .008, v + .02), (u + .117, v + .02), (u + .117, v + .313), (u + .008, v + .313)])
            if i % 4 == 0: box('white', x0 - .10, x0 + .10, y + h, y + h + 1.92, z - .36, z - .22, 'flr')
            else: box('frame', x0 - .028, x0 + .028, y + h, y + h + 1.92, z - .35, z - .29, 'flr')
            if R.random() < .085: aircon((x0 + x1) / 2, y + h + .1, z - .22)
        y += h + 1.92
    Y = y + 1.45; S.deck = Y
    for i in range(33): x = a + .4 + i * (b - a - .8) / 32; S.cyl('steel', (x, Y, z + .82), (x, Y + 1.05, z + .82), .025, 6, caps=False)
    S.tube('steel', [(a, Y + 1.05, z + .82), (b, Y + 1.05, z + .82)], .03); S.tube('steel', [(a, Y + .55, z + .82), (b, Y + .55, z + .82)], .02); return Y
def homes(Y):
    """the flats behind their golden columns: four galleries, the stair pods, the white top floors that hang over them"""
    S.page = 2; a, b = -55.4, 23.4; zb = -7.6; H = 2.95; T = Y + 4 * H + 2.75; Z = -1.75                      # T: the hanging floors' foot
    q('white', (a, Y, zb), (b, Y, zb), (b, T, zb), (a, T, zb)); q('soffit', (a, T, Z), (a, T, zb), (b, T, zb), (b, T, Z)); q('grey', (a, Y + .02, zb), (a, Y + .02, -2.6), (b, Y + .02, -2.6), (b, Y + .02, zb))
    for k in range(5):
        y = Y + k * H
        if k: box('white', a, b, y - .16, y + .98, -5.15, -4.98, 'fbu'); q('soffit', (a, y - .16, -4.98), (a, y - .16, zb), (b, y - .16, zb), (b, y - .16, -4.98))
        n = int((b - a) / 3.3)
        for i in range(n):
            x = a + (i + .5) * (b - a) / n; w = 1.9 if R.random() < .6 else 1.2; u, v = R.randrange(8) / 8, R.randrange(3) / 3; q('glass', (x - w / 2, y + .95, zb + .03), (x + w / 2, y + .95, zb + .03), (x + w / 2, y + 2.25, zb + .03), (x - w / 2, y + 2.25, zb + .03), uv=[(u + .008, v + .02), (u + .242 if u < .8 else u + .117, v + .02), (u + .242 if u < .8 else u + .117, v + .313), (u + .008, v + .313)])
            if k and R.random() < .22: aircon(x + 1.2, y + 1.0, -4.95)
            elif k and R.random() < .16: box(['red', 'pink', 'yellow', 'steel'][R.randrange(4)], x - .5, x + .5, y + .35, y + .95, -4.97, -4.95, 'f')
    n = 16; dx = (b - a) / n; pods = []
    for i in range(n + 1):                                                                      # the columns, a bracket at each one's head
        x = a + .35 + i * (b - a - .7) / n; box('yellow', x - .27, x + .27, Y - .1, T, -3.55, -2.75, 'fblr', b=.03); S.poly('yellow', [(0, 0), (1.05, 3.0), (0, 3.0)], (x + .27, T - 3.0, -2.75), (0, 0, 1), (0, 1, 0), 0) if 0 else None
        for sx in (-1, 1): P = [(x + sx * .27, T - 3.1, -2.75), (x + sx * .27, T, Z), (x + sx * .27, T, -2.75)]; P = P if sx > 0 else P[::-1]; S.chart('yellow', P, [(0, 1, 2)], [(0, 0), (1, 3.1), (0, 3.1)], (sx, 0, 0))
        q('yellow', (x - .27, T - 3.1, -2.75), (x + .27, T - 3.1, -2.75), (x + .27, T, Z), (x - .27, T, Z))
        if i % 4 == 2: pods.append(x)
    for x in pods:
        for k in range(5):
            y = Y + k * H - .35; s = .32 * (-1) ** k; z1 = -3.0 + .30 * k; box('pod', x - 1.55 + s, x + 1.55 + s, y, y + .95, -5.0, z1, 'fudlr', b=.05); box('dark', x - 1.45 + s, x + 1.45 + s, y + .95, y + H - .45, -5.0, z1 - .1, 'flr'); box('pod', x - 1.55 + s, x + 1.55 + s, y + H - .45, y + H - .25, -5.0, z1, 'fudlr')
            for u in (-1.45, -.5, .5, 1.45): box('frame', x + s + u - .03, x + s + u + .03, y + .95, y + H - .45, z1 - .1, z1 - .04, 'flr')
    U = T + 2.95; V = U + 4.15                                                                  # a floor of ribbon windows, then the round ones
    box('white', a, b, T, T + 1.05, Z - .3, Z, 'fu'); q('white', (a, T + 1.05, Z - .3), (b, T + 1.05, Z - .3), (b, U, Z - .3), (a, U, Z - .3)); n = int((b - a) / 1.5)
    for i in range(n):
        if (i % 13) in (5, 6): continue
        x0, x1 = a + i * 1.5 + .05, a + (i + 1) * 1.5 - .05; u, v = R.randrange(8) / 8, R.randrange(3) / 3; q('glass', (x0, T + 1.15, Z - .27), (x1, T + 1.15, Z - .27), (x1, T + 2.55, Z - .27), (x0, T + 2.55, Z - .27), uv=[(u + .008, v + .02), (u + .117, v + .02), (u + .117, v + .25), (u + .008, v + .25)])
        if R.random() < .12: aircon((x0 + x1) / 2, T + 1.2, Z - .15)
    box('white', a, b, U, V, -9, Z, 'fd'); box('white', a, b, V, V + .3, -9, Z + .06, 'fud'); q('grey', (a, V + .1, Z), (b, V + .1, Z), (b, V + .1, -16), (a, V + .1, -16))
    for i in range(27):
        x = a + 1.7 + i * 2.92
        if min(abs(x - p) for p in pods) < 1.9: continue
        S.lathe('white', (x, U + 2.1, Z), 'z', [(.86, 0), (.86, .05), (.76, .05), (.76, -.12)], 26); S.lathe('dark', (x, U + 2.1, Z + .012), 'z', [(0, 0), (.77, 0)], 26); box('frame', x - .015, x + .015, U + 1.34, U + 2.86, Z + .012, Z + .03, 'flr')
    for x in pods:
        box('yellow', x - 1.62, x + 1.62, T + 1.3, V + 1.5, -5, Z + 1.15, 'fudlr', b=.06); S.lathe('dark', (x, U + 2.35, Z + 1.165), 'z', [(0, 0), (.80, 0)], 26); S.lathe('pod', (x, U + 2.35, Z + 1.15), 'z', [(.93, 0), (.93, .05), (.80, .05), (.80, .0)], 26); box('pod', x - 1.5, x + 1.5, T - .1, T + 1.3, -5, Z + .95, 'fdlr', b=.04)
        for sx in (-1, 1): e = (A([0, 0, float(-sx)]), A([0, 1., 0]), A([float(sx), 0, 0])); S.lathe('dark', (x + sx * 1.635, U + 2.35, Z - .4), e, [(0, 0), (.62, 0)], 22)
    for x in (-40, -12, 12): box('white', x - 3, x + 3, V + .1, V + 2.6, -13, -8, 'fulr', b=.04); box('steel', x + 3.6, x + 5.6, V + .1, V + 1.7, -12, -10.4, 'fulr', b=.04)
    return V
def towers(V):
    S.page = 2; Y = V + 4.2
    for x0, x1, zf, side in ((X0, -55.4, -1.6, -1), (23.4, X1 + 1.2, -4.6, 1)):
        zb = zf - 13; H = 2.95; n = int(Y / H) + 1
        for k in range(n):
            y0, y1 = k * H, min(Y, (k + 1) * H) - .035
            if y1 - y0 < .3: continue
            box('tower', x0, x1, y0, y1, zb, zf, 'fblr')
        q('joint', (x0, 0, zf - .02), (x1, 0, zf - .02), (x1, Y, zf - .02), (x0, Y, zf - .02)); q('joint', (x1 - .02, 0, zf), (x1 - .02, 0, zb), (x1 - .02, Y, zb), (x1 - .02, Y, zf)); q('joint', (x0 + .02, 0, zb), (x0 + .02, 0, zf), (x0 + .02, Y, zf), (x0 + .02, Y, zb))
        box('white', x0 - .05, x1 + .05, Y, Y + .35, zb - .05, zf + .05, 'fbulr', b=.04); wx = x1 - 1.7 if side < 0 else x0 + 1.7
        for k in range(1 if side < 0 else 5, n - 1): y = k * H + 1.5; S.lathe('steel', (wx, y, zf), 'z', [(.70, 0), (.70, .09), (.60, .09), (.60, .0)], 24); S.lathe('dark', (wx, y, zf + .012), 'z', [(0, 0), (.61, 0)], 24)
        star((x0 + x1) / 2 - side * .3 * 0 - (1.0 if side < 0 else -1.0), Y - 5.0, zf, 1.02 if side < 0 else .98, depth=.5)
        for x in (x0 + 2, x1 - 2.6): S.cyl('steel', (x, Y, zf - 4), (x, Y + 4.5, zf - 4), .05, 6); S.tube('steel', [(x - .8, Y + 4, zf - 4), (x + .8, Y + 4, zf - 4)], .02)
# ================================================================ the ground, the street's furniture, what stands round it
def flat(m, x0, x1, z0, z1, y=0.0, **k): q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0), **k)
def ground():
    S.page = 4; far = [(-215, -80, .35), (-80, 60, 1.0), (60, 95, .5)]
    for a, b, k in far: S.lm = k; flat('road', a, b, 5.0, 17.0)
    for a, b, k in ((-215, X0, .35), (X0, 60, 1.0), (60, 95, .5)): S.lm = k; flat('pave' if b <= X0 or a >= 60 else 'brick', a, b, 3.56 if b > X0 and a < 60 else -1.0, 4.86, .025)
    for a, b, k in far: S.lm = k * .8; flat('pave', a, b, 17.14, 25.0, .012)
    S.lm = .22; flat('lawn', -215, 95, 25.0, 62.0, .0); flat('pave', -215, 95, 62, 120, -.02); S.lm = .16; flat('pave', X1, 95, -34, 3.56, .012); flat('lawn', -215, X0, -60, -1.0, .0); flat('lawn', -260, 190, -190, -34, -.02); S.lm = .4; flat('pave', X0, X1, -40, -9, .0); S.lm = 1.0
    x = -215.0                                                                                  # the kerbs: painted yellow and black before the mall
    while x < 95:
        near = -47 < x < 16.5 or 24 < x < 60; w = 1.0 if near else 12.0; S.lm = 1 if near else .4; box(('ky' if int(x) % 2 else 'kb') if near else 'kerb', x, min(95, x + w), 0, .15, 4.86, 5.02, 'fu', b=.02); x += w
    S.lm = .6; [box('kerb', -215 + i * 10, -205 + i * 10, 0, .15, 16.98, 17.14, 'bu', b=.02) for i in range(31)]; S.lm = 1.0
    MED = (10.7, 11.7)
    for a, b in ((-215, -2.2), (2.2, 95)): box('kerb', a, b, 0, .17, MED[0], MED[1], 'fbulr', b=.03, mats=dict(u='soil'))
    # the paint on the road, where his film's traffic keeps to it
    Yp = .006
    for z in (7.85, 14.35):
        x = -212
        while x < 92: 
            if abs(x) >= 15.5: flat('lane', x - 1.3, x + 1.3, z - .06, z + .06, Yp)
            x += 6
    for z in (MED[0] - .14, MED[1] + .14): flat('lane', -215, 95, z - .05, z + .05, Yp)
    for z in (5.17,): flat('laney', -215, -44, z - .05, z + .05, Yp); flat('laney', -5, 95, z - .05, z + .05, Yp)
    for z in (16.83, 16.69): flat('laney', -215, 95, z - .05, z + .05, Yp)
    flat('lane', -44, -5, 7.65, 7.79, Yp); [flat('lane', x - .07, x + .07, 5.02, 7.72, Yp) for x in (-44, -5)]
    for z in (5.55, 6.55, 7.55, 8.55, 9.55, 12.25, 13.25, 14.25, 15.25, 16.25): flat('lane', -1.7, 1.7, z - .25, z + .25, Yp + .001)
    for z in (5.34, 7.85, MED[0] - .30, MED[1] + .30, 14.35, 16.45):                             # the zigzags either side of the crossing
        for s in (-1, 1):
            for i in range(6): a, b = s * (2.4 + i * 2), s * (4.4 + i * 2); dz = .13 * (-1) ** i; p0, p1 = (a, z - dz), (b, z + dz); (x0, z0), (x1, z1) = (p0, p1) if a < b else (p1, p0); q('lane', (x0, Yp, z0 + .055), (x1, Yp, z1 + .055), (x1, Yp, z1 - .055), (x0, Yp, z0 - .055))
    for x, z, d in ((-26, 9.28, 1), (-62, 9.28, 1), (-62, 6.43, 1), (26, 13.03, -1), (26, 15.68, -1), (62, 13.03, -1), (62, 15.68, -1)):
        flat('lane', x - 1.6, x + 1.0 * 1, z - .07, z + .07, Yp) if d > 0 else flat('lane', x - 1.0, x + 1.6, z - .07, z + .07, Yp); t = x + d * 2.1; P = [(t, Yp, z), (x + d * .9, Yp, z - .35 * d), (x + d * .9, Yp, z + .35 * d)]; S.chart('lane', P, [(0, 1, 2)], [(0, 0), (1, 0), (1, .7)], (0, 1, 0))
    for x in range(-60, 60, 11): flat('dark', x - .45, x + .45, 5.06, 5.36, Yp + .002); flat('dark', x + 3.5, x + 4.5, 16.62, 16.94, Yp + .002)
    for x, z in ((-48, 9.7), (-12, 7.0), (9, 12.7), (40, 15.9), (-31, 13.1)): S.lathe('frame', (x, Yp, z), 'y', [(.33, .002), (0, .002)], 20)
def furniture():
    S.page = 1
    for x, z, y0 in ((-2.15, 4.45, .025), (2.15, 4.45, .025), (-2.15, 17.5, .012), (2.15, 17.5, .012), (-2.95, 11.2, .17), (2.95, 11.2, .17)):       # the crossing's beacons
        for i in range(9): S.lathe('white' if i % 2 else 'kb', (x, y0 + i * .30, z), 'y', [(.052, 0), (.052, .30)], 12)
        S.lathe('amber', (x, y0 + 2.7, z), 'y', [(0, 0)] + [(.17 * math.sin(math.pi * k / 10), .17 - .17 * math.cos(math.pi * k / 10)) for k in range(1, 10)] + [(0, .34)], 16)
    def rail(a, b, z, y0):
        for y in (.98, .55): S.tube('steel', [(a, y0 + y, z), (b, y0 + y, z)], .026, 8)
        n = max(1, round((b - a) / 2)); [S.cyl('steel', (a + (b - a) * i / n, y0, z), (a + (b - a) * i / n, y0 + 1.0, z), .03, 8, caps=False) for i in range(n + 1)]
    for a, b in ((-3.4, -2.5), (2.5, 15.5), (29, 60)): rail(a, b, 4.70, .025)
    for a, b in ((-60, -2.5), (2.5, 7.0), (17.0, 60)): rail(a, b, 17.32, .012)
    for x in (-187, -155, -123, -91, -59, -27, 38, 70):                                          # the lamps down the middle
        S.lathe('steel', (x, .17, 11.2), 'y', [(.17, 0), (.17, .5), (.11, .62), (.065, 9.0)], 12)
        for s in (-1, 1): P = [(x, 9.1, 11.2), (x, 9.75, 11.2 + s * .35), (x, 9.98, 11.2 + s * 1.1), (x, 10.02, 11.2 + s * 2.2)]; S.tube('steel', P, .045, 8); box('steel', x - .14, x + .14, 9.95, 10.06, 11.2 + s * 2.1, 11.2 + s * 2.95, 'fbudlr', b=.03); box('tube', x - .10, x + .10, 9.935, 9.95, 11.2 + s * 2.2, 11.2 + s * 2.85, 'd')
    # the bus stop, as in his second photograph: a long curved white roof on steel posts, a bench, a lit poster, the stop's board
    x0, x1, zb = 7.6, 16.6, 20.6; P = [(zb - 2.75 + 2.9 * i / 8, 2.72 + .30 * math.sin(math.pi * (i / 8) ** .8)) for i in range(9)]
    for (z0, y0), (z1, y1) in zip(P, P[1:]): q('white', (x0, y0 + .05, z0), (x0, y1 + .05, z1), (x1, y1 + .05, z1), (x1, y0 + .05, z0)); q('soffit', (x0, y0, z1 * 0 + z0), (x1, y0, z0), (x1, y1, z1), (x0, y1, z1))
    box('steel', x0, x1, P[0][1] - .06, P[0][1] + .07, P[0][0] - .05, P[0][0], 'fbud'); box('steel', x0, x1, P[-1][1] - .06, P[-1][1] + .07, P[-1][0], P[-1][0] + .05, 'fbud')
    for x in (8.4, 12.1, 15.8): S.cyl('steel', (x, 0, zb - .55), (x, 2.95, zb - .55), .06, 10, caps=False); S.tube('steel', [(x, 2.7, zb - 2.5), (x, 2.93, zb - 1.2), (x, 2.75, zb + .05)], .04)
    box('steel', 9.4, 13.0, .37, .43, zb - .57, zb - .15, 'fbudlr', b=.015); [box('frame', x - .04, x + .04, 0, .37, zb - .50, zb - .20, 'fblr') for x in (9.8, 12.6)]
    box('frame', 14.9, 16.4, .25, 2.35, zb - .75, zb - .53, 'fbudlr', b=.02); cell('signs', 'ad', (16.3, .35, zb - .755), (15.0, .35, zb - .755), (15.0, 2.25, zb - .755), (16.3, 2.25, zb - .755))
    S.cyl('steel', (7.2, 0, 18.3), (7.2, 3.0, 18.3), .04, 8); cell('boards', 'stop', (7.52, 2.05, 18.25), (6.88, 2.05, 18.25), (6.88, 2.95, 18.25), (7.52, 2.95, 18.25)); cell('boards', 'stop', (6.88, 2.05, 18.35), (7.52, 2.05, 18.35), (7.52, 2.95, 18.35), (6.88, 2.95, 18.35))
    # the footbridge from the supermarket's window over the road (his third and fifth photographs)
    bx, bw, y = 26.3, 1.25, 5.55; za, zc = PF + .55, 28.0
    box('soffit', bx - bw, bx + bw, y, y + .42, za, zc, 'udlr', b=0); box('white', bx - bw - .12, bx - bw + .06, y + .1, y + .62, za, zc, 'udlr', b=.02); box('white', bx + bw - .06, bx + bw + .12, y + .1, y + .62, za, zc, 'udlr', b=.02)
    n = 17
    for i in range(n + 1):
        z = za + .1 + (zc - za - .2) * i / n
        for s in (-1, 1): S.cyl('steel', (bx + s * bw, y + .6, z), (bx + s * bw, y + (3.05 if i % 3 == 0 else 1.55), z), .035 if i % 3 == 0 else .02, 6, caps=False)
    for s in (-1, 1):
        for yy in (1.55, 1.2, .9): S.tube('steel', [(bx + s * bw, y + yy, za), (bx + s * bw, y + yy, zc)], .024, 6)
    A8 = [(-1.55 + 3.1 * i / 8, 3.05 + .28 * math.sin(math.pi * i / 8)) for i in range(9)]
    for (u0, h0), (u1, h1) in zip(A8, A8[1:]): q('grey', (bx + u0, y + h0 + .05, zc), (bx + u1, y + h1 + .05, zc), (bx + u1, y + h1 + .05, za), (bx + u0, y + h0 + .05, za)); q('soffit', (bx + u0, y + h0, za), (bx + u1, y + h1, za), (bx + u1, y + h1, zc), (bx + u0, y + h0, zc))
    for z in (4.55, 18.9): box('white', bx - .32, bx + .32, 0, y, z - .28, z + .28, 'fblr', b=.04); box('white', bx - 1.1, bx + 1.1, y - .45, y, z - .3, z + .3, 'fbdlr', b=.03)
    for i in range(16): box('soffit', bx - bw, bx + bw, y - i * .36, y + .42 - i * .36, zc + i * .34, zc + (i + 1) * .34 + .1, 'fudlr')
    for i in range(1, 9): box(('kb', 'ky')[i % 2], bx - .33, bx + .33, i * .16, i * .16 + .16, 4.26, 4.84, 'fblr') if i < 6 else None
def flats(x0, x1, z, d, floors, red='brick2', two=False, lm=.32):
    """a long block of flats: a white gallery a floor, dark behind it, brick-red stair towers at its ends and middle"""
    S.lm = lm; H = 2.85; h = floors * H + 3.2; q('white', (x0, 0, z - 1.5), (x1, 0, z - 1.5), (x1, h, z - 1.5), (x0, h, z - 1.5)); box('white', x0, x1, h, h + 1.2, z - d, z + .1, 'fbulr'); q('white', (x1, 0, z - d), (x0, 0, z - d), (x0, h, z - d), (x1, h, z - d)); q('pink', (x1, 0, z), (x1, 0, z - d), (x1, h, z - d), (x1, h, z)); q('pink', (x0, 0, z - d), (x0, 0, z), (x0, h, z), (x0, h, z - d))
    for k in range(floors):
        y = 3.2 + k * H; box('white' if (k // 3) % 2 or not two else 'pink', x0, x1, y - .15, y + .95, z - .12, z, 'fbu'); q('soffit', (x0, y - .15, z), (x0, y - .15, z - 1.5), (x1, y - .15, z - 1.5), (x1, y - .15, z)); n = int((x1 - x0) / 3.6)
        for i in range(n):
            a = x0 + (i + .12) * (x1 - x0) / n; u, v = R.randrange(7) / 8, R.randrange(3) / 3; q('glass', (a, y + .95, z - 1.47), (a + 1.7, y + .95, z - 1.47), (a + 1.7, y + 2.2, z - 1.47), (a, y + 2.2, z - 1.47), uv=[(u + .008, v + .02), (u + .242, v + .02), (u + .242, v + .3), (u + .008, v + .3)])
    for x in (x0 - 1.2, (x0 + x1) / 2 - 2.4, x1 - 3.6): box(red, x, x + 4.8, 0, h + 4.5, z - d + 1, z + 1.6, 'fbulr', b=.05); [q('dark', (x + 1.9, 4.6 + k * H, z + 1.61), (x + 2.9, 4.6 + k * H, z + 1.61), (x + 2.9, 5.6 + k * H, z + 1.61), (x + 1.9, 5.6 + k * H, z + 1.61)) for k in range(floors)]
def tower2():
    """what stands round it: Golden Mile Tower next door, the white tower behind it, the red and white blocks of flats"""
    S.page = 3; S.lm = .5
    x0, x1, z0, z1, h = 41, 65, -26, -5, 82                                                       # beige ends, brown ledges, dark glass between (his album's aerial view)
    box('beige', x0, x0 + 3.2, 0, h, z0, z1, 'fblru'); box('beige', x1 - 2.2, x1, 0, h - 3, z0, z1, 'fblru'); q('dark', (x0 + 3.2, 13, z1 - 1.4), (x1 - 2.2, 13, z1 - 1.4), (x1 - 2.2, h - 4, z1 - 1.4), (x0 + 3.2, h - 4, z1 - 1.4)); q('brown', (x1, 0, z0), (x0, 0, z0), (x0, h - 3, z0), (x1, h - 3, z0))
    for i in range(21):
        y = 13 + i * 3.2; box('brown', x0 + 3.2, x1 - 2.2, y, y + 1.25, z1 - 1.4, z1 - .1, 'fud', b=0); n = 14; w = (x1 - x0 - 5.4) / n
        for j in range(n): u, v = R.randrange(8) / 8, R.randrange(3) / 3; a = x0 + 3.2 + j * w; q('glass', (a + .05, y + 1.25, z1 - 1.36), (a + w - .05, y + 1.25, z1 - 1.36), (a + w - .05, y + 3.2, z1 - 1.36), (a + .05, y + 3.2, z1 - 1.36), uv=[(u + .008, v + .02), (u + .117, v + .02), (u + .117, v + .313), (u + .008, v + .313)])
    box('brown', x0 + 3.2, x1 - 2.2, h - 4, h - 1.5, z0, z1 - .1, 'fuld'); box('white', x0 + 8, x1 - 9, h - 1.5, h + 3, z0 + 5, z1 - 6, 'fulrb')
    for i in range(22): q('dark', (x0 - .01, 8 + i * 3.2, -16.6), (x0 - .01, 8 + i * 3.2, -15.4), (x0 - .01, 9.3 + i * 3.2, -15.4), (x0 - .01, 9.3 + i * 3.2, -16.6))
    box('brown', 37, 69, 8.6, 12.6, -28, -1.2, 'fulr', b=.05); box('white', 37, 69, 4.4, 5.7, -28, -1.0, 'fudlr', b=.04); q('dark', (37.4, 5.7, -1.8), (68.6, 5.7, -1.8), (68.6, 8.6, -1.8), (37.4, 8.6, -1.8)); S.text('gold', 'GOLDEN MILE TOWER', F + 'Jost.ttf', 1.5, (53, 9.9, -1.2), width=15, depth=.14, space=1.1)
    for i in range(7):
        k = ['travel', 'phones', 'grocery', 'clothes', 'kitchen', 'money', 'massage'][i]; c = 39.8 + i * 4.4; S.room('rooms', ROOM[k][0], c, 4.0, .02, 3.3, -2.2, ROOM[k][1]); sign('signs', ['tours', 'phones', 'amulets', 'clothes', 'kitchen', 'remit', 'hair'][i], c - 2.05, c + 2.05, 3.4, 4.3, -2.0); box('white', c + 1.95, c + 2.45, 0, 4.4, -2.4, -1.9, 'flr')
    # the white tower of many corners (over the roofs to the right in his second photograph)
    cx, cz, y = 108, -62, 0
    for k in range(38):
        r = 15.5 if (k // 3) % 2 else 13.6; y = k * 3.7; e = (A([0, 0, 1.]), A([1., 0, 0]), A([0, 1., 0])); S.lm = .3
        for m, r2, a, b in (('white', r, 0, 1.7), ('dark', r - .5, 1.7, 3.7)):
            for i in range(8):
                t0, t1 = [math.pi / 4 * (i + o) + math.pi / 8 for o in (0, 1)]; p = lambda t, yy: (cx + r2 * math.cos(t), y + yy, cz + r2 * math.sin(t)); q(m, p(t1, a), p(t0, a), p(t0, b), p(t1, b))
        S.lathe('white', (cx, y, cz), 'y', [(r - .5, 1.7), (r, 1.7)], 8, arc=(math.pi / 8, 2 * math.pi + math.pi / 8)); 
    flats(-150, -86, -46, 12, 20); flats(-205, -160, -20, 12, 14, two=True); flats(-128, -78, -110, 12, 24, two=True); flats(78, 128, -112, 12, 22, two=True); flats(72, 118, -24, 11, 12)
    # along the road on the left: an old block of shops with offices over them
    S.lm = .55; a, b, z = -152, -76, -2.0; q('soffit', (a, 3.9, z + 2.6), (a, 3.9, z), (b, 3.9, z), (b, 3.9, z + 2.6)); box('white', a, b, 3.9, 5.1, z - 12, z + 2.6, 'fblr'); W = [('phones', 'phones'), ('clothes', 'clothes'), ('travel', 'tours'), ('kitchen', 'kitchen'), ('grocery', 'snacks'), ('money', 'remit'), ('massage', 'hair')]
    for i in range(16): k, n = W[i % 7]; shop(a + 2.4 + i * 4.75, k, n, z=z, shut=(0, 0, 1, 0, .5)[i % 5]); box('white', a + 4.6 + i * 4.75, a + 5.0 + i * 4.75, 0, 3.9, z + 2.1, z + 2.5, 'fblr')
    for k in range(4):
        y = 5.1 + k * 3.3; box('pink' if k % 2 else 'white', a, b, y + 1.9, y + 3.3, z - 12, z + .4, 'fblrud'); n = 52; w = (b - a) / n; box('white', b - .3, b, y, y + 1.9, z - 12, z, 'r')
        for j in range(n):
            u, v = R.randrange(8) / 8, R.randrange(3) / 3; x = a + j * w; q('glass', (x + .06, y, z), (x + w - .06, y, z), (x + w - .06, y + 1.9, z), (x + .06, y + 1.9, z), uv=[(u + .008, v + .02), (u + .117, v + .02), (u + .117, v + .313), (u + .008, v + .313)])
            if j % 4 == 0: box('white', x - .16, x + .16, y, y + 1.9, z - .1, z + .3, 'flr')
            if R.random() < .10: aircon(x + w / 2, y + .1, z + .1)
    q('grey', (a, 18.33, z + .4), (b, 18.33, z + .4), (b, 18.33, z - 12), (a, 18.33, z - 12)); [box('white', x, x + 4, 18.3, 20.6, z - 9, z - 4, 'fulr', b=.04) for x in (a + 8, a + 40, b - 14)]
    S.lm = 1.0
CARPARK = ((-200, -62), (24, 92)); ISLE = (-187.5, -162.5, -137.5, -112.5, -87.5, 41.5, 66.5)
def estate():
    """ACROSS THE ROAD, where a lawn lay flat and empty: what faces the Golden Mile along Beach Road: a housing estate's car park behind a covered way and a hedge, a tall point block at its end. (The game stands its own trees and parked cars here; `leaves` and `parked` are only their shade)"""
    S.page = 4
    # the estate's own long blocks, over the lawn right across from the doors: what stands behind him as he comes toward us (1 Jan 2027, his R428: he is seen from in front now, and there was nothing there but grass and a white sky)
    for x0, x1, z, n, two in ((-58, -20, 60, 13, False), (-12, 21, 68, 16, True)): c = len(S.C); flats(x0, x1, z, 12, n, two=two, lm=.17); S.moved(c, turn=(0, 180, 0), about=((x0 + x1) / 2, 0, z))
    S.lm = .3; flat('pave', -60, 24, 52, 62, .02); [box('kerb', -60 + i * 12, -48 + i * 12, 0, .16, 51.8, 52.0, 'fbu', b=.02) for i in range(7)]; S.lm = 1.0
    for a, b in CARPARK:
        S.lm = .34; flat('road', a, b, 29.0, 47.0, .03); [box('kerb', x, min(b, x + 23), 0, .17, z, z + .2, 'fbu', b=.02) for z in (28.8, 47.0) for x in range(a, b, 23)]; S.lm = .5; x = a + 2.5
        while x < b - 1: flat('lane', x - .055, x + .055, 29.3, 34.1, .05); flat('lane', x - .055, x + .055, 41.9, 46.7, .05); x += 2.5
        S.lm = .4; [box('kerb', c - 1.15, c + 1.15, 0, .2, z0, z1, 'fbulr', b=.03, mats=dict(u='soil')) for c in ISLE if a < c < b for z0, z1 in ((29.2, 34.2), (41.8, 46.8))]
    for a, b in ((-200, -62), (24, 92)):
        S.lm = .42; box('lawn', a, b, 0, .85, 27.2, 28.2, 'fbulr', b=.06); S.lm = .55; [box('grey', x, min(b, x + 16), 2.62, 2.78, 21.9, 24.2, 'fbudlr', b=.03) for x in range(a, b, 16)]; [box('steel', x - .05, x + .05, .02, 2.62, 23.0, 23.1, 'fblr', b=0) for x in range(a + 2, b, 4)]
    # the point block: four flats a floor, its lift tower between them
    x0, x1, z0, z1, n = -240, -214, 19.5, 40, 18; H = 2.8; h = 3.4 + n * H; S.lm = .30; box('white', x0, x1, 0, h + 1.0, z0, z1, 'fbulr'); box('brick2', x0 + 10, x1 - 10, 0, h + 5.5, z0 - 1.5, z1 + 1.2, 'fbulr', b=.05); box('brick2', x1, x1 + 1.0, 0, h + 1.6, (z0 + z1) / 2 - 1.6, (z0 + z1) / 2 + 1.6, 'fbur', b=.05)
    for k in range(n):
        y = 3.4 + k * H; [box('pink', a, b, y - .1, y + .85, z1, z1 + .55, 'fudlr', b=0) for a, b in ((x0 + .4, x0 + 9.4), (x1 - 9.4, x1 - .4))]; [box('pink', x1, x1 + .55, y - .1, y + .85, a, b, 'rudfb', b=0) for a, b in ((z0 + .5, z0 + 8.2), (z1 - 8.2, z1 - .5))]
        for i in range(6):
            u, v = R.randrange(7) / 8, R.randrange(3) / 3; W = [(u + .008, v + .02), (u + .242, v + .02), (u + .242, v + .3), (u + .008, v + .3)]; a = (x0 + .8 + i * 2.95) if i < 3 else (x1 - 9.3 + (i - 3) * 2.95); q('glass', (a, y + .9, z1 + .02), (a + 2.4, y + .9, z1 + .02), (a + 2.4, y + 2.3, z1 + .02), (a, y + 2.3, z1 + .02), uv=W); c = (z0 + .8 + i * 2.5) if i < 3 else (z1 - 8.1 + (i - 3) * 2.5); q('glass', (x1 + .02, y + .9, c + 2.1), (x1 + .02, y + .9, c), (x1 + .02, y + 2.3, c), (x1 + .02, y + 2.3, c + 2.1), uv=W)
    S.lm = 1.0
PARKED = [(a, z, k) for z, k in ((31.6, 1), (44.4, -1)) for a in [CARPARK[0][0] + 3.75 + i * 2.5 for i in range(54)] + [CARPARK[1][0] + 3.75 + i * 2.5 for i in range(26)] if all(abs(a - c) > 2.2 for c in ISLE)]
random.Random(4).shuffle(PARKED); PARKED = sorted(PARKED[:38])
def parked():
    S.page = 9; [box('frame', x - .88, x + .88, .15, 1.30, z - 2.1, z + 2.1, 'fbulrd', b=0) for x, z, k in PARKED]
def leaves(x, z, h, r=2.6, n=520, seed=1):
    """a crown that is only there for its shade (the game draws its own tree there)"""
    S.page = 9; Q = random.Random(seed); S.cyl('frame', (x, 0, z), (x, h * .6, z), .14, 6, caps=False)
    for _ in range(n):
        while True:
            u = [Q.uniform(-1, 1) for _ in range(3)]
            if .25 < sum(v * v for v in u) < 1: break
        c = A([x + u[0] * r, h * .68 + u[1] * h * .30, z + u[2] * r]); a = unit([Q.gauss(0, 1) for _ in range(3)]); b = unit(np.cross(a, [Q.gauss(0, 1) for _ in range(3)])); s = .26; q('lawn', c - a * s - b * s * .6, c + a * s - b * s * .6, c + a * s + b * s * .6, c - a * s + b * s * .6)
TREES = [(-24, 19.5, 7), (-4, 20.4, 9), (52, 20.2, 7), (-40, 4.0, 9), (-10, 4.0, 7), (44, 3.8, 9), (-60, 19.6, 6.5), (-92, 20.2, 8.1), (34.6, -5, 4.4), (36.2, -11.5, 5)] + [(x, 26.0, 9.2 + (i * 7 % 4) * .8) for i, x in enumerate(range(-196, -62, 13))] + [(x, 26.0, 9.6) for x in (30, 45, 60, 76)] + [(c, z, 7.6) for c in ISLE for z in (31.7, 44.3)]
O = '/home/user/obja/glb/'
def goods():
    T = S.thing; r = math.radians
    T(O + '3020e2e3.glb', 9.30, .03, 1.02, ry=r(0), w=1.9, name='fruit'); T(O + '3d9d8983.glb', 6.98, .03, .66, ry=r(8), w=.95, name='noodles'); T(O + '3d9d8983.glb', 6.96, .29, .64, ry=r(-6), w=.95, name='noodles')
    T(O + '7e4d5f92.glb', 7.75, .03, .70, ry=r(4), w=.62, name='tray'); T(O + '7e4d5f92.glb', 7.75, .24, .70, ry=r(-5), w=.62, name='tray'); T(O + '3f63a5ab.glb', -12.2, .03, 1.0, ry=r(200), h=.82, name='chair'); T(O + '06d0836f.glb', -11.2, .03, .95, ry=r(170), h=.82, name='monobloc'); T(O + '9b266e1d.glb', -14.9, .03, .95, ry=r(25), h=1.05, name='luggage')
    T(O + 'fc568005.glb', 11.55, .03, .75, h=1.35, name='plant'); T(O + 'fc568005.glb', 15.55, .03, .75, ry=2.1, h=1.2, name='plant'); T(O + 'fba6b5a8.glb', -17.7, .025, 3.98, ry=r(180), h=1.1, name='bins'); None
    for i in range(5): T(O + '20bcc5d2.glb', -20.6 + i * 1.02, 3.62, 2.3, h=.5, name='lantern', bake=False)
    for i, (f, c) in enumerate((('2205f4e6', 'scooter'),) * 5): T(O + f + '.glb', 17.8 + i * 1.55 if i < 4 else 29.2, 0, 5.95, ry=r(-72 + 4 * i), h=1.08, name=c)
    for x, z, h in ((31.9, 2.2, 8.6), (33.8, -1.5, 7.4), (-66.5, 2.6, 8.4)): T(O + '26e787f2.glb', x, 0, z, ry=x, h=h, name='palm')
def pictures():
    """the sheets made here: a clean paint with the faintest weather, the shop rooms on one sheet, worn road paint, grass"""
    from PIL import Image, ImageFilter; g = np.random.default_rng(7)
    def cloud(n, s): a = Image.fromarray((g.random((s, s)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC); return np.asarray(a, float) / 255
    if not os.path.exists(G + 'paint.png'):
        n = 1024; a = .955 + .05 * (cloud(n, 8) - .5) + .03 * (cloud(n, 40) - .5) + .025 * (g.random((n, n)) - .5); st = np.asarray(Image.fromarray((g.random((6, 220)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255; a -= np.clip(st - .74, 0, 1) * .16 * cloud(n, 5); a = np.clip(a, 0, 1); Image.fromarray(np.stack([a * 255, a * 254, a * 251], 2).astype(np.uint8)).save(G + 'paint.png')
        w = np.clip((cloud(n, 300) * .5 + cloud(n, 60) * .35 + cloud(n, 14) * .35 + g.random((n, n)) * .2 - .33) * 7, .12, 1); im = np.dstack([np.full((n, n, 3), 236.) - 20 * g.random((n, n, 1)), w * 235 + 20 * (w > .1)]); Image.fromarray(np.clip(im, 0, 255).astype(np.uint8), 'RGBA').save(G + 'worn.png')
        b = cloud(n, 180) * .5 + g.random((n, n)) * .5; c = cloud(n, 10); im = np.stack([(.21 + .12 * b + .05 * c), (.31 + .17 * b), (.10 + .06 * b)], 2); Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)).save(G + 'grass.png')
    if not os.path.exists(G + 'rooms.png'):
        W, H = 1024, 768; im = Image.new('RGB', (W * 4, H * 2)); [im.paste(Image.open(G + 'rooms/' + k + '.png').convert('RGB').resize((W, H)), ((i % 4) * W, (i // 4) * H)) for i, k in enumerate(ROOMS)]; im.save(G + 'rooms.png'); Image.open(G + 'rooms/office.png').convert('RGB').save(G + 'office.png')
M['mart'] = dict(tex=G + 'rooms/grocery.png', unlit=True, glow=.92, uv='cell')
M['amber'] = dict(col=(1.0, .52, .06), rough=.35, glow=.9)
def game(): notes(M, G + 'out/paints.json', {'rooms.png': (2048, 768), 'signs.png': (2048, 2048), 'office.png': (1024, 768), 'grocery.png': (1024, 768), 'asphalt_04_diff.jpg': (1024, 1024)})
NAMES = dict(fruit='fruitbk', noodles='noodles', tray='bluetray', chair='plchair', monobloc='monobloc', luggage='luggage', plant='palmpot', bins='wheelbin', lantern='redlantern', cub='supercub', scooter='scooter', palm='coconut')
def spots():
    """the light of each thing's spot, read off the sheets: what falls on it from above, from below, how much sun"""
    Z = {k: S.lit[k] for k in S.lit}; out = []
    def read(x, z, up, y):
        best = None
        for i, C in enumerate(S.C):
            if S.uv1[i] is None or C[6] > 2 or abs(C[5][0][1] - (1 if up else -1)) > .01 or S.M[C[0]].get('unlit'): continue
            P = C[1]
            if not (P[:, 0].min() - .01 <= x <= P[:, 0].max() + .01 and P[:, 2].min() - .01 <= z <= P[:, 2].max() + .01) or np.ptp(P[:, 0]) * np.ptp(P[:, 2]) < .8: continue
            h = P[0, 1]; d = (y - h) if up else (h - y)
            if d < -.05 or (best and d >= best[0]): continue
            best = (d, i)
        if not best: return None
        i = best[1]; C = S.C[i]; P = C[1]; a = A([P[:, 0], P[:, 2], np.ones(len(P))]).T; w = np.linalg.lstsq(a, S.uv1[i], rcond=None)[0]; u = A([x, z, 1.]) @ w * S.size; RGB, V = Z['abc'[C[6]]]; r = 5; X, Y = int(np.clip(u[0], r, S.size - r - 1)), int(np.clip(u[1], r, S.size - r - 1)); return RGB[Y - r:Y + r + 1, X - r:X + r + 1].mean((0, 1)), float(V[Y - r:Y + r + 1, X - r:X + r + 1].mean())
    for t in S.things:                                                                              # (read round about it, not under it: there it is its own shade)
        x, y, z = t['at']; r = max([t[q] or 0 for q in 'hwd'] + [.5]) * .5 + .45; L = [v for v in (read(x + r * math.cos(a), z + r * math.sin(a), True, y + .1) for a in np.linspace(0, 2 * math.pi, 9)[:-1]) if v]; L.sort(key=lambda v: float(v[0].sum())); u = (np.mean([v[0] for v in L[len(L) // 2:]], 0), float(np.median([v[1] for v in L]))) if L else (A([.5, .58, .7]), 1.0); l = read(x, z, False, y + .1); lo = l[0] if l else u[0] * .45; k = {q: round(float(t[q]), 3) for q in 'hwd' if t[q]}; out.append([ 'ph_' + NAMES[t['name']], *[round(float(v), 3) for v in (x, y, z, t['ry'])], k, [round(float(v), 3) for v in u[0]], [round(float(v), 3) for v in lo], round(u[1], 2)])
    K = 'sedan hatch mpv suv compact wagon'.split(); Q = random.Random(8); cars = [['ph_car' + K[Q.randrange(6)], round(x + Q.uniform(-.12, .12), 2), round(z + Q.uniform(-.2, .2), 2), round(math.radians((90 if k > 0 else -90) + (180 if Q.random() < .3 else 0) + Q.uniform(-1.5, 1.5)), 3)] for x, z, k in PARKED]; L = [v for v in (read(a, 38, True, .1) for a in range(-196, -64, 9)) if v]; L.sort(key=lambda v: v[1]); u = L[-len(L) // 3:]; pl = [[round(float(v), 3) for v in np.mean([q[0] for q in u], 0)], [round(float(v), 3) for v in np.mean([q[0] for q in u], 0) * .35 + .10], round(float(np.mean([q[1] for q in u])), 2)]
    open('/home/user/Encounters/masters/up/e3c3/parts/street_things.js', 'w', encoding='utf-8').write('''  /* (made by masters/up/e3c3/street/set.py `out`: what others modelled, where each stands on the street, and the light of its spot: [file, x, y, z, turn, size, light from above, from below, how much sun]) */
  const STREET_THINGS = ''' + json.dumps(out).replace('], ["ph', '],\n    ["ph') + ''';
  /* (the housing estate's car park across the road: which car, x, z, its turn; and the light that falls there) */
  const STREET_PARKED = ''' + json.dumps(cars) + ''', PARKED_LIGHT = ''' + json.dumps(pl) + ''';
'''); print('things', len(out), 'parked', len(cars))
def build(parts='podium arcade bands homes towers ground furniture tower2 estate parked'.split()):
    V = 0; Y = 0
    for p in parts:
        if p == 'bands': Y = bands()
        elif p == 'homes': V = homes(Y)
        elif p == 'towers': towers(V)
        else: globals()[p]()
    # (a tree close by the front lets most of the sun through: its shade lay on the white wall as black blots, 1 Jan 2027)
    [leaves(x, z, h, 1.7 + h * .16, (150 if z < 6 else 420) if h > 6 else 300, i) for i, (x, z, h) in enumerate(TREES)]; goods(); print('foot of the deck %.1f, roof %.1f' % (Y, V), len(S.C), 'charts')
SUN = (-6, 10, 9)
def cams():
    """his own places, from films.js: the end of each outside shot; the reveal's place solved as the film solves it"""
    def reveal(asp):
        VT = math.tan(math.radians(36)); HX, HY = VT * asp * .86, VT * .78 * .9; T = A([-17, 27, -10.]); K = [(X0, 0, 4), (X1, 0, 4), (X0, 9.9, .3), (X1, 9.9, .3), (X0, 54.4, -20.6), (X1, 54.4, -20.6), (-46, 56.4, -28.9), (14, 56.4, -28.9)]; d = lambda a, e: unit([-math.sin(a) * math.cos(e), -math.sin(e), -math.cos(a) * math.cos(e)])
        def fit(f, P):
            h = math.hypot(f[0], f[2]); r = A([-f[2] / h, 0, f[0] / h]); v = np.cross(r, f); D = 0
            for p in P: g = A(p, float) - T; x, y, z = g @ r, g @ v, g @ f; D = max(D, abs(x) / HX - z, abs(y) / HY - z)
            return D
        f = d(.32, .2); D = fit(f, K) * 1.03; pan = None
        if D > 78: f = d(.08, .24); D = fit(f, [(-17, y, z) for x, y, z in K]) * 1.06; pan = ((16, 27, -10), (-50, 27, -10))
        return tuple(T - f * D), pan
    e, pan = reveal(390 / 844); w, _ = reveal(16 / 9); print('reveal, phone', np.round(e, 1), 'desktop', np.round(w, 1))
    return dict(name=((18.8, 1.66, 19.6), (14, 11.6, -.1)), name0=((18.8, 1.66, 19.6), (15.3, 6, 9)), kerb=((.1, 1.62, 17.9), (.1, 1.9, 2.0)), step=((.1, 1.62, 5.4), (.6, 2.4, .2)), rise=((.7, 12.6, 17.9), (-1, 8.5, -2)), far=(e, pan[0]), far2=(e, pan[1]), farW=(w, (-17, 27, -10)), bus=((14.6, 1.98, 15.28), (14.6 - 8.6, 5.2, 15.28 - 13.0)), busW=((16.6, 1.98, 15.28), (6, 3.2, 5)), wide=((-30, 16, 40), (-22, 20, 0)))
if __name__ == '__main__':
    what = sys.argv[1]; fresh(); pictures(); parts = os.environ.get('PARTS'); build(parts.split()) if parts else build()
    PG = dict(a=(0, 1), b=(2, 3)); GL = dict(sun=SUN, power=4.6, col=(1, .93, .82))
    if what in ('bake', 'out'):
        for i, C in enumerate(S.C): S.C[i] = C[:6] + ({0: 0, 1: 0, 2: 1, 3: 1, 4: 2}.get(C[6], 9),) + C[7:]
        PG = dict(a=(0,), b=(1,), c=(2,)); S.pack(int(os.environ.get('SIZE', 2048)), 3); O = {k: S.mesh('st_' + k, lambda c, v=v: c[6] in v) for k, v in PG.items()}; print('triangles', S.tris)
    if what == 'bake':
        S.mesh('shade', lambda c: c[6] == 9); stand(S, True); day(SUN, 4.6, sky=G + 'sky2.hdr', k=.8, col=GL['col']); bake(S, G + 'bake/street-', O, spp=int(os.environ.get('N', 96)), sun_spp=int(os.environ.get('NS', 32)), sun=SUN, power=4.6, size=S.size)
    if what == 'out':
        os.makedirs(G + 'out', exist_ok=True); LIT = not os.environ.get('MESH')
        if LIT: S.lit = {k: sheet(S, G + 'bake/street-', k, v, SUN, 4.6, GL['col']) for k, v in PG.items() if os.path.exists(G + 'bake/street-' + k + '.npz')}; spots()
        write(G + 'out/street.glb', list(O.values())); game()
        from PIL import Image; AS = '/home/user/Encounters/assets/'
        if LIT:
            for k in PG: Image.open(G + 'bake/street-' + k + '.png').save(AS + 'ph_gmc' + k + '.webp', quality=86, method=4)
            sun_out(AS + 'ph_gmcs.webp', [S.lit[k][1] for k in 'abc']); print('light', [os.path.getsize(AS + 'ph_gmc' + k + '.webp') // 1024 for k in 'abcs'], 'KB')
    if what == 'surf':      # (the street's paints' physical notes and its strong surroundings: kit.py surround)
        D9 = os.environ['SURFOUT'] + '/' if os.environ.get('SURFOUT') else None; setattr(S, 'uv1', [None] * len(S.C)); S.mesh('all', lambda c: c[6] != 9); day(SUN, 4.6, sky=G + 'sky2.hdr', k=.8, col=GL['col']); notes({k: v for k, v in M.items() if k in {c[0] for c in S.C}}, (D9 or G + 'out/') + 'street.json', globals().get('SIZES', {})); surround((D9 or '/home/user/Encounters/assets/') + 'ph_gmcenvx.webp', [(4, 9, 13)], n=int(os.environ.get('N', 96)))
    if what == 'env':
        setattr(S, 'uv1', [None] * len(S.C)); S.mesh('all', lambda c: c[6] != 9); day(SUN, 4.6, sky=G + 'sky2.hdr', k=.8, col=GL['col']); round_look(G + 'out/env.png', (4, 9, 13)); from PIL import Image; Image.open(G + 'out/env.png').convert('RGB').save('/home/user/Encounters/assets/ph_gmcenv.webp', quality=88)
    if what in ('look', 'twin'):
        S.pack(256, 1) if 0 else setattr(S, 'uv1', [None] * len(S.C)); S.mesh('all', lambda c: True); stand(S); day(SUN, 4.6, sky=G + 'sky2.hdr' if os.path.exists(G + 'sky2.hdr') else None, turn=float(os.environ.get('TURN', 0)), k=float(os.environ.get('SKY', .8))); print('triangles', S.tris)
        if what == 'twin': [twin(a, int(os.environ.get('N', 24)), float(os.environ.get('EXP', 0))) for a in sys.argv[2:]]; sys.exit()
        C = cams()
        for a in sys.argv[2:]: n, _, h = a.partition(':'); W = n.endswith('W') or n == 'wide'; look(G + 'look/' + n + '.jpg', *C[n], *( (960, 540) if W else (420, 909)), n=int(os.environ.get('N', 32)), exposure=float(os.environ.get('EXP', -.35)))
