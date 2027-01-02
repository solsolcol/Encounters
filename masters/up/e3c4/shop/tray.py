"""tray.py · THE OLD ANTIQUE SHOP IN ITS SHOPHOUSE, AS SUCH A SHOP REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R344, R346 "Many of them lack proper textures and details and geometry", R363, R454). Episode 3 chapter 4: the tray he is shown, the merit and all four endings stand in it; its walls, dado, ceiling, stair, counter and shelves were plain boxes and painted planes.
It is the same shop, six metres by nine and 3.60 high (masters/up/e3c4/parts/world_tray.js, whose numbers these are), open to the five-foot way between its two piers. Every wall, joist, shelf, step and door stands where his stood, in his own colours. What a real one has: cement tiles pressed in his own pattern, worn along the way one walks; lime plaster one sees was floated by hand; a dado of framed teak with raised
fields under a moulded rail; the upper floor's boards on adzed joists, trimmed round the stair; the stair's turned balusters, its nosed treads and its newel; doors of four leaves, folded, with louvres over their panels; a gilt fretwork over the opening, carved and not printed; a granite sill hollowed by feet; shelves with a nosing and a cornice; a counter of framed panels on a plinth; an altar cabinet lacquered red with its gilt beads; a wall clock in a real case.
From photographs (looked at on the working machine, never committed): Eng Tiang Huat's shop on Merchant Road in the 1980s (Roots.gov.sg, MUSE SG: cement tiles in the same flowered kind, glass-topped counters, black cabinets to the joists, lamps on their cords, a carved and gilt screen), Tong Mern Sern Antiques at 51 Craig Road (Uchify: the stair and its balusters, teak cabinets of porcelain, plates on the wall, the shop's whole length).
His porcelain, teapots, books, scrolls, Chad's amulet shelves and trays, the clock's face, hands and pendulum, the altar's image, the lamps on their cords, the fans and the stools stay his own and stand in this light. Three lamps, each followed by itself: the day at the open front (his hours turn it), the pendants, and the altar's red bulb with its two candles; and the afternoon's sun, which reaches in over the sill.
   python tray.py look|bake|out|env|surf|behind [camera ..]"""
import os, sys, math, random
D9 = os.path.dirname(os.path.abspath(__file__)); YARD = '/home/user/Encounters/masters/up/e4c1/yard/yard.py'; __file__ = YARD; src_ = open(YARD, encoding='utf-8').read(); exec(compile(src_[:src_.index('def ways(p):')], 'yard.py', 'exec'), globals()); __file__ = D9 + '/tray.py'
from PIL import ImageDraw, ImageFilter
X0, X1, Z0, Z1, H = -3.0, 3.0, -9.0, 0.0, 3.6; JZ = [round(Z0 + .45 + .75 * i, 3) for i in range(12) if Z0 + .45 + .75 * i < -.3]; PIER, HEAD = .38, 2.78; OX = X1 - PIER; ST = dict(x0=2.30, x1=2.98, foot=-5.80, top=-8.88, n=13); OPN = (2.26, 3.0, -8.98, -7.28)
CN = dict(x0=-1.2, x1=2.2, z=-6.0, d=.62, top=.98); AL = dict(x=-2.02, z=-8.64, w=1.30, d=.46, h=.92); CL = (.55, 2.30, -8.86); BAYS = ((-.75, -2.35), (-2.45, -4.05), (-4.15, -5.6)); SB = (.08, .5, .94, 1.38, 1.82, 2.26); PEND = ((-.45, -6.0, 2.42), (.55, -6.0, 2.42), (1.55, -6.0, 2.42), (0.0, -3.4, 2.6)); R9 = random.Random(41)


def presstile(n=1024):
    """his own cement tile (makeCementTilesT: cream, green quarter rounds that meet as a disc, a brick-red quatrefoil, a cream dot), pressed and not printed: each colour's edge soft, each tile its own shade, the joints sunk; worn paler where one walks"""
    f, g = G + 'trayfloor.png', G + 'trayfloorn.png'
    if os.path.exists(f) and os.path.exists(g): return f, g
    k = 4; W = n * 2; T_ = W // k; im = Image.new('RGB', (W, W), '#dccdae'); d = ImageDraw.Draw(im); hh = Image.new('L', (W, W), 200); e = ImageDraw.Draw(hh); r = random.Random(4161)
    for j in range(k):
        for i in range(k):
            x0, y0 = i * T_, j * T_; c = (x0 + T_ / 2, y0 + T_ / 2); t = Image.new('RGB', (T_, T_), '#dccdae'); q_ = ImageDraw.Draw(t); R = T_ * .2
            for a, b in ((0, 0), (T_, 0), (0, T_), (T_, T_)): q_.ellipse((a - R, b - R, a + R, b + R), '#4c7561')
            for m in range(4):
                a = m * math.pi / 2; px, py, rx, ry = T_ / 2 + math.cos(a) * T_ * .16, T_ / 2 + math.sin(a) * T_ * .16, T_ * .14, T_ * .09; rx, ry = (rx, ry) if m % 2 == 0 else (ry, rx); q_.ellipse((px - rx, py - ry, px + rx, py + ry), '#a1442f')
            q_.ellipse((T_ * .43, T_ * .43, T_ * .57, T_ * .57), '#dccdae'); q_.line((T_ * .5, T_ * .02, T_ * .5, T_ * .12), '#8a6b4a', 5)
            a = np.asarray(t, float) * (1 + .09 * (r.random() - .5)); im.paste(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)), (x0, y0)); d.rectangle((x0, y0, x0 + T_ - 1, y0 + T_ - 1), outline='#7a6a54', width=4); e.rectangle((x0, y0, x0 + T_ - 1, y0 + T_ - 1), outline=90, width=5)
    rs = np.random.RandomState(7); a = np.asarray(im.filter(ImageFilter.GaussianBlur(1.6)), float); lo = lambda s, v: np.asarray(Image.fromarray((rs.rand(s, s) * 255).astype(np.uint8)).resize((W, W), Image.BICUBIC), float) / 255 * v - v / 2
    a = a * (1 + lo(9, .10) + lo(60, .07) + lo(420, .08))[..., None]; a = a * .93 + np.asarray([214, 204, 182.]) * .07; Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).resize((n, n), Image.LANCZOS).save(f)
    z = np.asarray(hh.filter(ImageFilter.GaussianBlur(2.2)).resize((n, n), Image.LANCZOS), float) / 255 + np.asarray(Image.fromarray((rs.rand(300, 300) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255 * .05; gx, gy = np.roll(z, -1, 1) - np.roll(z, 1, 1), np.roll(z, -1, 0) - np.roll(z, 1, 0)
    N = np.dstack([-gx * 2.2, gy * 2.2, np.ones_like(z)]); N /= np.linalg.norm(N, axis=2, keepdims=True); Image.fromarray(((N * .5 + .5) * 255).astype(np.uint8)).save(g); return f, g


def across(name, out, turn=True, keep=1.0):
    """a scanned wood laid on its side (its grain along instead of up), its relief turned with it; `keep`: how much of its stains it keeps (the scan is a battered cupboard; a shop's old teak is oiled, darker and more even)"""
    f, g = G + out + '.png', G + out + 'n.png'
    if not (os.path.exists(f) and os.path.exists(g)):
        a = np.asarray(Image.open(TX + name + '_diff.jpg').convert('RGB')).astype(float); m = a.mean((0, 1)); im = Image.fromarray(np.clip(m + (a - m) * keep, 0, 255).astype(np.uint8)); (im.transpose(Image.ROTATE_90) if turn else im).save(f)
        if not turn: Image.open(TX + name + '_nor_gl.jpg').convert('RGB').save(g); return f, g
        a = np.asarray(Image.open(TX + name + '_nor_gl.jpg').convert('RGB').transpose(Image.ROTATE_90)).astype(float); b = a.copy(); b[..., 0], b[..., 1] = 255 - a[..., 1], a[..., 0]; Image.fromarray(b.astype(np.uint8)).save(g)
    return f, g


TF, TFN = presstile(); WH, WHN = across('wood_cabinet_worn_long', 'trayteakh5', True, .5); WV, WVN = across('wood_cabinet_worn_long', 'trayteakv5', False, .5); BD, BDN = across('brown_planks_09', 'trayboards')
tv = lambda h, rough=.40, **k: dict(tex=WV, nor=WVN, tile=(.9, 1.8), col=tint(h, WV), rough=rough, bump=.55, **k)
th = lambda h, rough=.40, **k: dict(tex=WH, nor=WHN, tile=(1.8, .9), col=tint(h, WH), rough=rough, bump=.55, **k)
M.update(tflo=dict(tex=TF, nor=TFN, tile=(.8, .8), rough=.36, bump=.7, envk=.55, dirt=.10), five9=dict(tex=G + 'chtfive.png', tile=(.8, .8), rough=.36, dirt=.10), lime9=scan('plastered_wall_04', '#dfcca4', 2.4, .92, .75, dirt=.14), lime8=scan('plastered_wall_04', '#cfc4b0', 2.4, .92, .6, dirt=.10),
         tk=tv('#6f4529'), tkh=th('#6f4529'), dk=tv('#43291a'), dkh=th('#43291a'), lf=tv('#3d271a', .46), lfh=th('#3d271a', .46), lp=tv('#5f3d27', .5), bd9=dict(tex=BD, nor=BDN, tile=(1.1, 1.1), col=tint('#5d4230', BD), rough=.72, bump=.8, dirt=.12), jo9=th('#3a2618', .62), gran=scan('granite_tile_03', '#85817c', 1.0, .5, .4, dirt=.1),
         gilt=dict(col=tuple(lin('#b98a34').tolist()), rough=.32, metal=1.0), gild=dict(col=tuple(lin('#7a5a22').tolist()), rough=.45, metal=1.0), red9=dict(col=tuple(lin('#7a140d').tolist()), rough=.22, envk=.6), blk9=dict(col=tuple(lin('#170e0a').tolist()), rough=.24, envk=.6), brs=dict(col=tuple(lin('#a98243').tolist()), rough=.30, metal=1.0), irn=flat('#26241f', .55), vel=flat('#5a0a10', .95), pap=flat('#dccfb2', .9), pap2=flat('#9a2c1c', .85), pap3=flat('#7d6a4a', .9), cer=flat('#e9e4d8', .2), blk8=flat('#0e0b09', .8),
         skyp=dict(col=(.84, .92, 1.0), unlit=True, glow=1.0, lamp=1.0, lg='day'), sunp=dict(col=(1, .90, .74), unlit=True, glow=1.0, lamp=45000.0, lg='day'), pnd=dict(col=(1, .80, .52), unlit=True, glow=2.0, lamp=900.0, lg='pend'), altr=dict(col=(1, .16, .06), unlit=True, glow=2.0, lamp=120.0, lg='altar'), altc=dict(col=(1, .62, .28), unlit=True, glow=2.0, lamp=700.0, lg='altar'),
         roadt=flat('#4c4b49', .95), farw=flat('#cfc6b6', .95), farr=flat('#8a4a34', .95))
S = Set(M, dens=30, cut=5.0); q, box = S.q, S.box


def wall(m, turn, at, w, rows, holes=()):
    """a wall laid as if it faced +z from 0 to w, its openings left out, turned to its place"""
    n0 = len(S.C)
    for a, b in rows: rects(m, 0, w, a, b, list(holes))
    S.moved(n0, turn=(0, turn, 0), at=at)


def field(x0, x1, y0, y1, z, m, rise=.008, b=.030):
    """a panel's raised field: a slope all round, then the flat"""
    a, c = (x0 + b, x1 - b), (y0 + b, y1 - b); z1 = z + rise; k = b / math.hypot(b, rise); s = rise / math.hypot(b, rise)
    q(m, (a[0], c[0], z1), (a[1], c[0], z1), (a[1], c[1], z1), (a[0], c[1], z1))
    q(m, (x0, y0, z), (x1, y0, z), (a[1], c[0], z1), (a[0], c[0], z1), n=(0, -s, k)); q(m, (a[0], c[1], z1), (a[1], c[1], z1), (x1, y1, z), (x0, y1, z), n=(0, s, k)); q(m, (x0, y0, z), (a[0], c[0], z1), (a[0], c[1], z1), (x0, y1, z), n=(-s, 0, k)); q(m, (a[1], c[0], z1), (x1, y0, z), (x1, y1, z), (a[1], c[1], z1), n=(s, 0, k))


def framed(x0, x1, y0, y1, n, z, v, h, pm, st=.065, rt=.08, rb=.10, t=.014, mid=None):
    """framed joinery that faces +z: a rail over, a rail under, stiles between, a raised field in each opening; `mid`: a rail across at that height"""
    box(h, x0, x1, y1 - rt, y1, z, z + t, 'fd', b=.003); box(h, x0, x1, y0, y0 + rb, z, z + t, 'fu', b=.003); w = (x1 - x0 - st) / n; rows = [(y0 + rb, y1 - rt)] if mid is None else [(y0 + rb, mid - .03), (mid + .03, y1 - rt)]
    if mid is not None: box(h, x0, x1, mid - .03, mid + .03, z, z + t, 'fud', b=.003)
    for i in range(n + 1): box(v, x0 + i * w, x0 + i * w + st, y0 + rb, y1 - rt, z, z + t, 'flr', b=.003)
    for i in range(n):
        for a, b in rows: field(x0 + i * w + st, x0 + (i + 1) * w, a, b, z + .0005, pm)


def dado(turn, at, w):
    """a metre of teak round the walls: a skirting, framed fields, a moulded rail whose middle is where his rail was"""
    n0 = len(S.C); framed(0, w, .13, .955, max(1, round(w / .58)), 0, 'dk', 'dkh', 'dk'); box('dkh', 0, w, 0, .13, 0, .020, 'fu', b=.005); box('tkh', 0, w, .975, 1.022, 0, .034, 'fud', b=.008); box('tkh', 0, w, .955, .975, 0, .020, 'fd', b=.005); S.moved(n0, turn=(0, turn, 0), at=at)


def shell():
    o = lm(1.15); up('tflo', X0, X1, Z0, Z1 - .2, 0); S.lm = 1.0; L9 = Z1 - Z0
    wall('lime9', 0, (X0, 0, Z0), X1 - X0, [(.99, H)]); wall('lime9', 90, (X0, 0, Z1), L9, [(.99, H)]); wall('lime9', -90, (X1, 0, Z0), L9, [(.99, H)])
    dado(0, (X0, 0, Z0), X1 - X0); dado(90, (X0, 0, Z1 - .2), L9 - .2); dado(-90, (X1, 0, Z0), L9 - .2)
    # the upper floor from below: boards on their joists, trimmed round the stair
    S.lm = .62; zs = [Z0] + [v for z in JZ for v in (z - .05, z + .05)] + [Z1 - .2]; a, b, c, d = OPN
    for za, zb in zip(zs[::2], zs[1::2]):
        if zb <= d + .05: down('bd9', X0, a, za, zb, H)
        elif za < d: down('bd9', X0, a, za, d + .04, H); down('bd9', X0, X1, d + .04, zb, H)
        else: down('bd9', X0, X1, za, zb, H)
    S.lm = .8
    for z in JZ: box('jo9', X0, a - .06 if z < d else X1, H - .16, H + .002, z - .05, z + .05, 'fbd', b=.007)
    box('jo9', a - .06, a, H - .17, H + .24, c, d + .04, 'lrd', b=.006); box('jo9', a, X1, H - .17, H + .24, d, d + .06, 'fbd', b=.006)
    for x, f in ((X0, 'r'), (X1, 'l')): za = Z0 if x < 0 else d + .06; box('jo9', min(x, x - math.copysign(.12, x)), max(x, x - math.copysign(.12, x)), H - .22, H, za, Z1 - .2, f + 'd', b=.007)
    # where the stair goes: the floor above, its walls in what light comes up
    S.lm = .4; t = H + 2.3; wallx9 = lambda z0, z1, x, f: q('lime8', *(((x, H + .0, z1), (x, H + .0, z0), (x, t, z0), (x, t, z1)) if f > 0 else ((x, H + .0, z0), (x, H + .0, z1), (x, t, z1), (x, t, z0)))); wallx9(c, d, X1, -1); wallx9(c, d, a, 1); q('lime8', (a, H, c), (X1, H, c), (X1, t, c), (a, t, c)); q('lime8', (X1, H, d), (a, H, d), (a, t, d), (X1, t, d)); down('lime8', a, X1, c, d, t)
    # what an electrician left: a conduit along a joist to each lamp, a rose at each cord, the switches on their board by the stair
    S.lm = .7; zc = -6.0
    for x, z, y in PEND: S.lathe('cer', (x, H - (.16 if any(abs(z - j) < .05 for j in JZ) else 0), z), 'y', [(.0, -.028), (.020, -.028), (.034, -.016), (.042, 0)], 16)
    S.tube('irn', [(-.45, H - .012, zc), (2.16, H - .012, zc), (2.16, H - .012, -5.2), (2.88, H - .012, -5.2)], .008, 6); S.tube('irn', [(0, H - .012, -3.4), (2.88, H - .012, -3.4)], .008, 6)
    box('dk', X1 - .018, X1, 1.28, 1.52, -5.44, -5.18, 'lfbud', b=.004); [S.lathe('blk9', (X1 - .018, 1.46 - .10 * j, -5.37 + .12 * i), 'x', [(.030, 0), (.030, -.010), (.022, -.018), (.0, -.018)][::-1], 14) for i in range(2) for j in range(2)]
    S.lm = o


def front():
    """the open front: two plastered piers on granite, the beam over them with its carved and gilt fretwork on both faces, the sill, and the doors folded back"""
    o = lm(1.0); za, zb = -.20, .10
    for s in (-1, 1):
        a, b = sorted((s * OX, s * X1)); ins = 'r' if s < 0 else 'l'
        for y0, y1, g, m in ((.30, H, 0, 'lime9'), (0, .30, .014, 'gran')): box(m, a - (g if s > 0 else 0), b + (g if s < 0 else 0), y0, y1, za - g, zb + g, 'fb' + ins + ('u' if g else ''), b=.006 if g else .010)
    rects_ = [(HEAD, H)]; n0 = len(S.C); [rects('lime9', -OX, OX, a, b, []) for a, b in rects_]; S.moved(n0, at=(0, 0, zb)); n0 = len(S.C); [rects('lime9', -OX, OX, a, b, []) for a, b in rects_]; S.moved(n0, turn=(0, 180, 0), at=(0, 0, za))
    box('dkh', -OX - .05, OX + .05, HEAD - .055, HEAD, za - .03, zb + .03, 'fbud', b=.008); box('tkh', -OX, OX, HEAD - .075, HEAD - .055, za + .03, zb - .03, 'fbd', b=.004)
    # the sill: one long granite, hollowed in the middle by a century of feet
    n = 14; w = 2 * OX / n; dip = lambda x: .050 - .010 * math.exp(-(x / 1.25) ** 2)
    for i in range(n): u, v = -OX + i * w, -OX + (i + 1) * w; yu, yv = dip(u), dip(v); q('gran', (u, yu, .135), (v, yv, .135), (v, yv, -.18), (u, yu, -.18)); q('gran', (u, 0, .15), (v, 0, .15), (v, yv - .012, .15), (u, yu - .012, .15)); q('gran', (u, yu - .012, .15), (v, yv - .012, .15), (v, yv, .135), (u, yu, .135)); q('gran', (v, 0, -.195), (u, 0, -.195), (u, yu - .012, -.195), (v, yv - .012, -.195)); q('gran', (v, yv - .012, -.195), (u, yu - .012, -.195), (u, yu, -.18), (v, yv, -.18))
    for z, t in ((zb, 0), (za, 180)): fret(z, t)
    for s in (-1, 1):
        for i in range(4):
            n0 = len(S.C); doorleaf(); S.moved(n0, turn=(0, math.degrees(s * (-1.15 if i % 2 else 1.15)) + 90, 0), at=(s * (OX - .03) - s * (.16 if i % 2 else 0), .03, -.24 - i * .07))
    S.lm = o


def fret(z, turn):
    """his fretwork (black lacquer, gilt rounds with a cross in each, gilt borders), cut in wood: 5.24 by .56"""
    o = lm(.9); n0 = len(S.C); w, y0, y1 = OX, HEAD + .02, HEAD + .58; box('blk9', -w, w, y0, y1, 0, .008, 'f')
    for a, b, t in ((y0, y0 + .045, .030), (y1 - .045, y1, .030)): box('blk9', -w, w, a, b, 0, t, 'fud', b=.005); m = (a + b) / 2; box('gilt', -w, w, m - .009, m + .009, t, t + .005, 'fud', b=.002)
    k = 12; p = 2 * w / k; cy = (y0 + y1) / 2; r = .178
    for i in range(k):
        cx = -w + (i + .5) * p; S.lathe('gilt', (cx, cy, .008), 'z', [(r - .020, 0), (r - .016, .014), (r, .020), (r + .012, .012), (r + .014, 0)][::-1], 26)
        for a in (45, 135): u = A([math.cos(math.radians(a)), math.sin(math.radians(a)), 0]); bar('gilt', tuple(A([cx, cy, .014]) - u * (r - .018)), tuple(A([cx, cy, .014]) + u * (r - .018)), .020, .010, top=(0, 0, 1), ends=False)
        S.lathe('gilt', (cx, cy, .016), 'z', [(0, .018), (.022, .013), (.034, 0)], 14)
        if i: x = -w + i * p; S.poly('gild', [(0, -.115), (.046, 0), (0, .115), (-.046, 0)], (x, cy, .018), (1, 0, 0), (0, 1, 0), .010); S.lathe('gilt', (x, cy, .018), 'z', [(0, .010), (.014, .006), (.018, 0)], 10)
    S.moved(n0, turn=(0, turn, 0), at=(0, 0, z)); S.lm = o


def doorleaf(w=.42, h=2.66, t=.035):
    """one leaf of an old folding door: louvres over, panels under, both faces"""
    for n_, tr in ((0, 0), (1, 180)):
        n0 = len(S.C); x0, x1, f = -w / 2, w / 2, t / 2 - .010; rows = ((.16, .98), (1.10, 1.44)); box('lfh', x0, x1, 0, .16, 0, t / 2, 'fu', b=.003); box('lfh', x0, x1, h - .12, h, 0, t / 2, 'fud', b=.003); box('lfh', x0, x1, .98, 1.10, 0, t / 2, 'fud', b=.003); box('lfh', x0, x1, 1.44, 1.54, 0, t / 2, 'fud', b=.003)
        for a in (x0, x1 - .062): box('lf', a, a + .062, .16, h - .12, 0, t / 2, 'flr', b=.003)
        for a, b in rows: field(x0 + .062, x1 - .062, a, b, f - .004, 'lp', .008, .028)
        k = 22; ya, yb = 1.54, h - .12; p = (yb - ya) / k; q('blk8', (x0 + .062, ya, .001), (x1 - .062, ya, .001), (x1 - .062, yb, .001), (x0 + .062, yb, .001))
        for i in range(k): y = ya + i * p; q('lf', (x0 + .062, y, .0145), (x1 - .062, y, .0145), (x1 - .062, y + p * .96, .003), (x0 + .062, y + p * .96, .003), n=unit((0, .28, 1))); q('lf', (x1 - .062, y, .0145), (x0 + .062, y, .0145), (x0 + .062, y, .003), (x1 - .062, y, .003))
        for s in (-1, 1): box('lf', s * w / 2 - (.0 if s < 0 else .0), s * w / 2, 0, h, 0, t / 2, 'l' if s < 0 else 'r') if 0 else q('lf', *(((-w / 2, 0, 0), (-w / 2, 0, t / 2), (-w / 2, h, t / 2), (-w / 2, h, 0)) if s < 0 else ((w / 2, 0, t / 2), (w / 2, 0, 0), (w / 2, h, 0), (w / 2, h, t / 2))))
        S.moved(n0, turn=(0, tr, 0))
    S.lathe('brs', (w / 2 - .032, 1.04, t / 2), 'z', [(0, .020), (.014, .016), (.018, .006), (.020, 0)], 12)


def shelves():
    """the left wall's shelves, where his stood: uprights, nosed boards with a strip at the back, a plinth, a cornice over each"""
    o = lm(1.0); xb, d = X0, .40; xf = xb + d
    for za, zb in BAYS:
        lo, hi = zb, za
        for z in (lo - .02, hi - .02): box('dk', xb, xf - .012, 0, 2.30, z, z + .04, 'rfb', b=.004)
        for z in (lo - .02, hi - .02): box('tk', xf - .012, xf + .008, .06, 2.30, z - .004, z + .044, 'rfb', b=.005)
        for y in SB: box('tkh', xb, xf - .010, y - .0175, y + .0175, lo + .02, hi - .02, 'ud'); box('tk', xf - .010, xf + .004, y - .019, y + .019, lo + .024, hi - .024, 'rud', b=.006)
        for y in SB[1:5]: box('tkh', xb, xb + .010, y + .0175, y + .045, lo + .02, hi - .02, 'ru', b=.003)
        box('dkh', xf - .03, xf - .012, 0, .0625, lo + .02, hi - .02, 'r'); box('tkh', xb, xf + .030, 2.315, 2.345, lo - .035, hi + .035, 'rfbud', b=.007); box('dkh', xb, xf + .016, 2.300, 2.315, lo - .028, hi + .028, 'rfbd', b=.004); box('dkh', xb, xf + .044, 2.345, 2.372, lo - .048, hi + .048, 'rfbud', b=.006)
    S.lm = o


def counter():
    """the counter: framed fields on a plinth, pilasters where his mouldings stood, a cornice under the case, its rails round his velvet and his trays"""
    o = lm(1.0); x0, x1, z, d, t = CN['x0'], CN['x1'], CN['z'], CN['d'], CN['top']; zf, zb = z + d / 2, z - d / 2; c = t - .07
    for turn, at, w, n in ((0, (x0, 0, zf), x1 - x0, 6), (180, (x1, 0, zb), x1 - x0, 5), (-90, (x0, 0, zb), d, 1), (90, (x1, 0, zf), d, 1)):
        n0 = len(S.C); framed(0, w, .10, c - .05, n, -.014, 'dk', 'dkh', 'tk', st=.07, rt=.07, rb=.07); box('dkh', 0, w, 0, .10, -.014, .012, 'fu', b=.005); box('tkh', -.012, w + .012, c - .05, c - .022, -.014, .012, 'fd', b=.005); box('tkh', -.022, w + .022, c - .022, c, -.014, .022, 'fud', b=.007)
        if n == 6:
            for i in range(7): x = .035 + i * (w - .07) / 6; box('tk', x - .016, x + .016, .10, c - .05, 0, .012, 'flr', b=.005)
        if n == 5:
            for i in range(5): xk = .035 + (i + .5) * (w - .07) / 5; S.lathe('brs', (xk, .74, -.006), 'z', [(0, .026), (.011, .022), (.013, .010), (.007, .004), (.016, 0)], 12)
        S.moved(n0, turn=(0, turn, 0), at=at)
    R, e = .05, .03; X, Z_ = (x0 - e, x1 + e), (zb - e, zf + e)
    for a, b, f in ((Z_[0], Z_[0] + R, 'bfud'), (Z_[1] - R, Z_[1], 'bfud')): box('tkh', X[0], X[1], c, t, a, b, f + 'lr', b=.008)
    for a, b in ((X[0], X[0] + R), (X[1] - R, X[1])): box('tk', a, b, c, t, Z_[0] + R, Z_[1] - R, 'lrud', b=.008)
    up('vel', X[0] + R, X[1] - R, Z_[0] + R, Z_[1] - R, c + .010); S.lm = o


def cabinet():
    """the right wall's cabinet of framed amulets: a panelled cupboard, a glazed case over it with its red back, a cornice; and the low cabinet of stock behind the owner"""
    o = lm(1.0); cw, cd, ch, zc = 1.1, .42, 2.1, -4.5; n0 = len(S.C)
    framed(0, cw, .08, .62, 2, cd - .014, 'dk', 'dkh', 'tk', st=.06); box('dkh', 0, cw, 0, .08, cd - .03, cd - .02, 'f'); box('tkh', -.012, cw + .012, .62, .65, 0, cd + .012, 'flrud', b=.006); [q('dk', *p) for p in (((0, 0, 0), (0, 0, cd), (0, .62, cd), (0, .62, 0)), ((cw, 0, cd), (cw, 0, 0), (cw, .62, 0), (cw, .62, cd)))]
    for x in (cw / 2 - .05, cw / 2 + .05): S.lathe('brs', (x, .40, cd), 'z', [(0, .024), (.010, .020), (.012, .009), (.006, .004), (.014, 0)], 12)
    for a, b in ((0, .04), (cw - .04, cw)): box('tk', a, b, .65, ch - .02, 0, cd, 'flr', b=.004)
    box('tk', cw / 2 - .018, cw / 2 + .018, .65, ch - .05, cd - .025, cd, 'flrb', b=.004); box('tkh', .04, cw - .04, .65, .69, cd - .025, cd, 'fub', b=.004); box('tkh', .04, cw - .04, ch - .06, ch - .02, cd - .025, cd, 'fdb', b=.004); q('vel', (.04, .65, .006), (cw - .04, .65, .006), (cw - .04, ch - .02, .006), (.04, ch - .02, .006)); down('dkh', .04, cw - .04, 0, cd, ch - .02)
    box('dkh', -.010, cw + .010, ch - .02, ch + .01, 0, cd + .010, 'flrd', b=.004); box('tkh', -.030, cw + .030, ch + .01, ch + .05, 0, cd + .030, 'flrud', b=.008); S.moved(n0, turn=(0, -90, 0), at=(X1, 0, zc - cw / 2))
    n0 = len(S.C); w = 1.6; framed(0, w, .08, .87, 4, .386, 'dk', 'dkh', 'tk', st=.055, mid=.66); box('dkh', 0, w, 0, .08, .37, .384, 'f'); box('tkh', -.02, w + .02, .87, .90, 0, .42, 'flrud', b=.006); [q('dk', *p) for p in (((0, 0, 0), (0, 0, .386), (0, .87, .386), (0, .87, 0)), ((w, 0, .386), (w, 0, 0), (w, .87, 0), (w, .87, .386)))]
    for i in range(4): xk = .0275 + (i + .5) * (w - .055) / 4; S.lathe('brs', (xk, .735, .400), 'z', [(0, .022), (.010, .018), (.012, .008), (.006, .003), (.014, 0)], 12); S.lathe('brs', (xk + (.11 if i % 2 == 0 else -.11), .46, .400), 'z', [(0, .022), (.010, .018), (.012, .008), (.006, .003), (.014, 0)], 12)
    r = random.Random(77); x = .05      # (stock in paper, tied: some lie, some stand)
    while x < w - .2: a = .12 + .08 * r.random(); hh = .05 + .07 * r.random(); m = ('pap', 'pap3', 'pap2', 'pap')[r.randrange(4)]; zz = .08 + .06 * r.random(); box(m, x, x + a, .90, .90 + hh, zz, zz + .15, 'flrub', b=.006); box('pap3', x + a / 2 - .002, x + a / 2 + .002, .90, .9012 + hh, zz - .001, zz + .1512, 'fub'); x += a + .02 + .03 * r.random()
    S.moved(n0, at=(-.15 - w / 2, 0, Z0)); S.lm = o


def altar():
    """the Buddha's altar: a cabinet lacquered red, each field in a gilt bead, a carved frieze, a top that stands out; the step he sits on"""
    o = lm(1.1); w, d, h = AL['w'], AL['d'], AL['h']; n0 = len(S.C); box('red9', -w / 2, w / 2, .07, h - .03, 0, d - .012, 'flr', b=.006); box('blk9', -w / 2 - .01, w / 2 + .01, 0, .07, 0, d, 'flru', b=.006); box('gilt', -w / 2 - .011, w / 2 + .011, .066, .072, 0, d + .001, 'flr')
    k = 3; p = (w - .06) / k; zf = d - .012
    for i in range(k):
        a, b = -w / 2 + .03 + i * p + .025, -w / 2 + .03 + (i + 1) * p - .025; y0, y1 = .12, .68
        for u0, u1, v0, v1 in ((a, b, y0, y0 + .008), (a, b, y1 - .008, y1), (a, a + .008, y0, y1), (b - .008, b, y0, y1)): box('gilt', u0, u1, v0, v1, zf, zf + .006, 'flrud', b=.002)
        field(a + .03, b - .03, y0 + .03, y1 - .03, zf + .0005, 'red9', .010, .030); c = ((a + b) / 2, (y0 + y1) / 2); S.lathe('gilt', (c[0], c[1], zf + .0105), 'z', [(.066, .004), (.072, .007), (.078, .004), (.080, 0)][::-1], 24); S.lathe('gilt', (c[0], c[1], zf + .0105), 'z', [(0, .010), (.020, .007), (.030, 0)], 14)
        for g in range(8): t = g * math.pi / 4; S.poly('gilt', [(.034, 0), (.048, .009), (.062, 0), (.048, -.009)], (c[0], c[1], zf + .015), (math.cos(t), math.sin(t), 0), (-math.sin(t), math.cos(t), 0), .004)
    for i in range(13): x = -w / 2 + .05 + i * (w - .1) / 12; S.lathe('gilt', (x, .775, zf), 'z', [(0, .012), (.016, .009), (.030, .004), (.036, 0)], 12)
    for y in (.730, .815): box('gilt', -w / 2, w / 2, y, y + .007, zf, zf + .007, 'fud', b=.002)
    box('red9', -w / 2 - .015, w / 2 + .015, h - .07, h - .03, 0, d + .008, 'flrd', b=.006); box('gilt', -w / 2 - .03, w / 2 + .03, h, h + .04, 0, d + .03, 'flrud', b=.010) if 0 else box('red9', -w / 2 - .03, w / 2 + .03, h - .03, h + .036, 0, d + .03, 'flrd', b=.010); up('red9', -w / 2 - .03, w / 2 + .03, 0, d + .03, h + .038); box('gilt', -w / 2 - .031, w / 2 + .031, h + .002, h + .010, 0, d + .0315, 'flrud', b=.002)
    zs = d / 2 - .05; y = h + .04; box('red9', -.25, .25, y, y + .18, zs - .15, zs + .15, 'flrb', b=.006); box('red9', -.27, .27, y + .18, y + .2, zs - .17, zs + .17, 'flrbud', b=.005); box('gilt', -.251, .251, y + .03, y + .037, zs - .151, zs + .1515, 'flr'); box('gilt', -.251, .251, y + .145, y + .152, zs - .151, zs + .1515, 'flr')
    for i in range(5): S.lathe('gilt', (-.2 + i * .1, y + .09, zs + .15), 'z', [(0, .010), (.018, .007), (.026, 0)], 12)
    S.moved(n0, at=(AL['x'], 0, AL['z'] - d / 2)); S.lm = o


def clock():
    """the case of his wall clock, round his own face, hands, glass and pendulum: a moulded pediment with a finial, turned columns at its edges, a bracket under it"""
    o = lm(1.3); x, y, z = CL; w, h, d = .42, .98, .16; n0 = len(S.C); zb, zf = z - .14 - z, .08; t = .045
    for a, b in ((-w / 2, -w / 2 + t), (w / 2 - t, w / 2)): box('dk', a, b, -h / 2, h / 2, -.14, zf + .006, 'flr', b=.005)
    box('dkh', -w / 2 + t, w / 2 - t, h / 2 - .05, h / 2, -.14, zf + .006, 'fd', b=.004); box('dkh', -w / 2 + t, w / 2 - t, -h / 2, -h / 2 + .05, -.14, zf + .006, 'fu', b=.004); box('dkh', -w / 2 + t, w / 2 - t, .055, .075, .03, zf + .004, 'fud', b=.003)
    n = 30; r = .168; cy = .24; P_ = [(-w / 2 + t, .075), (w / 2 - t, .075), (w / 2 - t, h / 2 - .05), (-w / 2 + t, h / 2 - .05)]      # (the board round the dial, cut to it, and its brass bezel)
    for i in range(n):
        a, b = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n; e = lambda t_: (lambda c, s: min((abs((w / 2 - t) / c) if abs(c) > 1e-6 else 9), ((h / 2 - .05 - cy) / s if s > 1e-6 else (cy - .075) / -s if s < -1e-6 else 9)))(math.cos(t_), math.sin(t_)); pa, pb = [(math.cos(v) * k, cy + math.sin(v) * k, zf - .002) for v, k in ((a, r), (b, r))]; qa, qb = [(math.cos(v) * e(v), cy + math.sin(v) * e(v), zf - .002) for v in (a, b)]; q('dk', pa, qa, qb, pb, n=(0, 0, 1))
    S.lathe('brs', (0, cy, zf - .002), 'z', [(r - .012, .004), (r - .006, .014), (r + .004, .014), (r + .010, 0)][::-1], 36)
    for s in (-1, 1): S.lathe('tk', (s * (w / 2 - .004), -h / 2 + .06, zf + .010), 'y', [(.014, 0), (.018, .02), (.011, .05), (.014, .12), (.017, .30), (.014, .62), (.011, .76), (.018, .80), (.014, .84)], 12)
    box('tkh', -w / 2 - .020, w / 2 + .020, h / 2, h / 2 + .028, -.14, zf + .026, 'flrud', b=.007); box('tkh', -w / 2 - .020, w / 2 + .020, -h / 2 - .028, -h / 2, -.14, zf + .026, 'flrud', b=.007)
    S.poly('dkh', [(-.20, 0), (.20, 0), (.19, .040), (.10, .052), (.060, .095), (0, .118), (-.060, .095), (-.10, .052), (-.19, .040)], (0, h / 2 + .028, zf + .010), (1, 0, 0), (0, 1, 0), .03); S.lathe('tk', (0, h / 2 + .140, zf - .005), 'y', [(.020, 0), (.010, .012), (.022, .034), (.018, .052), (.004, .078), (0, .080)], 12)
    S.poly('dkh', [(-.17, 0), (-.13, -.045), (-.05, -.060), (0, -.095), (.05, -.060), (.13, -.045), (.17, 0)][::-1], (0, -h / 2 - .028, zf + .006), (1, 0, 0), (0, 1, 0), .03); S.lathe('tk', (0, -h / 2 - .120, zf - .010), 'y', [(0, -.050), (.012, -.040), (.016, -.022), (.010, -.008), (.018, 0)], 12); S.moved(n0, at=(x, y, z)); S.lm = o


def stair():
    """the stair: nosed treads, risers, a closed string with its moulding, a turned baluster a step, a rail one's hand has polished, the newel"""
    o = lm(.9); n = ST['n']; run = (ST['foot'] - ST['top']) / n; rise = H / n; x0, x1 = ST['x0'], ST['x1']; L = ST['foot'] - ST['top']
    for i in range(n): z = ST['foot'] - i * run; y = (i + 1) * rise; box('tkh', x0 - .005, X1, y - .032, y, z - run - .004, z + .028, 'fud', b=.008); box('dkh', x0, X1, i * rise, y - .032, z - .018, z, 'f')
    sy, sz = rise / math.hypot(run, rise), run / math.hypot(run, rise); a, b = (x0 - .02, rise * .5, ST['foot'] + run * .5), (x0 - .02, rise * .5 + H * 1.0, ST['foot'] + run * .5 - L); bar('dk', a, b, .045, .30); k = lambda p, v: (p[0], p[1] + v, p[2]); bar('tk', k(a, .17), k(b, .17), .062, .022); bar('tk', k(a, .90 + .13), k(b, .90 + .13), .058, .050)
    for i in range(1, n): z = ST['foot'] - (i - .35) * run; y = rise * .5 + (ST['foot'] + run * .5 - z) / L * H + .18; hh = .82; s = hh / .82; S.lathe('dk', (x0 - .02, y, z), 'y', [(.016, 0), (.016, .06), (.010, .075), (.019, .10), (.012, .125), (.014, .17), (.021, .27), (.022, .33), (.012, .47), (.010, .56), (.018, .58), (.010, .60), (.012, .70), (.016, .74), (.016, hh)], 9)
    S.lathe('tk', (x0 - .02, 0, ST['foot'] + run * .5 + .03), 'y', [(.050, 0), (.050, .22), (.036, .25), (.046, .28), (.034, .32), (.030, .60), (.042, .78), (.032, .82), (.050, .86), (.050, 1.10), (.034, 1.13), (.046, 1.17), (.040, 1.215), (.018, 1.245), (0, 1.25)], 16); S.lm = o


def way():
    """the five-foot way before the shop: his tiles, and the soffit with a plaster moulding round it"""
    o = lm(1.1); up('five9', -4.1, 4.1, .1, 2.2, .003); S.lm = .8; down('lime8', -4.1, 4.1, .1, 2.2, 3.388)
    for z0, z1 in ((.10, .17), (2.10, 2.2)): box('lime8', -4.1, 4.1, 3.335, 3.388, z0, z1, 'fbd', b=.012)
    S.lm = o


S.evened = .15


def build(): S.page = 0; shell(); way(); S.page = 1; front(); shelves(); counter(); cabinet(); altar(); clock(); stair(); S.page = 0


def outside():
    """for the light only: the afternoon's sky and its sun (as the street's own set has it: over the far roofs, in under the soffit, on to his tiles), the fronts over the way, the road, the rooms above and beside, the shades of his lamps, and the lamps"""
    S.page = 9; o = lm(.1); up('roadt', -30, 30, 2.2, 16, -.06); q('farw', (30, -.06, 16), (-30, -.06, 16), (-30, 10.4, 16), (30, 10.4, 16)); q('farr', (30, 10.4, 16), (-30, 10.4, 16), (-30, 12.0, 19), (30, 12.0, 19))
    down('skyp', -60, 60, -12, 60, 44); q('skyp', (60, 11, 60), (-60, 11, 60), (-60, 44, 60), (60, 44, 60)); [q('skyp', *p) for p in (((-60, 0, 60), (-60, 0, -12), (-60, 44, -12), (-60, 44, 60)), ((60, 0, -12), (60, 0, 60), (60, 44, 60), (60, 44, -12)))]
    d9 = unit(A([-3.0, 6.0, 8.0])); c9 = A([0, 1.5, -1.0]) + d9 * 48; e9 = unit(np.cross(d9, (0, 1, 0))); g9 = np.cross(e9, d9); r9 = 48 * math.tan(math.radians(.265)); P9 = [tuple(c9 + (e9 * math.cos(t) + g9 * math.sin(t)) * r9) for t in np.linspace(0, 2 * math.pi, 13)[:-1]]; [q('sunp', tuple(c9), P9[(k + 1) % 12], P9[k], P9[k - 1]) for k in range(1, 12, 2)]
    box('farw', -30, 30, 3.45, 3.9, -.25, 2.25, 'fbudlr'); box('farw', -30, 30, 3.9, 10.4, -.25, 2.25, 'fbudlr'); box('farw', X0 - .22, X0 - .03, -.1, H + .3, Z0 - .2, .0, 'lfbu'); box('farw', X1 + .03, X1 + .22, -.1, H + .3, Z0 - .2, .0, 'rfbu'); box('farw', X0 - .2, X1 + .2, -.1, H + .3, Z0 - .25, Z0 - .03, 'bu'); box('farw', X0 - .2, OPN[0] - .08, H + .03, H + .3, Z0 - .2, -.25, 'u'); box('farw', OPN[0] - .08, X1 + .2, H + .03, H + .3, OPN[3] + .07, -.25, 'u'); box('farw', OPN[0] - .1, X1 + .2, H + 2.32, H + 2.5, Z0 - .2, OPN[3] + .1, 'u')
    for x in (-4.1, 4.1): box('farw', min(x, x * 1.8), max(x, x * 1.8), 0, 3.4, -.1, .1, 'fb')      # (the neighbours' shutters)
    for s in (-1, 1): box('farw', s * 3.0 - .2, s * 3.0 + .2, 0, 3.4, 1.8, 2.2, 'fblr')
    for x, z, y in PEND:
        S.lathe('irn', (x, y, z), 'y', [(.17, -.08), (.03, .04)], 16); S.lathe('irn', (x, y, z), 'y', [(.03, .039), (.168, -.081)], 16); S.lathe('pnd', (x, y - .06, z), 'y', [(0, -.036), (.026, -.024), (.035, 0), (.026, .024), (0, .036)], 10)
    al = (AL['x'], AL['h'], AL['z']); S.lathe('altr', (al[0], al[1] + 1.45, al[2] - AL['d'] / 2 + .08), 'y', [(0, -.035), (.030, -.016), (.030, .016), (0, .035)], 10); [S.lathe('altc', (al[0] + s * .38, al[1] + .20, al[2] + .08), 'y', [(0, -.02), (.008, 0), (0, .028)], 8) for s in (-1, 1)]
    if os.path.exists(D9 + '/occ-tray.npz'): stand_occ(D9 + '/occ-tray.npz')
    S.lm = o


FILL = ((.020, .017, .013), 1.8); FILLTO = 'day'; PAGES = 2; SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; TOP = 2.6; OUT, KEY = 'tray', 'ph_tray'; ENV = [(0.0, 1.5, -3.4)]; ENVX = .2; LG = ['day', 'pend', 'altar']; SHARE = dict(a=(('day',), ('pend',), ('altar',)), b=(('day',), ('pend',), ('altar',)))
C = dict(hall=((.2, 1.6, -1.1), (.28, 1.57, -2.1)), owner=((.55, 1.38, -4.95), (.55, 1.42, -5.95)), door=((.4, 1.6, -6.9), (.3, 1.52, -5.9)), shelf=((.6, 1.5, -2.5), (-.4, 1.42, -2.6)), cab=((-.8, 1.5, -4.4), (.2, 1.42, -4.42)), stairs=((.9, 1.55, -4.9), (1.45, 1.62, -5.75)), altr=((-.9, 1.5, -6.9), (-1.45, 1.38, -7.75)), cnt=((-.2, 1.35, -4.2), (.05, .95, -5.05)), wayo=((1.3, 1.6, 2.0), (.75, 1.72, 1.15)), up=((.2, 1.5, -2.0), (.3, 2.1, -2.8)))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util
    sys.modules.pop('set', None); sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
