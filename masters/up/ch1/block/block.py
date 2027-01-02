"""block.py · BLOCK 464 AS A REAL BLOCK (30 Dec 2026, Chad's R363: "it must be a total upgrade, even in buildings, floor, wall, environments, objects, props"; R344, R346): the block of episode 1, which stands in nine chapters, was photographs on flat walls. Built again on its own lines, storey by storey, in its own paint (teal, yellow, mint, cream, its lift tower's stripes, its 464), from
photographs of real slab blocks (Hougang Avenue 3 block 1 at dusk, Pandan Gardens block 403, Henderson Crescent, Eunos Crescent: docomomo.sg, "HDB Public Housing 1960 - 1980"; never committed): common corridors one can look into, with their doors, iron gates, louvred windows, meter boxes, pipes and tubes; washing and plants over the parapets; window bays with their sunshades, grilles and condensers; a
ground floor set back behind its pillars; the lift tower, the tank house, its rail and aerials. In the old model's own metres and place (assets/hdb.glb at a thousandth), so it stands wherever that stood.
   python block.py look|bake|out|env <camera ...>"""
import sys, os, json, math; sys.path.insert(0, '/home/user/Encounters/tools/stage'); sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from kit import *; G = '/home/user/gm/'; TX = '/home/user/tx/'
pt = lambda col, rough=.72, t=6, **k: dict(tex=G + 'clean.png', tile=(t, t), col=col, rough=rough, **k); tx = lambda n, tile, col=(1, 1, 1), bump=1, rough=.8, **k: dict(tex=TX + n + '_diff.jpg', nor=TX + n + '_nor_gl.jpg', tile=tile, col=col, bump=bump, rough=rough, **k)
L_ = lambda h: tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))
M = dict(teal=pt(L_('2f9a92'), .7, 7), yellow=pt(L_('ece27f'), .74, 7), mint=pt(L_('8fd0c2'), .74, 6), cream=pt(L_('e6dcc0'), .8, 6), white=pt(L_('ebe9e0'), .74, 6), pale=pt(L_('dcd9cd'), .8, 6), wall=pt(L_('e3d9bd'), .84, 5), soffit=pt(L_('dedbd0'), .88, 5), edge=pt(L_('a9c9b4'), .78, 6), stripe=pt(L_('5fb6ac'), .7, 5), orange=pt(L_('c98a2e'), .7, 5), brick=tx('red_brick_pavers', (1.5, 1.5), (1.15, .72, .60), 1, .85), roof=pt(L_('b9b7ac'), .9, 5), grey=pt(L_('a39f94'), .86, 5),
  floor=tx('smooth_concrete_floor', (3, 3), (.95, .92, .86), .5, .72), apron=tx('concrete_pavement', (3, 3), (.92, .90, .86), 1, .86), tile=tx('grey_tiles', (2.4, 2.4), (.9, .82, .74), .7, .5), frame=dict(col=L_('d9dbd8'), rough=.45), dframe=dict(col=L_('3b3f41'), rough=.45), pipe=dict(col=L_('d6d3c8'), rough=.55), steel=dict(col=L_('8d9294'), rough=.5), rust=dict(col=L_('6e5a4a'), rough=.8),
  door1=dict(col=L_('4a2a1c'), rough=.55), door2=dict(col=L_('7a5236'), rough=.55), door3=dict(col=L_('2f4a44'), rough=.55), gateW=dict(col=L_('e6e4da'), rough=.45), gateK=dict(col=L_('2b2c2e'), rough=.45), gateB=dict(col=L_('5b4632'), rough=.5), gateT=dict(col=L_('3f7f86'), rough=.5), lou=dict(col=L_('8ea6a6'), rough=.22, f0=.06), glass=dict(col=L_('20292c'), rough=.08, kind='glass', f0=.09), dark=dict(col=L_('17191a'), rough=.9), curtA=dict(tex=G + 'clean.png', tile=(1.1, 1.1), col=L_('b9a274'), rough=.95), curtB=dict(tex=G + 'clean.png', tile=(1.1, 1.1), col=L_('8fae9e'), rough=.95), curtC=dict(tex=G + 'clean.png', tile=(1.1, 1.1), col=L_('c49a7c'), rough=.95),
  meter=dict(col=L_('9aa39c'), rough=.55), red=dict(col=L_('b3261c'), rough=.55), gold=dict(col=L_('c79a3c'), rough=.4), pot=pt(L_('9a5638'), .85, 1.5), potW=pt(L_('d9d6cb'), .6, 1.5), acu=pt(L_('e4e2d8'), .55, 2), grid=dict(col=L_('6f7677'), rough=.6), wood=dict(col=L_('7a5638'), rough=.7), blue=dict(col=L_('2f5f9e'), rough=.6),
  clA=dict(tex=G + 'clean.png', tile=(1.6, 1.6), col=L_('dfe4ea'), rough=.95, two=1), clB=dict(tex=G + 'clean.png', tile=(1.6, 1.6), col=L_('c23b30'), rough=.95, two=1), clC=dict(tex=G + 'clean.png', tile=(1.6, 1.6), col=L_('3f68a4'), rough=.95, two=1), clD=dict(tex=G + 'clean.png', tile=(1.6, 1.6), col=L_('e0b64c'), rough=.95, two=1), clE=dict(tex=G + 'clean.png', tile=(1.6, 1.6), col=L_('5d9a6e'), rough=.95, two=1), clF=dict(tex=G + 'clean.png', tile=(1.6, 1.6), col=L_('4a4650'), rough=.95, two=1), clG=dict(tex=G + 'clean.png', tile=(1.6, 1.6), col=L_('d79aa8'), rough=.95, two=1),
  leaf=dict(tex=G + 'plants.png', col=(.62, .66, .58), rough=.75, cut=1, two=1, dirt=0, even=.75), num=dict(col=L_('e9a63a'), rough=.5), tube=dict(col=(1, .97, .90), unlit=1, glow=1.0, lamp=.4, nlamp=26.0), litW=dict(col=(1, .74, .42), unlit=1, glow=.9, lamp=0, nlamp=2.2, night=1), litC=dict(col=(.86, .94, 1), unlit=1, glow=.85, lamp=0, nlamp=1.8, night=1), lawn=dict(col=L_('5f7a3c'), rough=1), out=dict(col=L_('8a8a84'), rough=1))
S = Set(M, dens=29, cut=6.0); q, box = S.q, S.box; FL = [3.215, 5.93, 8.645]; H = 2.715; RT = 11.36; RNG = np.random.default_rng(464)
CEL = json.load(open(G + 'plants.json')) if os.path.exists(G + 'plants.json') else {}
F = lambda m, x0, x1, y0, y1, z, **k: q(m, (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z), **k)      # (a face toward the viewer)
def low(k=.35): S.lm, o = k, S.lm; return o
def window(xc, y0, w, h, z, kind=0, lit=None, grille='gateW', cur=None):
    """a window in a corridor's wall: its frame standing out, glass louvres in two or three lights, an iron grille before them, a curtain behind"""
    a, b, c, d = xc - w / 2, xc + w / 2, y0, y0 + h; n = max(2, round(w / .52)); f = .045; o = low(.5)
    F('dark' if not cur else cur, a, b, c, d, z - .07)
    if lit: F(lit, a + .02, b - .02, c + .02, d - .02, z - .066)
    for x in np.linspace(a, b, n + 1): box('frame', x - f / 2, x + f / 2, c, d, z - .07, z + .025, 'flr')
    for y in (c, d): box('frame', a - f / 2, b + f / 2, y - f / 2, y + f / 2, z - .07, z + .03, 'fud')
    if kind < 2:
        m = 7
        for i in range(n):
            u, v = a + (b - a) * i / n + f / 2, a + (b - a) * (i + 1) / n - f / 2; op = .30 if (i + kind) % 3 else .72      # (some lights stand open, some nearly shut)
            for j in range(m): y = c + (j + .5) * h / m; e = h / m * .56; q('lou', (u, y - e * (1 - op * .45), z + .012), (v, y - e * (1 - op * .45), z + .012), (v, y + e * (1 - op * .45), z - .04 * (1 + op)), (u, y + e * (1 - op * .45), z - .04 * (1 + op)))
    else: F('glass', a + f / 2, b - f / 2, c + f / 2, d - f / 2, z - .03)
    if grille:
        k = max(4, int(w / .15)); zz = z + .05; [F(grille, x - .008, x + .008, c - .03, d + .03, zz) for x in np.linspace(a - .02, b + .02, k)]; [F(grille, a - .03, b + .03, y - .010, y + .010, zz + .004) for y in np.linspace(c - .02, d + .02, 4)]
    S.lm = o
def door(xc, y0, z, k, lit=None):
    """a flat's door behind its iron gate"""
    w, h = .92, 2.08; a, b = xc - w / 2, xc + w / 2; o = low(.5); dm = ['door1', 'door2', 'door3', 'door1'][k % 4]; gm = ['gateW', 'gateK', 'gateB', 'gateT', 'gateK'][k % 5]
    box('white', a - .07, a, y0, y0 + h + .07, z - .02, z + .035, 'flr'); box('white', b, b + .07, y0, y0 + h + .07, z - .02, z + .035, 'flr'); box('white', a - .07, b + .07, y0 + h, y0 + h + .07, z - .02, z + .035, 'fud')
    if lit: F('dark', a, b, y0, y0 + h, z - .02); F(lit, a + .30, b - .02, y0 + .02, y0 + h - .02, z - .016); F(dm, a, a + .28, y0, y0 + h, z - .012)
    else: F(dm, a, b, y0, y0 + h, z - .02); [box(dm, u, v, y0 + c, y0 + d, z - .02, z - .008, 'fudlr') for u, v in ((a + .10, xc - .05), (xc + .05, b - .10)) for c, d in ((.18, .92), (1.08, 1.90))]
    zz = z + .055; [F(gm, x - .011, x + .011, y0 + .03, y0 + h - .02, zz) for x in np.linspace(a + .03, b - .03, 9)]; [F(gm, a + .01, b - .01, y - .016, y + .016, zz + .006) for y in (y0 + .05, y0 + .72, y0 + 1.02, y0 + 1.72, y0 + h - .04)]; F(gm, a + .30, b - .30, y0 + .74, y0 + 1.0, zz + .003) if k % 2 else None; box(gm, b - .16, b - .08, y0 + .98, y0 + 1.10, zz, zz + .03, 'fudlr'); S.lm = o
def tubeLamp(xc, y, z, on=True):
    o = low(.4); box('white', xc - .64, xc + .64, y - .05, y, z - .04, z + .04, 'fdlr'); box('tube' if on else 'white', xc - .60, xc + .60, y - .082, y - .05, z - .016, z + .016, 'fdlrb'); S.lm = o
def washing(x0, x1, y, z, seed):
    """a pole of washing hung across the corridor's mouth"""
    R = np.random.default_rng(seed); o = low(.45); S.cyl('steel', (x0, y, z), (x1, y, z), .014, 6, caps=False); x = x0 + .08; C = ['clA', 'clB', 'clC', 'clD', 'clE', 'clF', 'clG', 'clA', 'clC']
    while x < x1 - .3:
        w = float(R.choice([.34, .42, .50, .62])); h = float(R.choice([.40, .52, .62, .72])); w = min(w, x1 - x - .04); m = C[int(R.integers(len(C)))]; b = .025 * R.uniform(-1, 1); zz = z + .016
        if R.random() < .45 and w > .36: P = [(0, 0), (w * .16, -.02), (w * .30, -.05), (w * .70, -.05), (w * .84, -.02), (w, 0), (w * 1.04, -.17), (w * .82, -.20), (w * .80, -h), (w * .20, -h), (w * .18, -.20), (-w * .04, -.17)]; S.poly(m, P, (x, y - .01, zz), (1, 0, 0), (0, 1, 0))      # (a shirt)
        else: a, c, d = (x, y + .01, zz), (x + w * .5, y - h * .5, zz + .02), (x + w, y - h, zz); q(m, (x, y - h * .52, zz + .012 + b), (x + w, y - h * .5, zz + .02), (x + w, y + .012, zz), (x, y + .012, zz)); q(m, (x + .01, y - h, zz + b), (x + w - .01, y - h * 1.02, zz - b), (x + w, y - h * .5, zz + .02), (x, y - h * .52, zz + .012 + b))
        x += w + float(R.uniform(.03, .16))
    S.lm = o
def plant(n, x, y, z, h, turn=0):
    """a living plant from its picture (plants.py), two cards crossed"""
    if n not in CEL: return
    u0, v0, u1, v1, asp = CEL[n]; w = h * asp; o = low(.25); U = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    for t in (turn, turn + 1.25): c, s = math.cos(t) * w / 2, math.sin(t) * w / 2; q('leaf', (x - c, y, z + s), (x + c, y, z - s), (x + c, y + h, z - s), (x - c, y + h, z + s), uv=U, n=(0, .45, .89))
    S.lm = o
def potted(x, y, z, r=.10, h=.16, m='pot'): o = low(.4); S.lathe(m, (x, y, z), 'y', [(0, 0), (r * .72, 0), (r, h), (r * .86, h), (r * .84, h - .02), (0, h - .02)], 10); S.lm = o
def aircon(x, y, z, side=0):
    o = low(.45); box('acu', x - .40, x + .40, y, y + .55, z, z + .29, 'fudlr'); S.lathe('grid', (x - .10, y + .275, z + .292), 'z', [(0, 0), (.215, 0), (.225, -.004)], 16); [F('dark', x - .31, x + .11, y + .275 + t - .004, y + .275 + t + .004, z + .296) for t in np.linspace(-.18, .18, 6)]; [box('steel', x + e - .02, x + e + .02, y - .05, y, z - .05, z + .29, 'fdlr') for e in (-.28, .28)]; S.tube('pipe', [(x + .40, y + .12, z + .06), (x + .47, y + .12, z + .06), (x + .47, y - .45, z + .02)], .018, 6); S.lm = o
def oneflat(x0, w, y, zb, k, flip=False, ground=False):
    """one flat's front, along a corridor: a window, its door and gate, a second window; its meters and pipes; a tube on the ceiling"""
    e = (lambda t: x0 + (w - t if flip else t)); lits = ['litW', None, 'litC', 'litW', None, None, 'litW', 'litC', None]; cur = ['curtA', None, 'curtB', None, 'curtC', None][k % 6]
    window(e(1.0), y + .98, 1.28, 1.14, zb, k % 3, lits[k % 9], ['gateW', 'gateK', 'gateW'][k % 3], cur); door(e(2.32), y, zb, k, lits[(k * 2) % 9] if k % 7 == 3 else None); window(e(3.78), y + .98, 1.5, 1.14, zb, (k + 1) % 3, lits[(k * 4 + 1) % 9], ['gateK', 'gateW'][k % 2], ['curtB', 'curtA', None][(k + 1) % 3])
    mx = e(4.98); o = low(.45); box('meter', mx - .19, mx + .19, y + 1.25, y + 1.78, zb, zb + .13, 'fudlr'); F('dark', mx - .11, mx + .11, y + 1.48, y + 1.66, zb + .132); S.tube('pipe', [(mx - .10, y + 1.78, zb + .04), (mx - .10, y + H - .24, zb + .04)], .016, 6); S.tube('pipe', [(mx + .06, y + 1.78, zb + .04), (mx + .06, y + H - .24, zb + .04)], .016, 6); S.tube('pipe', [(e(w - .16), y, zb + .07), (e(w - .16), y + H - .24, zb + .07)], .045, 7)
    if k % 3 == 1: box('red', e(1.74) - .075, e(1.74) + .075, y + 1.45, y + 1.72, zb, zb + .09, 'fudlr'); F('gold', e(1.74) - .05, e(1.74) + .05, y + 1.52, y + 1.66, zb + .092)      # (the tin for joss sticks by a door)
    S.lm = o; tubeLamp(x0 + w * .5, y + H - .26, zb + .95, k % 5 != 2)
def corridor(x0, x1, y, zf, paints, n, seed, deep=1.92, top=False):
    """a storey of common corridor: x0 to x1, its front face at zf. paints: [(from, to, paint)]"""
    zb = zf - deep; w = (x1 - x0) / n; yc = y + H - .235
    q('floor', (x0, y, zf), (x1, y, zf), (x1, y, zb), (x0, y, zb)); q('soffit', (x0, yc, zb), (x1, yc, zb), (x1, yc, zf - .16), (x0, yc, zf - .16)); F('wall', x0, x1, y, yc, zb)
    for a, b, m in paints: F(m, a, b, y - .24, y + 1.02, zf); q(m, (b, y, zf - .11), (a, y, zf - .11), (a, y + 1.02, zf - .11), (b, y + 1.02, zf - .11))
    box('white', x0, x1, y + 1.02, y + 1.085, zf - .15, zf + .035, 'fudb'); box('edge', x0, x1, yc - .02, y + H - .24, zf - .16, zf, 'fdb'); box('edge', x0, x1, y - .275, y - .24, zf - .01, zf + .03, 'fud')
    o = low(.5); S.tube('steel', [(x0 + .02, y + 1.23, zf - .055), (x1 - .02, y + 1.23, zf - .055)], .021, 7); [S.cyl('steel', (x, y + 1.08, zf - .055), (x, y + 1.23, zf - .055), .014, 6, caps=False) for x in np.arange(x0 + .3, x1, 1.45)]; S.lm = o
    for i in range(n + 1):
        x = x0 + i * w
        if 0 < i < n: box('cream', x - .10, x + .10, y + 1.085, yc, zf - .19, zf - .005, 'fblr'); box('soffit', x - .10, x + .10, yc - .20, yc, zb, zf - .16, 'dlr')
        S.tube('pipe', [(x + .22, y - .24, zf + .035), (x + .22, y + .10, zf + .035)], .028, 7) if i < n else None      # (the corridor's own rain spout)
    for i in range(n): oneflat(x0 + i * w, w, y, zb, seed + i * 2, flip=bool((i + seed) % 2))
    q('wall', (x0 + .002, y, zf - .16), (x0 + .002, y, zb), (x0 + .002, yc, zb), (x0 + .002, yc, zf - .16)); q('wall', (x1 - .002, y, zb), (x1 - .002, y, zf - .16), (x1 - .002, yc, zf - .16), (x1 - .002, yc, zb))
def bay(x0, x1, y0, h, zf, k, left=True):
    """a bedroom's front between its pillars: mint below, a dark sliding window in its frame under a concrete sunshade, sometimes a grille, a condenser, washing on poles"""
    a, b, d = x0 + .17, x1 - .17, y0 + h; w = 1.72; xc = a + .22 + w / 2 if left else b - .22 - w / 2; ws, wt = y0 + 1.02, y0 + 2.18; z = zf - .14
    for u, v, c, e in ((a, b, y0 + .02, ws), (a, xc - w / 2, ws, wt), (xc + w / 2, b, ws, wt), (a, b, wt, d - .30)):
        if v - u > .01 and e - c > .01: F('mint', u, v, c, e, z)
    box('cream', x0, a, y0, d, zf - .14, zf, 'fr'); box('cream', b, x1, y0, d, zf - .14, zf, 'fl'); box('cream', x0, x1, d - .30, d, zf - .14, zf + .005, 'fd'); o = low(.5); u, v = xc - w / 2, xc + w / 2
    q('white', (u, ws, z), (v, ws, z), (v, ws, z - .12), (u, ws, z - .12)); q('white', (u, ws, z - .12), (u, wt, z - .12), (u, wt, z), (u, ws, z)); q('white', (v, ws, z), (v, wt, z), (v, wt, z - .12), (v, ws, z - .12)); F('glass', u, v, ws, wt, z - .10)
    if k % 5 in (0, 3): F('litW' if k % 2 else 'litC', u + .03, v - .03, ws + .03, wt - .03, z - .097)
    elif k % 3 == 1: F(['curtA', 'curtB', 'curtC'][k % 3], u + .05, u + w * .46, ws + .05, wt - .04, z - .098)
    [box('dframe', x - .022, x + .022, ws, wt, z - .10, z - .06, 'flr') for x in np.linspace(u + .02, v - .02, 5)]; [box('dframe', u, v, y - .022, y + .022, z - .10, z - .06, 'fud') for y in (ws + .02, wt - .02, wt - .36)]
    box('white', u - .16, v + .16, wt + .06, wt + .13, z, z + .46, 'fudlr'); box('white', u - .08, v + .08, ws - .07, ws, z, z + .10, 'fudlr')
    if k % 2: zz = z + .075; [F('gateW', x - .008, x + .008, ws - .02, wt + .02, zz) for x in np.linspace(u, v, 14)]; [F('gateW', u, v, y - .009, y + .009, zz + .004) for y in np.linspace(ws, wt, 4)]
    S.lm = o
    if k % 3 == 0: aircon(xc + (.95 if left else -.95) * (1.45 if left else 1.45), y0 + .28, z + .06)
    if k % 4 == 2 and y0 > 1:
        for i, dx in enumerate((-.45, .05, .5)): S.cyl('wood', (xc + dx, ws - .22, z), (xc + dx, ws - .05, z + 2.0), .019, 6, caps=False); laundry(xc + dx, ws - .20, z + .45, 1.45, k * 7 + i)
def laundry(x, y, z, l, seed):
    """clothes on a pole standing out from a window: seen edge on from before it, broad from its side"""
    R = np.random.default_rng(seed); o = low(.35); zz = z; C = ['clA', 'clC', 'clB', 'clE', 'clG', 'clD']
    while zz < z + l - .2: w = float(R.uniform(.28, .5)); h = float(R.uniform(.4, .75)); m = C[int(R.integers(6))]; yy = y + .02 + (zz - z) * .085; t = .06 * R.uniform(-1, 1); q(m, (x + t, yy - h, zz + w), (x + t, yy - h, zz), (x, yy, zz), (x, yy, zz + w)); zz += w + .05
    S.lm = o
def liftTower():
    """the lift's tower, striped as his is"""
    n0 = len(S.C); W, D, HH = 2.52, 2.98, 15.06; box('white', 0, W, 0, HH, -D, 0, 'flrbu', b=.0); z = .011
    for x0, w in ((.42, .16), (.66, .16), (1.0, .05)): F('stripe', x0, x0 + w, 0, HH, z)
    for y in (3.72, 4.10, 4.48, 7.05, 7.43, 7.81): F('stripe', 0, W, y, y + .13, z + .002)
    for y in (11.55, 12.05, 12.55): F('orange', 0, W, y, y + .16, z + .002)
    for s, x in ((-1, -.011), (1, W + .011)):
        for z0, z1 in ((-.43, -.14), (-.92, -.63)): P = [(x, 0, z0), (x, 0, z1), (x, HH, z1), (x, HH, z0)]; q('stripe', *(P if s < 0 else P[::-1]))      # (31 Dec 2026: two down each side, as his has; laid on the finished file by stripes.mjs until this is made again)
        for y, m, h in [(y, 'stripe', .13) for y in (3.72, 4.10, 4.48, 7.05, 7.43, 7.81)] + [(y, 'orange', .16) for y in (11.55, 12.05, 12.55)]: P = [(x, y, -D), (x, y, 0), (x, y + h, 0), (x, y + h, -D)]; q(m, *(P if s < 0 else P[::-1]))
    box('pale', -.10, W + .10, HH, HH + .16, -D - .10, .10, 'flrudb'); o = low(.5); [box('dframe', 1.62, 2.14, y, y + .42, -.02, .03, 'flrud') for y in (2.45, 5.2, 7.95 + .35, 10.55, 13.6)]; [[F('grid', 1.66, 2.10, y + .05 + i * .06, y + .08 + i * .06, .034) for i in range(6)] for y in (2.45, 5.2, 8.3, 10.55, 13.6)]; S.lm = o
    box('apron', -.25, W + .25, -.02, .14, -D, .30, 'flru')
    S.moved(n0, turn=(0, 9.75, 0), at=(-1.17, 0, 2.57))
def topOf():
    """the roof's parapet, its rail, the tank house, two aerials"""
    box('pale', .81, 26.33, RT, RT + 1.04, -1.05, -.78, 'fub'); box('white', .78, 26.36, RT + 1.04, RT + 1.10, -1.10, -.74, 'fud'); q('roof', (-1, RT + .5, -1), (26.3, RT + .5, -1), (26.3, RT + .5, -12.3), (-1, RT + .5, -12.3)); box('pale', 26.06, 26.33, RT, RT + 1.04, -7.33, -1.05, 'rul')
    o = low(.5); S.tube('steel', [(1.0, RT + 1.92, -1.25), (26.1, RT + 1.92, -1.25)], .024, 6); S.tube('steel', [(1.0, RT + 1.5, -1.25), (26.1, RT + 1.5, -1.25)], .018, 6); [S.cyl('steel', (x, RT + .5, -1.25), (x, RT + 1.92, -1.25), .02, 6, caps=False) for x in np.arange(1.0, 26.2, 1.8)]; S.lm = o
    x0, x1, z0, z1, a, b = 1.9, 12.82, -10.67, -4.70, 12.46, 16.22; box('pale', x0, x1, a - .6, b - .95, z0, z1, 'flr'); box('white', x0 - .14, x1 + .14, b - .22, b, z0 - .14, z1 + .14, 'flrdu'); F('dark', x0, x1, b - .95, b - .22, z1 - .8); q('soffit', (x0, b - .95, z1), (x1, b - .95, z1), (x1, b - .95, z1 - .8), (x0, b - .95, z1 - .8))
    for x in np.linspace(x0, x1, 4): box('white', x - .17, x + .17, a - .6, b - .22, z1 - .1, z1 + .09, 'flr')
    box('white', x0, x1, b - 1.02, b - .90, z1 - .02, z1 + .06, 'fud'); o = low(.5); S.tube('pipe', [(x1 + .12, RT + .5, z1 - 1), (x1 + .12, b - .6, z1 - 1)], .07, 8); S.tube('pipe', [(x0 + 1.1, a - .5, z1 + .10), (x0 + 1.1, b - 1.0, z1 + .10)], .05, 8); [S.cyl('steel', (x0 + 2.0 + e, a - .6, z1 + .12), (x0 + 2.0 + e, b - .5, z1 + .12), .016, 6, caps=False) for e in (0, .38)]; [S.cyl('steel', (x0 + 2.0, y, z1 + .12), (x0 + 2.38, y, z1 + .12), .011, 5, caps=False) for y in np.arange(a - .3, b - .6, .32)]
    for x, h in ((15.6, 3.4), (21.4, 2.6)): S.cyl('steel', (x, RT + .5, -3.2), (x, RT + .5 + h, -3.2), .02, 6); S.cyl('steel', (x - .75, RT + .4 + h, -3.2), (x + .75, RT + .4 + h, -3.2), .012, 5); [S.cyl('steel', (x + e, RT + .4 + h, -3.2 - w), (x + e, RT + .4 + h, -3.2 + w), .008, 5, caps=False) for e, w in ((-.7, .42), (-.4, .38), (-.1, .34), (.2, .30), (.5, .27))]
    S.lm = o
def endWall(x, z0, z1, m='cream', k0=0):
    """the block's end: pillars and beams, a row of small windows"""
    P = lambda mm, a, b, c, d, dx=0: q(mm, (x + dx, c, a), (x + dx, c, b), (x + dx, d, b), (x + dx, d, a)); P(m, z0, z1, 0, 3.2); P(m, z0, z1, 3.2, RT)
    for i, y in enumerate([0] + FL):
        for z in (z0 - (z0 - z1) * .30, z0 - (z0 - z1) * .72): o = low(.5); P('glass', z + .55, z - .55, y + 1.05, y + 2.05, .008); [box('dframe', x, x + .05, y + 1.03, y + 2.07, z + c - .02, z + c + .02, 'rfb') for c in (-.55, 0, .55)]; [box('dframe', x, x + .05, c - .02, c + .02, z - .57, z + .57, 'rud') for c in (y + 1.05, y + 2.05)]; box('white', x, x + .42, y + 2.14, y + 2.21, z - .72, z + .72, 'rudfb'); S.lm = o
        box('cream', x, x + .05, y - .16, y + .08, z1, z0, 'rud')
def groundFloor():
    """the flats on the ground: set back behind their pillars, with a walk before them"""
    x0, x1, zf, zb = 1.36, 18.82, -.81, -3.38; q('apron', (x0 - .6, .14, .62), (x1 + .2, .14, .62), (x1 + .2, .14, zf), (x0 - .6, .14, zf)); q('tile', (x0, .141, zf), (x1, .141, zf), (x1, .141, zb), (x0, .141, zb)); box('apron', x0 - .6, x1 + .2, -.05, .14, .56, .62, 'f'); F('wall', x0, x1, .14, 2.94, zb); q('soffit', (x0, 2.94, zb), (x1, 2.94, zb), (x1, 2.94, zf - .2), (x0, 2.94, zf - .2)); F('teal', x0, x1, .14, .95, zb + .012)
    box('drainc', x0 - .6, x1 + .2, .002, .01, .74, 1.02, 'u') if 'drainc' in M else None; [box('grid', x, x + .025, .01, .025, .72, 1.04, 'u') for x in np.arange(x0 - .6, x1 + .2, .12)] if S.lm > 9 else None
    for i, x in enumerate((.82, 6.81, 12.81, 18.70)): box('cream', x - .16, x + .16, 1.12, 2.98, zf - .66, zf, 'fblr', b=.02); box('teal', x - .165, x + .165, .14, 1.04, zf - .665, zf + .005, 'fblr', b=.02); box('white', x - .163, x + .163, 1.04, 1.12, zf - .663, zf + .003, 'fblr'); box('soffit', x - .14, x + .14, 2.66, 2.94, zb, zf - .6, 'dlr')
    n = 3; w = (x1 - x0) / n; [oneflat(x0 + i * w, w, .14, zb, 3 + i * 4, flip=bool(i % 2), ground=True) for i in range(n)]
    o = low(.4)
    for x, z, h, p in ((3.9, zb + .30, .62, 'a'), (4.25, zb + .28, .44, 'c'), (9.7, zb + .3, .8, 'b'), (10.1, zb + .34, .5, 'd'), (10.45, zb + .3, .36, 'a'), (15.1, zb + .3, .7, 'c'), (17.9, zf - .3, .9, 'b'), (18.15, zf - .5, .6, 'd'), (2.1, zf - .28, .75, 'b'), (2.5, zf - .3, .5, 'a')): r = .10 + h * .06; potted(x, .14, z, r, r * 1.5, 'pot' if h > .5 else 'potW'); plant(p, x, .14 + r * 1.35, z, h, x)
    for x in (7.9, 13.9): [box('wood', x - .42, x + .42, y, y + .022, zb + .05, zb + .36, 'fudlr') for y in (.30, .52, .74)]; [box('wood', x + e - .02, x + e + .02, .14, .80, zb + .05, zb + .36, 'flr') for e in (-.42, .42)]; [box(['dark', 'clB', 'clC', 'clA', 'clF'][(i + int(x)) % 5], x - .36 + i * .15, x - .26 + i * .15, y + .022, y + .10, zb + .12, zb + .34, 'fulr') for i in range(5) for y in (.30, .52)]      # (shoes by a door)
    box('blue', 5.4, 5.9, .14, .62, zb + .06, zb + .42, 'fulr')
    S.lm = o
def lobby():
    """behind the tower, where the lift opens: a landing on every floor, its wall, a tube; on the ground the letter boxes and the notice board"""
    x0, x1, zb = -3.1, 1.36, -2.95
    for y, h in [(.14, 2.80)] + [(f, H - .235) for f in FL]:
        F('wall', x0, x1, y, y + h, zb); q('tile' if y < 1 else 'floor', (x0, y, .3), (x1, y, .3), (x1, y, zb), (x0, y, zb)); q('soffit', (x0, y + h, zb), (x1, y + h, zb), (x1, y + h, .3), (x0, y + h, .3)); q('wall', (x0, y, .3), (x0, y, zb), (x0, y + h, zb), (x0, y + h, .3)); tubeLamp(-.4, y + h, zb + 1.1)
        box('edge', .72, x1, y + h, y + h + (.235 if y > 1 else .27), -.86, -.76, 'fdl')
        if y > 1: F('cream', .72, x1, y - .24, y + 1.02, -.80); box('white', .70, x1, y + 1.02, y + 1.085, -.93, -.77, 'fudl')
        window(-1.9, y + 1.0, 1.1, 1.1, zb, 0, None, 'gateK', None)
    o = low(.5); [box('meter', -.95 + i * .30, -.68 + i * .30, .75 + j * .155, .89 + j * .155, zb, zb + .30, 'fulr') for i in range(6) for j in range(6)]; [F('dark', -.92 + i * .30, -.71 + i * .30, .85 + j * .155, .865 + j * .155, zb + .302) for i in range(6) for j in range(6)]; S.lm = o
def build():
    teal, yell = 'teal', 'yellow'; lobby()
    for i, y in enumerate(FL): corridor(1.36, 18.83, y, -.81, [(1.36, 6.38, teal), (6.38, 11.82, yell), (11.82, 18.83, teal)], 3, 1 + i * 5)
    [box('cream', x - .11, x + .11, 3.2 - .02, RT, -.83, -.755, 'flr') for x in (6.38, 11.82)] if 0 else None
    box('edge', 1.36, 18.83, RT - .275, RT, -.83, -.76, 'fd')
    for j, (a, b) in enumerate(((18.83, 22.57), (22.57, 26.31))): [bay(a, b, y, h, -.81, j * 3 + i * 2 + 1, left=(j == 0)) for i, (y, h) in enumerate([(0, 3.21)] + [(f, H) for f in FL])]
    groundFloor(); endWall(26.31, -.81, -7.33)
    # what hangs over the parapets: washing here and there, plants on the ledges
    for x0, x1, k, s in ((2.0, 4.6, 0, 3), (12.6, 15.4, 0, 8), (8.0, 10.6, 1, 5), (15.6, 18.0, 1, 17), (4.2, 6.1, 2, 21), (13.0, 14.9, 2, 34)): washing(x0, x1, FL[k] + 2.24, -1.10, s)
    for x, k, h, p in ((5.4, 0, .55, 'c'), (5.8, 0, .42, 'a'), (7.2, 0, .5, 'd'), (10.9, 0, .62, 'b'), (11.3, 0, .4, 'a'), (16.6, 0, .5, 'c'), (3.0, 1, .6, 'b'), (3.4, 1, .4, 'd'), (12.4, 1, .55, 'a'), (12.8, 1, .5, 'c'), (13.1, 1, .38, 'd'), (7.6, 2, .5, 'd'), (10.2, 2, .62, 'b'), (16.9, 2, .55, 'c'), (17.3, 2, .4, 'a')): potted(x, FL[k] + 1.085, -.90, .085, .13, 'pot' if h > .45 else 'potW'); plant(p, x, FL[k] + 1.19, -.90, h, x * 3)
    for x, k, w in ((5.6, 0, .9), (12.7, 1, 1.2), (10.3, 2, .8)): plant('v', x, FL[k] + .28, -.765, .92, 0)      # (a creeper hanging over)
    F('num', 0, .001, 0, .001, -50) if 0 else S.text('num', '464', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', .46, (4.15, 6.28, -.808), depth=.03)
    # the wing, bent back from the rest
    n0 = len(S.C); s0, s1 = 7.43, 13.42
    for i, y in enumerate(FL): corridor(s0, s1, y, 0, [(s0, s1, yell)], 1, 2 + i * 5)
    box('edge', s0, s1, RT - .275, RT, -.02, .05, 'fd')
    for j, (a, b) in enumerate(((0, 3.72), (3.72, 7.43))): [bay(a, b, y, h, 0, j * 2 + i * 3 + 2, left=(j == 0)) for i, (y, h) in enumerate([(0, 3.21)] + [(f, H) for f in FL])]
    zb = -2.2; q('apron', (s0, .14, .9), (s1 + .2, .14, .9), (s1 + .2, .14, 0), (s0, .14, 0)); q('tile', (s0, .141, 0), (s1, .141, 0), (s1, .141, zb), (s0, .141, zb)); F('wall', s0, s1, .14, 2.94, zb); F('teal', s0, s1, .14, .95, zb + .012); q('soffit', (s0, 2.94, zb), (s1, 2.94, zb), (s1, 2.94, -.2), (s0, 2.94, -.2)); oneflat(s0, s1 - s0, .14, zb, 11, ground=True); [box('cream', x - .16, x + .16, .14, 2.98, -.5, 0, 'fblr', b=.02) for x in (s0 + .1, s1 - .1)]; box('apron', s0, s1 + .2, -.05, .14, .84, .9, 'f')
    q('wall', (s0 + .002, .14, 0), (s0 + .002, .14, zb), (s0 + .002, 2.94, zb), (s0 + .002, 2.94, 0)); q('wall', (s1 - .002, .14, zb), (s1 - .002, .14, 0), (s1 - .002, 2.94, 0), (s1 - .002, 2.94, zb))
    for x0, x1, k, s in ((8.2, 10.4, 0, 12), (9.6, 12.4, 1, 19), (8.0, 9.9, 2, 27)): washing(x0, x1, FL[k] + 2.24, -.29, s)
    for x, k, h, p in ((11.4, 0, .5, 'a'), (11.8, 0, .6, 'b'), (8.3, 1, .5, 'c'), (11.2, 2, .55, 'd'), (11.6, 2, .4, 'a'), (12.6, 2, .5, 'c')): potted(x, FL[k] + 1.085, -.09, .085, .13); plant(p, x, FL[k] + 1.19, -.09, h, x * 2)
    box('pale', 0, 13.5, RT, RT + 1.04, -.27, .03, 'fub'); box('white', -.03, 13.53, RT + 1.04, RT + 1.10, -.31, .07, 'fud'); q('roof', (0, RT + .5, 0), (13.5, RT + .5, 0), (13.5, RT + .5, -11), (0, RT + .5, -11))
    # its far end: brick in cream frames
    P = lambda m, a, b, c, d, dx=0: q(m, (-dx, c, b), (-dx, c, a), (-dx, d, a), (-dx, d, b)); P('cream', 0, -6.5, 0, 3.2); P('cream', 0, -6.5, 3.2, RT + 1.04)
    for y in [0] + FL: P('brick', -.42, -6.1, y + .22, y + H - .22, .012); box('cream', -.09, 0, y + .06, y + .22, -6.3, -.2, 'lud')
    S.moved(n0, turn=(0, 19.885, 0), at=(-14.38, 0, 4.22)); liftTower(); topOf()
    # what closes it behind and between, seen by nobody but the sun
    o = low(.05); [(q('pale', (26.31, a, -7.33), (26.31, a, -15.3), (26.31, b, -15.3), (26.31, b, -7.33)), q('pale', (26.3, a, -15.3), (-14, a, -15.3), (-14, b, -15.3), (26.3, b, -15.3))) for a, b in ((0, 3.2), (3.2, RT + 1))]; S.lm = o
def outside():
    S.page = 9; q('lawn' if os.environ.get('GRASS', '1') == '1' else 'out', (-60, -.02, 60), (80, -.02, 60), (80, -.02, .9), (-60, -.02, .9)); q('out', (-60, -.02, .9), (80, -.02, .9), (80, -.02, -40), (-60, -.02, -40)); S.page = 0
SUN = (16, 26, 12); POW, COL, SKYK, PAGES, TOP, ENVX = 4.2, (1, .93, .82), .8, 1, 1.7, -.7; OUT = 'blk464'; KEY = 'ph_blk'; ENV = (4, 1.7, 14)
SIZES = {'plants.png': (1024, 1024)}
C = dict(front=((1.7, 1.6, 23.8), (2.2, 5.2, 0)), frontW=((4, 2.2, 21), (6, 5.6, 0)), tent=((1.7, 1.55, 14), (1.0, 3.4, 0)), win=((6.2, 5.5, 18.6), (.6, 5.6, 0)), winW=((6.2, 5.5, 18.6), (2, 5.4, 0)), near=((10, 1.6, 6.5), (6, 4.6, -.8)), nearW=((9.5, 6.4, 5.2), (6.5, 6.7, -.8)), gndW=((8, 1.6, 4.2), (6.4, 1.6, -3)), left=((-8, 1.6, 20), (-7, 5, 2)))
if __name__ == '__main__': from set import run; run(globals())
