"""row.py · THE SHOPHOUSE ROW THAT OPENS "THE LOVE SPELL", A REAL ONE (1 Jan 2027, Chad's R391 and R392: "I still dont see a big enough visual upgrade you promised"; "Many chapters still look bad ... and many more"). Episode 5 chapter 1, the first 23 seconds: his lens comes down from across the road, past her two windows and the coffee shop's board, into the five-foot way where Marcus waits. Every wall, window, door and road edge stands where his stood, to the centimetre; what is made again is
everything itself, from photographs of real ones (Koon Seng Road, Petain Road, Joo Chiat, the conservation office's own pages: looked at, never committed): pastel plaster, fluted pilasters with their capitals, arched windows with coloured fanlights and louvred shutters, flowered tiles under the sills, a row of brackets under the eaves, the scalloped board, the gutter, clay tiles, heavy mouldings over the walk, shop shutters of real slats in their rails, a carved board in red and gold, hanging lamps, a drain with its
kerb of granite. The hour is his: the sun gone down behind the row, the sky's blue on its face, the lamps just lit.
   python row.py look|bake|out|env"""
import sys, os, json, math, random; D_ = os.path.dirname(os.path.abspath(__file__)); exec(compile(open('/home/user/Encounters/masters/up/e2c1/tekong/set.py', encoding='utf-8').read(), 'run.py', 'exec'), globals())
TX = '/home/user/gm/tx/'; F_ = '/home/user/gm/fonts/'; PH = '/home/user/ph/'; GY = -3.85; TOPY = 3.9; SHOP = -1.85; SOF = -.30
def lin(h): c = A([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def tint(h, tex, k=1.0):
    from PIL import Image; t = np.asarray(Image.open(tex).convert('RGB').resize((64, 64), Image.BOX), float) / 255; m = np.where(t < .04045, t / 12.92, ((t + .055) / 1.055) ** 2.4).mean((0, 1)); return tuple(float(x) for x in np.clip(lin(h) / m * k, 0, 2.4))
def prints():
    """tiles with flowers, a border tile, the boards of the other shops"""
    from PIL import Image, ImageDraw, ImageFont; W = Image.new('RGB', (2048, 2048), (232, 228, 214)); d = ImageDraw.Draw(W); r = random.Random(3); C = {}
    def cell(n, x, y, w, h): C[n] = (x / 2048, 1 - (y + h) / 2048, (x + w) / 2048, 1 - y / 2048); return x, y, w, h
    def petal(cx, cy, a, l, w, f):
        P = [(cx + math.cos(a + s * w * (1 - abs(t * 2 - 1) ** 2)) * l * t, cy + math.sin(a + s * w * (1 - abs(t * 2 - 1) ** 2)) * l * t) for s, T in ((1, np.linspace(.12, 1, 9)), (-1, np.linspace(1, .12, 9))) for t in T]; d.polygon(P, fill=f)
    def rose(x, y, n, ground, rose_, deep, leaf):
        d.rectangle((x, y, x + n, y + n), fill=ground); c = (x + n / 2, y + n / 2)
        for k in range(4):
            a = math.pi / 4 + k * math.pi / 2; petal(c[0] + math.cos(a) * n * .20, c[1] + math.sin(a) * n * .20, a + .5, n * .34, .5, leaf); petal(c[0] + math.cos(a) * n * .20, c[1] + math.sin(a) * n * .20, a - .5, n * .34, .5, leaf)
        for m, q, f in ((8, .27, rose_), (8, .20, deep), (6, .13, rose_), (5, .07, (246, 214, 120))): [petal(c[0], c[1], i / m * 2 * math.pi + q * 3, n * q, .55, f) for i in range(m)]
        for a, b in ((0, 0), (1, 0), (0, 1), (1, 1)): e = (x + a * n, y + b * n); d.ellipse((e[0] - n * .11, e[1] - n * .11, e[0] + n * .11, e[1] + n * .11), fill=rose_); d.ellipse((e[0] - n * .05, e[1] - n * .05, e[0] + n * .05, e[1] + n * .05), fill=(246, 214, 120))
        d.rectangle((x, y, x + n, y + n), outline=(206, 202, 188), width=3)
    sets = (((236, 232, 214), (206, 66, 92), (150, 30, 58), (58, 132, 112)), ((196, 222, 210), (222, 104, 122), (176, 50, 74), (38, 112, 92)), ((238, 226, 196), (70, 120, 176), (34, 70, 130), (92, 142, 82)))
    for s, S0 in enumerate(sets):
        x, y, w, h = cell('rose%d' % s, s * 516, 0, 512, 512); [rose(x + i * 256, y + j * 256, 256, *S0) for i in range(2) for j in range(2)]
        x, y, w, h = cell('edge%d' % s, s * 516, 516, 512, 128)
        for i in range(4): X = x + i * 128; d.rectangle((X, y, X + 128, y + 128), fill=S0[1]); d.rectangle((X, y + 20, X + 128, y + 108), fill=S0[0]); [petal(X + 64, y + 64, k * math.pi / 2, 42, .6, S0[2]) for k in range(4)]; d.ellipse((X + 52, y + 52, X + 76, y + 76), fill=(246, 214, 120)); d.rectangle((X, y, X + 128, y + 128), outline=(206, 202, 188), width=3)
    K = lambda s, f='NotoSansSC.ttf', w=800: (lambda q: (q.set_variation_by_axes([w]) if hasattr(q, 'set_variation_by_axes') and 'SC.ttf' in f else None, q)[1])(ImageFont.truetype(F_ + f, s))
    for i, (zh, en, bg, fg) in enumerate((('永 发 洋 服', 'ENG HUAT TAILOR', (24, 74, 66), (240, 226, 178)), ('福 安 药 行', 'HOCK ANN MEDICAL HALL', (118, 28, 24), (240, 214, 140)), ('新 光 印 务', 'SIN KWANG PRINTING', (28, 46, 92), (238, 236, 226)), ('协 成 五 金', 'HIAP SENG HARDWARE', (196, 150, 40), (52, 22, 16)), ('南 洋 脚 车', 'NAM YANG CYCLE', (226, 222, 208), (150, 30, 28)))):
        x, y, w, h = cell('sign%d' % i, (i % 2) * 1024, 660 + (i // 2) * 210, 1020, 200); d.rectangle((x, y, x + w, y + h), fill=bg); d.rectangle((x + 10, y + 10, x + w - 10, y + h - 10), outline=fg, width=5); d.text((x + w / 2, y + 78), zh, font=K(96), fill=fg, anchor='mm'); d.text((x + w / 2, y + 160), en, font=ImageFont.truetype(F_ + 'Jost.ttf', 44), fill=fg, anchor='mm')
    x, y, w, h = cell('no', 1552, 0, 240, 150); d.rectangle((x, y, x + w, y + h), fill=(20, 52, 112)); d.text((x + 120, y + 74), '27A', font=ImageFont.truetype(F_ + 'Jost.ttf', 104), fill=(244, 244, 240), anchor='mm')
    x, y, w, h = cell('menu', 1552, 160, 480, 340); d.rectangle((x, y, x + w, y + h), fill=(246, 240, 222)); d.rectangle((x, y, x + w, y + 64), fill=(160, 32, 28)); d.text((x + w / 2, y + 32), '咖 啡 茶 水', font=K(40), fill=(250, 232, 170), anchor='mm'); [(d.text((x + 24, y + 78 + i * 42), a, font=ImageFont.truetype(F_ + 'Jost.ttf', 30), fill=(40, 30, 26)), d.text((x + w - 24, y + 78 + i * 42), b, font=ImageFont.truetype(F_ + 'Jost.ttf', 30), fill=(150, 30, 28), anchor='ra')) for i, (a, b) in enumerate((('KOPI', '1.20'), ('KOPI-O', '1.10'), ('TEH', '1.20'), ('TEH-C', '1.30'), ('KAYA TOAST', '1.80'), ('MILO', '1.60')))]
    x, y, w, h = cell('cab', 0, 1320, 360, 700); d.rectangle((x, y, x + w, y + h), fill=(196, 214, 224))
    for row in range(5):
        Y = y + 20 + row * 136; d.rectangle((x, Y + 116, x + w, Y + 126), fill=(120, 134, 142)); q = x + 8
        while q < x + w - 26: c = r.choice([(186, 36, 34), (34, 110, 62), (214, 150, 40), (28, 70, 140), (232, 232, 226), (90, 50, 26)]); t = r.randint(20, 26); d.rounded_rectangle((q, Y + 30, q + t, Y + 116), 5, fill=c); d.rectangle((q + t * .3, Y + 8, q + t * .7, Y + 32), fill=tuple(int(v * .8) for v in c)); d.rectangle((q, Y + 62, q + t, Y + 88), fill=tuple(min(255, v + 60) for v in c)); q += t + 5
    W.save(G + 'rowprint.png'); return C
def floor9():
    from PIL import Image, ImageDraw; im = Image.new('RGB', (512, 512), (120, 112, 100)); d = ImageDraw.Draw(im); r = random.Random(2)
    for i in range(4):
        for j in range(4): k = r.randint(-9, 9); c = (122 + k, 52 + k // 2, 42 + k // 2) if (i + j) % 2 else (186 + k, 174 + k, 148 + k); d.rectangle((i * 128 + 2, j * 128 + 2, i * 128 + 125, j * 128 + 125), fill=c)
    im.save(G + 'rowfloor.png')
floor9(); PR = prints(); PL = TX + 'painted_plaster_wall_diff_1k.jpg'; PN = TX + 'painted_plaster_wall_nor_gl_1k.jpg'
HUES = ['#c8d8c0', '#e8d6b4', '#d8c0b8', '#c4ccd8', '#e6e0c8', '#b9d2d6']
M = dict({'w%d' % i: dict(tex=PL, nor=PN, bump=.35, tile=(2.2, 2.2), col=tint(h, PL), rough=.9, dirt=.55) for i, h in enumerate(HUES)}, fan=dict(col=(.74, .84, .92), unlit=True, glow=.16, lamp=.5), tdoor=dict(col=tuple(lin('#3c1a14')), rough=.45, dirt=.2), wd=dict(tex=PL, nor=PN, bump=.35, tile=(2.2, 2.2), col=tint('#d9dde0', PL), rough=.9, dirt=.45), mould=dict(tex=PL, tile=(1.4, 1.4), col=tint('#ece8dc', PL), rough=.85, dirt=.42), soff=dict(tex=PL, tile=(2.6, 2.6), col=tint('#cfcabb', PL), rough=.95, dirt=.35),
         tgreen=dict(col=tuple(lin('#2c5a4c')), rough=.5, dirt=.2), tred=dict(col=tuple(lin('#6a2a24')), rough=.5, dirt=.2), tblue=dict(col=tuple(lin('#3a5674')), rough=.5, dirt=.2), tbrown=dict(col=tuple(lin('#4a3226')), rough=.5, dirt=.2), tcream=dict(col=tuple(lin('#d9cfae')), rough=.5, dirt=.2),
         gap=dict(col=(.012, .012, .014), rough=.9, dirt=0), room=dict(col=(1, .58, .24), unlit=True, glow=.40, lamp=1.5), cab=dict(tex=G + 'rowprint.png', uv='cell', unlit=True, glow=.55, lamp=3.0), dim=dict(col=(.60, .68, .9), unlit=True, glow=.05, lamp=.1), pane=dict(col=(.012, .016, .024), rough=.06, kind='glass', dirt=0),
         gred=dict(col=(.95, .16, .08), unlit=True, glow=.34, lamp=.5), gblue=dict(col=(.10, .26, .80), unlit=True, glow=.30, lamp=.4), gyel=dict(col=(1, .66, .14), unlit=True, glow=.48, lamp=.8), gwhi=dict(col=(1, .86, .62), unlit=True, glow=.50, lamp=.9), nred=dict(col=(.10, .018, .014), rough=.08, kind='glass', dirt=0), nblue=dict(col=(.012, .030, .09), rough=.08, kind='glass', dirt=0), nyel=dict(col=(.13, .085, .022), rough=.08, kind='glass', dirt=0), nwhi=dict(col=(.10, .11, .12), rough=.08, kind='glass', dirt=0),
         prt=dict(tex=G + 'rowprint.png', uv='cell', rough=.25, dirt=.12), board=dict(tex=G + 'rowprint.png', uv='cell', rough=.55, dirt=.25), slat=dict(col=(.30, .31, .31), rough=.46, metal=.35, dirt=.5), slat2=dict(col=(.24, .30, .27), rough=.5, metal=.25, dirt=.5), steel=dict(col=(.22, .23, .24), rough=.42, metal=.5, dirt=.35), iron=dict(col=(.018, .019, .021), rough=.5, metal=.3, dirt=.1), lac=dict(col=tuple(lin('#7a1e18')), rough=.30, dirt=.12), gold=dict(col=(.62, .42, .12), rough=.34, metal=.55, dirt=.05),
         five=dict(tex=G + 'fiveft.png', tile=(.6, .6), rough=.34, dirt=.5), kerb=dict(tex=TX + 'granite_wall_diff_1k.jpg', nor=TX + 'granite_wall_nor_gl_1k.jpg', bump=.4, tile=(1.6, 1.6), col=(.9, .9, .88), rough=.85, dirt=.5), road=dict(tex=TX + 'asphalt_02_diff_1k.jpg', nor=TX + 'asphalt_02_nor_gl_1k.jpg', bump=.7, tile=(2.4, 2.4), col=(.62, .62, .64), rough=.82, dirt=.5), line=dict(col=(.62, .60, .50), rough=.8, dirt=.6), yel=dict(col=(.62, .40, .05), rough=.8, dirt=.6), drain=dict(col=(.05, .052, .05), rough=.9, dirt=.4),
         roof=dict(tex=TX + 'clay_roof_tiles_03_diff_1k.jpg', nor=TX + 'clay_roof_tiles_03_nor_gl_1k.jpg', bump=1.0, tile=(2.0, 2.0), col=(1.05, .78, .66), rough=.85, dirt=.5), tile=dict(tex=TX + 'plastered_wall_04_diff_1k.jpg', tile=(.9, .9), col=tint('#a9523a', TX + 'plastered_wall_04_diff_1k.jpg'), rough=.85, dirt=.6), plank=dict(tex=TX + 'worn_planks_diff_1k.jpg', tile=(1.2, 1.2), col=(.55, .50, .46), rough=.8, dirt=.3),
         bulb=dict(col=(1, .72, .40), unlit=True, glow=1.5, lamp=120.0), tube=dict(col=(.80, .92, 1), unlit=True, glow=1.1, lamp=3.2), enamel=dict(col=(.03, .10, .075), rough=.22, dirt=.05), enin=dict(col=(.86, .84, .78), rough=.35, dirt=0), sod=dict(col=(1, .46, .12), unlit=True, glow=1.3, lamp=52.0), white=dict(col=(.72, .73, .72), rough=.4, dirt=.2), shopw=dict(col=(.46, .50, .46), rough=.25, dirt=.5), ftile=dict(tex=G + 'rowfloor.png', tile=(1.2, 1.2), rough=.35, dirt=.6), pipe=dict(col=(.60, .58, .52), rough=.5, dirt=.5))
S = Set(M, dens=46, cut=3.0); q, box = S.q, S.box; R0 = random.Random(7)
def cap(m, x, prof, right):
    """the end of a moulding, closed"""
    P = A([(x, y, z) for z, y in prof]); F = [tuple(range(len(P)))] if not right else [tuple(range(len(P)))[::-1]]; n = A([(1.0 if right else -1.0), 0, 0]); S.chart(m, P, F, P[:, [2, 1]], np.tile(n, (len(P), 1)))
def mould(m, x0, x1, prof, ends=''):
    """a profile [(out, up)..] from its foot to its top, drawn along x"""
    for (z0, y0), (z1, y1) in zip(prof, prof[1:]): q(m, (x0, y0, z0), (x1, y0, z0), (x1, y1, z1), (x0, y1, z1))
    if ends: L = prof + [(min(z for z, _ in prof), prof[-1][1]), (min(z for z, _ in prof), prof[0][1])]; ('l' in ends) and cap(m, x0, L, False); ('r' in ends) and cap(m, x1, L, True)
def cell(m, n, a, b, c, d, rep=None):
    x0, y0, x1, y1 = PR[n]; q(m, a, b, c, d, uv=[(x0, y0), (x1, y0), (x1, y1), (x0, y1)])
def tiled(n, x0, x1, y0, y1, z, s):
    """wall tiles of one pattern, each sheet of four whole, the last cut"""
    u0, v0, u1, v1 = PR[n]; nx = max(1, round((x1 - x0) / s)); ny = max(1, round((y1 - y0) / s)); w, h = (x1 - x0) / nx, (y1 - y0) / ny
    for i in range(nx):
        for j in range(ny): a, b = x0 + i * w, y0 + j * h; q('prt', (a, b, z), (a + w, b, z), (a + w, b + h, z), (a, b + h, z), uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def edged(n, x0, x1, y0, y1, z, w):
    """a border of edge tiles round a panel"""
    u0, v0, u1, v1 = PR[n]; k = max(1, round((x1 - x0) / (w * 4)));
    for i in range(k): a, b = x0 + (x1 - x0) * i / k, x0 + (x1 - x0) * (i + 1) / k; [q('prt', (a, y, z), (b, y, z), (b, y + w, z), (a, y + w, z), uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)]) for y in (y0, y1 - w)]
def louvre(x0, x1, y0, y1, z, m, lit, lod):
    if lod: q(m, (x0, y0, z - .012), (x1, y0, z - .012), (x1, y1, z - .012), (x0, y1, z - .012)); n = max(3, int((y1 - y0) / .16)); [q('room' if lit else 'gap', (x0, y0 + (i + .78) * (y1 - y0) / n, z - .006), (x1, y0 + (i + .78) * (y1 - y0) / n, z - .006), (x1, y0 + (i + .98) * (y1 - y0) / n, z - .006), (x0, y0 + (i + .98) * (y1 - y0) / n, z - .006)) for i in range(n)]; return
    n = max(3, round((y1 - y0) / .052)); p = (y1 - y0) / n
    for i in range(n): y = y0 + i * p; q(m, (x0, y, z), (x1, y, z), (x1, y + p * .80, z - .022), (x0, y + p * .80, z - .022)); q('room' if lit else 'gap', (x0, y + p * .80, z - .022), (x1, y + p * .80, z - .022), (x1, y + p, z - .004), (x0, y + p, z - .004))
def leafpair(cx, y0, y1, w, z, m, m2, lit, lod, glass=.46):
    """a pair of shutters, shut: an upper light of glass and louvres below, as the old ones have"""
    for s in (-1, 1):
        a, b = (cx - w / 2, cx - .004) if s < 0 else (cx + .004, cx + w / 2); t = .062; f = 'f' if lod else 'fudlr'
        for X0, X1, Y0, Y1 in ((a, a + t, y0, y1), (b - t, b, y0, y1), (a + t, b - t, y0, y0 + .09), (a + t, b - t, y1 - .07, y1), (a + t, b - t, y1 - (y1 - y0) * glass - .05, y1 - (y1 - y0) * glass)): box(m, X0, X1, Y0, Y1, z - .03, z, f)
        louvre(a + t, b - t, y0 + .09, y1 - (y1 - y0) * glass - .05, z - .008, m2, lit, lod); g0, g1 = y1 - (y1 - y0) * glass, y1 - .07; q('room' if lit else 'pane', (a + t, g0, z - .02), (b - t, g0, z - .02), (b - t, g1, z - .02), (a + t, g1, z - .02)); (not lod) and box(m, (a + b) / 2 - .009, (a + b) / 2 + .009, g0, g1, z - .024, z - .008, 'flr')
def arched(cx, y0, spring, w, rise, top, z, wall, m, m2, lit, lod, depth=.16):
    """an arched window: the wall cut round it, its reveal, its frame, a fanlight of coloured panes, its shutters; `top`: where the wall over it goes on square"""
    n = 6 if lod else 12; X = [cx - w / 2 + w * i / n for i in range(n + 1)]; R = (w * w / 4 + rise * rise) / (2 * rise); cy = spring + rise - R; Y = [cy + math.sqrt(max(0, R * R - (x - cx) ** 2)) for x in X]
    for i in range(n): q(wall, (X[i], Y[i], z), (X[i + 1], Y[i + 1], z), (X[i + 1], top, z), (X[i], top, z)); q('mould', (X[i], Y[i], z - depth), (X[i + 1], Y[i + 1], z - depth), (X[i + 1], Y[i + 1], z), (X[i], Y[i], z))
    for s in (-1, 1): x = cx + s * w / 2; z0, z1 = (z, z - depth) if s < 0 else (z - depth, z); q('mould', (x, y0, z0), (x, y0, z1), (x, spring, z1), (x, spring, z0))      # (each side looks into the opening: seen from the street one of them was missing, and the sunset stood in its place)
    zz = z - depth + .02; box(m, cx - w / 2, cx + w / 2, spring - .035, spring + .035, zz - .02, zz + .03, 'fud')
    L = ('gred', 'gyel', 'gblue', 'gwhi') if lit else ('nred', 'nyel', 'nblue', 'nwhi'); k = 5; rg = random.Random(int(cx * 50 + z * 7))
    for i in range(k):
        xa, xb = cx - w / 2 + w * i / k, cx - w / 2 + w * (i + 1) / k; f = lambda x: cy + math.sqrt(max(0, R * R - (x - cx) ** 2)); ya, yb = f(xa), f(xb); ym = spring + .035 + (min(ya, yb) - spring) * .5
        q(L[(i + 1) % 2 * 2], (xa, spring + .03, zz), (xb, spring + .03, zz), (xb, ym, zz), (xa, ym, zz)); q(L[3 if i % 2 else 1], (xa, ym, zz), (xb, ym, zz), (xb, yb, zz), (xa, ya, zz)); i and box(m, xa - .008, xa + .008, spring + .03, f(xa), zz, zz + .016, 'flr')
    box(m, cx - w / 2, cx + w / 2, (spring + .035 + rise * .46), (spring + .035 + rise * .46) + .014, zz, zz + .016, 'fud')
    leafpair(cx, y0, spring - .035, w, z - depth + .05, m, m2, lit, lod)
    for i in range(n):      # the hood over it
        r0, r1 = 1.0, 1.0 + .085 / R; o = lambda x, y, k_: (cx + (x - cx) * k_, cy + (y - cy) * k_); a, b, c, e = o(X[i], Y[i], r0), o(X[i + 1], Y[i + 1], r0), o(X[i + 1], Y[i + 1], r1), o(X[i], Y[i], r1); q('mould', (*a, z + .045), (*b, z + .045), (*c, z + .045), (*e, z + .045)); q('mould', (*e, z + .045), (*c, z + .045), (*c, z), (*e, z)); q('mould', (*a, z), (*b, z), (*b, z + .045), (*a, z + .045))
def leafy(cx, y, z, w, h, out):
    """one leaf of a capital, curling over at its tip"""
    P = [(0, 0, 1.0), (.30, .25, 1.05), (.62, .45, .95), (.86, .85, .62), (.92, 1.15, .28)]; prev = None
    for t, o, k in P:
        v = ((cx - w / 2 * k, y + h * t, z + out * o), (cx + w / 2 * k, y + h * t, z + out * o))
        if prev: q('mould', prev[0], prev[1], v[1], v[0])
        prev = v
def pilaster(cx, y0, y1, w, z, lod, tile=None, out=.10):
    """a flat column on the wall: its foot, a fluted shaft (or a strip of tiles), its capital of leaves and two scrolls"""
    f = 'flr'; ch = min(.42, w * 1.05); box('mould', cx - w / 2 - .035, cx + w / 2 + .035, y0, y0 + .16, z, z + out + .03, 'fulr'); mould('mould', cx - w / 2 - .02, cx + w / 2 + .02, [(z + out + .02, y0 + .16), (z + out + .02, y0 + .20), (z + out, y0 + .23)], 'lr'); s0, s1 = y0 + .23, y1 - ch; box('mould', cx - w / 2, cx + w / 2, s0, s1, z, z + out - .012, f)
    if tile: tiled(tile, cx - w * .32, cx + w * .32, s0 + .08, s1 - .08, z + out - .008, w * .64)
    else:
        n = 5 if w > .3 else 3; [box('mould', cx - w / 2 + w * (i + .18) / n, cx - w / 2 + w * (i + .82) / n, s0 + .06, s1 - .05, z + out - .012, z + out + .006, 'flrud' if not lod else 'f') for i in range(n)]
    mould('mould', cx - w / 2 - .012, cx + w / 2 + .012, [(z + out - .012, s1), (z + out + .016, s1 + .012), (z + out + .016, s1 + .03), (z + out - .008, s1 + .04)], 'lr'); box('mould', cx - w / 2 + .01, cx + w / 2 - .01, s1 + .03, y1 - .06, z, z + out - .01, 'flr')
    if not lod:
        for r_, (ny, hh, oo) in enumerate(((0, .52, .055), (.34, .50, .075))): k = 3 if r_ == 0 else 2; [leafy(cx + (i - (k - 1) / 2) * w * .36, s1 + .04 + ny * (ch - .1), z + out - .008, w * .32, hh * (ch - .1), oo) for i in range(k)]
        for s in (-1, 1): S.cyl('mould', (cx + s * (w / 2 - .01), y1 - .115, z + out - .03), (cx + s * (w / 2 - .01), y1 - .115, z + out + .055), .046, 10)
    box('mould', cx - w / 2 - .05, cx + w / 2 + .05, y1 - .06, y1, z, z + out + .055, 'fdulr', b=.008)
def brackets(x0, x1, y, z, lod, step=.42):
    """the row of little brackets under the eaves"""
    n = max(2, round((x1 - x0) / step)); P = [(0, -.25), (.05, -.245), (.085, -.20), (.10, -.14), (.17, -.11), (.27, -.10), (.33, -.06), (.34, 0)]
    for i in range(n):
        c = x0 + (i + .5) * (x1 - x0) / n; mould('mould', c - .05, c + .05, [(z + a, y + b) for a, b in P] if not lod else [(z + .02, y - .22), (z + .16, y - .12), (z + .33, y)], 'lr'); (not lod) and [S.cyl('mould', (c + e * .049, y - .165, z + .050), (c + e * .055, y - .165, z + .050), .036, 8) for e in (-1, 1)]
def eaves(x0, x1, z, k, lod):
    """the boarded underside of the roof's edge, the scalloped board hanging from it, the gutter, and the first rows of clay tiles"""
    q('plank', (x0, TOPY - .13, z), (x1, TOPY - .13, z), (x1, TOPY - .10, z + .78), (x0, TOPY - .10, z + .78), ); S.C[-1] = S.C[-1]; w = .125; n = round((x1 - x0) / w); w = (x1 - x0) / n
    for i in range(n):
        a, b, y, Z = x0 + i * w, x0 + (i + 1) * w, TOPY - .30, z + .80; m = ('tcream', k)[i % 2]; q(m, (a, y + .05, Z), (b, y + .05, Z), (b, TOPY - .02, Z), (a, TOPY - .02, Z)); g = [(a, y + .05), (a + w * .14, y + .018), (a + w * .36, y), (a + w * .64, y), (a + w * .86, y + .018), (b, y + .05)]; P = A([(x, yy, Z) for x, yy in g]); S.chart(m, P, [tuple(range(6))], P[:, [0, 1]], np.tile(A([0, 0, 1.0]), (6, 1))); (not lod) and S.cyl('gap', ((a + b) / 2, y + .085, Z + .001), ((a + b) / 2, y + .085, Z + .002), .017, 8)
    mould('pipe', x0, x1, [(z + .81 + .065 * (1 - math.cos(t)), TOPY - .02 - .065 * math.sin(t) + .0) for t in np.linspace(0, math.pi, 6)][::-1][::-1])
    e0, y0 = z + .86, TOPY + .02; sl = 2.72 / 7.3      # the slope the old roof had
    if not lod: q('plank', (x0, y0 - .004, e0 - .36), (x1, y0 - .004, e0 - .36), (x1, y0 - .004, e0 - .002), (x0, y0 - .004, e0 - .002)); q('plank', (x1, TOPY - .25, z + .79), (x0, TOPY - .25, z + .79), (x0, TOPY - .02, z + .79), (x1, TOPY - .02, z + .79))      # (seen from the street: the tiles' lip from below, and the back of the cut board from under the eaves)
    if lod: q('roof', (x0, y0, e0), (x1, y0, e0), (x1, y0 + 8.1 * sl, e0 - 8.1), (x0, y0 + 8.1 * sl, e0 - 8.1)); return
    c = .235; m = round((x1 - x0) / c); c = (x1 - x0) / m; rows = 4; rl = .30
    for j in range(rows):
        for i in range(m):
            X = x0 + i * c; za, zb = e0 - j * rl, e0 - (j + 1) * rl - .03; ya, yb = y0 + j * rl * sl + .016 + (0 if j else 0), y0 + (j + 1) * rl * sl; T = [(0, 0), (c * .30, -.004), (c * .42, .030), (c * .60, .048), (c * .78, .030), (c * .90, -.002), (c, 0)]
            for (u0, h0), (u1, h1) in zip(T, T[1:]): q('tile', (X + u0, ya + h0, za), (X + u1, ya + h1, za), (X + u1, yb + h1, zb), (X + u0, yb + h0, zb)); (j == 0 or h0 > .01 or h1 > .01) and q('gap' if j == 0 else 'tile', (X + u0, ya - .014, za), (X + u1, ya - .014, za), (X + u1, ya + h1, za), (X + u0, ya + h0, za))
    zf, yf = e0 - rows * rl, y0 + rows * rl * sl; q('roof', (x0, yf + .01, zf), (x1, yf + .01, zf), (x1, y0 + 8.1 * sl, e0 - 8.1), (x0, y0 + 8.1 * sl, e0 - 8.1))
def crown(x0, x1, z, k, lod, wall='mould'):
    """from the windows' heads to the roof: a band, a frieze with its round vents, the brackets, the eaves"""
    q(wall, (x0, 3.02, z), (x1, 3.02, z), (x1, TOPY - .08, z), (x0, TOPY - .08, z)); mould('mould', x0, x1, [(z + .03, 3.02), (z + .07, 3.06), (z + .07, 3.12), (z + .035, 3.15), (z + .02, 3.15)]); n = max(2, round((x1 - x0) / 1.7))
    if not lod:
        for i in range(n - 1): c = x0 + (i + 1) * (x1 - x0) / n; S.lathe('mould', (c, 3.30, z), 'z', [(.10, 0), (.10, .016), (.085, .030), (.055, .012), (.055, .0)], 16); S.cyl('gap', (c, 3.30, z + .001), (c, 3.30, z + .003), .056, 14)
    mould('mould', x0, x1, [(z + .0, 3.44), (z + .05, 3.46), (z + .05, 3.52), (z + .0, 3.53)]); brackets(x0, x1, TOPY - .12, z, lod); eaves(x0, x1, z, k, lod)
def beam(x0, x1, z, lod):
    """the heavy moulding over the walk"""
    mould('mould', x0, x1, [(z - .02, SOF), (z + .03, SOF), (z + .03, -.12), (z + .055, -.11), (z + .055, .02), (z + .09, .05), (z + .15, .10), (z + .17, .11), (z + .17, .17), (z + .02, .20)])
def pier(cx, m, lod, w=.5):
    """the post between two shops at the walk's edge: foot, a panel with its tiles, a head, and the two curled brackets that carry the beam"""
    z0, z1 = -.45, 0; box('mould', cx - w / 2 - .05, cx + w / 2 + .05, GY, GY + .42, z0 - .05, z1 + .05, 'fulrb'); tiled('rose1', cx - w / 2 + .03, cx + w / 2 - .03, GY + .07, GY + .36, z1 + .054, .22) if not lod else None; mould('mould', cx - w / 2 - .035, cx + w / 2 + .035, [(z1 + .05, GY + .42), (z1 + .05, GY + .47), (z1 + .012, GY + .52)], 'lr')
    box(m, cx - w / 2, cx + w / 2, GY + .5, SOF - .30, z0, z1, 'flrb', b=.012); (not lod) and (box('mould', cx - .15, cx + .15, GY + .78, SOF - .62, z1, z1 + .018, 'fudlr'), tiled('rose1', cx - .11, cx + .11, GY + .82, SOF - .66, z1 + .021, .22))
    box('mould', cx - w / 2 - .03, cx + w / 2 + .03, SOF - .34, SOF - .28, z0 - .03, z1 + .03, 'fudlrb', b=.006); box('mould', cx - w / 2 - .06, cx + w / 2 + .06, SOF - .10, SOF, z0 - .06, z1 + .06, 'fudlrb', b=.008); box(m, cx - w / 2, cx + w / 2, SOF - .28, SOF - .10, z0, z1, 'flrb')
    for s in (-1, 1):      # the curled brackets
        P = [(w / 2 + .02, -.42), (w / 2 + .05, -.40), (w / 2 + .07, -.30), (w / 2 + .12, -.19), (w / 2 + .24, -.12), (w / 2 + .36, -.10), (w / 2 + .38, -.05), (w / 2 + .38, 0)]; zA, zB = -.33, -.06
        for (a, b), (c, d) in zip(P, P[1:]): v = [(cx + s * a, SOF + b, zA), (cx + s * a, SOF + b, zB), (cx + s * c, SOF + d, zB), (cx + s * c, SOF + d, zA)]; q('mould', *(v[::-1] if s > 0 else v))
        for zf, fr in ((zB, 1), (zA, 0)): V = A([(cx + s * a, SOF + b, zf) for a, b in P] + [(cx + s * (w / 2), SOF, zf), (cx + s * (w / 2), SOF - .42, zf)]); o = tuple(range(len(V))); o = o if (s > 0) == bool(fr) else o[::-1]; S.chart('mould', V, [o], V[:, [0, 1]], np.tile(A([0, 0, 1.0 if fr else -1.0]), (len(V), 1)))
def lamp(x, z, drop=.46):
    """the walk's own light, as such a walk has it: a tube in its white batten under the ceiling (its light is cool, as his blue hour is there)"""
    box('enin', x - .62, x + .62, SOF - .045, SOF + .005, z - .034, z + .034, 'fudlrb', b=.005); [box('enin', x + s * .605 - .016, x + s * .605 + .016, SOF - .088, SOF - .04, z - .018, z + .018, 'fudlrb', b=.003) for s in (-1, 1)]; box('tube', x - .588, x + .588, SOF - .082, SOF - .056, z - .013, z + .013, 'fdlrb')

def rolling(x0, x1, y0, z, m, top=SOF - .25, half=False):
    """a shop's shutter of real slats in its two rails, its foot with its lock, its box"""
    p = .078; n = int((top - .30 - y0) / p); P = []
    for i in range(n + 1): y = y0 + .07 + i * p; P += [(z, y), (z + .012, y + .008), (z + .012, y + .050), (z, y + .060)]
    mould(m, x0 + .06, x1 - .06, P + [(z, top - .26)]); box('steel', x0 + .05, x1 - .05, y0 - .01, y0 + .075, z - .02, z + .028, 'fudb'); [box('steel', a, a + .075, GY if not half else GY, top - .28, z - .05, z + .045, 'flr') for a in (x0, x1 - .075)]; box('mould', x0 - .02, x1 + .02, top - .30, top, z - .02, z + .24, 'fdlr', b=.01); c = (x0 + x1) / 2; (not half) and (box('steel', c - .05, c + .05, y0 + .01, y0 + .05, z + .028, z + .044, 'fudlr'), box('gold', c - .022, c + .022, y0 - .035, y0 + .012, z + .034, z + .052, 'fudlr'))
def front(kind, x0, x1, hue, s, lod):
    """what stands at the back of the walk"""
    z = SHOP; w = x1 - x0; wall = 'w%d' % hue
    if kind == 'shut': rolling(x0 + .08, x1 - .08, GY, z, ('slat', 'slat2')[s % 2]); q(wall, (x0, SOF - .25, z), (x1, SOF - .25, z), (x1, SOF, z), (x0, SOF, z)); [box(wall, a, b, GY, SOF - .25, z - .05, z + .05, 'flr') for a, b in ((x0 - .02, x0 + .08), (x1 - .08, x1 + .02))]; return
    # a house's: a door of two leaves between two barred windows, a skirt of flowered tiles, lights over them all
    c = (x0 + x1) / 2; D = 1.5; d0, d1 = c - D / 2, c + D / 2; W0, W1 = x0 + .35, d0 - .30; tb = ('tgreen', 'tred', 'tblue', 'tbrown')[s % 4]; hd = GY + 2.25; tp = GY + 2.95
    for a, b in ((W0, W1), (2 * c - W1, 2 * c - W0)):
        sl = GY + .98; q(wall, (a, GY, z), (b, GY, z), (b, sl, z), (a, sl, z)); tiled('rose%d' % (s % 3), a + .04, b - .04, GY + .16, sl - .08, z + .006, .30) if not lod else None; edged('edge%d' % (s % 3), a, b, GY + .10, sl - .02, z + .010, .075) if not lod else None
        for X0, X1, Y0, Y1 in ((a, a + .07, sl, tp), (b - .07, b, sl, tp), (a, b, sl, sl + .07), (a, b, hd - .04, hd + .04), (a, b, tp - .07, tp)): box(tb, X0, X1, Y0, Y1, z - .06, z + .03, 'fudlr' if not lod else 'f')
        q('room' if s % 3 == 0 else 'pane', (a, sl, z - .05), (b, sl, z - .05), (b, tp, z - .05), (a, tp, z - .05)); n = int((b - a - .14) / .105); [S.cyl('white', (a + .07 + (i + .5) * (b - a - .14) / n, sl + .05, z + .0), (a + .07 + (i + .5) * (b - a - .14) / n, hd - .03, z + .0), .008, 6, caps=False) for i in range(n)] if not lod else None
        if not lod: [(box(tb, a + .07 + i * (b - a - .14) / 4 - .008, a + .07 + i * (b - a - .14) / 4 + .008, hd + .04, tp - .07, z - .045, z - .015, 'flr')) for i in range(1, 4)]
    for X0, X1, Y0, Y1 in ((d0 - .09, d0, GY, tp), (d1, d1 + .09, GY, tp), (d0, d1, hd - .04, hd + .04), (d0, d1, tp - .07, tp)): box(tb, X0, X1, Y0, Y1, z - .06, z + .035, 'fudlr')
    q('room' if s % 3 == 0 else 'pane', (d0, hd + .04, z - .05), (d1, hd + .04, z - .05), (d1, tp - .07, z - .05), (d0, tp - .07, z - .05))
    for s2 in (-1, 1):
        a, b = (d0, c - .003) if s2 < 0 else (c + .003, d1); q(tb, (a, GY + .02, z - .03), (b, GY + .02, z - .03), (b, hd - .04, z - .03), (a, hd - .04, z - .03)); [box(tb, a + .09, b - .09, y0, y1, z - .03, z - .012, 'fudlr') for y0, y1 in ((GY + .14, GY + .66), (GY + .78, GY + 1.34), (GY + 1.46, hd - .16))]; S.cyl('gold', (c + s2 * .06, GY + 1.06, z - .01), (c + s2 * .06, GY + 1.06, z + .03), .026, 10)
    for a, b in ((x0, W0), (W1, d0 - .09), (d1 + .09, 2 * c - W1), (2 * c - W0, x1)): q(wall, (a, GY, z), (b, GY, z), (b, tp, z), (a, tp, z))
    q(wall, (x0, tp, z), (x1, tp, z), (x1, SOF, z), (x0, SOF, z))
def onehouse(w, hue, s, kind, lod, lit=(), sign=None):
    """one house of the row, its middle at nought, the street before it"""
    x0, x1 = -w / 2, w / 2; wall = 'w%d' % hue; tb = ('tgreen', 'tred', 'tblue', 'tbrown')[s % 4]; t2 = ('tcream', 'tcream', tb)[s % 3]; z = .004; n = 3; ww = 1.05; P = (w - .5) / n; y0, sp, rise, top = .74, 2.34, .34, 3.02; C = [x0 + .25 + P * (i + .5) for i in range(n)]
    beam(x0, x1, z, lod); E = [x0] + [v for c in C for v in (c - ww / 2, c + ww / 2)] + [x1]
    for i in range(0, len(E), 2): q(wall, (E[i], .20, z), (E[i + 1], .20, z), (E[i + 1], top, z), (E[i], top, z))
    for i, c in enumerate(C):
        q(wall, (c - ww / 2, .20, z), (c + ww / 2, .20, z), (c + ww / 2, y0, z), (c - ww / 2, y0, z)); arched(c, y0, sp, ww, rise, top, z, wall, tb, t2, i in lit, lod); mould('mould', c - ww / 2 - .07, c + ww / 2 + .07, [(z, y0 - .075), (z + .05, y0 - .06), (z + .085, y0 - .03), (z + .085, y0), (z - .10, y0 + .008)], 'lr')
        (tiled('rose%d' % (s % 3), c - ww / 2 + .06, c + ww / 2 - .06, .27, y0 - .11, z + .008, .36), edged('edge%d' % (s % 3), c - ww / 2, c + ww / 2, .22, y0 - .085, z + .012, .05)) if not lod else None
    for i in range(n - 1): pilaster((C[i] + C[i + 1]) / 2, .20, top, .24, z, lod, tile='rose%d' % (s % 3) if not lod else None, out=.07)
    crown(x0, x1, z, tb, lod, wall); front(kind, x0 + .25, x1 - .25, hue, s, lod)
    if sign: box('tbrown', x0 + .55, x1 - .55, -.30, .30, z + .17, z + .235, 'fbudlr', b=.01); cell('board', sign, (x0 + .60, -.26, z + .238), (x1 - .60, -.26, z + .238), (x1 - .60, .26, z + .238), (x0 + .60, .26, z + .238))
def party(cx, hue, lod):
    """where two houses meet: the tall pilaster, the rain pipe, the post below"""
    pilaster(cx, .20, 3.02, .44, .004, lod, out=.12); pier(cx, 'w%d' % hue, lod); box('w%d' % hue, cx - .185, cx + .185, GY, SOF, SHOP - .06, SHOP + .11, 'flr', b=.01); S.cyl('pipe', (cx + .30, GY + .1, .07), (cx + .30, TOPY - .22, .07), .042, 8, caps=False); box('pipe', cx + .23, cx + .37, TOPY - .34, TOPY - .14, .02, .16, 'fulr'); [box('iron', cx + .25, cx + .35, y, y + .03, .0, .118, 'fudlr') for y in (-2.6, -.9, .9, 2.4)] if not lod else None
def hers():
    """her house: two tall windows upstairs (their frames and shutters are her own room's), the stair's small one, the coffee shop below and the street door beside it"""
    w = 7.6; x0, x1 = -3.8, 3.8; z = .006; wall = 'w0'; A_, B_, T_ = (-.05, 1.55), (-2.85, -1.25), (2.75, 3.40); ys, yh = .42, 2.95
    X = sorted([x0, x1, *A_, *B_, *T_]); beam(x0, x1, z, 0)
    for a, b in zip(X, X[1:]):
        o = (a, b) in (A_, B_); t = (a, b) == T_
        if not o and not t: q(wall, (a, .20, z), (b, .20, z), (b, 3.02, z), (a, 3.02, z)); continue
        lo, hi = (ys, yh) if o else (.9, 2.3); q(wall, (a, .20, z), (b, .20, z), (b, lo, z), (a, lo, z)); q(wall, (a, hi, z), (b, hi, z), (b, 3.02, z), (a, 3.02, z)); c = (a + b) / 2; d = .10
        for X0, X1 in ((a - d, a), (b, b + d)): box('mould', X0, X1, lo, hi, z, z + .035, 'flr'); box('mould', X0 + .03, X1 - .03, lo, hi, z + .035, z + .05, 'flr')
        mould('mould', a - d - .05, b + d + .05, [(z, hi), (z + .05, hi + .005), (z + .05, hi + .05), (z + .11, hi + .068), (z + .11, hi + .072)], 'lr') if 0 else box('mould', a - d, b + d, hi, min(hi + .07, 3.02), z, z + .05, 'fudlr'); mould('mould', a - d - .04, b + d + .04, [(z, lo - .085), (z + .05, lo - .07), (z + .10, lo - .035), (z + .10, lo), (z - .12, lo + .006)], 'lr')
        if o: tiled('rose1', a + .02, b - .02, .225, lo - .10, z + .008, .16); [q('mould', (x, lo, z - .20 if s > 0 else z), (x, lo, z if s > 0 else z - .20), (x, hi, z if s > 0 else z - .20), (x, hi, z - .20 if s > 0 else z)) for x, s in ((a, -1), (b, 1))]; q('mould', (a, hi, z - .20), (b, hi, z - .20), (b, hi, z), (a, hi, z))
        else: q('pane', (a, lo, z - .10), (b, lo, z - .10), (b, hi, z - .10), (a, hi, z - .10)); [box('tbrown', *e, z - .10, z - .06, 'fudlr') for e in ((a, a + .05, lo, hi), (b - .05, b, lo, hi), (a, b, lo, lo + .05), (a, b, hi - .05, hi), (a, b, 1.72, 1.76))]; [S.cyl('white', (a + .05 + i * (b - a - .1) / 5, lo, z - .04), (a + .05 + i * (b - a - .1) / 5, hi, z - .04), .007, 6, caps=False) for i in range(1, 5)]; [q('mould', (x, lo, z - .10 if s > 0 else z), (x, lo, z if s > 0 else z - .10), (x, hi, z if s > 0 else z - .10), (x, hi, z - .10 if s > 0 else z)) for x, s in ((a, -1), (b, 1))]
    pilaster(-.65, .20, 3.02, .34, z, 0, tile='rose1', out=.08); [pilaster(c, .20, 3.02, .26, z, 0, out=.08) for c in (-3.25, 2.14)]; crown(x0, x1, z, 'tred', 0, wall)
    # the coffee shop's board: lacquer in a gilt frame, its letters raised, two lamps leaning over it
    a, b = -2.72 - .65 + .0, 2.72 - .65; box('lac', a, b, -.31, .31, z + .165, z + .225, 'fudlr'); Z = z + .225
    for X0, X1, Y0, Y1 in ((a, b, .255, .31), (a, b, -.31, -.255), (a, a + .055, -.255, .255), (b - .055, b, -.255, .255)): box('gold', X0, X1, Y0, Y1, Z, Z + .022, 'fudlr', b=.006)
    S.text('gold', '咖 啡 店', F_ + 'Kopi.ttf', .36, ((a + b) / 2 - 1.15, -.165, Z), depth=.022, width=1.75); S.text('gold', 'KOPI', F_ + 'Jost.ttf', .40, ((a + b) / 2 + 1.35, -.145, Z), depth=.022, width=1.15, fat=.003)
    for c in ((a + b) / 2 - 1.5, (a + b) / 2 + 1.5): S.tube('iron', [(c, .40, z), (c, .52, z + .22), (c, .58, z + .48), (c, .50, z + .58)], .011, 6); S.lathe('enamel', (c, .44, z + .60), 'y', [(.085, -.04), (.08, -.025), (.045, .03), (.02, .06), (0, .065)], 14); S.lathe('bulb', (c, .425, z + .60), 'y', [(0, -.030), (.022, -.022), (.026, 0), (.014, .022), (0, .026)], 10)
    # below: the shop's open front with its shutter half down, and the bay of the street door
    L0, L1 = -3.65, 2.35; rolling(L0 + .02, L1 - .02, GY + 1.55, SHOP + .02, 'slat', half=True); q(wall, (x0 + .25, SOF - .25, SHOP), (L1, SOF - .25, SHOP), (L1, SOF, SHOP), (x0 + .25, SOF, SHOP))
    d0, d1, dh = 2.52, 3.60, GY + 2.135; e0, e1 = L1, x1 - .25      # (the leaf itself is the chapter's own: it opens)
    DOORZ = SHOP + .088      # (his own old wall there, a hand thick, stands behind it)
    box('wd', e0 - .012, e0 + .004, GY, SOF, SHOP - .06, DOORZ, 'lrf')      # (its edge, beside the shutter's rail)
    dw = 'wd'; q(dw, (e0, GY, DOORZ), (d0, GY, DOORZ), (d0, SOF, DOORZ), (e0, SOF, DOORZ)); 
    (d1 < e1) and q(dw, (d1, GY, DOORZ), (e1, GY, DOORZ), (e1, SOF, DOORZ), (d1, SOF, DOORZ)); tr = dh + .52; q(dw, (d0, tr, DOORZ), (d1, tr, DOORZ), (d1, SOF, DOORZ), (d0, SOF, DOORZ))
    for X0, X1, Y0, Y1 in ((d0 - .085, d0, GY, tr + .05), (d1, d1 + .085, GY, tr + .05), (d0, d1, dh, dh + .07), (d0, d1, tr - .02, tr + .05)): box('tdoor', X0, X1, Y0, Y1, DOORZ - .01, DOORZ + .075, 'fudlr', b=.004)
    q('fan', (d0, dh + .07, DOORZ - .002), (d1, dh + .07, DOORZ - .002), (d1, tr - .02, DOORZ - .002), (d0, tr - .02, DOORZ - .002)); [box('tdoor', d0 + i * (d1 - d0) / 6 - .010, d0 + i * (d1 - d0) / 6 + .010, dh + .07, tr - .02, DOORZ + .003, DOORZ + .028, 'flr') for i in range(1, 6)]; [box('tdoor', d0, d1, dh + .07 + .215, dh + .07 + .235, DOORZ + .003, DOORZ + .028, 'fud')]
    cell('board', 'no', (d1 - .36, tr + .10, DOORZ + .012), (d1 - .10, tr + .10, DOORZ + .012), (d1 - .10, tr + .26, DOORZ + .012), (d1 - .36, tr + .26, DOORZ + .012)); box('steel', e0 + .02, e0 + .15, GY + 1.30, GY + 1.52, DOORZ, DOORZ + .07, 'fudlr', b=.006); box('gap', e0 + .035, e0 + .135, GY + 1.455, GY + 1.468, DOORZ + .0705, DOORZ + .0715, 'f'); box('white', e0 + .06, e0 + .11, GY + 1.62, GY + 1.72, DOORZ, DOORZ + .018, 'fudlr', b=.004); S.cyl('tred', (e0 + .085, GY + 1.67, DOORZ + .018), (e0 + .085, GY + 1.67, DOORZ + .026), .012, 10)
    S.tube('pipe', [(e0 + .085, GY + 1.72, DOORZ + .012), (e0 + .085, SOF - .06, DOORZ + .012), (e1, SOF - .06, DOORZ + .012)], .010, 6)
def shop():
    """the coffee shop behind its half shut shutter: tiles to the shoulder, a counter, a cold cabinet, its board of drinks, marble tables"""
    L0, L1, Zb = -3.65, 2.35, SHOP - 5.15; y = GY; q('ftile', (L0, y, SHOP), (L1, y, SHOP), (L1, y, Zb), (L0, y, Zb)); q('soff', (L0, SOF - .02, Zb), (L1, SOF - .02, Zb), (L1, SOF - .02, SHOP), (L0, SOF - .02, SHOP))
    for m, a, b in (('shopw', y, y + 1.35), ('soff', y + 1.35, SOF)): q(m, (L0, a, Zb), (L1, a, Zb), (L1, b, Zb), (L0, b, Zb)); q(m, (L0, a, SHOP), (L0, a, Zb), (L0, b, Zb), (L0, b, SHOP)); q(m, (L1, a, Zb), (L1, a, SHOP), (L1, b, SHOP), (L1, b, Zb))
    box('tgreen', L0, L1, y + 1.33, y + 1.38, Zb, Zb + .012, 'fu'); [(S.lathe('tbrown', (a + math.cos(t) * .62, y, b + math.sin(t) * .62), 'y', [(.15, 0), (.13, .02), (.10, .22), (.15, .44), (.155, .46), (0, .47)], 12)) for a, b in ((-2.5, SHOP - .95), (.95, SHOP - 1.05)) for t in (.4, 2.4, 4.3)]; box('shopw', -2.4, 1.2, y, y + .98, Zb + .18, Zb + .82, 'fulr'); box('white', -2.45, 1.25, y + .98, y + 1.03, Zb + .15, Zb + .86, 'fudlr', b=.006); cell('cab', 'cab', (1.45, y + .20, Zb + .55), (2.15, y + .20, Zb + .55), (2.15, y + 1.75, Zb + .55), (1.45, y + 1.75, Zb + .55)); [box('steel', *e, Zb + .54, Zb + .57, 'fudlr') for e in ((1.42, 1.46, y + .16, y + 1.79), (2.14, 2.18, y + .16, y + 1.79), (1.42, 2.18, y + 1.75, y + 1.79), (1.42, 2.18, y + .16, y + .20))]; box('white', 1.40, 2.20, y, y + 1.95, Zb + .05, Zb + .54, 'flru'); cell('board', 'menu', (-1.5, y + 1.75, Zb + .02), (.3, y + 1.75, Zb + .02), (.3, y + 2.95, Zb + .02), (-1.5, y + 2.95, Zb + .02))
    box('tube', -.85 - .6, -.85 + .6, SOF - .10, SOF - .075, SHOP - 2.36, SHOP - 2.33, 'fdlrb'); [(S.lathe('white', (a, y + .74, b), 'y', [(.38, 0), (.38, .028), (0, .03)], 24), S.cyl('tbrown', (a, y, b), (a, y + .74, b), .045, 8), box('tbrown', a - .22, a + .22, y, y + .05, b - .03, b + .03, 'fulrb')) for a, b in ((-2.5, SHOP - .95), (.95, SHOP - 1.05), (-.7, SHOP - 2.9))]
def street():
    ZE = 40.6; X = lambda u: u - 3.0      # (the row's own face is at nought here; the road before it)
    # the walk, its ceiling; the drain and the granite kerb; the road
    for a, b, k in ((-12, 9, 2.4), (-ZE, -12, .7), (9, ZE, .7)): S.lm = k; q('five', (a, GY, 0), (b, GY, 0), (b, GY, SHOP), (a, GY, SHOP)); S.lm = k * .5; q('soff', (a, SOF - .002, SHOP), (b, SOF - .002, SHOP), (b, SOF - .002, -.001), (a, SOF - .002, -.001))
    for a, b in ((-ZE, -12), (-12, 9), (9, ZE)):
        S.lm = .8 if a == -12 else .3; q('drain', (a, GY - .12, .40), (b, GY - .12, .40), (b, GY - .12, .06), (a, GY - .12, .06)); n = int((b - a) / 1.0); [box('kerb', a + i * (b - a) / n + .004, a + (i + 1) * (b - a) / n - .004, GY - .16, GY - .02, .40, .56, 'fubl' if a == -12 else 'fu', b=.012 if a == -12 else 0) for i in range(n)]; box('kerb', a, b, GY - .14, GY, .0, .06, 'fu')
        if a == -12: [box('iron', a + i * .036, a + i * .036 + .010, GY - .035, GY - .02, .055, .405, 'ufl') for i in range(int((b - a) / .036))] if 0 else [box('steel', a + .6 + i * 2.0, a + 1.6 + i * 2.0, GY - .04, GY - .022, .06, .40, 'uf') for i in range(0)] + [box('steel', a + .004 + i * .5, a + .496 + i * .5, GY - .045, GY - .024, .062, .398, 'uf') for i in range(42)] + [box('gap', a + .05 + i * .5 + j * .1, a + .085 + i * .5 + j * .1, GY - .0238, GY - .0235, .09, .37, 'u') for i in range(42) for j in range(5)]
        S.lm = .55 if a == -12 else .22; q('road', (a, GY - .15, 11.1 - .55), (b, GY - .15, 11.1 - .55), (b, GY - .15, .56), (a, GY - .15, .56)); [q('yel', (a, GY - .147, .55 + o + .09), (b, GY - .147, .55 + o + .09), (b, GY - .147, .55 + o), (a, GY - .147, .55 + o)) for o in (.25, .42)]
    S.lm = .3; [q('line', (x, GY - .147, 5.61), (x + 3, GY - .147, 5.61), (x + 3, GY - .147, 5.49), (x, GY - .147, 5.49)) for x in np.arange(-36, 36, 6.0)]; S.lm = 1
def putat(since, zc, n, far=False):
    """a house built facing +z, set in the chapter's street"""
    S.moved(since, turn=(0, 90 if n > 0 else -90, 0), at=(3.0 if n > 0 else 14.1, 0, zc))
NEAR = [(-37.45 - 3, 6), (-31.45 - 3, 6), (-25.45 - 3, 6), (-19.45 - 3, 6), (-13.45 - 3, 6), (-7.45 - 3 + 3, 6)]
def build():
    # the near row, from hers outward; x here runs the other way from the chapter's z
    zs = []; z = -4.45
    while z > -40: zs.append((z - 3.0, 6.0)); z -= 6
    up = []; z = 3.15
    while z + 6 < 41: up.append((z + 3.0, 6.0)); z += 6
    n = len(S.C); S.lm = 1.9; hers(); S.lm = 1.0; putat(n, -.65, 1); n = len(S.C); S.lm = .9; shop(); S.lm = 1; putat(n, -.65, 1)
    kinds = ('shut', 'shut', 'house', 'shut', 'house', 'shut')
    for i, (zc, w) in enumerate(zs): n = len(S.C); lod = 0 if i < 2 else 1; S.lm = (1.5, 1.0, .45, .32, .26, .22)[i]; onehouse(w, (1, 3, 2, 5, 4, 0)[i], i + 1, kinds[i], lod, lit=((1,), (), (0, 2), (1,), (), (2,))[i], sign=('sign0', 'sign1', None, 'sign2', None, 'sign3')[i]); putat(n, zc, 1)
    for i, (zc, w) in enumerate(up): n = len(S.C); lod = 0 if i < 1 else 1; S.lm = (1.3, .6, .32, .26, .22, .2)[min(i, 5)]; onehouse(w, (2, 5, 1, 4, 3, 0)[i % 6], i + 2, ('shut', 'house', 'shut', 'shut', 'house', 'shut')[i % 6], lod, lit=((0,), (1, 2), (), (2,), (), (1,))[i % 6], sign=('sign4', None, 'sign1', 'sign3', None, 'sign2')[i % 6]); putat(n, zc, 1)
    for i, e in enumerate([-4.45 - 6 * k for k in range(7)] + [3.15 + 6 * k for k in range(7)]):
        if abs(e) > 41: continue
        n = len(S.C); lod = 0 if -11 < e < 10 else 1; S.lm = 1.4 if not lod else .35; party(0, 0 if e in (-4.45, 3.15) else i % 5, lod); putat(n, e, 1)
    # the row across the road
    zz = [e for e in [3.15 + 6 * k for k in range(-7, 7)]]; 
    for i, e in enumerate(np.arange(-40.45, 39, 6.0)): n = len(S.C); S.lm = .42 if -14 < e < 12 else .22; onehouse(6.0, (4, 2, 5, 1, 3, 0)[i % 6], i, ('shut', 'house', 'shut')[i % 3], 1, lit=((1,), (), (0, 2), (), (2,), (0,), ())[i % 7], sign=('sign2', None, 'sign0', 'sign3', None, 'sign4', 'sign1')[i % 7]); party(3.0, i % 5, 1); putat(n, e + 3.0, -1)
    # the walk's lamps, where they hang today; and the far walk's
    n = len(S.C); S.lm = 1.6; 
    for zl in (-3.10, -7.45, -13.45, -19.45, -25.45, -31.45, 6.15, 12.15, 18.15, 24.15): lamp(-zl, -1.27)
    putat(n, 0, 1); n = len(S.C); S.lm = .8; [lamp(zl, -1.0) for zl in np.arange(-37.45, 38, 12.0)]; putat(n, 0, -1)
    # what stands about: plants in their pots by the posts, crates by the shop's rail, a stool left out, an aerial or two against the sky
    n = len(S.C); pl = lambda f, x, z, h, ry, t: S.model(f, PH + f + '/' + f + '.gltf', at=(x, GY, z), turn=(0, ry, 0), h=h, tris=t, lm=1.0, px=512)
    pl('potted_plant_02', 4.02, -.30, .86, 40, 2600); pl('potted_plant_01', -3.62, -.26, 1.05, 200, 2600); pl('potted_plant_04', 10.02, -.30, .42, 10, 1400); pl('potted_plant_02', -8.70, -.30, .8, 120, 1600)
    [S.model('crate', PH + 'plastic_crate_01/plastic_crate_01.gltf', at=(-2.46, GY + i * .262, -1.52), turn=(0, (4, -3, 6)[i], 0), h=.26, tris=900, lm=1.0, px=512) for i in range(3)]; S.model('chair', PH + 'plastic_monobloc_chair_01/plastic_monobloc_chair_01.gltf', at=(8.95, GY, -1.42), turn=(0, 24, 0), h=.82, tris=1500, lm=1.0, px=512); S.model('crate', PH + 'plastic_crate_01/plastic_crate_01.gltf', at=(9.7, GY, -1.5), turn=(0, 86, 0), h=.26, tris=900, lm=1.0, px=512)
    for X, Zr in ((5.6, -5.4), (-5.2, -4.6)):
        y = TOPY + 2.4; S.cyl('steel', (X, y - .4, Zr), (X, y + 1.9, Zr), .016, 6, caps=False); S.cyl('steel', (X - .05, y + 1.72, Zr - .75), (X - .05, y + 1.72, Zr + .65), .010, 5, caps=False); [S.cyl('steel', (X - .05 - l, y + 1.72, Zr - .7 + i * .22), (X - .05 + l, y + 1.72, Zr - .7 + i * .22), .006, 5, caps=False) for i, l in enumerate((.20, .22, .25, .28, .32, .36, .40))]
    putat(n, 0, 1)
    n = len(S.C); street(); putat(n, 0, 1); n = len(S.C); S.lm = .3; q('five', (-40.6, GY, 0), (40.6, GY, 0), (40.6, GY, SHOP), (-40.6, GY, SHOP)); q('soff', (-40.6, SOF - .002, SHOP), (40.6, SOF - .002, SHOP), (40.6, SOF - .002, 0), (-40.6, SOF - .002, 0)); box('kerb', -40.6, 40.6, GY - .16, GY, .0, .55, 'fu'); putat(n, 0, -1)
    # street lamps' heads, where his stand; the two ends of the street closed by blocks
    S.lm = .4; [box('sod', x - .16, x + .16, GY + 6.52, GY + 6.56, z - .34, z + .34, 'd') for x, z in ((5.45, -24), (5.45, 9.5), (5.45, 30), (11.65, -10), (11.65, 15))]
    for s, zE in ((1, -40.9), (-1, 39.7)):
        for i in range(5): n = len(S.C); S.lm = .18; onehouse(6.0, (3, 1, 4, 2, 5)[i], i + 3, 'shut', 1, lit=((1,), (), (0,), (), (2,))[i]); S.moved(n, turn=(0, 0 if s > 0 else 180, 0), at=(-3.5 + i * 6.0, 0, zE))
    S.lm = 1.0
    for i, c in enumerate(S.C): P = c[1]; m = P.mean(0); near = m[0] < 6.5 and -12.5 < m[2] < 9.6 and c[0] not in ('road',); S.C[i] = (*c[:6], 0 if near else 1, c[7])
def outside():
    """(no light comes through the houses: their backs, her own rooms' walls, and the leaf of her street door, which are the chapter's own or are never seen)"""
    S.page = 9; lo, hi = GY - .2, TOPY + 1.0; y0, y1 = -.16, 3.5
    wall = lambda a, b, h=hi: (q('gap', a, b, (b[0], h, b[2]), (a[0], h, a[2])), q('gap', b, a, (a[0], h, a[2]), (b[0], h, b[2])))
    for a, b in ((-42, -4.45), (3.15, 42)): wall((.55, lo, a), (.55, lo, b))
    wall((-4.4, lo, -4.45), (-4.4, lo, 3.15)); [(wall((-4.4, lo, z), (1.10, lo, z), SOF), wall((-4.4, -.16, z), (2.94, -.16, z), TOPY - .1)) for z in (-4.45, 3.15)]; wall((.55, 3.5, -4.45), (.55, 3.5, 3.15)); wall((16.6, lo, -42), (16.6, lo, 42)); [q('gap', *v) for v in (((-4.4, y0, 3.15), (2.94, y0, 3.15), (2.94, y0, -4.45), (-4.4, y0, -4.45)), ((-4.4, y0, -4.45), (2.94, y0, -4.45), (2.94, y0, 3.15), (-4.4, y0, 3.15)), ((-4.4, y1, -4.45), (2.94, y1, -4.45), (2.94, y1, 3.15), (-4.4, y1, 3.15)), ((-4.4, y1, 3.15), (2.94, y1, 3.15), (2.94, y1, -4.45), (-4.4, y1, -4.45)))]
    [q('gap', *v) for v in (((1.15, GY, -4.27), (1.15, GY, -3.14), (1.15, GY + 2.15, -3.14), (1.15, GY + 2.15, -4.27)), ((1.15, GY, -3.14), (1.15, GY, -4.27), (1.15, GY + 2.15, -4.27), (1.15, GY + 2.15, -3.14)))]
S.evened = .2
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 1.0; SKYF = G + 'dusk.hdr'; PAGES = 2; TOP = 2.2; OUT, KEY = 'row', 'ph_row'; ENV = [(6.5, -1.6, -1.0)]; ENVX = .2; EXP = 2.0
SIZES = {'rowprint.png': (2048, 2048), 'rowfloor.png': (256, 256), 'fiveft.png': (256, 256), **{k: (1024, 1024) for k in ('painted_plaster_wall_diff_1k.jpg', 'clay_roof_tiles_03_diff_1k.jpg', 'asphalt_02_diff_1k.jpg')}, **{k: (512, 512) for k in ('painted_plaster_wall_nor_gl_1k.jpg', 'clay_roof_tiles_03_nor_gl_1k.jpg', 'asphalt_02_nor_gl_1k.jpg', 'granite_wall_diff_1k.jpg', 'granite_wall_nor_gl_1k.jpg', 'worn_planks_diff_1k.jpg', 'plastered_wall_04_diff_1k.jpg')}}
def L(px, py, pz, zx, zy, zz): return (px, py, pz), (px - zx, py - zy, pz - zz)
CAM = dict(s0=L(12.2962, 2.7397, .8413, .9861, -.1395, .09), s1=L(11.7273, 2.4543, .788, .9843, -.1354, .1136), s2=L(9.6905, 1.4325, .5971, .9684, -.1154, .2209), s3=L(6.9669, .0662, .3419, .8913, -.0662, .4485), s4=L(4.334, -1.2546, .0953, .6324, .0274, .7742), s5=L(2.5693, -2.1398, -.0701, .2913, .1094, .9503), s6=L(2.9665, -2.2271, -1.1477, .5645, .0746, .822))
C = {**CAM, **{k + 'W': v for k, v in CAM.items()}, 'far': ((-1.5, 1.6, .4), (8, 1.1, .2)), 'farW': ((-1.5, 1.6, .4), (8, 1.1, .2)), 'strW': ((8.5, -2.2, 14), (6.5, -1.2, -10))}
if __name__ == '__main__': run(globals())
