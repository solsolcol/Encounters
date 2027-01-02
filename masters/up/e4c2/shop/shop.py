"""shop.py · HIS OWN AMULET SHOP AND THE MALL ROUND IT, AS SUCH A SHOP REALLY IS (1 Jan 2027, Chad's R391: "I still dont see a big enough visual upgrade you promised"; R392: "Many chapters still look bad"; R363). All of episode 4 chapter 2 plays in it and chapter 1 opens in it.
From photographs of the amulet and Buddhist shops of Fu Lu Shou Complex (Siam Arts, Wan Fu Buddhist Gallery and their neighbours; The Smart Local, Hype & Stuff): white joinery with lit shelves behind sliding glass, a glass counter of red compartment trays, polished tiles, a luminous corridor between stone piers, each unit under its lightbox.
Every wall, cabinet, shelf, counter, tier, frame, cloth, stool, pier, sign and shutter stands where his stood (his own numbers below), in his own colours, with his own printed things drawn by the chapter itself (prints.mjs); his amulets, his laptop, book and phone, the till, the bag, the fridge and everybody in it stay his.
FOUR LAMPS, each followed by itself, so that his day, his fog, his nights and his shutter turn them as they always did: `led` (the cases and the track), `ceil` (the ceiling), `mall` (the corridor by day, its shops open), `nite` (the corridor after closing).
   python shop.py look|see|bake|out|env [shot ..]      FIRST=1: as chapter 1 has it (the glass counter down to half its height, no fridge in its back)
Pictures of the five open units: made for this place (GPT Image, ElevenLabs flow WiKNlriGLEezZoa3bAIs; the words asked for: PLAN.md)"""
import sys, os, json, math, random; D_ = os.path.dirname(os.path.abspath(__file__)); exec(compile(open('/home/user/Encounters/masters/up/e2c1/tekong/set.py', encoding='utf-8').read(), 'run.py', 'exec'), globals())
FIRST = bool(os.environ.get('FIRST')); P0 = G + 'ownshop/'; R2 = G + 'rooms2/'; TX = G + 'tx/'; T2 = '/home/user/tx/'; DK = '/home/user/Encounters/masters/up/ch1/deck/src/'; L_ = lambda h: tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))
X0, X1, Z0, Z1, H = -2.4, 2.4, -3.2, 3.0, 3.0; CX0, CX1, CZ0, CZ1, CH = -12.0, 12.0, 3.0, 8.2, 3.6; UW = 4.8      # the unit, the corridor, a unit's width: his own
C_ = dict(x0=-1.5, x1=1.5, z=-1.55, h=1.0, d=.6); FLOOR_ = .52 if FIRST else .88; ROWS, COLS = 5, 28; BU = dict(x0=.8, x1=2.36, d=.34, H=2.06, base=.9, ys=(1.30, 1.68)); TIERS = [(1.2, .16, .48, .95), (.9, .2, .32, 1.11), (.56, .2, .2, 1.31)]; AW, AH, AD = 1.2, .95, .5
def drawn():
    """sheets drawn once: his printed things on one, the signs on another, the five rooms on a third; the floors, the stone, the velvet from his own canvases"""
    from PIL import Image, ImageFilter; g = np.random.default_rng(31); cel = {}; I = lambda n: Image.open(P0 + n + '.png').convert('RGB')
    W = Image.new('RGB', (2048, 2048), (60, 10, 14))
    def put(n, x, y, w, h, im=None): W.paste((im or I(n)).resize((w, h), Image.LANCZOS), (x, y)); cel[n] = ((x + .5) / 2048, 1 - (y + h - .5) / 2048, (x + w - .5) / 2048, 1 - (y + .5) / 2048)
    put('altar', 0, 0, 770, 1002); put('yant0', 776, 0, 320, 433); put('yant1', 1102, 0, 320, 433); put('clock', 1428, 0, 256, 256); put('mat', 1428, 262, 610, 305); [put('cert%d' % k, 776 + (k % 3) * 212, 440 + (k // 3) * 284, 208, 277) for k in range(6)]
    [put('cloth%d' % k, (k % 8) * 256 + 1, 1010 + (k // 8) * 404, 253, 399) for k in range(8)]; put('cloth8', 1428, 574, 253, 399); put('cloth9', 1686, 574, 253, 399); put('fascia', 0, 1420, 2048, 112); put('banner', 0, 1540, 1700, 200); im = I('exit'); put('exit', 1740, 1540, 300, 112, im); W = np.asarray(W, float) / 255; W = np.where(W <= .04045, W / 12.92, ((W + .055) / 1.055) ** 2.4); [W.__setitem__((slice(y, y + h), slice(x, x + w)), W[y:y + h, x:x + w] * [1, .44, .38]) for x, y, w, h in ((0, 0, 770, 1002), (0, 1420, 2048, 112), (0, 1540, 1700, 200), (1428, 262, 610, 305))]; W = Image.fromarray((np.clip(np.where(W <= .0031308, W * 12.92, 1.055 * W ** (1 / 2.4) - .055), 0, 1) * 255 + .5).astype(np.uint8)); W.save(G + 'osprint.png')      # (2 Jan 2027, R360: the red cloths are his own deep red here, in the sheet; a red laid over the whole sheet had turned the clock's face and the certificates pink)
    S2 = Image.new('RGB', (2048, 512), (20, 20, 20))
    for k in range(9): x, y = (k % 3) * 680, (k // 3) * 130; S2.paste(I('sign%d' % k).resize((672, 126), Image.LANCZOS), (x, y)); cel['sign%d' % k] = ((x + 2) / 2048, 1 - (y + 124) / 512, (x + 670) / 2048, 1 - (y + 5) / 512)
    S2.paste(I('exit').resize((300, 112), Image.LANCZOS), (0, 394)); cel['exitl'] = (1 / 2048, 1 - 505 / 512, 299 / 2048, 1 - 395 / 512); S2.save(G + 'ossign.png')
    R = Image.new('RGB', (2048, 1366)); k = 0
    for n, x, y, w, h in (('clock', 0, 0, 1024, 683), ('prov', 1024, 0, 1024, 683), ('gold', 0, 683, 1024, 683), ('tailor', 1024, 683, 1024, 341), ('prayer', 1024, 1025, 1024, 341)): R.paste(Image.open(R2 + n + '.png').convert('RGB').resize((w, h), Image.LANCZOS), (x, y)); cel['r_' + n] = ((x + 2) / 2048, 1 - (y + h - 2) / 1366, (x + w - 2) / 2048, 1 - (y + 2) / 1366)
    R.save(G + 'osrooms.png'); n = 1024; yy, xx = np.mgrid[0:n, 0:n]
    def cloud(s): return np.asarray(Image.fromarray((g.random((s, s)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255
    def veins(seed, n_, lean, wide, soft=.9):
        """a stone's veins: lines that wander one way, thin and thicken, now and then part in two; the sheet meets itself at its edges"""
        from PIL import ImageDraw; r = random.Random(seed); im = Image.new('L', (n, n), 0); d = ImageDraw.Draw(im)
        def walk(x, y, a, w, l, k):
            da = 0
            for i in range(l):
                da = da * .86 + r.gauss(0, .055); a += da * .35; a += (lean - a) * .04; x2, y2 = x + math.cos(a) * 9, y + math.sin(a) * 9; w = max(.5, min(wide, w + r.gauss(0, .16))); v = int(max(0, min(255, k * (.55 + .45 * math.sin(i * .09 + seed)) * 255)))
                for ox in (-n, 0, n):
                    for oy in (-n, 0, n): d.line((x + ox, y + oy, x2 + ox, y2 + oy), fill=v, width=max(1, int(round(w))))
                x, y = x2 % n, y2 % n
                if x != x2 or y != y2: pass
                if r.random() < .018 and k > .25: walk(x, y, a + r.choice((-1, 1)) * r.uniform(.3, .7), w * .6, l // 3, k * .6)
        for _ in range(n_): walk(r.random() * n, r.random() * n, lean + r.gauss(0, .2), r.uniform(.6, wide), r.randint(40, 130), r.uniform(.25, 1))
        a = np.asarray(im.filter(ImageFilter.GaussianBlur(soft)), float) / 255; b = np.asarray(im.filter(ImageFilter.GaussianBlur(9)), float) / 255; return a, b
    def tiled(a, c, gap, col): e = np.minimum(np.minimum(xx % c, c - 1 - xx % c), np.minimum(yy % c, c - 1 - yy % c)); m = np.clip((gap - e) / 1.2, 0, 1)[..., None]; return a * (1 - m) + A(col, float) * m
    a = np.ones((n, n, 3)) * A((201, 200, 196), float) / 255; v = cloud(5) * .45 + cloud(14) * .33 + cloud(41) * .22; va, vb = veins(5, 9, .62, 1.6, 1.1)
    for i in range(2):
        for j in range(2): a[i * 512:(i + 1) * 512, j * 512:(j + 1) * 512] *= 1 + .022 * (g.random() - .5)
    a *= (1 + .045 * (v - .5) - .055 * va - .10 * vb)[..., None]; a = tiled(a, 512, 1.5, (.56, .555, .54)); Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(G + 'ostile.png')      # polished tiles of 60 cm, his own grey
    t = np.asarray(Image.open(P0 + 'terrazzo.png').convert('RGB').resize((n, n), Image.LANCZOS), float) / 255; t = t * (1 + .03 * (cloud(6) - .5))[..., None]
    for i in range(2):
        for j in range(2): t[i * 512:(i + 1) * 512, j * 512:(j + 1) * 512] = np.rot90(t[i * 512:(i + 1) * 512, j * 512:(j + 1) * 512], (i * 2 + j) % 4) * (1 + .03 * (g.random() - .5))
    Image.fromarray((np.clip(tiled(t, 512, 1.6, (.42, .41, .39)), 0, 1) * 255 + .5).astype(np.uint8)).save(G + 'osterr.png')      # his terrazzo in tiles of 60 cm
    b = np.ones((n, n, 3)) * A((200, 196, 188), float) / 255; w = cloud(4) * .5 + cloud(11) * .3 + cloud(37) * .2; va, vb = veins(12, 15, 1.05, 2.6, .9); b *= (1 + .09 * (w - .5))[..., None]; b = b * (1 - .20 * va[..., None] - .26 * vb[..., None] * A((.8, 1.0, 1.25))) + A((.60, .50, .37)) * .08 * vb[..., None]; Image.fromarray((np.clip(b, 0, 1) * 255 + .5).astype(np.uint8)).save(G + 'osmarb.png')
    c = np.ones((n, n, 3)) * A((.105, .098, .092)); s = np.asarray(Image.fromarray((g.random((n // 2, n // 2)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255; c += (np.clip((s - .74) / .2, 0, 1) * .22 - np.clip((.25 - s) / .2, 0, 1) * .05 + .03 * (cloud(60) - .5))[..., None] * A((1, .93, .86)); Image.fromarray((np.clip(c, 0, 1) * 255 + .5).astype(np.uint8)).save(G + 'osgran.png')
    f = np.ones((512, 512, 3)) * A((65, 15, 20), float) / 255; gr = np.asarray(Image.fromarray((g.random((512, 512)) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)), float) / 255 - .5; cl = np.asarray(Image.fromarray((g.random((9, 9)) * 255).astype(np.uint8)).resize((512, 512), Image.BICUBIC), float) / 255 - .5; f *= (1 + .55 * gr + .22 * cl)[..., None]; Image.fromarray((np.clip(f, 0, 1) * 255 + .5).astype(np.uint8)).save(G + 'osvelv.png'); json.dump(cel, open(G + 'osprint.json', 'w')); return cel
CEL = json.load(open(G + 'osprint.json')) if os.path.exists(G + 'osprint.json') and not os.environ.get('DRAW') else drawn()
pt = lambda col, rough=.7, t=5, **k: dict(tex=G + 'clean.png', tile=(t, t), col=col, rough=rough, **k); pc = lambda n, rough=.8, **k: dict(tex=G + n + '.png', rough=rough, **k)
M = dict(tile=pc('ostile', .12, tile=(1.2, 1.2), dirt=.08), terr=pc('osterr', .16, tile=(1.2, 1.2), dirt=.3), marb=pc('osmarb', .22, tile=(1.1, 1.1), dirt=.2), gran=pc('osgran', .14, tile=(.9, .9), dirt=.2), velv=pc('osvelv', .95, tile=(.5, .5), dirt=0),
  wall=dict(tex=G + 'clean.png', nor=TX + 'painted_plaster_wall_nor_gl_1k.jpg', tile=(1.6, 1.6), bump=.22, col=L_('ebe5da'), rough=.85, dirt=.03), ceil=pt(L_('f2f0ea'), .9, dirt=.03, grey=.5), white=pt(L_('f4f4f0'), .42, 3, dirt=.03), gloss=dict(col=L_('f4f4f0'), rough=.28, dirt=0), oak=dict(tex=TX + 'oak_veneer_01_diff_1k.jpg', nor=TX + 'oak_veneer_01_nor_gl_1k.jpg', tile=(.9, .9), col=(1.55, 1.50, 1.42), rough=.48, bump=.5, dirt=0, turn=True),
  alu=dict(col=L_('5c6268'), rough=.34, metal=.8, dirt=0, f0=.22, lod=2.4, envk=1.0), chrome=dict(col=(.11, .112, .118), rough=.15, metal=1, dirt=0, f0=.62, lod=1.1, envk=1.15, powk=120), gold=dict(col=L_('c8993a'), rough=.3, metal=.9, dirt=0, f0=.34, lod=2.2, envk=1.1), red=dict(col=L_('8e1418'), rough=.30, dirt=0), redd=dict(col=L_('5a0c10'), rough=.42, dirt=0), stand=dict(col=L_('7a1016'), rough=.45, dirt=0), vinyl=dict(col=L_('8e1418'), rough=.40, dirt=0), black=dict(col=(.016, .016, .018), rough=.42, dirt=0), wood=pc('oswood', .40, tile=(.5, .5), dirt=0) if 0 else dict(col=L_('2a1e14'), rough=.42, dirt=0), grille=dict(col=(.20, .205, .21), rough=.7, dirt=0), joint=dict(col=(.33, .32, .30), rough=.8, dirt=0),
  spaint=pt(L_('5d656d'), .48, 3, dirt=.2), shut=dict(tex=T2 + 'painted_metal_shutter_diff.jpg', nor=T2 + 'painted_metal_shutter_nor_gl.jpg', tile=(1.6, 1.6), col=(1.0, 1.02, 1.04), rough=.5, bump=1, dirt=.3), door=pt(L_('8f8a80'), .5, 3, dirt=.2), yellow=dict(col=L_('f2c218'), rough=.45),
  rmceil=dict(col=(.80, .80, .78), unlit=True, glow=.8, lamp=.5, lg='mall', dirt=0), prt=pc('osprint', .55, dirt=0, uv='cell'), cloth=pc('osprint', .92, dirt=0, uv='cell', two=1), sign=pc('ossign', unlit=True, glow=1.0, lamp=1.1, lg='sign', dirt=0), signx=pc('ossign', unlit=True, glow=1.0, lamp=.9, lg='both', dirt=0), rooms=pc('osrooms', unlit=True, glow=.95, lamp=1.5, lg='mall', dirt=0),
  led=dict(col=(1, .965, .90), unlit=True, glow=1.0, lamp=15.0, lg='led'), ledc=dict(col=(1, .975, .94), unlit=True, glow=1.0, lamp=12.0, lg='led'), spot=dict(col=(1, .94, .84), unlit=True, glow=1.0, lamp=130.0, lg='led'), aspot=dict(col=(1, .90, .74), unlit=True, glow=1.0, lamp=1150.0, lg='led'), cled=dict(col=(1, .975, .93), unlit=True, glow=1.0, lamp=11.0, lg='ceil'), dl=dict(col=(1, .965, .90), unlit=True, glow=1.0, lamp=62.0, lg='ceil'), sky=dict(col=L_('dfe6ec'), unlit=True, glow=1.0, lamp=8.0, lg='mall'), mdl=dict(col=(1, .965, .90), unlit=True, glow=1.0, lamp=34.0, lg='mall'), mdn=dict(col=(1, .965, .92), unlit=True, glow=1.0, lamp=60.0, lg='both'),
  tip=dict(col=(1, .42, .12), unlit=True, glow=1.0, lamp=6.0, lg='led'), pane=dict(col=(.86, .93, .93), rough=.03, kind='pane', alpha=.05, env=.5), edge=dict(col=(.20, .42, .36), rough=.12, dirt=0), water=dict(col=(.75, .82, .84), rough=.05, kind='pane', alpha=.28, env=.7), jasm=dict(col=L_('f2eee0'), rough=.7, dirt=0), mari=dict(col=L_('ee8c16'), rough=.75, dirt=0), rose=dict(col=L_('a81626'), rough=.6, dirt=0), mumy=dict(col=L_('f0bc2a'), rough=.75, dirt=0, two=1), mumw=dict(col=L_('f2eee4'), rough=.75, dirt=0, two=1), leaf=dict(col=L_('3a6a2a'), rough=.6, dirt=0, two=1), ash=dict(col=L_('9a9082'), rough=.95, dirt=0), rubber=dict(col=(.03, .03, .032), rough=.85), nshut=dict(tex=T2 + 'painted_metal_shutter_diff.jpg', nor=T2 + 'painted_metal_shutter_nor_gl.jpg', tile=(1.6, 1.6), col=(1.0, 1.02, 1.04), rough=.5, bump=1, dirt=.3))
S = Set(M, dens=80, cut=3.2); q, box = S.q, S.box; rnd = random.Random(4921)
def lm(k): o, S.lm = S.lm, k; return o
def cell(m, n, a, b, c, d): u0, v0, u1, v1 = CEL[n]; q(m, a, b, c, d, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def F(m, x0, x1, y0, y1, z): q(m, (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z))
def flat(m, x0, x1, z0, z1, y): q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0))
def strip(x0, x1, y, z, m='led', d=.006):
    """a lit strip under its aluminium channel, seen as a bright line from before it"""
    box('alu', x0, x1, y + .0065, y + .010, z - .009, z + .009, 'fblr'); box(m, x0 + .004, x1 - .004, y, y + .0065, z - d - .002, z + d + .002, 'fbdlr' + ('u' if m == 'ledc' else ''))
def stripz(x, y, z0, z1, m='led', d=.006):
    box('alu', x - d - .003, x + d + .003, y + .0065, y + .010, z0, z1, 'fblr'); box(m, x - d - .002, x + d + .002, y, y + .0065, z0 + .004, z1 - .004, 'fbdlr')
def downlight(x, y, z, m, r=.075, n=22): S.lathe('white', (x, y, z), 'y', [(r, -.004), (r + .004, -.012), (r + .020, -.010), (r + .024, 0)], n); S.lathe(m, (x, y - .0035, z), 'y', [(0, 0), (r, 0)], n)
def frame(x, y, z, w, h, side, n, m='wood', rule='gold', t=.022, deep=.022):
    """a framed print on a side wall (side +1: on the right wall, looking to -x) or on the back wall (side 0): moulding with its cut edges, a gold rule, the print, glass"""
    c = len(S.C); w2, h2 = w / 2, h / 2
    for a, b, c0, d in ((-w2, w2, h2 - t, h2), (-w2, w2, -h2, -h2 + t), (-w2, -w2 + t, -h2 + t, h2 - t), (w2 - t, w2, -h2 + t, h2 - t)): box(m, a, b, c0, d, 0, deep, 'fudlr', b=.004)
    i = t; [box(rule, a, b, c0, d, 0, deep * .62, 'fudlr') for a, b, c0, d in ((-w2 + i, w2 - i, h2 - i - .006, h2 - i), (-w2 + i, w2 - i, -h2 + i, -h2 + i + .006), (-w2 + i, -w2 + i + .006, -h2 + i, h2 - i), (w2 - i - .006, w2 - i, -h2 + i, h2 - i))]; j = t + .006; cell('prt', n, (-w2 + j, -h2 + j, .006), (w2 - j, -h2 + j, .006), (w2 - j, h2 - j, .006), (-w2 + j, h2 - j, .006)); F('pane', -w2 + j, w2 - j, -h2 + j, h2 - j, .010)
    S.moved(c, turn=(0, {0: 0, 1: -90, -1: 90}[side], 0), at=(x, y, z))
def hung(n, w, h, x, y, z, turn, k, back=True):
    """a cloth on its rod, in the soft folds a printed cotton hangs in: printed on its face, the print showing through behind"""
    c = len(S.C); u0, v0, u1, v1 = CEL[n]; I, J = 10, 9; r = random.Random(k); ph = r.uniform(0, 6); am = r.uniform(.004, .007)
    def at(i, j): u, v = i / I, j / J; f = (1 - v) ** .8; return ((u - .5) * w * (1 - .012 * f), (v - 1) * h, am * f * math.sin(u * 12.5 + ph) + .003 * f * math.sin(u * 27 + ph * 2) + .012 * f * (1 - v) * math.sin(ph))
    G_ = A([[at(i, j) for i in range(I + 1)] for j in range(J + 1)]); dU = np.gradient(G_, axis=1); dV = np.gradient(G_, axis=0); N = np.cross(dU, dV); N /= np.linalg.norm(N, axis=2, keepdims=True); P = G_.reshape(-1, 3); N = N.reshape(-1, 3); ix = lambda i, j: j * (I + 1) + i; Fc = [(ix(i, j), ix(i + 1, j), ix(i + 1, j + 1), ix(i, j + 1)) for j in range(J) for i in range(I)]
    UV = [(u0 + (u1 - u0) * i / I, v0 + (v1 - v0) * j / J) for j in range(J + 1) for i in range(I + 1)]; S.chart('prt', P, Fc, [(i / I * w, j / J * h) for j in range(J + 1) for i in range(I + 1)], N, UV)
    if back: S.chart('prt', P - N * .0015, [f[::-1] for f in Fc], [(i / I * w, j / J * h) for j in range(J + 1) for i in range(I + 1)], -N, UV)
    S.cyl('gold', (-w / 2 - .022, .004, 0), (w / 2 + .022, .004, 0), .006, 10); [S.lathe('gold', (s * (w / 2 + .022), .004, 0), 'x', [(0, -.011), (.008, -.008), (.011, 0), (.008, .008), (0, .011)], 10) for s in (-1, 1)]; S.tube('gold', [(-w * .32, .008, 0), (0, .060, 0), (w * .32, .008, 0)], .0011, 5); S.moved(c, turn=(0, turn, 0), at=(x, y, z))
def shell():
    S.page = 0; o = lm(1.15); flat('tile', X0, X1, Z0, 2.99, 0); S.lm = .8; q('ceil', (X0, H, Z0), (X1, H, Z0), (X1, H, 2.99), (X0, H, 2.99)); S.lm = .9; F('wall', X0, X1, 0, H, Z0); q('wall', (X0, 0, 2.99), (X0, 0, Z0), (X0, H, Z0), (X0, H, 2.99)); q('wall', (X1, 0, Z0), (X1, 0, 2.99), (X1, H, 2.99), (X1, H, Z0)); S.lm = 1
    for s in (-1, 1):      # skirting, where a wall is bare
        for a, b in ((Z0 + .34, -.72), (2.12, 2.64)): x = s * 2.4; box('white', min(x, x - s * .012), max(x, x - s * .012), 0, .085, a, b, ('r' if s < 0 else 'l') + 'u', b=.003)
        a = s * 2.4; box('white', *sorted((a, a - s * .038)), H - .038, H, Z0, 2.98, 'd' + ('r' if s < 0 else 'l'), b=.010); stripz(s * 2.28, H - .020, Z0 + .1, 2.9, 'cled', .012); box('alu', s * 2.28 - .020, s * 2.28 + .020, H - .010, H, Z0 + .09, 2.91, 'lrfbd')
    box('white', X0, X1, H - .038, H, Z0, Z0 + .038, 'fd', b=.010); box('wall', X0, X1, 2.80, H, 2.94, 2.99, 'bd')
    for x, z in ((-1.1, -1.6), (1.1, -1.6), (-1.1, 1.0), (1.1, 1.0)): downlight(x, H, z, 'dl')
    # the air-conditioner in the ceiling: its panel, its four mouths with their flaps, the grille
    zc = .35; box('white', -.42, .42, H - .040, H, zc - .42, zc + .42, 'dfblr', b=.014); y = H - .0405; q('grille', (-.235, y, zc - .235), (.235, y, zc - .235), (.235, y, zc + .235), (-.235, y, zc + .235)); [box('white', -.235, .235, y - .005, y, zc - .232 + i * .0315, zc - .232 + i * .0315 + .019, 'dfb', b=.002) for i in range(15)]; [box('white', -.245, .245, y - .006, y, zc + e - .008, zc + e + .008, 'dfb') for e in (-.238, .238)]; [box('white', e - .008, e + .008, y - .006, y, zc - .245, zc + .245, 'dlr') for e in (-.238, .238)]
    for k in range(4): c = len(S.C); q('black', (-.30, y, .298), (.30, y, .298), (.30, y, .362), (-.30, y, .362)); box('white', -.292, .292, -.005, .0, -.024, .024, 'dfblru', b=.002); S.moved(len(S.C) - 18 if 0 else c + 1, turn=(-24, 0, 0), at=(0, y + .001, .328)); S.moved(c, turn=(0, 90 * k, 0), at=(0, 0, zc))
    # the track of lamps over the counter
    zt = C_['z'] + .1; box('black', -1.3, 1.3, H - .030, H, zt - .018, zt + .018, 'dfblr', b=.003)
    for i in range(5):
        x = -1.1 + i * .55; box('black', x - .034, x + .034, H - .052, H - .030, zt - .015, zt + .015, 'dfblr', b=.003); S.cyl('black', (x, H - .052, zt), (x, H - .082, zt), .006, 8); c = len(S.C); S.lathe('black', (0, -.055, 0), 'y', [(.026, 0), (.0355, 0), (.036, .004), (.033, .085), (.022, .098), (0, .099)], 18); S.lathe('spot', (0, -.049, 0), 'y', [(0, 0), (.026, 0)], 16); S.moved(c, turn=(-20, 0, 0), at=(x, H - .118, zt - .004))
    for x in (-.52, .52):      # two small lamps of its own on the altar
        S.lathe('black', (x, H - .020, -2.18), 'y', [(.040, 0), (.044, .004), (.044, .020)], 18); S.cyl('black', (x, H - .020, -2.18), (x, H - .060, -2.18), .006, 8); c = len(S.C); S.lathe('black', (0, -.045, 0), 'y', [(.019, 0), (.0265, 0), (.027, .004), (.026, .064), (.016, .074), (0, .075)], 18); S.lathe('aspot', (0, -.040, 0), 'y', [(0, 0), (.019, 0)], 14); S.moved(c, turn=(38, 0, 0)); S.moved(c, turn=(0, 14 if x < 0 else -14, 0), at=(x, H - .088, -2.18))
    for x, z in ((1.6, -.2), (-1.5, 2.2)): S.cyl('chrome', (x, H - .045, z), (x, H, z), .009, 8); S.lathe('chrome', (x, H - .050, z), 'y', [(0, 0), (.017, 0), (.017, .003), (0, .004)], 12); S.lathe('white', (x, H - .004, z), 'y', [(.028, 0), (.034, .004)], 14)
    S.lathe('white', (1.5, H, 2.1), 'y', [(0, -.050), (.036, -.048), (.050, -.030), (.054, 0)], 18); S.lathe('white', (-2.06, H, 2.62), 'y', [(.050, -.032), (.056, -.028), (.058, 0)], 18); S.lathe('black', (-2.06, H - .032, 2.62), 'y', [(0, -.046), (.024, -.041), (.042, -.022), (.050, 0)], 18)
    # a double socket by the altar, one by the door, the conduit down to the switch
    for s, z, y in ((1, -2.72, .30), (-1, 2.34, .30)): x = s * 2.4; c = len(S.C); box('white', -.073, .073, -.043, .043, 0, .009, 'fudlr', b=.003); [box('black', u - .0035, u + .0035, v - .005, v + .005, .009, .0094, 'f') for t in (-.034, .034) for u, v in ((t, .014), (t - .011, -.010), (t + .011, -.010))]; [box('white', t - .006, t + .006, .026, .036, .009, .013, 'fudlr', b=.001) for t in (-.034, .034)]; S.moved(c, turn=(0, -90 * s, 0), at=(x, y, z))
    box('white', X0, X0 + .012, 1.345, H - .038, 2.568, 2.592, 'rfb', b=.002); S.lm = o
def cabinet(s):
    """a wall case: a white carcass on its plinth, velvet at its back, four oak shelves each with a lit strip, two sliding panes in their channels"""
    o = lm(1.25); X = s * 2.17; D = .44; z0, z1 = -.70, 2.10; ZC = (z0 + z1) / 2; L = z1 - z0; FX = s * (2.17 - D / 2); inn = 'l' if s > 0 else 'r'; bk = X + s * (D / 2 - .012); lo, hi = sorted((X - D / 2, X + D / 2)); top = lambda y: y + .015
    box('black', *sorted((FX + s * .05, X + s * D / 2)), 0, .095, z0 + .01, z1 - .01, inn + 'fb'); box('alu', *sorted((FX + s * .046, FX + s * .050)), .004, .09, z0 + .01, z1 - .01, inn)
    for z, f in ((z0, 'b'), (z1, 'f')): a, b = (z, z + .018) if f == 'b' else (z - .018, z); box('gloss', lo, hi, .10, 2.11, a, b, 'fb' + inn, b=.002)
    box('gloss', lo, hi, .095, .120, z0 + .018, z1 - .018, 'ud' + inn, b=.002); box('gloss', lo, hi, 2.090, 2.112, z0, z1, 'udfb' + inn, b=.002); S.lm = .8; (q('velv', (bk, .12, z1 - .018), (bk, .12, z0 + .018), (bk, 2.09, z0 + .018), (bk, 2.09, z1 - .018)) if s < 0 else q('velv', (bk, .12, z0 + .018), (bk, .12, z1 - .018), (bk, 2.09, z1 - .018), (bk, 2.09, z0 + .018))); S.lm = 1.25
    for z in (ZC - .6, ZC + .6): box('alu', *sorted((bk, bk - s * .008)), .12, 2.09, z - .007, z + .007, inn + 'fb')      # the standards its shelves hang on
    for y in (.42, .86, 1.30, 1.74): box('oak', lo + .012 if s < 0 else lo + .030, hi - .030 if s < 0 else hi - .012, y - .015, y + .015, z0 + .020, z1 - .020, 'udfb' + inn, b=.0025); stripz(FX + s * .034, y - .026, z0 + .05, z1 - .05)
    stripz(FX + s * .034, 2.078, z0 + .05, z1 - .05)
    for y in (.108, 2.082): box('alu', FX - .012, FX + .012, y - .012, y + .012, z0, z1, 'udlrfb', b=.002)
    for z in (z0 + .012, z1 - .012): box('alu', FX - .012, FX + .012, .12, 2.07, z - .011, z + .011, 'lrfb', b=.002)
    for a, b, e in ((z0 + .02, ZC + .022, .004), (ZC - .022, z1 - .02, -.004)):      # the panes, one before the other, their ground edges, a round pull in each
        x = FX + e; (q('pane', (x, .12, b), (x, .12, a), (x, 2.07, a), (x, 2.07, b)) if s < 0 else q('pane', (x, .12, a), (x, .12, b), (x, 2.07, b), (x, 2.07, a))); z = b if e > 0 else a; box('edge', x - .003, x + .003, .12, 2.07, z - .0015, z + .0015, 'lrfb'); zz = a + .10 if e > 0 else b - .10; S.lathe('chrome', (x - s * .001, 1.05, zz), 'x', [(.020, -.004), (.024, -.002), (.024, .002), (.020, .004)], 16)
    S.cyl('chrome', (FX - s * .014, 1.05, ZC + .008), (FX + s * .004, 1.05, ZC + .008), .009, 12); S.lm = 1.9; x = X - s * .04
    for dz, r in ((-1.2, .045), (-.9, .05), (-.6, .045), (-.3, .05), (0, .09), (.3, .05), (.6, .045), (.9, .05), (1.2, .045)): S.lathe('stand', (x, top(1.74), ZC + dz), 'y', [(r + .005, 0), (r + .005, .006), (r, .012), (r, .026), (r - .003, .030), (0, .030)], 20)
    lean, bh = .35, .37; y0 = top(1.30); xf = X - s * .12; c = len(S.C); box('velv', -(L - .16) / 2, (L - .16) / 2, 0, bh, -.012, 0, 'fulr', b=.002); S.moved(c, turn=(-math.degrees(lean), -90 * s, 0) if 0 else (-math.degrees(lean), 0, 0)); S.moved(c, turn=(0, -90 * s, 0), at=(xf, y0, ZC))      # the board the cased ones lean on
    y = top(.86); x = X - s * .06
    for pz in (.4, 1.95): box('velv', x - .11, x + .11, y, y + .012, z0 + pz - .21, z0 + pz + .21, 'uflrb', b=.002)
    for dz in (.78, .95, 1.12, 1.29, 1.46, 1.63): S.lathe('stand', (x, y, z0 + dz), 'y', [(.032, 0), (.032, .005), (.029, .010), (.029, .017), (.027, .020), (0, .020)], 16)
    box('velv', x - .03, x + .03, y, y + .030, z0 + 2.38, z0 + 2.62, 'uflrb', b=.003); y = top(.42); r = random.Random(4921 if s < 0 else 4923)      # the temples' own boxes, lacquered, banded
    for k in range(7):
        w, h, d = .10 + r.random() * .06, .04 + r.random() * .03, .07 + r.random() * .05; z = z0 + .25 + k * .36 + r.random() * .08; c = len(S.C); m, n = ('gold', 'red') if k % 3 == 2 else ('red', 'gold'); box(m, -w / 2, w / 2, 0, h * .62, -d / 2, d / 2, 'fblr', b=.002); box(m, -w / 2 - .002, w / 2 + .002, h * .62, h, -d / 2 - .002, d / 2 + .002, 'fblru', b=.003); box(n, -w / 2 - .0026, w / 2 + .0026, h * .62, h * .62 + .004, -d / 2 - .0026, d / 2 + .0026, 'fblr')
        if k % 2 == 0: h2 = .03 + r.random() * .02; c2 = len(S.C); box(n, -.045, .045, h, h + h2 * .6, -d * .44, d * .44, 'fblr', b=.002); box(n, -.047, .047, h + h2 * .6, h + h2, -d * .46, d * .46, 'fblru', b=.003); S.moved(c2, turn=(0, r.uniform(-14, 14), 0))
        S.moved(c, turn=(0, r.uniform(-12, 12), 0), at=(X - s * (.03 + r.random() * .05), y, z))
    S.lm = o
def backwall():
    o = lm(1.2); zf = Z0 + BU['d']
    for s in (-1, 1):
        W2 = BU['x1'] - BU['x0']; cx = s * (BU['x0'] + BU['x1']) / 2; a, b = cx - W2 / 2, cx + W2 / 2; box('black', a + .01, b - .01, 0, .085, Z0, zf - .045, 'f'); box('gloss', a, b, .085, BU['base'] - .024, Z0, zf - .020, 'lr'); box('gloss', a - .004, b + .004, BU['base'] - .024, BU['base'], Z0, zf + .004, 'fulrd', b=.003)
        for k in (-1, 1): u, v = (a + .002, cx - .0015) if k < 0 else (cx + .0015, b - .002); box('gloss', u, v, .088, BU['base'] - .028, zf - .020, zf - .002, 'fudlr', b=.002); h = cx + k * .05; box('gold', h - .005, h + .005, .44, .56, zf + .016, zf + .026, 'fblrud', b=.002); [S.cyl('gold', (h, y, zf - .002), (h, y, zf + .017), .004, 8, caps=False) for y in (.455, .545)]
        S.lm = .9; F('velv', a + .02, b - .02, BU['base'], BU['H'] - .035, Z0 + .012); S.lm = 1.2
        for x in (a, b - .022): box('gloss', x, x + .022, BU['base'], BU['H'] - .035, Z0, zf, 'flr', b=.002)
        box('gloss', a - .01, b + .01, BU['H'] - .035, BU['H'], Z0, zf + .010, 'fudlr', b=.003)
        for y in BU['ys']: box('oak', a + .022, b - .022, y - .025, y, Z0 + .012, zf - .006, 'fud', b=.0025); strip(a + .06, b - .06, y - .035, zf - .030)
        strip(a + .06, b - .06, BU['H'] - .045, zf - .030); S.lm = 1.9; lean, bh, BW = .35, .26, W2 - .12; c = len(S.C); box('velv', -BW / 2, BW / 2, 0, bh, -.012, 0, 'fulr', b=.002); S.moved(c, turn=(-math.degrees(lean), 0, 0), at=(cx, BU['base'], zf - .10))
        zs = Z0 + BU['d'] / 2 + .02
        for y, R in ((BU['ys'][0], (.05, .045, .05, .065, .05, .045, .05)), (BU['ys'][1], (.045, .05, .065, .05, .045))):
            st = (W2 - .1) / len(R); [S.lathe('stand', (cx - (W2 - .1) / 2 + (k + .5) * st, y, zs), 'y', [(r + .005, 0), (r + .005, .006), (r, .012), (r, .026), (r - .003, .030), (0, .030)], 18) for k, r in enumerate(R)]
        S.lm = 1.5; frame(cx, 2.42, Z0 + .002, .46, .60, 0, 'yant%d' % (0 if s < 0 else 1), t=.026, deep=.026); S.lm = 1.2
    # the altar's wall: his red panel, a lacquered board with a gilt moulding round it
    S.lm = 1.25; y0, y1 = 1.92 - .975, 1.92 + .975; box('red', -.75, .75, y0, y1, Z0, Z0 + .018, 'lrud'); cell('prt', 'altar', (-.75, y0, Z0 + .018), (.75, y0, Z0 + .018), (.75, y1, Z0 + .018), (-.75, y1, Z0 + .018)); [box('gold', a, b, c, d, Z0, Z0 + .030, 'fudlr', b=.006) for a, b, c, d in ((-.772, -.750, y0, y1 + .022), (.750, .772, y0, y1 + .022), (-.75, .75, y1, y1 + .022))]
    # the altar: lacquer and gilt, two panelled doors, three tiers each with its row of lotus petals
    ZF = Z0 + AD; box('redd', -AW / 2 + .02, AW / 2 - .02, 0, .08, Z0, ZF - .012, 'f'); box('red', -AW / 2, AW / 2, .08, AH - .025, Z0, ZF - .018, 'flr', b=.003); box('gold', -AW / 2 - .010, AW / 2 + .010, AH - .025, AH - .0015, Z0, ZF + .010, 'flru', b=.004); box('gold', -AW / 2 - .002, AW / 2 + .002, .078, .090, Z0, ZF - .010, 'flru', b=.002)
    for s in (-1, 1):
        a, b = sorted((s * .004, s * (AW / 2 - .012))); c, d = .10, AH - .04; box('red', a, b, c, d, ZF - .018, ZF, 'fudlr', b=.002); i = .050; box('redd', a + i, b - i, c + i, d - i, ZF - .006, ZF + .0008, 'f'); [box('gold', *e, ZF, ZF + .004, 'fudlr', b=.0012) for e in ((a + i, b - i, c + i, c + i + .006), (a + i, b - i, d - i - .006, d - i), (a + i, a + i + .006, c + i, d - i), (b - i - .006, b - i, c + i, d - i))]
        mx, my = (a + b) / 2, (c + d) / 2; petals('gold', mx, my, ZF + .003, .105, 12); petals('gold', mx, my, ZF + .0045, .055, 8); S.lathe('gold', (mx, my, ZF + .004), 'z', [(.018, 0), (.017, .006), (0, .008)], 14); h = s * .030; S.lathe('gold', (h, AH / 2 + .05, ZF), 'z', [(.016, 0), (.015, .003), (.007, .005), (.006, .012), (0, .014)], 14); S.bend('gold', [(h + .017 * math.sin(t), AH / 2 + .032 - .017 * math.cos(t), ZF + .012) for t in np.linspace(0, 2 * math.pi, 11)[:-1]], .0022, 6, closed=True)
    for w, h, d, y in TIERS:
        box('red', -w / 2, w / 2, y, y + h - .018, Z0 + .018, Z0 + d, 'flr', b=.003); box('gold', -w / 2 - .005, w / 2 + .005, y + h - .018, y + h, Z0 + .018, Z0 + d + .006, 'flru', b=.003); n = int(w / .030); [petal('gold', -w / 2 + (i + .5) * w / n, y + .012, Z0 + d + .001, w / n * .98, .046) for i in range(n)]; m_ = int(w / .060); [(lambda c: S.moved(c, turn=(0, 0, 180), at=(-w / 2 + (i + .5) * w / m_, y + h - .022, Z0 + d + .001)))((len(S.C), petal('gold', 0, 0, 0, w / m_ * .36, .030))[0]) for i in range(m_)]; box('gold', -w / 2, w / 2, y + .004, y + .012, Z0 + d, Z0 + d + .005, 'fud', b=.001)
    offerings(); S.lm = o
def petal(m, x, y, z, w, h):
    """one raised lotus petal on an upright face, its point up"""
    P = [(0, 0), (.34, .03), (.49, .24), (.47, .44), (.30, .68), (0, 1.0), (-.30, .68), (-.47, .44), (-.49, .24), (-.34, .03)]; V = [(x + u * w, y + v * h, z + .0012) for u, v in P]; c = (x, y + .40 * h, z + .0052); N = [unit((u * 1.1, (v - .42) * .6, .8)) for u, v in P]; S.chart(m, [c] + V, [(0, i + 1, (i + 1) % 10 + 1) for i in range(10)], [(.5 * w, .42 * h)] + [((u + .5) * w, v * h) for u, v in P], [(0, 0, 1)] + N)
def petals(m, x, y, z, r, n):
    """a round of them: the flower in the middle of a door"""
    for k in range(n): c = len(S.C); petal(m, 0, r * .18, 0, r * 2 * math.sin(math.pi / n) * 1.1, r * .82); S.moved(c, turn=(0, 0, 360 / n * k), at=(x, y, z))
def offerings():
    S.lm = 2.2; T0, T1, T2 = TIERS; top = lambda T: T[3] + T[1]; tz = Z0 + (T0[2] + T1[2]) / 2; cz = Z0 + (T1[2] + T2[2]) / 2
    for x in (-.37, .37): y = top(T1); S.lathe('gold', (x, y, cz), 'y', [(.032, 0), (.032, .004), (.012, .010), (.009, .018), (.016, .026), (.021, .030), (.020, .034), (0, .034)], 18); S.lathe('wax' if 'wax' in M else 'red', (x, y + .034, cz), 'y', [(.0165, 0), (.0165, .160), (.0145, .168), (.006, .166), (0, .166)], 16); S.cyl('black', (x, y + .200, cz), (x + .001, y + .209, cz), .0011, 4); S.lathe('tip', (x, y + .206, cz), 'y', [(.002, 0), (.0068, .009), (.0058, .020), (.002, .034), (.0003, .041)], 9)
    y = top(T0); S.lathe('gold', (0, y, tz), 'y', [(.030, 0), (.034, .006), (.026, .012), (.044, .024), (.058, .046), (.060, .062), (.066, .070), (.062, .073), (.056, .068)], 24); S.lathe('ash', (0, y + .066, tz), 'y', [(.057, 0), (0, .003)], 20); [S.cyl('rose', (dx, y + .060, tz + dz), (dx * 1.5, y + .262, tz + dz * 1.4), .0014, 5, caps=False) or S.cyl('ash', (dx * 1.5, y + .262, tz + dz * 1.4), (dx * 1.52, y + .272, tz + dz * 1.4), .0013, 5) for dx, dz in ((-.018, .004), (0, -.005), (.018, .003))]
    for x in (-.26, -.20, -.14): S.lathe('pane', (x, y, tz), 'y', [(.016, 0), (.019, .060)], 16); S.lathe('water', (x, y, tz), 'y', [(.0150, .004), (.0172, .046), (0, .0462)], 16); S.lathe('edge', (x, y + .0595, tz), 'y', [(.019, 0), (.0175, .001)], 16)
    S.lathe('gold', (.22, y, tz), 'y', [(.030, 0), (.034, .005), (.016, .010), (.014, .020), (.050, .030), (.072, .038), (.074, .042), (.068, .041), (.040, .034), (0, .033)], 24)
    try: S.model('osora', DK + 'oranges.glb', at=(.22, y + .030, tz), turn=(0, 30, 0), w=.118, tris=1400, lm=.9, px=256)
    except Exception as e: print('no oranges', e)
    r = random.Random(4900)
    for cx in (-.48, .48):
        S.lathe('gold', (cx, y, tz), 'y', [(.030, 0), (.033, .005), (.016, .018), (.018, .030), (.036, .060), (.040, .080), (.030, .105), (.020, .118), (.026, .132), (.022, .131), (.016, .118)], 20)
        for k in range(9): a = r.random() * 6.28; d = .015 + r.random() * .050; px, py, pz = cx + math.cos(a) * d, y + .175 + r.random() * .075, tz + math.sin(a) * d * .7; S.cyl('leaf', (cx + math.cos(a) * .008, y + .120, tz + math.sin(a) * .006), (px, py - .004, pz), .0016, 4, caps=False); mum('mumy' if k % 3 else 'mumw', px, py, pz, .024 + r.random() * .007, (math.cos(a) * d * 9, 1.0, math.sin(a) * d * 9 + .55), r)
        for k in range(6): a = k * 1.05 + r.random(); L = .060 + r.random() * .03; b = A([cx + math.cos(a) * .012, y + .125, tz + math.sin(a) * .010]); e = b + A([math.cos(a) * L * .75, L * .75, math.sin(a) * L * .6]); w = unit(np.cross(e - b, (0, 1, 0))) * .010; m = (b + e) / 2 + A([0, .008, 0]); ln = unit(np.cross(e - b, w)); right('leaf', [b, m + w, e, m - w], [(0, 1, 2, 3)], [(.01, 0), (.02, .03), (.01, .06), (0, .03)], ln if ln[1] > 0 else -ln)
    for s in (-1, 1):      # two garlands along the middle tier: jasmine, a rose at the one end, marigolds at the other
        n = 34; xa, xb = s * .06, s * (T1[0] / 2 - .03); ya = T1[3] + T1[1] - .010; zf = Z0 + T1[2] + .016
        for i in range(n): u = i / (n - 1); p = (xa + (xb - xa) * u, ya - math.sin(u * math.pi) * .072, zf + math.sin(u * math.pi) * .010); S.lathe('jasm', p, (A([0, 1., 0]), A([0, 0, 1.]), A([1., 0, 0])), [(.0025, -.0085), (.0085, -.003), (.0085, .003), (.0025, .0085)], 7)
        for u, m in ((0, 'rose'), (1, 'mari')):
            x = xa + (xb - xa) * u; mum(m + '2' if m + '2' in M else m, x, ya - .016, zf + .006, .019, (0, -.1, 1), r, rings=3)
            for j in range(3): S.lathe('mari' if j % 2 == 0 else 'jasm', (x + (j - 1) * .010, ya - .062 - (j % 2) * .008, zf + .004), 'y', [(0, -.040), (.005, -.034), (.006, -.022), (.003, -.016), (.0035, 0), (.002, .030)], 7)
def right(m, P, Fc, L, N):
    """a chart whose faces look the way its light is taken"""
    P = [A(p, float) for p in P]; f = Fc[0]; g = np.cross(P[f[1]] - P[f[0]], P[f[2]] - P[f[1]]); n = A(N, float) if np.ndim(N) == 1 else A(N[f[0]], float); S.chart(m, P, Fc if g @ n > 0 else [tuple(q_)[::-1] for q_ in Fc], L, N)
def mum(m, x, y, z, r, up, rr, rings=4):
    """a chrysanthemum: rings of petals folding in to its heart"""
    u = unit(up); e = unit(np.cross(u, (0, 0, 1) if abs(u[2]) < .9 else (1, 0, 0))); g = np.cross(u, e); c = A([x, y, z])
    for k in range(rings):
        n = (13, 11, 8, 5)[k]; ti = (.10, .42, .80, 1.18)[k]; L = r * (1.0, .92, .76, .55)[k]; w = r * .30
        for i in range(n): a = 2 * math.pi * (i + k * .37) / n + rr.uniform(-.1, .1); d = (e * math.cos(a) + g * math.sin(a)); t = -e * math.sin(a) + g * math.cos(a); o = d * math.cos(ti) + u * math.sin(ti); nn = unit(u * math.cos(ti) - d * math.sin(ti)); b = c + u * r * .05 * k; right(m, [b + t * w * .30, b + o * L * .62 + t * w * .55, b + o * L, b + o * L * .62 - t * w * .55, b - t * w * .30], [(4, 0, 1, 3), (3, 1, 2)], [(.3 * w, 0), (0, .62 * L), (.5 * w, L), (w, .62 * L), (.7 * w, 0)], unit(nn + u * .5))
def counter():
    """his counter: white cupboards, a lit glass case of red compartments, his fascia"""
    o = lm(1.35); W = C_['x1'] - C_['x0']; FZ, BZ = C_['z'] + C_['d'] / 2, C_['z'] - C_['d'] / 2; top = C_['h'] + .046; CUP = FLOOR_ - .02; x0, x1 = C_['x0'], C_['x1']; fr = (.78, 1.32, .47)
    box('black', x0 + .03, x1 - .03, 0, .075, FZ - .050, FZ - .050, 'f') if 0 else F('black', x0 + .03, x1 - .03, 0, .078, FZ - .050); box('alu', x0 + .03, x1 - .03, .004, .072, FZ - .050, FZ - .047, 'fu'); [q('black', (x, 0, z1_), (x, 0, z0_), (x, .078, z0_), (x, .078, z1_)) if s < 0 else q('black', (x, 0, z0_), (x, 0, z1_), (x, .078, z1_), (x, .078, z0_)) for s, x, z0_, z1_ in ((-1, x0 + .03, BZ + .03, FZ - .05), (1, x1 - .03, BZ + .03, FZ - .05))]
    n = 4; zr = FZ - .012; [(lambda a, b: ([box('gloss', *e, zr - .006, FZ, 'fudlr', b=.002) for e in ((a, b, CUP - .050, CUP - .002), (a, b, .078, .118), (a, a + .034, .118, CUP - .050), (b - .034, b, .118, CUP - .050))], fluted(a + .034, b - .034, .118, CUP - .050, zr)))(x0 + W / n * i + (.0015 if i else 0), x0 + W / n * (i + 1) - (.0015 if i < n - 1 else 0)) for i in range(n)]; 0 and [box('gloss', x0 + W / n * i + (.0015 if i else 0), x0 + W / n * (i + 1) - (.0015 if i < n - 1 else 0), .078, CUP - .002, FZ - .018, FZ, 'fdlr', b=.002) for i in range(n)]; F('black', x0 + .01, x1 - .01, .08, CUP - .004, FZ - .016)      # four panels, a shadow in each joint
    for s, x in ((-1, x0), (1, x1)): box('gloss', x if s < 0 else x - .018, x + .018 if s < 0 else x, .078, CUP - .002, BZ, FZ - .019, 'lrd' if 0 else ('l' if s < 0 else 'r') + 'd', b=.002)
    FD = .45
    if FIRST: box('gloss', x0, x1, .078, CUP - .002, BZ, BZ + .018, 'bd', b=.002)
    else:      # the back, round the little fridge set into it
        a, b, h = fr; box('gloss', x0, a, .078, CUP - .002, BZ, BZ + .018, 'b', b=.002); box('gloss', b, x1, .078, CUP - .002, BZ, BZ + .018, 'b', b=.002); box('gloss', a, b, h, CUP - .002, BZ, BZ + .018, 'bd', b=.002); q('gloss', (a, 0, BZ), (a, 0, BZ + FD), (a, h, BZ + FD), (a, h, BZ)); q('gloss', (b, 0, BZ + FD), (b, 0, BZ), (b, h, BZ), (b, h, BZ + FD)); q('gloss', (b, 0, BZ + FD), (a, 0, BZ + FD), (a, h, BZ + FD), (b, h, BZ + FD)) if 0 else F('black', a, b, 0, h, BZ + FD) if 0 else q('black', (b, 0, BZ + FD), (a, 0, BZ + FD), (a, h, BZ + FD), (b, h, BZ + FD)); q('gloss', (a, h, BZ), (b, h, BZ), (b, h, BZ + FD), (a, h, BZ + FD))
    for x in ((-.72, -.02) if not FIRST else (-.75, 0, .75)): box('joint', x - .001, x + .001, .09, CUP - .01, BZ - .0006, BZ, 'b')
    FW = W - .1; box('red', -FW / 2, FW / 2, .22, .38, FZ, FZ + .010, 'udlr', b=0); cell('prt', 'fascia', (-FW / 2, .22, FZ + .010), (FW / 2, .22, FZ + .010), (FW / 2, .38, FZ + .010), (-FW / 2, .38, FZ + .010)); S.lm = 1.5
    box('alu', x0, x1, CUP - .002, CUP + .018, BZ, FZ, 'fblrd', b=.003); flat('velv', x0 + .012, x1 - .012, BZ + .012, FZ - .012, FLOOR_); dz, dx = (C_['d'] - .06) / ROWS, (W - .06) / COLS; S.lm = 2.0
    for i in range(ROWS + 1): box('stand', x0 + .03, x1 - .03, FLOOR_, FLOOR_ + .026, BZ + .03 + i * dz - .003, BZ + .03 + i * dz + .003, 'fbu', b=.0008)
    for j in range(COLS + 1): box('stand', x0 + .03 + j * dx - .003, x0 + .03 + j * dx + .003, FLOOR_, FLOOR_ + .0258, BZ + .03, FZ - .03, 'lru', b=.0008)
    S.lm = 1.5; yb = CUP + .018; yt = top - .012
    for x in (x0 + .009, x1 - .009):
        for z in (FZ - .009, BZ + .009): box('alu', x - .009, x + .009, yb, yt, z - .009, z + .009, 'fblr', b=.002)
    for z in (FZ - .010, BZ + .010): box('alu', x0, x1, yt, top - .0012, z - .011, z + .011, 'fbud', b=.0025)
    for x in (x0 + .010, x1 - .010): box('alu', x - .011, x + .011, yt, top - .0012, BZ + .021, FZ - .021, 'lrud', b=.0025)
    F('pane', x0 + .018, x1 - .018, yb, yt, FZ - .006); q('pane', (x1 - .018, yb, BZ + .004), (x0 + .018, yb, BZ + .004), (x0 + .018, yt, BZ + .004), (x1 - .018, yt, BZ + .004)); q('pane', (x0 + .006, yb, BZ + .018), (x0 + .006, yb, FZ - .018), (x0 + .006, yt, FZ - .018), (x0 + .006, yt, BZ + .018)); q('pane', (x1 - .006, yb, FZ - .018), (x1 - .006, yb, BZ + .018), (x1 - .006, yt, BZ + .018), (x1 - .006, yt, FZ - .018)); box('edge', -.0015, .0015, yb, yt, FZ - .012, FZ - .004, 'flr'); flat('pane', x0 + .021, x1 - .021, BZ + .021, FZ - .021, top - .002)
    [box('edge', *e, top - .0095, top - .002, *f_, g) for e, f_, g in (((x0 + .021, x1 - .021), (FZ - .0215, FZ - .021), 'f'), ((x0 + .021, x1 - .021), (BZ + .021, BZ + .0215), 'b'))]; strip(x0 + .05, x1 - .05, yt - .010, FZ - .030, 'ledc'); strip(x0 + .05, x1 - .05, yt - .010, BZ + .030, 'ledc'); S.cyl('chrome', (.03, yb + .05, BZ - .004), (.03, yb + .05, BZ + .008), .008, 12); S.lm = o
def fluted(x0, x1, y0, y1, z, w=.0375, d=.0105, seg=6):
    """white reeded panel: half-round reeds side by side, each its own soft shade"""
    n = max(1, round((x1 - x0) / w)); w = (x1 - x0) / n
    for i in range(n):
        xc = x0 + (i + .5) * w; T = [math.pi * k / seg for k in range(seg + 1)]; P, N, L = [], [], []; l = 0; last = None
        for t in T:
            a = (xc - math.cos(t) * w / 2, math.sin(t) * d); nn = unit((-math.cos(t) * d, 0, math.sin(t) * w / 2)); l += math.hypot(a[0] - last[0], a[1] - last[1]) if last else 0; last = a
            for y in (y0, y1): P.append((a[0], y, z + a[1])); N.append(nn); L.append((l, y - y0))
        S.chart('gloss', P, [(2 * k, 2 * k + 2, 2 * k + 3, 2 * k + 1) for k in range(seg)], L, N)
def prints():
    o = lm(1.5)
    for s in (-1, 1): [frame(s * (2.4 - .002), 1.72, z, .30, .40, s, 'cert%d' % (k + (0 if s < 0 else 3)), t=.018, deep=.020) for k, z in enumerate((-1.15, -1.65, -2.15))]
    S.lm = 1.2; [hung('cloth%d' % i, .42, .66, x, H - .030, Z0 + .62, math.degrees(.08 if i % 2 else -.08), 40 + i) for i, x in enumerate((-2.05, -1.05, 1.05, 2.05))]; k = 0
    for s in (-1, 1):
        for z in (-.25, .7, 1.65): hung('cloth%d' % (4 + k), .40, .62, s * (2.4 - .020), 2.815, z, -90 * s, 60 + k, back=False); k += 1
    S.lm = 1.4; x, y, z = X0 + .002, 2.45, Z0 + .62; S.lathe('black', (x, y, z), 'x', [(.168, 0), (.170, .018), (.164, .032), (.150, .034), (.148, .020)], 36); c = len(S.C); u0, v0, u1, v1 = CEL['clock']; T = [2 * math.pi * k / 30 for k in range(30)]; uu, vv = (u0 + u1) / 2, (v0 + v1) / 2; S.chart('prt', [(0, 0, 0)] + [(.150 * math.cos(t), .150 * math.sin(t), 0) for t in T], [(0, k + 1, (k + 1) % 30 + 1) for k in range(30)], [(.15, .15)] + [(.15 + .15 * math.cos(t), .15 + .15 * math.sin(t)) for t in T], (0, 0, 1), [(uu, vv)] + [(uu + (u1 - u0) * .497 * math.cos(t), vv + (v1 - v0) * .497 * math.sin(t)) for t in T]); S.moved(c, turn=(0, 90, 0), at=(x + .016, y, z)); S.lathe('pane', (x + .028, y, z), 'x', [(.149, 0), (0, .004)], 30)
    S.lm = 1.3; x, z = -.35, 2.55; box('rubber', x - .565, x + .565, 0, .006, z - .290, z + .290, 'fblru', b=.004); cell('prt', 'mat', (x - .55, .0085, z + .275), (x + .55, .0085, z + .275), (x + .55, .0085, z - .275), (x - .55, .0085, z - .275)); box('prt', x - .55, x + .55, .006, .0085, z - .275, z + .275, 'fblr') if 0 else None; S.lm = o
def stool(x, z, m, h=.71, n=26):
    """a pedestal stool: a padded round with its welt, a chromed collar, a pole with its foot-ring on three spokes, a spun base"""
    o = lm(1.3); S.lathe(m, (x, h - .068, z), 'y', [(.150, 0), (.166, .003), (.174, .012), (.177, .030), (.174, .046), (.160, .060), (.120, .067), (0, .068)], n); S.lathe('black' if m != 'black' else 'rubber', (x, h - .040, z), 'y', [(.1765, 0), (.1795, .002), (.1795, .005), (.1765, .007)], n); S.lathe('chrome', (x, h - .082, z), 'y', [(.060, 0), (.140, .006), (.150, .014)], n); S.lathe('chrome', (x, .03, z), 'y', [(.030, 0), (.030, .30), (.024, .31), (.024, .44), (.020, .45), (.020, h - .115)], 16)
    S.bend('chrome', [(x + .155 * math.cos(t), .265, z + .155 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 15)[:-1]], .0095, 9, closed=True, k=3); [S.cyl('chrome', (x + .024 * math.cos(t), .275, z + .024 * math.sin(t)), (x + .150 * math.cos(t), .265, z + .150 * math.sin(t)), .0065, 8, caps=False) for t in (.4, .4 + 2.094, .4 + 4.189)]; S.lathe('chrome', (x, 0, z), 'y', [(.205, 0), (.212, .003), (.210, .012), (.190, .018), (.110, .030), (.045, .046), (.032, .060)], n + 6); S.lm = o
def standing(name, w, h, zf, far, boxes):
    """what stands out on a pictured room's floor, given a body: each box wears the picture from where it was taken, so that it turns as it is passed and does not lie smeared on the floor behind it"""
    u0, v0, u1, v1 = CEL['r_' + name]
    def uv(p): k = far / (far + (zf - p[2])); x, y = p[0] * k, 1.55 + (p[1] - 1.55) * k; return (u0 + (u1 - u0) * min(1, max(0, x / w + .5)), v0 + (v1 - v0) * min(1, max(0, y / h)))
    def face(a, b, c, d, nu, nv):
        a, b, c, d = (A(t, float) for t in (a, b, c, d)); P = [(a * (1 - i / nu) + b * i / nu) * (1 - j / nv) + (d * (1 - i / nu) + c * i / nu) * j / nv for j in range(nv + 1) for i in range(nu + 1)]; S.chart('rooms', P, [(j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i) for j in range(nv) for i in range(nu)], [(0, 0)] * len(P), unit(np.cross(b - a, d - a)), [uv(q_) for q_ in P])
    for x0, x1, y1, d0, d1 in boxes: z1, z0 = zf - d0, zf - d1; face((x0, 0, z1), (x1, 0, z1), (x1, y1, z1), (x0, y1, z1), 1, 1); face((x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0), 1, 5); face((x0, 0, z0), (x0, 0, z1), (x0, y1, z1), (x0, y1, z0), 5, 1); face((x1, 0, z1), (x1, 0, z0), (x1, y1, z0), (x1, y1, z1), 5, 1)
def nextdoor(name, w, h, zf, D, back, side, floor):
    """a neighbour's room seen only at a slant: its far wall, the wall the lens really looks at, its floor and its ceiling each straight on. back, side, floor: a piece of its picture (x0, y0, x1, y1 from the top left, 0 to 1)"""
    u0, v0, u1, v1 = CEL['r_' + name]; C4 = lambda r: [(u0 + (u1 - u0) * a, v1 + (v0 - v1) * b) for a, b in ((r[0], r[3]), (r[2], r[3]), (r[2], r[1]), (r[0], r[1]))]; x = w / 2; zb = zf - D
    q('rooms', (-x, 0, zb), (x, 0, zb), (x, h, zb), (-x, h, zb), uv=C4(back)); n = 2
    for s in (-1, 1):
        for i in range(n): a, b = zb + D / n * i, zb + D / n * (i + 1); q('rooms', *(((-x, 0, b), (-x, 0, a), (-x, h, a), (-x, h, b)) if s < 0 else ((x, 0, a), (x, 0, b), (x, h, b), (x, h, a))), uv=C4(side))
    for i in range(3):
        for j in range(3): a, b = -x + w / 3 * i, zb + D / 3 * j; q('rooms', (a, 0, b + D / 3), (a + w / 3, 0, b + D / 3), (a + w / 3, 0, b), (a, 0, b), uv=C4(floor))
    q('rmceil', (-x, h, zb), (x, h, zb), (x, h, zf), (-x, h, zf)); [q('sky', (sx - .55, h - .01, zb + 1.1 + k * 2.2), (sx + .55, h - .01, zb + 1.1 + k * 2.2), (sx + .55, h - .01, zb + 1.5 + k * 2.2), (sx - .55, h - .01, zb + 1.5 + k * 2.2)) for sx in (-1.1, 1.1) for k in range(2)]
NEXT = dict(tailor=dict(back=(.305, .16, .62, .74), side=(.325, .205, .575, .625), floor=(.50, .84, .74, .985)), prayer=dict(back=(.30, .17, .68, .74), side=(.325, .205, .575, .53), floor=(.36, .80, .66, .985)))
BODY = dict(clock=[(-2.08, .55, 1.27, 1.55, 2.25), (1.60, 2.10, 1.0, .33, 1.9)], gold=[(-1.63, 1.13, 1.12, 1.62, 2.25), (-2.10, -1.42, 1.08, .95, 3.3), (1.62, 2.10, 1.08, 1.0, 3.3)], prov=[(1.18, 2.0, 1.12, .30, 1.05), (-2.05, -1.35, .62, .18, .62)])
def front(cx, z, face, sign, room=None, bk=.5, far=5.5):
    """a unit of the mall, built looking to +z at z 0, then stood on its side of the corridor: the stone pier at its right, the wall over it, its lightbox, the shutter's housing and rails, and its room, or its shutter down"""
    c = len(S.C); w = 4.34; o = lm(.9); a, b = -UW / 2 + .15, UW / 2 - .15; F('wall', -UW / 2 + .2, UW / 2 - .2, 3.14, CH, 0); box('spaint', a, b, 2.80, 3.14, -.25, .05 if 0 else 0, 'fd', b=.008); [F('joint', x - .002, x + .002, 2.81, 3.13, .0012) for x in (-1.4, 0, 1.4)]
    if sign is not None: box('alu', -1.34, 1.34, 3.10, 3.58, 0, .085, 'fudlr', b=.006) if 0 else [box('alu', *e, 0, .085, 'fudlr', b=.004) for e in ((-1.34, 1.34, 3.105, 3.125), (-1.34, 1.34, 3.592 - .010, 3.592 + .002), (-1.34, -1.30, 3.125, 3.582), (1.30, 1.34, 3.125, 3.582))]; S.lm = 1; cell('sign', 'sign%d' % sign, (-1.30, 3.125, .070), (1.30, 3.125, .070), (1.30, 3.582, .070), (-1.30, 3.582, .070)); S.lm = .9
    for s in (-1, 1): x = s * (w / 2 - .03); box('spaint', x - .032, x + .032, 0, 2.80, -.04, .035, 'flr', b=.004); F('black', x - s * .020 - .004, x - s * .020 + .004, .05, 2.78, .0355)
    if room: box('alu', -w / 2, w / 2, 0, .010, -.06, .05, 'fu', b=.002); (nextdoor(room, w - .12, 2.80, -.06, 4.6, **NEXT[room]) if room in NEXT else (S.room('rooms', CEL['r_' + room], 0, w - .12, 0, 2.80, -.06, bk, far=far), standing(room, w - .12, 2.80, -.06, far, BODY[room])))
    else: q('shut', (-w / 2, .05, -.01), (w / 2, .05, -.01), (w / 2, 2.80, -.01), (-w / 2, 2.80, -.01)); box('spaint', -w / 2 + .06, w / 2 - .06, .004, .066, -.03, .016, 'fud', b=.005); [box('black', x - .045, x + .045, .022, .040, .016, .034, 'fudlr', b=.004) for x in (-.6, .6)]
    S.moved(c, turn=(0, 0 if face > 0 else 180, 0), at=(cx, 0, z)); S.lm = o
def pier(cx, cz, f, page=1):
    """a pier of the mall faced in cream stone: joints, a dark foot"""
    p, S.page = S.page, page; o = lm(.95); r = .23
    for y0, y1 in ((.12, 1.28), (1.284, 2.444), (2.448, CH)): box('marb', cx - r, cx + r, y0, y1, cz - r, cz + r, f, b=.003)
    [box('joint', cx - r + .002, cx + r - .002, y - .004, y + .008, cz - r + .002, cz + r - .002, f) for y in (1.28, 2.444)]
    box('gran', cx - r - .010, cx + r + .010, 0, .12, cz - r - .010, cz + r + .010, f + 'u', b=.005); S.page = p; S.lm = o
def corridor():
    S.page = 1; o = lm(.62); flat('gran', CX0, CX1, 2.99, 3.30, 0); flat('terr', CX0, CX1, 3.30, 7.90, 0); flat('gran', CX0, CX1, 7.90, 8.20, 0); S.lm = .5; zc = (CZ0 + CZ1) / 2
    for a, b in ((2.99, zc - .82), (zc + .82, 8.2)): q('ceil', (CX0, CH, a), (CX1, CH, a), (CX1, CH, b), (CX0, CH, b))
    S.lm = .7; [box('ceil', CX0, CX1, CH - .12, CH, zc + s * .76 - .06, zc + s * .76 + .06, 'fbd', b=.004) for s in (-1, 1)]; q('sky', (CX0 + .3, CH - .012, zc - .70), (CX1 - .3, CH - .012, zc - .70), (CX1 - .3, CH - .012, zc + .70), (CX0 + .3, CH - .012, zc + .70)); [box('white', CX0 + .3 + i * 1.17 - .014, CX0 + .3 + i * 1.17 + .014, CH - .030, CH - .010, zc - .70, zc + .70, 'dlr', b=.002) for i in range(21)]; box('white', CX0 + .3, CX1 - .3, CH - .028, CH - .010, zc - .012, zc + .012, 'dfb', b=.002)      # the long light down the middle, its panes in their bars
    for i in range(10):
        for z in (3.95, 7.25): downlight(-10.8 + i * 2.4, CH, z, 'mdn' if (i + (z > 5)) % 3 == 0 else 'mdl', .065, 18)
    for x, z in ((-8.4, 3.5), (-3.6, 7.65), (1.2, 7.65), (6.0, 3.5), (8.4, 7.65)): box('white', x - .30, x + .30, CH - .016, CH, z - .15, z + .15, 'dfblr', b=.003); q('grille', (x - .265, CH - .0165, z - .115), (x + .265, CH - .0165, z - .115), (x + .265, CH - .0165, z + .115), (x - .265, CH - .0165, z + .115)); [box('white', x - .265, x + .265, CH - .022, CH - .0165, z - .112 + k * .0325, z - .100 + k * .0325, 'dfb') for k in range(7)]
    for i in range(7):
        for z in (4.45, 6.75): x = -9.6 + i * 3.2; S.cyl('chrome', (x, CH - .045, z), (x, CH, z), .009, 7); S.lathe('chrome', (x, CH - .050, z), 'y', [(0, 0), (.016, 0), (.016, .003), (0, .004)], 10)
    for x, z in ((-2.2, 4.3), (5.2, 6.9)): S.lathe('white', (x, CH, z), 'y', [(0, -.050), (.036, -.048), (.050, -.030), (.054, 0)], 16)
    S.lathe('white', (2.9, CH, 7.0), 'y', [(.058, -.032), (.064, -.028), (.066, 0)], 16); S.lathe('black', (2.9, CH - .032, 7.0), 'y', [(0, -.052), (.028, -.046), (.048, -.024), (.058, 0)], 16)
    RM = dict(gold=('gold', .385, 3.45), clock=('clock', .53, 6.2), prov=('prov', .39, 3.52), tailor=('tailor', .42, 3.98), prayer=('prayer', .375, 3.3)); S.lm = .9
    for cx, k, op in ((-9.6, 7, None), (-4.8, 4, 'gold'), (0, 2, 'clock'), (4.8, 0, 'prov'), (9.6, 3, None)): r = RM.get(op); front(cx, CZ1, -1, k, r and r[0], *(r[1:] if r else ()))
    for cx, k, op in ((-9.6, 5, None), (-4.8, 1, 'tailor'), (4.8, 6, 'prayer'), (9.6, 8, None)): r = RM.get(op); front(cx, CZ0, 1, k, r and r[0], *(r[1:] if r else ()))
    for x in (-7.2, -2.4, 2.4, 7.2): pier(x, CZ1 + .12, 'blr')
    pier(12.0, CZ1 + .12, 'bl'); pier(-12.0, CZ1 + .12, 'br')
    for x in (-7.2, 7.2): pier(x, CZ0 - .12, 'flr')
    for s in (-1, 1):
        x = s * 2.4; r = .23; [box('marb', x - r, x + r, y0, y1, 2.99, CZ0 + .11, 'flr', b=.003) for y0, y1 in ((.12, 1.28), (1.284, 2.444), (2.448, CH))]; [box('joint', x - r + .002, x + r - .002, y - .004, y + .008, 2.99, CZ0 + .108, 'flr') for y in (1.28, 2.444)]; box('gran', x - r - .010, x + r + .010, 0, .12, 2.99, CZ0 + .12, 'flru', b=.005)
    pier(12.0, CZ0 - .12, 'fl'); pier(-12.0, CZ0 - .12, 'fr')
    S.page = 1
    # his own front over his shutter: the wall, the housing, the rails, his GRAND OPENING banner on its board
    F('wall', X0 + .2, X1 - .2, 3.14, CH, CZ0 + .20); [q('wall', (s * 2.2, 3.14, CZ0) if s > 0 else (s * 2.2, 3.14, CZ0 + .2), (s * 2.2, 3.14, CZ0 + .2) if s > 0 else (s * 2.2, 3.14, CZ0), (s * 2.2, CH, CZ0 + .2) if s > 0 else (s * 2.2, CH, CZ0), (s * 2.2, CH, CZ0) if s > 0 else (s * 2.2, CH, CZ0 + .2)) for s in ()]
    box('spaint', -2.45, 2.45, 2.80, 3.14, CZ0 - .05, CZ0 + .29, 'fudlr', b=.016); [F('joint', x - .002, x + .002, 2.83, 3.11, CZ0 + .2912) for x in (-1.2, 1.2)]; S.lm = 1; cell('prt', 'banner', (-1.7, 3.16, CZ0 + .216), (1.7, 3.16, CZ0 + .216), (1.7, 3.56, CZ0 + .216), (-1.7, 3.56, CZ0 + .216)); box('red', -1.7, 1.7, 3.16, 3.56, CZ0 + .2, CZ0 + .215, 'udlr'); S.lm = .9
    for s in (-1, 1): a = s * 2.17; box('spaint', *sorted((a, a - s * .034)), 0, 2.80, 2.992, CZ0 + .052, 'f' + ('r' if s < 0 else 'l'), b=.004); F('black', *sorted((a - s * .012, a - s * .020)), .05, 2.78, CZ0 + .0525)      # the shutter's rails, on the piers' inner faces
    box('alu', -2.35, 2.35, 0, .007, CZ0 - .045, CZ0 + .055, 'fbu', b=.002)
    for s in (-1, 1):      # the corridor's two ends: a fire door with its bar, the way out lit over it, a hose reel's cabinet
        x = s * 12.0; c = len(S.C); F('wall', -2.6, 2.6, 0, CH, 0); box('door', -1.02, 1.02, 0, 2.22, 0, .03, 'fulr', b=.004); [box('spaint', u, v, .03, 2.14, .03, .055, 'fulr', b=.003) for u, v in ((-.94, -.004), (.004, .94))]; [box('alu', u - .30, u + .30, 1.00, 1.04, .075, .105, 'fudlr', b=.006) for u in (-.48, .48)]; [F('black', u - .09, u + .09, 1.42, 1.86, .0556) for u in (-.48, .48)]; box('white', -.22, .22, 2.60, 2.80, 0, .06, 'fudlr', b=.006); cell('signx', 'exitl', (-.20, 2.615, .0615), (.20, 2.615, .0615), (.20, 2.785, .0615), (-.20, 2.785, .0615)); box('red', 1.45, 2.15, .55, 1.75, 0, .10, 'fudlr', b=.010); S.lathe('chrome', (1.58, 1.15, .10), 'z', [(.028, 0), (.026, .008), (0, .010)], 14); S.moved(c, turn=(0, -90 * s, 0), at=(x, 0, zc))
    S.page = 2; S.lm = 1
    for cx, z, f in ((-4.8, CZ1, -1), (0, CZ1, -1), (4.8, CZ1, -1), (-4.8, CZ0, 1), (4.8, CZ0, 1)): c = len(S.C); q('nshut', (-2.14, .05, .012), (2.14, .05, .012), (2.14, 2.80, .012), (-2.14, 2.80, .012)); box('nbar' if 'nbar' in M else 'nshut', -2.14, 2.14, .004, .066, -.01, .030, 'fud', b=.005); S.moved(c, turn=(0, 0 if f > 0 else 180, 0), at=(cx, 0, z))
    S.page = 0; S.lm = o
def piers_in():
    """the two piers at his front, as the shop has them in its corners"""
    for s in (-1, 1): r = .23; x = s * 2.4; z0 = CZ0 - .12 - r; o = lm(1); f = 'b' + ('r' if s < 0 else 'l'); [box('marb', *sorted((x - s * r, x + s * .0)), y0, y1, z0, 2.994, f, b=.003) for y0, y1 in ((.12, 1.28), (1.284, 2.444), (2.448, H))]; [box('joint', *sorted((x - s * (r - .002), x)), y - .004, y + .008, z0 + .002, 2.99, f) for y in (1.28, 2.444)]; box('gran', *sorted((x - s * (r + .010), x)), 0, .12, z0 - .010, 2.994, f + 'u', b=.005); a = x - s * r; box('spaint', *sorted((a, a - s * .034)), 0, 2.80, 2.945, 2.992, f, b=.004); S.lm = o
def build():
    S.page = 0; shell(); cabinet(-1); cabinet(1); backwall(); counter(); prints(); piers_in(); stool(-1.15, C_['z'] + .72, 'vinyl', .71); stool(1.15, C_['z'] + .72, 'vinyl', .71); stool(.55, C_['z'] - .85, 'black', .685); corridor()
def outside():
    """what of his stands on the floor, for its shade: the half-unpacked carton, the flowers by the door"""
    S.page = 9; S.lm = .1; c = len(S.C); box('door', -.25, .25, 0, .36, -.20, .20, 'fblru'); S.moved(c, turn=(0, -20, 0), at=(1.35, 0, .9)); x, z = (1.62, 2.30) if FIRST else (1.55, 2.36); S.lathe('leaf', (x, 1.5, z), (A([1., 0, 0]), A([0, 1., 0]), unit((.4, 0, -.9))), [(.36, -.03), (.36, .03), (0, .035)], 18)
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 3; TOP = 2.4; OUT, KEY = ('ownshop1', 'ph_own1') if FIRST else ('ownshop', 'ph_own'); ENV = [(0.0, 1.45, .4), (0.0, 1.55, 5.6)]; ENVX = -4.0; LG = ['led', 'ceil', 'mall', 'nite']; ONLYIN = dict(c='nite'); SHARE = dict(a=(('led',), ('ceil',), ('mall',)), b=(('led', 'ceil'), ('mall',), ('nite',)), c=((), (), ('nite',))); LEAN = dict(c=512, cm=64, bm=1024)
SIZES = {'osprint.png': (2048, 2048), 'ossign.png': (2048, 512), 'osrooms.png': (2048, 1366), 'ostile.png': (1024, 1024), 'osterr.png': (1024, 1024), 'osmarb.png': (512, 512), 'osgran.png': (512, 512), 'osvelv.png': (256, 256), 'painted_plaster_wall_nor_gl_1k.jpg': (512, 512), 'oak_veneer_01_diff_1k.jpg': (512, 512), 'oak_veneer_01_nor_gl_1k.jpg': (512, 512)}
def his(ch='e4c2', ox=0.0):
    """his own cameras, by film and second: (eye, a point before it, how wide)"""
    import gzip; J = json.loads(gzip.open('/home/user/Encounters/docs/lens/his/%s.json.gz' % ch).read()); out = {}
    for a in sys.argv[2:]:
        f, t = a.split('@'); t = float(t.rstrip('W')); p = None
        for i, r in enumerate(J[f]['r']):
            p = [v + (p[k] if p else 0) for k, v in enumerate(r)]
            if i >= t * 10: break
        e = (p[0] / 1000 - ox, p[1] / 1000, p[2] / 1000); out[a] = (e, tuple(e[k] - p[3 + k] / 1e4 for k in range(3)), p[9] / 10)
    return out
C = {}
if __name__ == '__main__':
    if sys.argv[1] == 'see':
        fresh(); build(); S.uv1 = [None] * len(S.C); on = (os.environ.get('ON') or 'led ceil mall').split(); [v.update(lamp=v['lamp'] * (1 if v['lg'] in on or v['lg'] == 'both' and ('mall' in on or 'nite' in on) else 0)) for v in M.values() if v.get('lg')]; S.mesh('all', lambda c: c[6] != 2 or 'nite' in on); stand(S, False); day(SUN, 0, sky=None, k=0)
        for m in list(bpy.data.materials):
            if m.name.startswith('mat:') and M.get(m.name[4:], {}).get('kind') == 'pane': T = m.node_tree; t = T.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (.95, .98, .98, 1); gl = T.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .02; mx = T.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .06; T.links.new(t.outputs[0], mx.inputs[1]); T.links.new(gl.outputs[0], mx.inputs[2]); T.links.new(mx.outputs[0], T.nodes['Material Output'].inputs[0])
        print(len(S.C), 'charts', getattr(S, 'tris', 0), 'triangles')
        for a, (e, t, fv) in his(os.environ.get('CH', 'e4c2'), -250.0 if os.environ.get('CH') == 'e4c1' else 0.0).items(): W = a.endswith('W'); look(G + 'look/os-' + a + '.jpg', e, t, *((960, 540) if W else (420, 909)), fov=fv, n=int(os.environ.get('N', 32)), exposure=float(os.environ.get('EXP', -1.0)))
    else: run(globals())
