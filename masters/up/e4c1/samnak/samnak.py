"""samnak.py · THE AJAHN'S RECEIVING ROOM, AS SUCH A ROOM REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R363, R366). Episode 4 chapter 1: two and a half minutes of film and all of its question, in a room of painted boxes. It is the same room, wall for wall (masters/up/e4c1/parts/world_room.js, buildRoom:
x -2.7 to 2.7, z -2.6 to 2.0, 2.90 high): his mint distemper over its darker foot, his cement tiles, his boards overhead, the two louvred windows, the door he came in by, the curtained way into the house, the teak platform, the low table, the two cabinets, the bench. Whatever moves, rattles, burns or tells the story stays his own
(the altar and all on it, the candles, the jar, the cup, the clock, the fans, the tube, the curtain, the yant cloths, the glass slats and the storm behind them).
From photographs (looked at on the working machine, never committed): receiving rooms of tattoo masters in central Thailand (plaster distempered blue or green and gone dull, a cement floor, a low seat of boards with a cloth over it, wooden cabinets full of small things, pierced cement blocks high in the wall for the air), and the north-eastern houses behind
masters/up/e4c1/yard.
TWO LIGHTS, each worked out by itself: the tube under the ceiling (the day's picture) and the candles on the table and the altar (the night's), so that the tube may flicker and die over them as his does.
   python samnak.py look|bake|out|env|behind [camera ..]"""
import os, sys, math, random
D9 = os.path.dirname(os.path.abspath(__file__)); YARD = '/home/user/Encounters/masters/up/e4c1/yard/yard.py'; __file__ = YARD; src_ = open(YARD, encoding='utf-8').read(); exec(compile(src_[:src_.index('def ways(p):')], 'yard.py', 'exec'), globals()); __file__ = D9 + '/samnak.py'
X0, X1, Z0, Z1, H9 = -2.7, 2.7, -2.6, 2.0, 2.90; R9 = random.Random(31); WT = .18
ENT = (-1.05, -.15, 2.05); CUR = (1.7, 2.45, 2.1); WL = (-.55, .95); WR = (-.35, 1.15); WY0, WY1 = .95, 2.15; PT = .34; PX, PZ1 = 1.5, -1.4; TT = .38
M.update(mint=P('#71a095', .86, 2.7, dirt=.55), dado=P('#507e71', .55, 2.1, dirt=.8), dline=flat('#3a6257', .5, dirt=.5), skirt9=P('#45564d', .7, 1.6, dirt=.9), reveal9=P('#659488', .8, 1.8, dirt=.5), tile9=dict(tex=G + 'ajtile.png', tile=(.4, .4), col=(.92, .90, .86), rough=.34, envk=.45, dirt=.75, lift=1.2),
    fibre=P('#ddd5bf', .92, 2.4, dirt=.5), fibre2=P('#d5ccb3', .92, 1.9, dirt=.6), fibre3=P('#e1dac7', .92, 2.1, dirt=.45), batten=P('#b6aa89', .7, 1.4, dirt=.5), glossg=dict(P('#2f4d3e', .34, 1.1, dirt=.35)), iron9=flat('#33503f', .42, dirt=.3), alu9=dict(col=(.62, .64, .65), rough=.35, metal=.7), cement9=P('#8d918a', .85, 1.4, dirt=.6), vent9=P('#a6c4b5', .85, 1.2, dirt=.8), ventd=flat('#1f2623', .95),
    teaka=scan('oak_veneer_01', '#6a4527', 1.3, .42, .8, True, dirt=.35), teakb=scan('oak_veneer_01', '#5c3a20', 1.25, .45, .8, True, dirt=.4), teakc=scan('oak_veneer_01', '#744d2d', 1.35, .40, .8, True, dirt=.35), teakd=scan('oak_veneer_01', '#3d2615', 1.1, .5, .7, True, dirt=.4), tabd=scan('wood_table_001', '#38200f', 1.0, .50, .7, True, dirt=.1), tabb=scan('wood_table_001', '#422612', 1.1, .50, .7, True, dirt=.1), gap9=flat('#140d08', .95), brass9=dict(col=tuple(lin('#b0873c').tolist()), rough=.32, metal=.85), nail9=flat('#5b503f', .6, metal=.3),
    tubel=dict(col=(.90, 1.0, .95), unlit=True, glow=1, lamp=120.0), flamel=dict(col=(1.0, .56, .22), unlit=True, glow=1, lamp=0.0, nlamp=165.0), flames=dict(col=(1.0, .56, .22), unlit=True, glow=1, lamp=0.0, nlamp=700.0), stormw=dict(col=(.62, .74, 1.0), unlit=True, glow=1, lamp=.9, nlamp=.04))
def seg(holes, y0, y1): return [(a, max(b, y0), c, min(d, y1)) for a, b, c, d in holes if d > y0 + .001 and b < y1 - .001]
def wall(L0, L1, holes, turn, at_):
    """a wall that looks to +z before it is turned: the cement skirting, the darker foot to a metre, the painted line, the distemper"""
    n0 = len(S.C)
    for m, y0, y1, z in (('dado', .12, 1.0, 0), ('mint', 1.0, H9, 0)): rects(m, L0, L1, y0, y1, seg(holes, y0, y1), z)
    xs = [L0]; [xs.extend((a, c)) for a, b, c, d in sorted(holes) if b < .1]; xs.append(L1)
    for a, b in zip(xs[::2], xs[1::2]): box('skirt9', a, b, 0, .12, 0, .012, 'fu', b=.004); box('dline', a, b, .988, 1.008, 0, .0016, 'fud', b=0) if not [h for h in holes if h[1] < 1.0 < h[3] and a < h[0] < b] else [box('dline', *e, .988, 1.008, 0, .0016, 'fud', b=0) for h in holes if h[1] < 1.0 < h[3] and a < h[0] < b for e in ((a, h[0]), (h[2], b))]
    S.moved(n0, turn=(0, turn, 0), at=at_)
def walls():
    o = lm(1.0); wall(X0, X1, [(CUR[0], 0, CUR[1], CUR[2])], 0, (0, 0, Z0)); wall(-X1, -X0, [(-ENT[1], 0, -ENT[0], ENT[2])], 180, (0, 0, Z1)); wall(-Z1, -Z0, [(-WL[1], WY0, -WL[0], WY1)], 90, (X0, 0, 0)); wall(Z0, Z1, [(WR[0], WY0, WR[1], WY1)], -90, (X1, 0, 0)); S.lm = o
def floor():
    o = lm(1.1); up('tile9', X0, X1, Z0, Z1, 0); S.lm = o
def ceiling():
    """boards of pressed fibre on battens, sixty centimetres a field, each its own shade; round the edge a wooden cove"""
    o = lm(.8); xs = [X0 + .6 * i for i in range(9)] + [X1]; zs = [Z0 + .6 * i for i in range(8)] + [Z1]
    for i, (a, b) in enumerate(zip(xs, xs[1:])):
        for j, (c, d) in enumerate(zip(zs, zs[1:])): down(('fibre', 'fibre2', 'fibre3')[R9.randrange(3)], a, b, c, d, H9 + R9.uniform(-.002, .003))
    for x in xs[1:-1]: box('batten', x - .021, x + .021, H9 - .011, H9 + .004, Z0, Z1, 'dlr', b=.003)
    for z in zs[1:-1]: box('batten', X0, X1, H9 - .009, H9 + .004, z - .021, z + .021, 'dfb', b=.003)
    for a, b, c, d in ((X0, X1, Z0, Z0 + .035), (X0, X1, Z1 - .035, Z1), (X0, X0 + .035, Z0, Z1), (X1 - .035, X1, Z0, Z1)): box('batten', a, b, H9 - .035, H9 + .004, c, d, 'dfblr', b=.006)
    [S.lathe('nail9', (x, H9 - .0112, z), 'y', [(0, -.0006), (.0028, 0)], 6) for x in xs[1:-1] for z in [Z0 + .15 + .3 * k for k in range(15)] if abs(x) < 2.2]; S.lm = o
def window(s, Z):
    """a deep opening with a cement sill, its frame of wood in old green gloss, two lights of glass slats in their metal carriers (the slats and the storm behind them are his own), the iron grille inside"""
    o = lm(1.0); xw = X0 if s < 0 else X1; X = lambda a, b: tuple(sorted((xw + s * a, xw + s * b))); z0, z1 = Z; f_in = 'r' if s < 0 else 'l'
    for z, fz in ((z0, 'b'), (z1, 'f')): a, b = X(0, WT); q('reveal9', *(((a, WY0, z), (b, WY0, z), (b, WY1, z), (a, WY1, z)) if fz == 'b' else ((b, WY0, z), (a, WY0, z), (a, WY1, z), (b, WY1, z))))
    down('reveal9', *X(0, WT), z0, z1, WY1); box('cement9', *X(-.055, WT + .04), WY0 - .05, WY0, z0 - .05, z1 + .05, 'udfblr', b=.010); zc = (z0 + z1) / 2
    for a, b, y0, y1 in ((z0, z0 + .05, WY0, WY1), (z1 - .05, z1, WY0, WY1), (z0 + .05, z1 - .05, WY1 - .05, WY1), (z0 + .05, z1 - .05, WY0, WY0 + .05), (zc - .022, zc + .022, WY0 + .05, WY1 - .05)): box('glossg', *X(.072, .128), y0, y1, a, b, 'udfblr', b=.004)
    for z in (z0 + .062, zc - .034, zc + .034, z1 - .062): box('alu9', *X(.078, .098), WY0 + .05, WY1 - .05, z - .006, z + .006, 'fblr', b=0); [S.lathe('alu9', (xw + s * .077, WY0 + .1 + k * (WY1 - WY0 - .2) / 8, z), 'x', [(0, -s * .004), (.006, -s * .003), (.008, 0)], 8) for k in range(9)]
    for k in range(12): S.cyl('iron9', (xw + s * .022, WY0 + .004, z0 + .06 + k * (z1 - z0 - .12) / 11), (xw + s * .022, WY1 - .004, z0 + .06 + k * (z1 - z0 - .12) / 11), .0075, 8, caps=False)
    for y in (WY0 + 1.2 * .33, WY0 + 1.2 * .66): box('iron9', *X(.016, .028), y - .015, y + .015, z0 + .005, z1 - .005, 'udfblr', b=.002)
    S.lm = o
def vent(cells, turn, at_):
    """pierced cement blocks high in the wall, nineteen centimetres square, for the air"""
    o = lm(1.0); n0 = len(S.C)
    for i in range(cells):
        x = (i - (cells - 1) / 2) * .20; [box('vent9', *e, .0, .016, 'flrud', b=.004) for e in ((x - .098, x + .098, 0, .022), (x - .098, x + .098, .174, .196), (x - .098, x - .076, .022, .174), (x + .076, x + .098, .022, .174))]; q('ventd', (x - .076, .022, .0035), (x + .076, .022, .0035), (x + .076, .174, .0035), (x - .076, .174, .0035))
        for k in range(4): t = k * math.pi / 2 + math.pi / 4; c, s_ = math.cos(t), math.sin(t); bar('vent9', (x + c * .026, .098 + s_ * .026, .008), (x + c * .104, .098 + s_ * .104, .008), .015, .014, top=(0, 0, 1), ends=False)
        S.lathe('vent9', (x, .098, .001), 'z', [(.021, 0), (.021, .014), (.037, .014), (.037, 0)], 18)
    S.moved(n0, turn=(0, turn, 0), at=at_); S.lm = o
def doorway():
    """the way in: a teak frame with its stop, a cement step, the panel door folded back against the wall"""
    o = lm(1.1); a, b, h = ENT; z = Z1
    for x0, x1 in ((a - .075, a), (b, b + .075)): box('teakb', x0, x1, 0, h + .075, z - .035, z + .15, 'fblr', b=.006)
    box('teakb', a, b, h, h + .075, z - .035, z + .15, 'fbd', b=.006); [box('teakd', x - .006, x + .006, .03, h, z + .03, z + .06, 'fblr', b=.002) for x in (a + .006, b - .006)]; box('teakd', a, b, h - .012, h, z + .03, z + .06, 'fbd', b=.002); box('cement9', a, b, -.02, .035, z - .03, z + .17, 'fbu', b=.008)
    n0 = len(S.C); leaf(b - a - .02, h - .03, 'teaka', 'teakb'); S.moved(n0, turn=(0, 180 - math.degrees(.16), 0), at=(a + .01, .012, z - .03))
    a, b, h = CUR; z = Z0; [box('teakb', x0, x1, 0, h + .075, z - .14, z + .035, 'fblr', b=.006) for x0, x1 in ((a - .075, a), (b, b + .075))]; box('teakb', a, b, h, h + .075, z - .14, z + .035, 'fbd', b=.006); box('cement9', a, b, -.02, .012, z - .16, z + .02, 'fu', b=.005); S.lm = o
def leaf(w, h, m, m2):
    """a door of two panels, both faces, its hinges at x = 0; rails and stiles, the panel raised in its moulding"""
    t = .019; st = .115; P9 = [(st, w - st, .17, .92), (st, w - st, 1.08, h - .13)]
    for a, b, y0, y1 in ((0, st, 0, h), (w - st, w, 0, h), (st, w - st, 0, .17), (st, w - st, .92, 1.08), (st, w - st, h - .13, h)): box(m, a, b, y0, y1, -t, t, 'fb', b=0)
    box(m, 0, w, 0, h, -t, t, 'lrud', b=0)
    for a, b, y0, y1 in P9:
        for s in (-1, 1):
            n0 = len(S.C); q(m2, (a, y0, .006), (b, y0, .006), (b, y1, .006), (a, y1, .006)); e = .028; I = [(a, y0), (b, y0), (b, y1), (a, y1)]; J = [(a + e, y0 + e), (b - e, y0 + e), (b - e, y1 - e), (a + e, y1 - e)]
            for k in range(4): k2 = (k + 1) % 4; q(m, (*I[k], t), (*I[k2], t), (*J[k2], .008), (*J[k], .008))
            f = .075; K = [(a + f, y0 + f), (b - f, y0 + f), (b - f, y1 - f), (a + f, y1 - f)]; L = [(a + f + .03, y0 + f + .03), (b - f - .03, y0 + f + .03), (b - f - .03, y1 - f - .03), (a + f + .03, y1 - f - .03)]
            for k in range(4): k2 = (k + 1) % 4; q(m2, (*K[k], .006), (*K[k2], .006), (*L[k2], .015), (*L[k], .015))
            q(m2, *[(x, y, .015) for x, y in L])
            if s < 0: S.moved(n0, turn=(0, 180, 0), at=(w, 0, 0))
    for s in (-1, 1): S.lathe('brass9', (w - .06, 1.0, s * t), 'z', [(.026, 0), (.026, s * .004), (.011, s * .010), (.011, s * .034), (.024, s * .043), (.027, s * .056), (.018, s * .066), (0, s * .068)], 14)
    [S.cyl('brass9', (.0, y - .045, t + .004), (.0, y + .045, t + .004), .007, 8) for y in (.28, 1.02, 1.78)]
def platform():
    """his seat: teak boards a hand and a half wide laid along it, worn to a shine in the middle, a deep front board with its moulding, standing on a cement foot"""
    o = lm(1.3); n = 8; w = (PZ1 - Z0) / n
    for i in range(n):
        a, b = Z0 + i * w + .0016, Z0 + (i + 1) * w - .0016; cut = R9.uniform(-.7, .7); u, v = R9.uniform(0, 5), R9.uniform(0, 5); k = 1 / 1.3
        for x0, x1 in ((-PX - .012, cut - .0012), (cut + .0012, PX + .012)): q(('teaka', 'teakb', 'teakc')[R9.randrange(3)], (x0, PT, b), (x1, PT, b), (x1, PT, a), (x0, PT, a), uv=[((b + v) * k, (x0 + u) * k), ((b + v) * k, (x1 + u) * k), ((a + v) * k, (x1 + u) * k), ((a + v) * k, (x0 + u) * k)])
    up('gap9', -PX, PX, Z0, PZ1, PT - .004); z = PZ1; box('teakb', -PX - .016, PX + .016, PT - .026, PT, z, z + .016, 'fudlr', b=.008)
    box('teakb', -PX, PX, .07, PT - .026, z - .02, z + .002, 'f', b=0); box('teakd', -PX, PX, PT - .075, PT - .060, z, z + .012, 'fud', b=.004); box('teakd', -PX, PX, .09, .105, z, z + .010, 'fud', b=.003); box('skirt9', -PX + .02, PX - .02, 0, .07, z - .05, z - .02, 'f')
    for s in (-1, 1): X = s * PX; a, b = sorted((X, X - s * .02)); box('teakb', a, b, .07, PT - .0, Z0, z, 'l' if s < 0 else 'r', b=0); box('skirt9', *sorted((X - s * .02, X - s * .05)), 0, .07, Z0, z, 'l' if s < 0 else 'r')
    for x in (-.75, .0, .75): box('teakd', x - .03, x + .03, .105, PT - .075, z, z + .008, 'flr', b=.003)
    S.lm = o
def table():
    """the low table at its edge: a slab with a rounded lip, a shaped apron, turned-in feet"""
    o = lm(1.6); x0, x1, z0, z1 = -.55, .55, -1.4, -.95; y = TT; n = 3; w = (z1 - z0) / n
    for i in range(n):
        a, b = z0 + i * w + (.010 if i == 0 else .0008), z0 + (i + 1) * w - (.010 if i == n - 1 else .0008); k = 1 / 1.1; u, v = R9.uniform(0, 5), R9.uniform(0, 5); q(('tabd', 'tabb', 'tabd')[i], (x0 + .010, y, b), (x1 - .010, y, b), (x1 - .010, y, a), (x0 + .010, y, a), uv=[((b + v) * k, (x0 + u) * k), ((b + v) * k, (x1 + u) * k), ((a + v) * k, (x1 + u) * k), ((a + v) * k, (x0 + u) * k)])
    box('tabd', x0, x1, y - .034, y, z0, z1, 'fblrd', b=.010, but='u')      # (its rounded lip, which begins where the planks end: without it the bright floor was seen through a slit all round the table, 2 Jan 2027)
    box('tabd', x0 + .03, x1 - .03, y - .046, y - .034, z0 + .03, z1 - .03, 'fblr', b=0)
    for z, f in ((z1 - .045, 'f'), (z0 + .045, 'b')):
        box('tabb', x0 + .07, x1 - .07, y - .092, y - .046, *sorted((z, z - (.016 if f == 'f' else -.016))), f + 'd', b=0)
    for X, f in ((x0 + .045, 'l'), (x1 - .045, 'r')): box('tabb', *sorted((X, X + (.016 if f == 'l' else -.016))), y - .092, y - .046, z0 + .07, z1 - .07, f + 'd', b=0)
    for sx in (-1, 1):
        for sz in (-1, 1): X, Z = sx * .505, -1.175 + sz * .18; box('tabd', X - .027, X + .027, .05, y - .046, Z - .027, Z + .027, 'fblr', b=.006); box('tabd', X - .033, X + .033, 0, .05, Z - .033, Z + .033, 'fblru', b=.012)
    S.lm = o
def cabinet(s, zA, zB):
    """a teak cabinet a man and a bit high: a plinth, two panelled doors below, the glass above in its frame, a moulded head; what stands in it is his own"""
    o = lm(1.2); xw = X0 if s < 0 else X1; d, Hc = .42, 1.95; X = lambda a, b: tuple(sorted((xw - s * a, xw - s * b))); fr = 'r' if s < 0 else 'l'; zl = zB - zA
    box('teakd', *X(0, d - .012), 0, .075, zA + .012, zB - .012, fr + 'fb', b=0); [box('teakb', *X(0, d), .075, Hc - .02, a, b, 'fb' + fr, b=.003) for a, b in ((zA, zA + .028), (zB - .028, zB))]; box('teakd', *X(0, d), .075, .10, zA + .028, zB - .028, fr + 'u', b=.002); box('teakb', *X(0, d), .695, .735, zA + .028, zB - .028, fr + 'ud', b=.004)
    box('teakb', *X(0, d + .004), Hc - .05, Hc, zA, zB, fr + 'fbd', b=.003); box('teakd', *X(0, d + .030), Hc, Hc + .022, zA - .022, zB + .022, fr + 'fbud', b=.007); box('teakb', *X(0, d + .016), Hc - .018, Hc, zA - .010, zB + .010, fr + 'fb', b=.004)
    zc = (zA + zB) / 2; xf = xw - s * (d - .012)
    for a, b in ((zA + .030, zc - .002), (zc + .002, zB - .030)):
        n0 = len(S.C); W = b - a; y0, y1 = .102, .693; st = .055; [box('teaka', *e, .0, .012, 'flrud', b=.003) for e in ((0, st, 0, y1 - y0), (W - st, W, 0, y1 - y0), (st, W - st, 0, st), (st, W - st, y1 - y0 - st, y1 - y0))]; q('teakb', (st, st, .002), (W - st, st, .002), (W - st, y1 - y0 - st, .002), (st, y1 - y0 - st, .002)); box('teakb', st + .03, W - st - .03, st + .03, y1 - y0 - st - .03, .002, .009, 'flrud', b=.006)
        kx = W - .028 if a < zc - .1 else .028; kx = (W - kx) if s > 0 else kx; S.lathe('brass9', (kx, .36, .012), 'z', [(.006, 0), (.006, .010), (.012, .014), (.011, .022), (0, .026)], 12)
        S.moved(n0, turn=(0, 90 if s < 0 else -90, 0), at=(xf, y0, b if s < 0 else a))
    for a, b, y0, y1 in ((zA + .028, zA + .062, .735, Hc - .05), (zB - .062, zB - .028, .735, Hc - .05), (zc - .018, zc + .018, .735, Hc - .05)): box('teaka', *X(d - .024, d), y0, y1, a, b, fr + 'fb', b=.004)
    box('teaka', *X(d - .024, d), Hc - .085, Hc - .05, zA + .062, zB - .062, fr + 'd', b=.003); box('teaka', *X(d - .024, d), .735, .765, zA + .062, zB - .062, fr + 'u', b=.003)
    for z, f in ((zA + .0285, 'b'), (zB - .0285, 'f')): a, b = X(.02, d - .024); q('teakd', *(((a, .735, z), (b, .735, z), (b, Hc - .05, z), (a, Hc - .05, z)) if f == 'b' else ((b, .735, z), (a, .735, z), (a, Hc - .05, z), (b, Hc - .05, z))))
    S.lm = o
def bench():
    """the bench under the left window: two planks on square legs, a rail"""
    o = lm(1.2); x0, x1, z0, z1, y = X0 + .06, X0 + .42, -.40, .80, .4425
    for i, (a, b) in enumerate(((x0, x0 + .178), (x0 + .182, x1))): box(('teakc', 'teaka')[i], a, b, y - .036, y, z0, z1, 'udfblr', b=.006)
    for x in (x0 + .04, x1 - .04):
        for z in (z0 + .05, z1 - .05): box('teakb', x - .022, x + .022, 0, y - .036, z - .022, z + .022, 'fblr', b=.004)
        box('teakb', x - .010, x + .010, y - .10, y - .036, z0 + .072, z1 - .072, 'lrd', b=.002)
    for z in (z0 + .05, z1 - .05): box('teakb', x0 + .062, x1 - .062, .12, .155, z - .010, z + .010, 'fbud', b=.003)
    S.lm = o
S.evened = .18
def build():
    S.page = 0; floor(); walls(); ceiling(); window(-1, WL); window(1, WR); doorway(); platform(); table(); cabinet(-1, -2.5, -1.15); cabinet(1, -1.6, -.45); bench()
    vent(4, 180, ((ENT[0] + ENT[1]) / 2, 2.34, Z1)); vent(6, 90, (X0, 2.40, (WL[0] + WL[1]) / 2)); vent(6, -90, (X1, 2.40, (WR[0] + WR[1]) / 2))
def outside():
    """his lamps, as light alone (the tube and the flames themselves are the chapter's own), and what of his throws a shade: the cushion, the pillow, the altar's shelf, the fridge, the stools, the pail, what stands in the cabinets; the storm's light at the windows and the door; the walls' outside"""
    S.page = 9; o = lm(.1); box('tubel', -.59, .59, H9 - .077, H9 - .049, -.634, -.606, 'dfb'); [box('flamel', x - .030, x + .030, .92, .98, -1.24, -1.18, 'udfblr') for x in (-.42, .42)]; [box('flames', x - .006, x + .006, 2.120, 2.140, Z0 + .244, Z0 + .256, 'udfblr') for x in (-.38, .38)]
    box('batten', -.63, .63, H9 - .045, H9 - .004, -.6575, -.5825, 'udfblr')
    for xw, s, Z in ((X0, -1, WL), (X1, 1, WR)): x = xw + s * .30; p = [(x, WY0, Z[0]), (x, WY0, Z[1]), (x, WY1, Z[1]), (x, WY1, Z[0])]; q('stormw', *(p if s > 0 else p[::-1]))
    q('stormw', (ENT[1], 0, Z1 + .45), (ENT[0], 0, Z1 + .45), (ENT[0], ENT[2], Z1 + .45), (ENT[1], ENT[2], Z1 + .45)); z = Z0
    for w, y, d in ((.9, 1.95, .36), (.78, 2.17, .29), (.66, 2.39, .22)): box('cloth', -w / 2, w / 2, y - .015, y + .015, z, z + d, 'udflr')
    box('cloth', -.47, .47, 1.93, 2.48, z + .002, z + .02, 'flrud'); blob('cloth', -.02, PT + .05, -2.02, .90, .11, .90, 5.0); blob('cloth', 0, PT + .2, -2.40, .56, .40, .30, 4.0); box('fridge', 1.34, 1.90, .02, .86, 1.42, 1.98, 'udfblr'); S.cyl('cloth', (-2.28, 0, 1.62), (-2.28, .47, 1.62), .165, 16); S.cyl('sack', (2.22, 0, 1.58), (2.22, .31, 1.58), .15, 16); box('teakd', .605, .835, 1.345, 2.04, z + .002, z + .10, 'flrud')
    for s, a, b in ((-1, -2.5, -1.15), (1, -1.6, -.45)): xw = s * 2.7; box('cloth', *sorted((xw - s * .003, xw - s * .03)), .735, 1.90, a + .03, b - .03, 'lr')
    blob('jar', -.28, TT + .07, -1.08, .20, .15, .20, 3.0)
    box('black', X0 - WT - .1, X1 + WT + .1, H9 + .04, H9 + .2, Z0 - .2, Z1 + .2, 'fbudlr'); box('black', X0 - .6, X0 - .45, 0, H9 + .2, Z0 - .3, Z1 + .3, 'r'); box('black', X1 + .45, X1 + .6, 0, H9 + .2, Z0 - .3, Z1 + .3, 'l'); box('black', X0 - .6, X1 + .6, 0, H9 + .2, Z1 + .7, Z1 + .8, 'b'); box('black', X0 - .6, X1 + .6, 0, H9 + .2, Z0 - 1.5, Z0 - 1.4, 'f'); S.lm = o
FILL = ((0, 0, 0), .0); PAGES = 1; SUN = (4, 6, 4); COL = (1, 1, 1); POW = .0001; SKYK = 0; TOP = 2.2; NTOP = 2.2; OUT, KEY = 'sam', 'ph_sam'; ENV = [(0, 1.3, .2)]; ENVX = .2; SIZES = {}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz))
C = dict(him=at(0, 1.0, .0, 0, .02, -1), jar=at(.15, .75, -.45, -.5, -.35, -.8), him2=at(-.35, 1.1, -1.9, .1, -.02, 1), left=at(1.6, 1.4, .6, -1, -.08, -.35), right=at(-1.7, 1.4, .8, 1, -.08, -.45), door=at(.9, 1.4, -1.0, -.35, -.05, 1), wide=at(2.3, 1.7, 1.6, -.85, -.14, -.9))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import runpy; sys.modules.pop('set', None); import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
