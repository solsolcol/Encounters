"""cafe.py · DARREN'S CAFÉ AFTER CLOSING, AS SUCH A SHOPHOUSE CAFÉ REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R346 "Many of them lack proper textures and details and geometry", R363, R454). Episode 5 chapter 2: the opening, the turn, play and the endings all stand in it, and not one surface of it had been
modelled: five plain walls and a floor round good furniture. It is the same room, five metres by nine and a half and 3.60 high (masters/v30.0/parts/b_world.js: x -2.5 to 2.5, z -6.5 to 3.0): the old brick laid bare at -x, the lime-washed wall with its deep green below at +x, the upper floor's boards and joists overhead, white tiles behind the back bar, black steel and
glass to the five-foot way. Every wall, joist, post, cabinet, shelf, tap and pendant stands where his stood, in his own colours. What a real one has: bricks with their joints raked and a worn face, a lime wash one sees was brushed on, boards below the rail with a groove between, a floor ground and sealed until it gives the lamps back with its saw cuts, glazing beads round
every pane, strutting between the joists, a track of small lamps (off: he has closed), conduit in the open, the air-conditioner with its pipes in a trunking, sockets where one would want them, the upright chiller with its gasket and grille, enamel shades with a rolled rim.
From photographs (looked at on the working machine, never committed): Space Coffee, 587 Geylang Road, and Vernacular Coffee, 100 Guillemard Road (HungryGoWhere: ground concrete floors, plastered counters, pipes, cable trays and black track lamps in the open under the slab, shades on long cords); Atlas Coffeehouse (Design Anthology: brick under paint above a long bench,
air-conditioners hung in the open, a green front); French Fold, 204 Telok Ayer Street (Indesign Live: black steel glazing under old joists, brick on both sides, green to the rail, tiles).
His furniture, plants, till, machine, doors and glass stay his own and stand in this light.
   python cafe.py look|bake|out|env|surf|behind [camera ..]"""
import os, sys, math, random
D5 = os.path.dirname(os.path.abspath(__file__)); YARD = '/home/user/Encounters/masters/up/e4c1/yard/yard.py'; __file__ = YARD; src_ = open(YARD, encoding='utf-8').read(); exec(compile(src_[:src_.index('def ways(p):')], 'yard.py', 'exec'), globals()); __file__ = D5 + '/cafe.py'; KEPT = {k: v for k, v in globals().items() if k in ('TX', 'T2', 'G', 'A', 'P', 'scan', 'flat', 'tint', 'lin', 'up', 'down', 'bar', 'rects', 'lm', 'unit')}      # (2 Jan 2027: TX is the folder of the scans; a table's place named so stopped every paint after it)
X0, X1, Z0, Z1, H5 = -2.5, 2.5, -6.5, 3.0, 3.6; SZ0, SZ1 = -8.0, -6.62; JH, JB = .22, .08; JZ = [round(Z1 - .55 - .9 * i, 3) for i in range(11) if Z1 - .55 - .9 * i > SZ1 + .2]; DS = (1.1, 1.95, 2.1); DF = (1.15, 2.05, 2.25); FZ = Z1 + .02; HG = 3.0; DADO = 1.12
CX = (-2.0, -1.25, -.5); CZ = -4.55; TBX, TBZ = 1.42, -1.45; OFFL = ((-1.5, 2.25), (.35, 2.25), (-1.8, .35), (-1.8, -1.35)); BB = (-2.5, .1, -6.5, -5.9, .9); SINK = -1.55; FR = (.22, .92, -6.5, -5.82, 1.95); R5 = random.Random(52)
def calm(name, out, wide, fine):
    """a scan with less of its own clouds (wide) and marks (fine): a floor poured and floated in one day is even; the scan's was a yard's"""
    f = G + out
    if not os.path.exists(f): a = np.asarray(Image.open(TX + name + '_diff.jpg').convert('RGB')).astype(float); m = a.mean((0, 1)); lo = np.asarray(Image.fromarray(a.astype(np.uint8)).resize((24, 24), Image.BOX).resize((a.shape[1], a.shape[0]), Image.BICUBIC)).astype(float); Image.fromarray(np.clip(m + (lo - m) * wide + (a - lo) * fine, 0, 255).astype(np.uint8)).save(f)
    return f


CF = calm('smooth_concrete_floor', 'cafefloor3.png', .30, .17)
def across(name, out, keep=.42):
    """a scanned wood laid on its side (its grain along a rail instead of up it: seen near in the game the rail was a row of dark blots), calmer than the scan's old cabinet, its relief turned with it"""
    f, g = G + out + '.png', G + out + 'n.png'
    if not (os.path.exists(f) and os.path.exists(g)):
        a = np.asarray(Image.open(TX + name + '_diff.jpg').convert('RGB').transpose(Image.ROTATE_90)).astype(float); m = a.mean((0, 1)); Image.fromarray(np.clip(m + (a - m) * keep, 0, 255).astype(np.uint8)).save(f); a = np.asarray(Image.open(TX + name + '_nor_gl.jpg').convert('RGB').transpose(Image.ROTATE_90)).astype(float); b = a.copy(); b[..., 0], b[..., 1] = 255 - a[..., 1], a[..., 0]; Image.fromarray(b.astype(np.uint8)).save(g)
    return f, g


RW, RWN = across('wood_cabinet_worn_long', 'caferail')
M.update(floor5=dict(tex=CF, nor=TX + 'smooth_concrete_floor_nor_gl.jpg', tile=(2.6, 2.6), col=tint('#98938a', CF), rough=.20, bump=.25, dirt=.05), joint5=flat('#4d4a45', .8), brick5=scan('red_brick_03', '#7c4632', 1.0, .86, 1.0, dirt=.10), lime5=scan('plastered_wall_04', '#ddd6c6', 2.4, .90, .55, dirt=.06), dado5=dict(col=tuple(lin('#2f4a3e').tolist()), nor=TX + 'painted_plaster_wall_nor_gl.jpg', tile=(.8, .8), bump=.25, rough=.40), rail5=dict(tex=RW, nor=RWN, tile=(1.9, .95), col=tint('#4a3020', RW), rough=.38, bump=.35),
         board5=dict(col=tuple(lin('#dbd6c8').tolist()), nor=TX + 'planks_brown_10_nor_gl.jpg', tile=(1.0, 1.0), bump=.5, rough=.72, dirt=.06), joist5=dict(col=tuple(lin('#d8d3c5').tolist()), nor=TX + 'planks_brown_10_nor_gl.jpg', tile=(1.0, 1.0), bump=.5, rough=.72, dirt=.08), gap5=flat('#5d584d', .9),
         blk5=flat('#1c1d1e', .40), blkm=dict(col=tuple(lin('#232425').tolist()), rough=.34, metal=.0), ss5=dict(col=(.58, .59, .60), rough=.30, metal=1.0), ss5d=dict(col=(.40, .41, .42), rough=.36, metal=1.0), dark5=flat('#141414', .8), cab5=flat('#e6e3da', .34), tile5=flat('#e9e6dc', .10), grout5=flat('#a9a497', .9), oak5=scan('wood_cabinet_worn_long', '#6a4a2e', .8, .42, .5),
         enam=flat('#17181a', .16), enami=flat('#efeadd', .26), brass5=dict(col=tuple(lin('#a98a52').tolist()), rough=.30, metal=.9), cord5=flat('#161616', .75), bulb5=flat('#e9e6df', .18), on5=dict(col=(1, .74, .42), unlit=True, glow=2.2, lamp=520.0, lg='counter'), on5s=dict(col=(1, .74, .42), unlit=True, glow=2.2, lamp=520.0, lg='seat'),
         galv=dict(col=(.50, .52, .53), rough=.42, metal=.9), sock=flat('#eceae3', .28), sockd=flat('#2a2a2a', .5), ac5=flat('#ecebe5', .32), ac5d=flat('#6d6e6c', .5), plinth5=scan('grey_plaster_03', '#8b867c', 1.6, .8, .6), frame5=flat('#d9d4c6', .5), wayup=flat('#8e8a82', .9), roadout=flat('#3a3a3c', .9), roof5=flat('#55504a', .9), street5=dict(col=(.62, .74, 1.0), unlit=True, glow=1.0, lamp=1.5, lg='street'))
S = Set(M, dens=26, cut=6.0); q, box = S.q, S.box


def flatwall(m, turn, at, w, rows, holes=()):
    """a wall laid as if it faced +z, its openings left out, then turned to its place. rows: (from, to) heights"""
    n0 = len(S.C)
    for a, b in rows: rects(m, 0, w, a, b, list(holes))
    S.moved(n0, turn=(0, turn, 0), at=at)


def shell():
    """the floor with its saw cuts, the brick, the lime wash over its boards, the partition with its door's frame"""
    o = lm(1.0)
    # the floor: ground and sealed in one go, cut in bays so that it may crack where it is told to
    up('floor5', X0, X1, SZ1, Z1, 0)
    for z in (-4.05, -.95, 1.55): box('joint5', X0, X1, .0004, .0008, z - .0018, z + .0018, 'u')
    for x in (-.02,): box('joint5', x - .0018, x + .0018, .0004, .0008, Z0, Z1, 'u')
    # the brick, its foot rendered a hand high as it always is where a floor was laid against it, and its last course under the boards bedded in mortar
    flatwall('brick5', 90, (X0, 0, Z1), Z1 - SZ0, [(.10, H5)])
    box('plinth5', X0, X0 + .016, 0, .10, SZ0, Z1, 'ru', b=.005)
    # the lime wash above the rail; below it boards, painted, a groove at each, the rail over them and a skirting of black steel
    flatwall('lime5', -90, (X1, 0, Z0), Z1 - Z0, [(DADO + .05, H5)])
    n = 76; w = (Z1 - Z0) / n; S.lm = 1.15; xb = X1 - .014
    for i in range(n):
        a, b = Z0 + i * w, Z0 + (i + 1) * w; g = .004
        q('dado5', (xb, .10, a + g), (xb, .10, b - g), (xb, DADO, b - g), (xb, DADO, a + g)); q('dado5', (xb + .005, .10, b), (xb, .10, b - g), (xb, DADO, b - g), (xb + .005, DADO, b)) if 0 else None
        q('dado5', (xb, .10, b - g), (xb + .005, .10, b), (xb + .005, DADO, b), (xb, DADO, b - g)); q('dado5', (xb + .005, .10, a), (xb, .10, a + g), (xb, DADO, a + g), (xb + .005, DADO, a))
    S.lm = 1.0
    box('rail5', X1 - .030, X1, DADO, DADO + .050, Z0, Z1, 'lud', b=.006); box('rail5', X1 - .019, X1, DADO - .022, DADO, Z0, Z1, 'ld', b=.004)
    box('blk5', X1 - .020, X1, 0, .10, Z0, Z1, 'lu', b=.003)
    # the partition: its café face with the store's door left out, its back to the store, the lining of the doorway
    hole = [(DS[0] - X0, 0, DS[1] - X0, DS[2])]; flatwall('lime5', 0, (X0, 0, Z0), X1 - X0, [(0, H5)], hole); flatwall('lime5', 180, (X1, 0, SZ1), X1 - X0, [(0, 3.0)], [(X1 - DS[1], 0, X1 - DS[0], DS[2])])
    S.lm = .7
    for x, k in ((DS[0], 1), (DS[1], -1)): p = [(x, 0, SZ1), (x, 0, Z0), (x, DS[2], Z0), (x, DS[2], SZ1)]; q('frame5', *(p[::-1] if k > 0 else p))
    q('frame5', (DS[0], DS[2], SZ1), (DS[1], DS[2], SZ1), (DS[1], DS[2], Z0), (DS[0], DS[2], Z0)); S.lm = 1.0
    for s, zf in ((1, Z0), (-1, SZ1)):      # (an architrave of two steps, mitred to the head)
        for a, b, t in ((.0, .070, .018), (.050, .070, .026)):
            za, zb = sorted((zf, zf + s * t)); fc = 'f' if s > 0 else 'b'
            box('frame5', DS[0] - b, DS[0] - a, 0, DS[2] + b, za, zb, fc + 'lr', b=.003); box('frame5', DS[1] + a, DS[1] + b, 0, DS[2] + b, za, zb, fc + 'lr', b=.003); box('frame5', DS[0] - a, DS[1] + a, DS[2] + a, DS[2] + b, za, zb, fc + 'ud', b=.003)
    box('blk5', DS[1] + .07, X1 - .02, 0, .10, Z0, Z0 + .012, 'fu', b=.003); box('blk5', FR[1], DS[0] - .07, 0, .10, Z0, Z0 + .012, 'fu', b=.003)
    S.lm = o


def above():
    """the upper floor from below: boards, joists, the struts that keep them upright, and what the café's fitters hung there"""
    o = lm(.62); n = 38; w = (X1 - X0) / n; g = .0035
    # the boards run across the joists: each its own face, a dark joint between
    down('gap5', X0, X1, SZ1, Z1, H5 + .006)
    for i in range(n):
        a, b = X0 + i * w + g / 2, X0 + (i + 1) * w - g / 2; zs = [SZ1] + [v for z in reversed(JZ) for v in (z - JB / 2, z + JB / 2)] + [Z1]
        for za, zb in zip(zs[::2], zs[1::2]): down('board5', a, b, za, zb, H5)
    S.lm = .8
    for z in JZ: box('joist5', X0, X1, H5 - JH, H5 + .004, z - JB / 2, z + JB / 2, 'fbd', b=.007)
    # herring-bone struts, one pair a bay, a hand off the middle so that they clear his shades' cords
    S.lm = .55; xs = -.02
    for a, b in zip(JZ, JZ[1:]):
        for s in (-1, 1): y0, y1 = (H5 - JH + .03, H5 - .03) if s > 0 else (H5 - .03, H5 - JH + .03); bar('joist5', (xs + s * .024, y0, b + JB / 2), (xs + s * .024, y1, a - JB / 2), .038, .038, top=(0, 1, 0), ends=False)
    # the track, black, hung tight under the joists from the door to the counter: five small lamps on it, off for the night
    S.lm = .8; tx = .62; y = H5 - JH; box('blkm', tx - .018, tx + .018, y - .034, y, -3.5, 2.5, 'fbdlr', b=.002); box('dark5', tx - .008, tx + .008, y - .0345, y - .0341, -3.48, 2.48, 'd')
    for z, t, p in ((2.05, -38, 28), (.9, 40, 24), (-.35, -52, 30), (-1.75, 62, 26), (-3.1, 30, 34)):
        box('blkm', tx - .017, tx + .017, y - .052, y - .034, z - .075, z + .075, 'fbdlr', b=.003); S.cyl('blkm', (tx, y - .052, z), (tx, y - .085, z), .008, 8, caps=False); n0 = len(S.C)
        S.lathe('blkm', (0, 0, 0), 'y', [(.025, -.066), (.028, -.066), (.031, -.062), (.031, .056), (.026, .062), (.0, .062)], 20); S.lathe('dark5', (0, 0, 0), 'y', [(.021, -.030), (.025, -.066)], 20); S.lathe('bulb5', (0, 0, 0), 'y', [(.0, -.026), (.021, -.030)], 16)
        [box('blkm', s * .0325 - .0012, s * .0325 + .0012, -.006, .052, -.008, .008, 'fblrud') for s in (-1, 1)]; S.moved(n0, turn=(p, t, 0), at=(tx, y - .120, z)); box('blkm', tx - .034, tx + .034, y - .087, y - .083, z - .008, z + .008, 'fbudlr')
    # conduit under the joists from the board by the store's door to each row of shades, a round box at each turn
    S.lm = .6; yc = H5 - JH - .012
    for x, za, zb in ((-1.25, Z0 + .05, 2.25), (TBX + .36, Z0 + .05, -1.1)):
        S.tube('galv', [(x, yc, za), (x, yc, zb)], .010, 8)
        for z in [z for z in JZ if za < z < zb]: box('galv', x - .024, x + .024, yc - .0115, yc + .012, z - .009, z + .009, 'fbdlr', b=.002)
    S.tube('galv', [(-1.25, yc, Z0 + .05), (TBX + .36, yc, Z0 + .05)], .010, 8); [S.lathe('galv', (x, yc + .012, Z0 + .05), 'y', [(.0, -.034), (.029, -.034), (.032, -.030), (.032, -.004), (.030, 0)], 16) for x in (-1.25, TBX + .36)]
    S.tube('galv', [(TBX + .36, yc - .03, Z0 + .05), (TBX + .36, yc - .22, Z0 + .020), (TBX + .36, 2.36, Z0 + .020)], .010, 8)
    # every shade of his: enamel, black without and cream within, its rim rolled, a brass cap, a cloth cord to a small rose
    S.lm = 1.5
    for i, (x, z, yb, k) in enumerate([(x, CZ, 2.05, 'on5') for x in CX] + [(TBX, TBZ, 2.1, 'on5s')] + [(x, z, 2.1, None) for x, z in OFFL]):
        P_ = [(.160, .000), (.1622, .0015), (.1622, .0045), (.158, .009), (.151, .040), (.131, .088), (.100, .130), (.066, .163), (.040, .190), (.024, .199)]; S.lathe('enam', (x, yb, z), 'y', P_, 36); S.lathe('enami', (x, yb, z), 'y', [(.022, .196), (.038, .187), (.064, .160), (.098, .127), (.129, .085), (.149, .038), (.156, .008), (.160, .000)], 36)
        S.lathe('brass5', (x, yb, z), 'y', [(.024, .199), (.0245, .206), (.0215, .210), (.0215, .236), (.018, .243), (.008, .247), (.0, .247)], 20); S.lathe('enami', (x, yb, z), 'y', [(.0, .140), (.0185, .140), (.0185, .196)], 16)
        S.lathe(k or 'bulb5', (x, yb, z), 'y', [(.0, .052), (.012, .054), (.023, .062), (.030, .076), (.030, .090), (.024, .108), (.016, .124), (.014, .140)], 18)
        on_boards = min(abs(z - j) for j in JZ) > JB / 2 + .05; yt = H5 if on_boards else H5 - JH; S.cyl('cord5', (x, yb + .245, z), (x, yt - .03, z), .0032, 7, caps=False); S.lathe('enam', (x, yt, z), 'y', [(.0, -.032), (.030, -.031), (.046, -.026), (.052, -.016), (.052, 0)], 24)
    S.lm = o


def front():
    """black steel and glass to the five-foot way: posts, the bar over the door, beads round every pane, the kick panels with their raised edge, the shutter's housing over all. The glass and the door's leaf are his own"""
    o = lm(1.0); posts = (X0 + .03, -.65, DF[0] - .025, DF[1] + .025, X1 - .03); z0, z1 = FZ - .04, FZ + .04
    for x in posts: box('blkm', x - .025, x + .025, 0, HG, z0, z1, 'fblr', b=.003)
    spans = [(a + .025, b - .025) for a, b in zip(posts, posts[1:])]; rows = [(DF[2], DF[2] + .05), (HG, HG + .04)]
    for a, b in spans:
        for ya, yb in rows: box('blkm', a, b, ya, yb, z0, z1, 'fbud', b=.003)
        if (a, b) == spans[2]: panes = [(DF[2] + .05, HG)]      # (over the door)
        else:
            box('blkm', a, b, 0, .18, FZ - .025, FZ + .025, 'fbu', b=.003); [box('blkm', *e, zf, zf + s * .007, ('f' if s > 0 else 'b') + 'udlr', b=.002) for s, zf in ((1, FZ + .025), (-1, FZ - .025)) for e in ((a + .03, b - .03, .035, .050), (a + .03, b - .03, .135, .150), (a + .03, a + .045, .050, .135), (b - .045, b - .03, .050, .135))] if b - a > .2 else None
            panes = [(.18, DF[2]), (DF[2] + .05, HG)]
            if (a, b) == spans[0]: box('blkm', a, b, 1.0325, 1.0675, FZ - .025, FZ + .025, 'fbud', b=.003); panes = [(.18, 1.0325), (1.0675, DF[2]), (DF[2] + .05, HG)]
        for ya, yb in panes:
            for s in (-1, 1):
                zf = FZ + s * .004; za, zb = sorted((zf, zf + s * .012)); [box('blkm', *e, za, zb, 'fbudlr', b=.0025) for e in ((a, b, ya, ya + .012), (a, b, yb - .012, yb), (a, a + .012, ya + .012, yb - .012), (b - .012, b, ya + .012, yb - .012))] if b - a > .03 else None
    # the housing of the roller shutter over the glass: pressed steel in three lengths, a lip under it
    S.lm = .8; L = (X1 - X0) / 3
    for i in range(3): box('blkm', X0 + i * L + .0015, X0 + (i + 1) * L - .0015, HG + .04, H5, FZ - .03, FZ + .03, 'fblrd', b=.003)
    for i in (0, 1, 2, 3): [S.lathe('blkm', (min(max(X0 + i * L, X0 + .03), X1 - .03) + dx, y, FZ - .03), 'z', [(.0, -.004), (.006, -.003), (.007, 0)], 10) for dx in ((-.02, .02) if 0 < i < 3 else (0,)) for y in (HG + .09, H5 - .30)]
    box('ss5d', X0, X1, -.02, .004, Z1 - .012, FZ + .05, 'fub', b=.003)      # (the threshold)
    S.lm = o


def backbar():
    """behind the counter: cabinets with a shadow line between their doors, the steel top with its upstand and its sink, the tap, white tiles laid one by one, the cups' board on its brackets, the chiller"""
    o = lm(1.1); a, b, z0, z1, top = BB; w = (b - a) / 4
    box('dark5', a + .01, b - .03, 0, .10, z0, z1 - .07, 'fr'); box('cab5', a, b, .10, top - .04, z0, z1 - .020, 'fr', b=.002)
    for i in range(4):
        xa, xb = a + i * w + .0018, a + (i + 1) * w - .0018; box('cab5', xa, xb, .104, top - .062, z1 - .020, z1, 'fudlr', b=.0025); xm = (xa + xb) / 2; y = top - .13
        S.cyl('ss5', (xm - .08, y, z1 + .026), (xm + .08, y, z1 + .026), .005, 9); [S.cyl('ss5', (xm + s * .062, y, z1), (xm + s * .062, y, z1 + .026), .004, 7, caps=False) for s in (-1, 1)]
    box('dark5', a, b, top - .062, top - .04, z0, z1 - .012, 'fr')
    s0, s1, sa, sb = SINK - .24, SINK + .24, z0 + .1, z1 - .1; yt, yb = top, top - .04
    for e, f in (((a, s0, z0, z1 + .012), 'fud'), ((s1, b + .012, z0, z1 + .012), 'fudr'), ((s0, s1, z0, sa), 'fud'), ((s0, s1, sb, z1 + .012), 'fud')): box('ss5', e[0], e[1], yb, yt, e[2], e[3], f, b=.0)
    by = top - .20; r = .018; [q('ss5', *e[::-1]) for e in (((s0, yt, sb), (s0, yt, sa), (s0 + r, by, sa + r), (s0 + r, by, sb - r)), ((s1, yt, sa), (s1, yt, sb), (s1 - r, by, sb - r), (s1 - r, by, sa + r)), ((s0, yt, sa), (s1, yt, sa), (s1 - r, by, sa + r), (s0 + r, by, sa + r)), ((s1, yt, sb), (s0, yt, sb), (s0 + r, by, sb - r), (s1 - r, by, sb - r)))]; up('ss5', s0 + r, s1 - r, sa + r, sb - r, by)
    S.lathe('ss5d', (SINK, by, (sa + sb) / 2), 'y', [(.044, .0005), (.042, .0022), (.020, .0008), (.0, .0008)], 20)
    box('ss5', a, b, top, top + .10, z0, z0 + .014, 'fur', b=.004)
    # the tap: a foot, a tall neck swung over, its lever
    tx, tz = SINK, z0 + .15; S.lathe('ss5', (tx, top, tz), 'y', [(.027, 0), (.027, .008), (.022, .014), (.0175, .020), (.0165, .060), (.0165, .090)], 20); S.bend('ss5', [(tx, top + .085, tz), (tx, top + .26, tz), (tx, top + .31, tz + .02), (tx, top + .33, tz + .075), (tx, top + .31, tz + .13), (tx, top + .26, tz + .15), (tx, top + .20, tz + .15)], .0115, 12); S.lathe('ss5', (tx, top + .195, tz + .15), 'y', [(.0, 0), (.0135, 0), (.0135, .020), (.0115, .024)], 14)
    S.cyl('ss5', (tx + .015, top + .055, tz), (tx + .034, top + .055, tz), .011, 12); S.cyl('ss5', (tx + .030, top + .058, tz), (tx + .044, top + .118, tz), .0045, 9)
    # the tiles, a brick's bond, each with a soft edge: 150 by 75
    S.lm = .9; xa, xb, ya, yb2 = X0, b + .1, top + .10, 1.62; q('grout5', (xa, top, z0 + .002), (xb, top, z0 + .002), (xb, yb2 + .004, z0 + .002), (xa, yb2 + .004, z0 + .002)); j = 0; y = ya
    while y < yb2 - .01:
        x = xa - (.0765 if j % 2 else 0)
        while x < xb - .004:
            u0, u1 = max(x, xa), min(x + .150, xb); yy = min(y + .075, yb2); z = z0 + .0045 + R5.uniform(0, .0007)
            if u1 - u0 > .012: box('tile5', u0, u1, y, yy, z0 + .002, z, 'f', b=.0) if u1 - u0 < .03 else tile(u0, u1, y, yy, z0 + .002, z + .0025)
            x += .153
        y += .078; j += 1
    box('ss5d', xb, xb + .006, top, yb2 + .006, z0, z0 + .010, 'fr', b=.001); box('ss5d', xa, xb, yb2 + .002, yb2 + .008, z0, z0 + .010, 'fud', b=.001)
    # the cups' board on two steel brackets
    S.lm = 1.2; bx0, bx1, by2, bz = -2.4, -1.2, 1.8375, z0 + .25; box('oak5', bx0, bx1, by2 - .035, by2, z0 + .005, bz, 'fudlr', b=.003); [(box('blkm', x - .015, x + .015, by2 - .039, by2 - .035, z0 + .004, bz - .02, 'dlrf', b=.001), box('blkm', x - .015, x + .015, by2 - .20, by2 - .039, z0 + .009, z0 + .013, 'flrd', b=.001), bar('blkm', (x, by2 - .18, z0 + .013), (x, by2 - .039, z0 + .17), .010, .010)) for x in (bx0 + .16, bx1 - .16)]
    # the upright chiller: its door with a gasket round it, a long handle let in, hinges, the grille at its foot and the small panel at its head
    S.lm = 1.1; fa, fb, fc, fd, fh = FR; box('ss5', fa, fb, .13, fh, fc, fd - .060, 'flru', b=.006); box('dark5', fa + .01, fb - .01, .13, fh - .17, fd - .062, fd - .050, 'flrud'); box('ss5', fa + .002, fb - .002, .16, fh - .175, fd - .050, fd, 'fblrud', b=.008)
    box('ss5', fa, fb, fh - .165, fh, fd - .060, fd - .010, 'flrd', b=.005); box('dark5', fa + .24, fb - .24, fh - .115, fh - .070, fd - .010, fd - .008, 'fudlr'); [box('ss5d', fa + .05, fb - .05, .020 + i * .020, .030 + i * .020, fd - .055, fd - .040, 'fud') for i in range(5)]; box('dark5', fa + .02, fb - .02, .012, .13, fc + .05, fd - .060, 'flr')
    hx = fa + .055; box('ss5d', hx - .017, hx + .017, .78, 1.36, fd - .0005, fd + .0005, 'f'); box('ss5', hx - .011, hx + .011, .80, 1.34, fd + .020, fd + .034, 'fblrud', b=.004); [box('ss5', hx - .009, hx + .009, yy - .02, yy + .02, fd, fd + .021, 'lrud', b=.001) for yy in (.83, 1.31)]
    [box('ss5d', fb - .035, fb + .006, yy, yy + .055, fd - .012, fd + .006, 'frud', b=.002) for yy in (.17, fh - .235)]; [S.lathe('dark5', (x, 0, z), 'y', [(.022, 0), (.022, .008), (.012, .012), (.012, .03)], 12) for x in (fa + .05, fb - .05) for z in (fc + .08, fd - .10)]
    # the cake case on the counter: its steel base and frame (the glass is his)
    S.lm = 1.3; x, z, y0, w2, d2, h2 = -.45, CZ, 1.05, .31, .23, .42; box('ss5', x - w2, x + w2, y0, y0 + .06, z - d2, z + d2, 'fblru', b=.004)
    for sx in (-1, 1):
        for sz in (-1, 1): box('blkm', x + sx * (w2 - .006) - .006, x + sx * (w2 - .006) + .006, y0 + .06, y0 + .06 + h2, z + sz * (d2 - .006) - .006, z + sz * (d2 - .006) + .006, 'fblr', b=.0015)
    for yy, hh in ((y0 + .06 + h2, .014),): [box('blkm', *e, 'fblrud', b=.002) for e in ((x - w2, x + w2, yy, yy + hh, z - d2, z - d2 + .012), (x - w2, x + w2, yy, yy + hh, z + d2 - .012, z + d2), (x - w2, x - w2 + .012, yy, yy + hh, z - d2 + .012, z + d2 - .012), (x + w2 - .012, x + w2, yy, yy + hh, z - d2 + .012, z + d2 - .012))]
    [S.cyl('ss5', (x + sx * (w2 - .02), y0 + .255, z - d2 + .012), (x + sx * (w2 - .02), y0 + .255, z + d2 - .012), .003, 6, caps=False) for sx in (-1, 1)]
    S.lm = o


def tile(x0, x1, y0, y1, z0, z1):
    """a glazed tile with its rounded edge: a face and four slopes, one piece of light"""
    e = .0045; P = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0 + e, y0 + e, z1), (x1 - e, y0 + e, z1), (x1 - e, y1 - e, z1), (x0 + e, y1 - e, z1)]; k = .62; N = [unit(v) for v in ((-k, -k, .5), (k, -k, .5), (k, k, .5), (-k, k, .5))] + [unit(v) for v in ((-.10, -.10, 1), (.10, -.10, 1), (.10, .10, 1), (-.10, .10, 1))]
    S.chart('tile5', P, [(4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], [(p[0] - x0, p[1] - y0) for p in P], N)


def socket(x, y, z, face, n=2, white=True):
    """a British double socket on its plate (Singapore's own), or a row of switches"""
    w, h = (.146 if n == 2 else .086), .086; n0 = len(S.C); box('sock', -w / 2, w / 2, -h / 2, h / 2, 0, .010, 'fudlr', b=.0035)
    if white:
        for k in range(n):
            cx = (k - (n - 1) / 2) * .072; box('sockd', cx - .0035, cx + .0035, .004, .0125, .0098, .0101, 'f'); [box('sockd', cx + s * .011 - .004, cx + s * .011 + .004, -.0125, -.0075, .0098, .0101, 'f') for s in (-1, 1)]; box('sock', cx - .006 + .018, cx + .006 + .018, .016, .034, .010, .0135, 'fudlr', b=.0015)
    else: [box('sock', -.030 + k * .022, -.014 + k * .022, -.022, .022, .010, .014, 'fudlr', b=.002) for k in range(3)]
    S.moved(n0, turn=(0, {'z': 0, '-x': -90, 'x': 90}[face], 0), at=(x, y, z))


def fittings():
    """what a café has on its walls: sockets, switches by the door, the air-conditioner over the store's door with its trunking"""
    o = lm(1.3); socket(X1 - .014, .32, .55, '-x'); socket(X1 - .014, .32, -2.62, '-x'); socket(X1, 1.34, 2.72, '-x', 1, False); socket(-.95, 1.24, Z0 + .009, 'z'); socket(-2.15, 1.24, Z0 + .009, 'z')
    # in the brick a pipe is run up the face: a steel socket box at the counter's end and its conduit to the boards
    S.lm = .9; z = -3.72; box('galv', X0, X0 + .042, 1.10, 1.19, z - .075, z + .075, 'rudfb', b=.004); n0 = len(S.C); socket(X0 + .042, 1.145, z, 'x'); S.tube('galv', [(X0 + .016, 1.19, z), (X0 + .016, H5 - .01, z)], .010, 9); [box('galv', X0, X0 + .028, y, y + .018, z - .022, z + .022, 'rudfb', b=.002) for y in (1.75, 2.55, 3.25)]
    # the air-conditioner: a wall unit, high on the partition beside the head of the store's door, pipes in white trunking up to the boards
    S.lm = 1.0; x0, x1, y0, y1 = 1.18, 2.06, 2.62, 2.91; zf = Z0; d = .215; n = 9; P_ = [(0, 0), (.060, -.000), (.165, .020), (.205, .062), (.215, .120), (.213, .225), (.196, .272), (.170, .290), (0, .290)]; pts = [(x0, y0 + b, zf + a) for a, b in P_]; r_ = [(x1, y0 + b, zf + a) for a, b in P_]
    for i in range(1, len(P_) - 1):
        a, b = A(pts[i], float), A(pts[i + 1], float); c, e = A(r_[i], float), A(r_[i + 1], float); S.chart('ac5', [tuple(a), tuple(c), tuple(e), tuple(b)], [(0, 1, 2, 3)], [(0, 0), (x1 - x0, 0), (x1 - x0, float(np.linalg.norm(b - a))), (0, float(np.linalg.norm(b - a)))], unit(np.cross(c - a, b - a)))
    q('ac5d', pts[0], r_[0], r_[1], pts[1]) if 0 else S.chart('ac5d', [pts[0], r_[0], r_[1], pts[1]], [(0, 1, 2, 3)], [(0, 0), (x1 - x0, 0), (x1 - x0, .06), (0, .06)], (0, -1, 0))
    for xs, s, L_ in ((x0, -1, pts), (x1, 1, r_)): S.chart('ac5', L_, [tuple(range(len(L_)))[:: (1 if s < 0 else -1)]], [(a, b) for a, b in P_], (s, 0, 0))
    box('ac5d', x0 + .05, x1 - .05, y0 + .0315, y0 + .0365, zf + .176, zf + .182, 'f') if 0 else None; bar('dark5', (x0 + .045, y0 + .0385, zf + .1835), (x1 - .045, y0 + .0385, zf + .1835), .004, .0035); box('ac5d', x1 - .16, x1 - .08, y0 + .105, y0 + .113, zf + .2150, zf + .2156, 'f')
    box('ac5', x1, x1 + .075, y0 + .10, H5, zf, zf + .062, 'frl', b=.006); box('ac5', x1 - .003, x1 + .078, H5 - .36, H5 - .32, zf, zf + .066, 'frlud', b=.003)
    S.lm = o


def his():
    """his own furniture, where it stands in the game, for the shade it throws and for these pictures: the game draws the same files itself"""
    P5 = G + 'plain/w52%s.glb'; t = lambda k, x, y, z, ry=0.0, bake=True: S.thing(P5 % k, x, y, z, ry, k=1.0, bake=bake); pi = math.pi
    t('counter', -1.25, 0, CZ); t('till', -1.95, 1.05, -4.6, pi); t('espresso', -1.2, 1.05, -4.60, pi); t('shelf', -2.4, 1.22, -4.6, pi / 2); t('menu', -.55, 1.72, Z0 + .017); t('hook', 2.25, 1.6, Z0 + .042); t('jacket', 2.25, .98, Z0 + .145); t('grinder', -.08, .9, Z0 + .24); t('pothos', -2.22, .9, Z0 + .22)
    t('bench', 2.25, 0, -1.45, -pi / 2); t('table', TBX, 0, TBZ, 0, False); t('chair', .88, 0, -1.45, pi / 2, False); t('clock', 2.48, 1.6, -2.3, -pi / 2); t('monstera', -2.2, 0, 2.58, pi / 2); t('rubber', 2.25, 0, -2.7, pi / 2)
    for x, z in OFFL + ((.05, -.15),): t('table', x, 0, z)
    t('chair', -1.5, 0, 1.6, 0, False); t('chair', .05, 0, -.8, 0, False)      # (the chairs and the table he moves throw no shade in the light that is kept: it would stay behind on the floor)


S.evened = .10
[sys.exit('A NAME OF THE SHARED START MEANS SOMETHING ELSE HERE: ' + k) for k, v in KEPT.items() if globals()[k] is not v]


def build():
    S.page = 0; shell(); S.page = 1; above(); front(); backbar(); fittings(); S.page = 0
    his()


def outside():
    """for the light only: the way and the road, the rooms above and beside, the street's own white through the glass"""
    S.page = 9; o = lm(.08)
    up('wayup', X0 - 3, X1 + 3, Z1 + .06, 5.4, -.02); up('roadout', X0 - 6, X1 + 6, 5.4, 14, -.45); down('wayup', X0 - 3, X1 + 3, Z1 + .06, 5.2, 3.5); box('roof5', X0 - .25, X1 + .25, H5 + .02, H5 + .2, SZ0 - .2, Z1 + .1, 'fbudlr'); box('roof5', X0 - .25, X0 - .03, 0, H5 + .1, SZ0 - .2, Z1 + .1, 'lfb'); box('roof5', X1 + .03, X1 + .25, 0, H5 + .1, SZ0 - .2, Z1 + .1, 'rfb'); box('roof5', X0 - .25, X1 + .25, 0, H5 + .1, SZ0 - .25, SZ0 - .03, 'bf')
    q('street5', (X1 + 2.5, .8, 9.5), (X0 - 2.5, .8, 9.5), (X0 - 2.5, 5.2, 8.0), (X1 + 2.5, 5.2, 8.0))
    S.lm = o


FILL = ((.016, .014, .012), 1.6); FILLTO = 'street'; PAGES = 2; SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; TOP = 2.4; OUT, KEY = 'cafe', 'ph_cafe'; ENV = [(0.2, 1.45, -1.2)]; ENVX = -1.0; LG = ['seat', 'counter', 'street']; SHARE = dict(a=(('seat',), ('counter',), ('street',)), b=(('seat',), ('counter',), ('street',)))
at = lambda e, d, f: (tuple(e), (e[0] + d[0], e[1] + d[1], e[2] + d[2]), 420, 909, f)
C = dict(play=((1.55, 1.62, 2.2), (.93, 1.54, 1.42)), o43=((.40, 1.15, 8.7), (.56, 1.19, 7.71)), o11=((1.43, 1.58, 4.91), (1.49, 1.53, 3.91)), turn=((.83, 1.18, -1.43), (1.83, 1.12, -1.44)), look=((.60, 1.62, -.85), (1.54, 1.50, -1.17)), call1=((-.29, .90, -3.88), (.43, .69, -3.22)), clock=((1.74, 1.60, -2.06), (2.68, 1.79, -2.35)), bar=((-.9, 1.55, -5.2), (-1.5, 1.15, -6.4)), brick=((.6, 1.5, -1.2), (-2.4, 1.5, -2.4)), up=((.9, 1.5, .8), (-.3, 2.9, -2.6)), frontI=((.2, 1.55, -1.6), (.1, 1.5, 3.0)))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util
    sys.modules.pop('set', None); sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
