"""yin.py · THE YIN SHOP ON THE OLD MALL'S TOP FLOOR, AS SUCH A UNIT REALLY IS (2 Jan 2027, Chad's R457 "Why zavier's room in ep 1 has surfaces that are totally black?" and its kind looked for everywhere, R391, R392, R344, R346, R454). Episode 3 chapter 4 is played in it: half of what one sees there was black or one flat brown, its walls, wainscot, ceiling, counter and shelves plain boxes and planes.
It is the same shop, 4.80 by 8.00 and 2.60 high (masters/up/e3c4/parts/world_yin.js, whose numbers these are), dark and lit red, one tube that flickers. Everything stands where his stood, in his own colours. What a real one has: thirty-centimetre vinyl tiles laid a quarter turn each, waxed for thirty years, worn along the way one walks; grooved boards under a rail, varnished nearly black; plaster rolled many times; the mall's hung ceiling,
mineral tiles in white steel tees, a little out of true; a counter of framed panels under its glass case; shelves on brackets; the shop front's timber sill and posts; trunking, sockets, the breaker box.
From photographs (looked at on the working machine, never committed): the amulet shops of Fu Lu Shou Complex (The Smart Local, Hype & Stuff) and the old units of the same years' strata malls, as for masters/up/e4c2/shop/shop.py.
Chad's shelves and amulets, the altar's cloth and all that stands on it, the lamps, the fan, the curtain, the beads, the glass, the papers and the box on the counter stay his own and stand in this light. Four lights, each followed by itself: the tube that flickers, the other tube, all that burns red and low (the bulb over the altar, its candles, the lamp on her chest), and the grey day of the mall through the front.
   python yin.py look|bake|out|env|surf|behind [camera ..]"""
import os, sys, math, random
D8 = os.path.dirname(os.path.abspath(__file__)); TRAY = D8 + '/tray.py'; __file__ = TRAY; TR9 = open(TRAY, encoding='utf-8').read(); exec(compile(TR9[:TR9.index('S = Set(M, dens=30, cut=5.0)')], 'tray.py', 'exec'), globals()); __file__ = D8 + '/yin.py'
X0, X1, Z0, Z1, H = -2.4, 2.4, -8.0, 0.0, 2.6; DX, DH, WN, SILL, FD = .55, 2.15, .95, .78, .2; CT = dict(x0=.95, x1=1.55, z0=-3.75, z1=-1.45); TUBES = ((0.0, -3.6), (0.0, -6.5)); AY = dict(x=.35, z=-7.62, w=1.5, d=.62, h=.78)


def vinyl(n=1024):
    """his own floor's four browns (makeYinFloor), as vinyl tiles are: each marbled along its own run and laid a quarter turn from the last, its edges met by a hair of dirt, waxed, the wax worn"""
    f, g = G + 'yinfloor.png', G + 'yinfloorn.png'
    if os.path.exists(f) and os.path.exists(g): return f, g
    k = 4; W = n * 2; T_ = W // k; rs = np.random.RandomState(41); tones = ((104, 50, 38), (92, 46, 34), (114, 60, 44), (84, 44, 34)); a = np.zeros((W, W, 3)); hh = np.ones((W, W)) * .8
    def cloud9(w, h, sx, sy): return np.asarray(Image.fromarray((rs.rand(sy, sx) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), float) / 255 - .5
    for j in range(k):
        for i in range(k):
            b = np.asarray(tones[(i * 3 + j * 5 + ((i + j) % 2) * 2) % 4], float) * (1 + .10 * (rs.rand() - .5)); m = cloud9(T_, T_, 6, 40) * .34 + cloud9(T_, T_, 14, 110) * .26 + cloud9(T_, T_, 60, 260) * .16; m = m if (i + j) % 2 else m.T; v = b[None, None] * (1 + m[..., None]) + np.clip(m - .22, 0, 1)[..., None] * np.asarray([120, 92, 74.]) * 1.2; a[j * T_:(j + 1) * T_, i * T_:(i + 1) * T_] = v; hh[j * T_:(j + 1) * T_, i * T_:(i + 1) * T_] += (rs.rand() - .5) * .05
    yy, xx = np.mgrid[0:W, 0:W]; e = np.minimum(np.minimum(xx % T_, T_ - 1 - xx % T_), np.minimum(yy % T_, T_ - 1 - yy % T_)).astype(float); j9 = np.clip((3.2 - e) / 2.2, 0, 1); a = a * (1 - .72 * j9[..., None]); hh -= .5 * np.clip((4.5 - e) / 4.5, 0, 1)
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).resize((n, n), Image.LANCZOS).save(f); z = np.asarray(Image.fromarray((np.clip(hh, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6)).resize((n, n), Image.LANCZOS), float) / 255; gx, gy = np.roll(z, -1, 1) - np.roll(z, 1, 1), np.roll(z, -1, 0) - np.roll(z, 1, 0); N = np.dstack([-gx * 1.6, gy * 1.6, np.ones_like(z)]); N /= np.linalg.norm(N, axis=2, keepdims=True); Image.fromarray(((N * .5 + .5) * 255).astype(np.uint8)).save(g); return f, g


def mineral(n=512):
    """a mineral-fibre ceiling tile, sixty centimetres: pale, pitted and fissured"""
    f = G + 'yinceil.png'
    if os.path.exists(f): return f
    r = random.Random(53); im = Image.new('RGB', (n * 2, n * 2), '#cfc8ba'); d = ImageDraw.Draw(im)
    for _ in range(5200): x, y, s = r.random() * n * 2, r.random() * n * 2, .8 + 2.2 * r.random() ** 2; c = int(150 + 40 * r.random()); d.ellipse((x - s, y - s, x + s, y + s), (c, c - 5, c - 14))
    for _ in range(420): x, y, a, l = r.random() * n * 2, r.random() * n * 2, r.random() * 3.14, 6 + 18 * r.random(); d.line((x, y, x + l * math.cos(a), y + l * math.sin(a)), (150, 144, 132), 2)
    im.filter(ImageFilter.GaussianBlur(.8)).resize((n, n), Image.LANCZOS).save(f); return f


VF, VFN = vinyl(); MC = mineral()
M.update(vin=dict(tex=VF, nor=VFN, tile=(1.2, 1.2), rough=.30, bump=.45, envk=.55, dirt=.12), pl9=scan('plastered_wall_04', '#b9a587', 2.2, .93, .7, dirt=.18), wb=tv('#3a2217', .34), wbh=th('#3a2217', .34), wd=tv('#5d3a26', .42), wdh=th('#5d3a26', .42), wk=tv('#341e14', .38), wkh=th('#341e14', .38), cl9=dict(tex=MC, tile=(.6, .6), rough=.95, dirt=.10), tee=flat('#c9c4b6', .45), gap9=flat('#1a120d', .9), dkb=flat('#0f0b09', .9),
         vel=flat('#4a0d14', .95), trk=flat('#b9ad98', .5), skt=flat('#d8d2c4', .35), brs=dict(col=tuple(lin('#a07a38').tolist()), rough=.34, metal=1.0), alu9=dict(col=(.42, .43, .44), rough=.38, metal=1.0), terr9=flat('#6f6b64', .5), mall9=flat('#8f887b', .9), shut9=flat('#5b5f63', .6),
         tubey=dict(col=(1, .93, .80), unlit=True, glow=2.0, lamp=34.0, lg='tube'), tubez=dict(col=(1, .93, .80), unlit=True, glow=2.0, lamp=34.0, lg='tube2'), deskl=dict(col=(1, .68, .40), unlit=True, glow=2.0, lamp=60.0, lg='red'), redy=dict(col=(1, .15, .06), unlit=True, glow=2.0, lamp=300.0, lg='red'), candy=dict(col=(1, .62, .28), unlit=True, glow=2.0, lamp=520.0, lg='red'), malll=dict(col=(.86, .93, 1.0), unlit=True, glow=1.0, lamp=1.0, lg='mall'))
S = Set(M, dens=34, cut=4.0); q, box = S.q, S.box
exec(compile(TR9[TR9.index('def wall(m, turn, at, w, rows, holes=()):'):TR9.index('def dado(turn, at, w):')], 'tray.py', 'exec'), globals())


def boards(turn, at, w, skip=()):
    """grooved boards nine centimetres wide under a rail, over a skirting, varnished many times"""
    n0 = len(S.C); n = max(1, round(w / .092)); p = w / n; g = .0035
    for i in range(n):
        a, b = i * p, (i + 1) * p; q('wb', (a + g, .09, .010), (b - g, .09, .010), (b - g, .928, .010), (a + g, .928, .010)); q('gap9', (a - g, .09, .0045), (a + g, .09, .0045), (a + g, .928, .0045), (a - g, .928, .0045)) if i else None
        if i: q('wb', (a - g, .09, .010), (a - g * .9, .09, .0045), (a - g * .9, .928, .0045), (a - g, .928, .010)); q('wb', (a + g * .9, .09, .0045), (a + g, .09, .010), (a + g, .928, .010), (a + g * .9, .928, .0045))
    box('wbh', 0, w, 0, .09, 0, .020, 'fu', b=.005); box('wdh', 0, w, .927, .973, 0, .030, 'fud', b=.007); box('wbh', 0, w, .912, .927, 0, .017, 'fd', b=.004); S.moved(n0, turn=(0, turn, 0), at=at)


def shell():
    o = lm(1.2); up('vin', X0, X1, Z0, Z1, 0); S.lm = 1.0; L9 = Z1 - Z0
    wall('pl9', 0, (X0, 0, Z0), X1 - X0, [(WN, H)]); wall('pl9', 90, (X0, 0, Z1), L9, [(WN, H)]); wall('pl9', -90, (X1, 0, Z0), L9, [(WN, H)])
    boards(0, (X0, 0, Z0), X1 - X0); boards(90, (X0, 0, Z1), L9); boards(-90, (X1, 0, Z0), L9)
    # the hung ceiling: tiles in their tees, a wall angle round it
    S.lm = .8; r = random.Random(5); nx, nz = 8, 14; zs = [Z0 + .1 + .6 * i for i in range(nz)]; zs = [Z0] + [z for z in zs if Z0 + .05 < z < Z1 - .05] + [Z1]
    for i in range(nx):
        for za, zb in zip(zs, zs[1:]):
            a, b = X0 + i * .6, X0 + (i + 1) * .6; dy = [.006 + .004 * r.random() for _ in range(4)]; q('cl9', (a, H + dy[0], za), (b, H + dy[1], za), (b, H + dy[2], zb), (a, H + dy[3], zb), uv=[(0, 0), (1, 0), (1, (zb - za) / .6), (0, (zb - za) / .6)])
    S.lm = .5
    for i in range(1, nx): x = X0 + i * .6; box('tee', x - .012, x + .012, H - .003, H + .008, Z0, Z1, 'dlr')
    for z in zs[1:-1]: box('tee', X0, X1, H - .0028, H + .008, z - .012, z + .012, 'dfb')
    for a, b, c, d, f in ((X0, X0 + .022, Z0, Z1, 'dr'), (X1 - .022, X1, Z0, Z1, 'dl'), (X0, X1, Z0, Z0 + .022, 'df')): box('tee', a, b, H - .004, H + .010, c, d, f)
    # what an electrician left: trunking up the corner to a breaker box, sockets along the rail
    S.lm = .8; box('trk', X1 - .018, X1, .975, H - .004, -5.12, -5.07, 'lfb', b=.003); box('skt', X1 - .062, X1, 1.50, 1.74, -5.24, -4.95, 'lfbud', b=.008); q('dkb', (X1 - .0625, 1.55, -5.20), (X1 - .0625, 1.55, -4.99), (X1 - .0625, 1.63, -4.99), (X1 - .0625, 1.63, -5.20))
    for x, z, f in ((X0, -6.6, 1), (X1, -4.9, -1)): box('skt', min(x, x + f * .030), max(x, x + f * .030), 1.02, 1.11, z - .075, z + .075, ('r' if f > 0 else 'l') + 'fbud', b=.004)
    S.lm = o


def front():
    """the shop's front from within and from the mall: a timber sill boarded under its cap, posts, the lintel, the plaster over it"""
    o = lm(1.0); za, zb = 0.0, FD
    wall('pl9', 180, (X1, 0, za), X1 - X0, [(DH, H)]); wall('pl9', 0, (X0, 0, zb), X1 - X0, [(DH, 3.2)])
    for a, b in ((X0, -DX - .06), (DX + .06, X1)):
        w = b - a
        for turn, at in ((180, (b, 0, za)), (0, (a, 0, zb))): n0 = len(S.C); framed(0, w, .07, SILL, 3, 0, 'wb', 'wbh', 'wk', st=.06, rt=.07, rb=.07); box('wbh', 0, w, 0, .07, 0, .018, 'fu', b=.004); S.moved(n0, turn=(0, turn, 0), at=at)
        box('wdh', a, b, SILL, SILL + .05, za - .03, zb + .03, 'fbud', b=.008)
    for s in (-1, 1): a, b = sorted((s * DX, s * (DX + .07))); box('wk', a, b, 0, DH, za - .02, zb + .02, 'fblr', b=.006)
    box('wkh', -DX - .07, DX + .07, DH - .008, DH + .072, za - .02, zb + .02, 'fbud', b=.006); S.lm = o


def counter():
    """her counter: framed panels on a plinth, its case's two boards"""
    o = lm(1.0); a = CT; x0, x1, z0, z1 = a['x0'], a['x1'], a['z0'], a['z1']
    for turn, at, w, n in ((-90, (x0, 0, z0), z1 - z0, 4), (90, (x1, 0, z1), z1 - z0, 4), (0, (x0, 0, z1), x1 - x0, 1), (180, (x1, 0, z0), x1 - x0, 1)):
        n0 = len(S.C); framed(0, w, .07, .74, n, -.014, 'wd', 'wdh', 'wk', st=.06, rt=.07, rb=.07); box('wkh', 0, w, 0, .07, -.014, .006, 'fu', b=.004); S.moved(n0, turn=(0, turn, 0), at=at)
    for y0, y1 in ((.740, .770), (.925, .950)): box('wkh', x0 - .02, x1 + .02, y0, y1, z0 - .02, z1 + .02, 'fblrud', b=.006)
    up('vel', x0 + .03, x1 - .03, z0 + .04, z1 - .04, .7795); S.lm = o


def shelves():
    """the boarded stand in the corner by the front, five boards between its sides; the long shelf on its brackets behind her; the low chest at the counter's end; the plain step under the altar's upper things"""
    o = lm(1.0); x0, x1, za, zb = 1.62, 2.385, -1.35, -.31
    for z0, z1 in ((za, za + .030), (zb - .030, zb)): box('wb', x0, x1, 0, 1.86, z0, z1, 'fbl', b=.004); box('wd', x0 - .012, x0 + .010, .06, 1.86, z0 - .006, z1 + .006, 'fbl', b=.004)
    q('wb', (x1 - .006, 0, za), (x1 - .006, 0, zb), (x1 - .006, 1.86, zb), (x1 - .006, 1.86, za))
    for y in (.05, .47, .89, 1.31, 1.73): box('wdh', x0 + .010, x1 - .006, y, y + .020, za + .030, zb - .030, 'ud'); box('wd', x0 - .004, x0 + .012, y - .004, y + .024, za + .030, zb - .030, 'lud', b=.004)
    box('wkh', x0 + .02, x0 + .03, 0, .05, za + .03, zb - .03, 'l'); box('wdh', x0 - .026, x1, 1.86, 1.90, za - .025, zb + .025, 'fblud', b=.006); box('wkh', x0 - .012, x1, 1.845, 1.86, za - .012, zb + .012, 'fbld', b=.003)
    sy = 1.48; box('wdh', X1 - .24, X1, sy - .0125, sy + .0125, -3.65, -1.55, 'fblud', b=.005)
    br = [(0, 0), (-.20, 0), (-.20, -.022), (-.10, -.045), (-.045, -.10), (-.022, -.17), (0, -.17)]
    for z in (-3.5, -2.6, -1.7): S.poly('wk', br, (X1 - .001, sy - .0125, z + .012), (1, 0, 0), (0, 1, 0), .024); S.poly('wk', [(-u, v) for u, v in br], (X1 - .001, sy - .0125, z - .012), (-1, 0, 0), (0, 1, 0))
    # (the chest behind the counter: two drawers over two doors)
    n0 = len(S.C); w, d, h = .78, .30, .86; framed(0, w, .06, .83, 2, d - .014, 'wd', 'wdh', 'wk', st=.05, rt=.045, rb=.05, mid=.64); box('wkh', 0, w, 0, .06, d - .03, d - .016, 'f'); [q('wd', *p) for p in (((0, 0, 0), (0, 0, d - .002), (0, .83, d - .002), (0, .83, 0)), ((w, 0, d - .002), (w, 0, 0), (w, .83, 0), (w, .83, d - .002)))]; box('wdh', -.012, w + .012, .83, h, 0, d + .014, 'flrud', b=.006); q('wd', (w, 0, 0), (0, 0, 0), (0, .83, 0), (w, .83, 0))
    for i in range(2):
        for y in (.72, .36): S.lathe('brs', (.025 + (i + .5) * (w - .05) / 2 + (0 if y > .5 else (.13 if i == 0 else -.13)), y, d), 'z', [(0, .022), (.010, .018), (.012, .008), (.006, .003), (.014, 0)], 12)
    S.moved(n0, at=(1.61, 0, -4.18)); S.lm = o


S.evened = .12


def build(): S.page = 0; shell(); S.page = 1; front(); counter(); shelves(); S.page = 0


def outside():
    """for the light only: the mall before the front, its grey day from the roof light over the void, what stands round the shop, and his lamps"""
    S.page = 9; o = lm(.1); up('terr9', -14, 6, FD, 5, 0); down('mall9', -14, 6, FD, 5, 3.2); q('mall9', (-14, 0, FD + .001), (X0, 0, FD + .001), (X0, 3.2, FD + .001), (-14, 3.2, FD + .001)); q('shut9', (X1, 0, FD + .001), (6, 0, FD + .001), (6, 3.2, FD + .001), (X1, 3.2, FD + .001)); q('malll', (6, 1.1, 5.2), (-14, 1.1, 5.2), (-14, 3.1, 5.2), (6, 3.1, 5.2))
    box('mall9', X0 - .2, X1 + .2, H + .02, H + .2, Z0 - .2, Z1 + .02, 'u'); box('mall9', X0 - .2, X0 - .02, -.1, H + .1, Z0 - .2, 0, 'l'); box('mall9', X1 + .02, X1 + .2, -.1, H + .1, Z0 - .2, 0, 'r'); box('mall9', X0 - .2, X1 + .2, -.1, H + .1, Z0 - .2, Z0 - .02, 'b')
    for (x, z), t9 in zip(TUBES, ('tubey', 'tubez')):
        box('tee', x - .13, x + .13, H - .078, H - .004, z - .65, z + .65, 'fblr')
        for s in (-1, 1): S.cyl(t9, (x + s * .055, H - .100, z - .60), (x + s * .055, H - .100, z + .60), .013, 8)
    S.lathe('redy', (AY['x'] - .1, 1.98, Z0 + .10), 'y', [(0, -.035), (.030, -.016), (.030, .016), (0, .035)], 10); [S.lathe('candy', (AY['x'] + s * .58, AY['h'] + .19, AY['z'] + .14), 'y', [(0, -.02), (.008, 0), (0, .028)], 8) for s in (-1, 1)]
    S.cyl('deskl', (2.10, 1.135, -4.02), (2.10, 1.150, -4.02), .055, 10)      # (the small lamp on her chest, under its red shade)
    if os.path.exists(D8 + '/occ-yin.npz'): stand_occ(D8 + '/occ-yin.npz')
    S.lm = o


FILL = ((.030, .025, .021), 1.6); FILLTO = 'tube'; PAGES = 2; SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; TOP = 1.6; OUT, KEY = 'yin', 'ph_yin'; ENV = [(0.0, 1.4, -3.9)]; ENVX = .3; LG = ['tube', 'tube2', 'red', 'mall']; NLG = 'mall'; NTOP = [.6, .6]; SHARE = dict(a=(('tube',), ('tube2',), ('red',)), b=(('tube',), ('tube2',), ('red',)))
C = dict(inn=((.25, 1.62, -.95), (.22, 1.55, -1.95)), leftw=((.25, 1.62, -.95), (-.75, 1.55, -1.0)), outw=((.25, 1.62, -.95), (.28, 1.55, .05)), right=((.25, 1.62, -.95), (1.25, 1.55, -.9)), her=((.35, 1.6, -2.6), (1.35, 1.48, -2.7)), altar=((.3, 1.6, -5.4), (.33, 1.45, -6.4)), back=((-.6, 1.6, -6.6), (-.2, 1.5, -5.6)), fromm=((.1, 1.6, 1.6), (.06, 1.52, .6)))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util
    sys.modules.pop('set', None); sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
