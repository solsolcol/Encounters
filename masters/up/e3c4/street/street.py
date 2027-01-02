"""street.py · THE CHINATOWN STREET OUTSIDE THE OLD ANTIQUE SHOP, A REAL ONE (2 Jan 2027, Chad's R391 "I still dont see a big enough visual upgrade you promised", R392, R344, R323). Episode 3 chapter 4: two rows of shophouses over the road from one another, seen from inside the shop by day, and walked along under its five-foot way at dusk and in the evening.
Every house stands where his stood: as wide, as many floors, of his plaster's colour and his shutters', under his shops' names (houses.json: as the chapter itself deals them). What each is made of is the thing itself, from photographs of conserved ones (Canon Singapore's "An Architectural Heritage Tour Through Photography": Keong Saik, Erskine, Bukit Pasoh
and Neil Road, a five-foot way with its tiles; the conservation office's pages; looked at, never committed): the early kind with square windows and louvred shutters swung open on white balusters; the late kind, arches with coloured fanlights, pilasters and flowered tiles; the one of the thirties, steel casements under a ledge and a stepped parapet with its year.
The houses' parts are those of the row that opens episode 5 (masters/up/e5c1/row/row.py). Its light is followed for three hours apart: the afternoon's sky and sun, and (NIGHTS=1) the lamps under the ways' ceilings, on their poles and behind the windows.
   python street.py look|bake|out|env|behind [camera ..]"""
import os, sys, json, math, random
D9 = os.path.dirname(os.path.abspath(__file__)); ROW = '/home/user/Encounters/masters/up/e5c1/row/row.py'; __file__ = ROW; src_ = open(ROW, encoding='utf-8').read(); exec(compile(src_[:src_.index('def hers():')], 'row.py', 'exec'), globals()); __file__ = D9 + '/street.py'
# WHAT A PHONE CAN SEE (2 Jan 2027: the whole street was 219,000 triangles, a third of it in houses 35 to 75 metres from anywhere he stands, where a moulding of three centimetres is thinner than a point of the screen). FAR9: how far off a house is: 0 where he walks, 1 down to some 25 metres, 2 beyond: no cut edges from 1 on, and at 2 no face thinner than a hand seen on its edge, a moulding by its outline
FAR9 = 0; box0, mould0 = box, mould
def box(m, x0, x1, y0, y1, z0, z1, f='fbudlr', b=0.0, mats=None):
    if FAR9 == 2: w, h, d = abs(x1 - x0), abs(y1 - y0), abs(z1 - z0); f = ''.join(k for k in f if (k in 'fb' and min(w, h) > .018) or (k in 'ud' and d > .12) or (k in 'lr' and d > .12 and h > .3)); f = f.replace('b', '') if 'f' in f else f
    if f: box0(m, x0, x1, y0, y1, z0, z1, f, 0.0 if FAR9 else b, mats)
def mould(m, x0, x1, prof, ends=''):
    if FAR9 and len(prof) > 3: k = max(range(1, len(prof) - 1), key=lambda i: prof[i][0] * 1000 + prof[i][1]); L = [prof[0], (prof[k][0], prof[0][1] + .35 * (prof[k][1] - prof[0][1])), prof[k], prof[-1]] if FAR9 == 1 else [prof[0], prof[k], prof[-1]]; prof = L; ends = '' if FAR9 == 2 else ends
    mould0(m, x0, x1, prof, ends)
H = json.load(open(D9 + '/houses.json')); G = '/home/user/gm/'; T1 = '/home/user/tx/'; HEX = lambda v: '#%06x' % v
SIGNS = [('新华茶室', 'SIN WAH KOPITIAM', '#a8160e', '#ffd860', '#ffe9b0'), ('万兴百货 24小时', 'BAN HIN MINIMART · OPEN 24 HOURS', '#f4f6f8', '#c41a10', '#1a3a8a'), ('合兴五金', 'HUP HING HARDWARE', '#141414', '#e0b04a', '#e0b04a'), ('顺利药行', 'SOON LEE MEDICAL HALL', '#1e5a3a', '#f4f0e0', '#f4f0e0'), ('金星理发室', 'KIM SENG BARBER', '#f2f2ee', '#1a3a8a', '#c41a10'), ('协和布行', 'HIAP HOE TEXTILES', '#141414', '#e0b04a', '#e0b04a'),
         ('福记鸡饭', 'HOCK KEE CHICKEN RICE', '#b8241a', '#ffe070', '#ffffff'), ('东方照相馆', 'TONG FONG PHOTO STUDIO', '#f4f2ea', '#b01c14', '#202020'), ('和平金庄', 'WO PENG GOLDSMITH', '#8a1410', '#f0c860', '#f0c860'), ('南洋印务', 'NAN YANG PRINTING PRESS', '#1e4a6a', '#f4f0e0', '#f4f0e0'), ('永安当', 'WING ON PAWNSHOP', '#141414', '#e0b04a', '#e0b04a'), ('大同电器', 'TAI TONG ELECTRICAL', '#f2f2ee', '#1a4a9a', '#1a4a9a'),
         ('仁爱诊所', 'JIN AI CLINIC · 24 HR', '#f6f8f6', '#1a7a4a', '#1a7a4a'), ('长春堂中医', 'CHEONG CHUN TONG · TCM', '#2a1a10', '#e0b04a', '#e0b04a'), ('美华眼镜', 'MEI HUA OPTICAL', '#f2f2ee', '#c41a10', '#202020'), ('振兴海味', 'CHIN HIN DRIED GOODS', '#b8241a', '#ffe070', '#ffffff')]      # (his own shops, his own colours: STREET_SIGNS)
def prints2():
    """the shops' boards, two hanging signs, the parapets' years, the goods of the minimart"""
    from PIL import Image, ImageDraw, ImageFont; W = Image.new('RGB', (2048, 2048), (220, 216, 204)); d = ImageDraw.Draw(W); r = random.Random(4); C = {}
    def cell(n, x, y, w, h): C[n] = (x / 2048, 1 - (y + h) / 2048, (x + w) / 2048, 1 - y / 2048); return x, y, w, h
    def K(s): f = ImageFont.truetype(F_ + 'NotoSansSC.ttf', s); f.set_variation_by_axes([800]); return f
    def fit(t, mk, s, w):
        while d.textlength(t, font=mk(s)) > w and s > 12: s -= 2
        return mk(s)
    J = lambda s: ImageFont.truetype(F_ + 'Jost.ttf', s)
    for i, (zh, en, bg, fg, f2) in enumerate(SIGNS):
        x, y, w, h = cell('s%d' % i, (i % 2) * 1024 + 2, (i // 2) * 152 + 2, 1020, 148); d.rectangle((x, y, x + w, y + h), fill=bg); d.rectangle((x + 9, y + 9, x + w - 9, y + h - 9), outline=fg, width=4); d.text((x + w / 2, y + 60), ' '.join(zh) if len(zh) < 7 else zh, font=fit(' '.join(zh) if len(zh) < 7 else zh, K, 78, 940), fill=fg, anchor='mm'); d.text((x + w / 2, y + 122), en, font=fit(en, J, 30, 940), fill=f2, anchor='mm')
    for i, yr in enumerate(('1931', '1938', '1949')): x, y, w, h = cell('y%d' % i, 2 + i * 420, 1222, 410, 150); d.rectangle((x, y, x + w, y + h), fill=(232, 228, 214)); d.text((x + w / 2 + 3, y + 79), yr, font=J(112), fill=(252, 250, 242), anchor='mm'); d.text((x + w / 2, y + 76), yr, font=J(112), fill=(118, 112, 98), anchor='mm')
    x, y, w, h = cell('b0', 1290, 1222, 200, 600); d.rectangle((x, y, x + w, y + h), fill=(232, 184, 74)); d.rectangle((x + 8, y + 8, x + w - 8, y + h - 8), outline=(138, 20, 16), width=7); d.ellipse((x + 28, y + 30, x + w - 28, y + 30 + w - 56), fill=(184, 22, 14)); d.text((x + 100, y + 102), '当', font=K(92), fill=(255, 233, 160), anchor='mm'); [d.text((x + 100, y + 250 + i * 112), c, font=K(84), fill=(138, 20, 16), anchor='mm') for i, c in enumerate('永安')]; d.text((x + 100, y + 480), 'PAWN', font=J(48), fill=(138, 20, 16), anchor='mm')
    x, y, w, h = cell('b1', 1500, 1222, 200, 600); d.rectangle((x, y, x + w, y + h), fill=(30, 106, 68)); d.rectangle((x + 8, y + 8, x + w - 8, y + h - 8), outline=(240, 232, 200), width=7); [d.text((x + 100, y + 90 + i * 136), c, font=K(88), fill=(244, 240, 224), anchor='mm') for i, c in enumerate('顺利药行')]
    for n, X in (('g0', 2), ('g1', 640)):      # shelves of goods
        x, y, w, h = cell(n, X, 1380, 630, 660); d.rectangle((x, y, x + w, y + h), fill=(206, 210, 212))
        for row in range(5):
            Y = y + row * 132; d.rectangle((x, Y + 118, x + w, Y + 130), fill=(236, 238, 240)); q = x + 6
            while q < x + w - 30:
                c = r.choice([(196, 40, 36), (36, 110, 66), (228, 168, 44), (32, 80, 156), (236, 236, 230), (110, 60, 30), (232, 118, 40), (84, 160, 196), (208, 84, 130)]); t = r.randint(18, 40); k = r.randint(56, 104); m = r.randint(2, 4)
                for _ in range(m):
                    if q + t > x + w - 6: break
                    d.rounded_rectangle((q, Y + 118 - k, q + t, Y + 118), 4, fill=c); d.rectangle((q + 3, Y + 118 - k * .66, q + t - 3, Y + 118 - k * .34), fill=tuple(min(255, v + 70) for v in c)); q += t + 2
                q += 3
    W.save(G + 'chtprint.png'); return C
P2 = prints2()
def prints3():
    """(2 Jan 2027: the lit windows were one flat colour, a blank card across the road by night) what one sees of an upstairs room from the street, in the evening: curtains drawn with the lamp behind them, curtains half open on a wall and a ceiling with its tube, a roller blind two thirds down; for the wide steel ones the ceiling and the upper shelves of a workroom (the tailor's of masters/up/e4c2/shop), and blinds"""
    from PIL import ImageDraw, ImageFilter; W, H_ = 2048, 1024; A3 = np.zeros((H_, W, 3)); r3 = np.random.default_rng(41); C3 = {}
    def folds(w, h, col, n, k, lampy=.34):
        x = np.linspace(0, 1, w)[None, :]; y = np.linspace(0, 1, h)[:, None]; ph = r3.uniform(0, 6.28, 5); wav = np.sin(x * 6.283 * n + .5 * np.sin(y * 2.2 + ph[0]) + ph[1]) * .5 + np.sin(x * 6.283 * n * 1.73 + ph[2] + .7 * y) * .27 + np.sin(x * 6.283 * n * .41 + ph[3]) * .30; sh = .78 + .24 * wav; glow = np.exp(-(((x - r3.uniform(.35, .65)) / .55) ** 2 + ((y - lampy) / .62) ** 2)); v = (sh * (.30 + .85 * glow) * k)[..., None]; hem = np.clip((1 - y) / .03, .45, 1)[..., None]; return v * np.asarray(col)[None, None, :] * hem
    R4, R6 = Image.open(G + 'rooms.png').convert('RGB'), Image.open(G + 'osrooms.png').convert('RGB')      # (rooms painted for the Golden Mile's shops and for the shops round the amulet shop: here their walls, ceilings and lamps, out of focus behind old glass)
    def room(w, h, box9, tint9, k, blur=1.3, im=R4): a = np.asarray(im.crop(box9).resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur)), float) / 255; return lin01(a) * np.asarray(tint9)[None, None, :] * k
    massage, travel = (1024, 768), (1024, 0)
    def put(name, x, y, im): h, w = im.shape[:2]; A3[y:y + h, x:x + w] = im; C3[name] = ((x + 3) / W, 1 - (y + h - 3) / H_, (x + w - 3) / W, 1 - (y + 3) / H_)
    N = [('#f3d9a8', 3.6, .92), ('#e9c9a0', 4.4, .74), ('#cfe0c8', 3.2, .66), ('#f0b98a', 4.0, .80)]
    for i, (c, n, k) in enumerate(N): put('n%d' % i, i * 256, 512, folds(256, 512, lin(c), n, k))
    for i, (c, bx, tt, op) in enumerate((('#f1d6a6', (massage[0] + 20, massage[1] + 10, massage[0] + 330, massage[1] + 630), (1.1, .92, .72), .46), ('#d9b48c', (travel[0] + 300, travel[1] + 5, travel[0] + 620, travel[1] + 645), (1.0, .98, .92), .56))):
        g = room(256, 512, bx, tt, 1.05); f = folds(256, 512, lin(c), 4.2, .74); a = int(256 * (1 - op) / 2); g[:, :a] = f[:, :a]; g[:, 256 - a:] = f[:, 256 - a:]; g[:, a:a + 5] *= .55; g[:, 251 - a:256 - a] *= .55; put('n%d' % (4 + i), 1024 + i * 256, 512, g)
    g = room(256, 512, (massage[0] + 690, massage[1] + 60, massage[0] + 1020, massage[1] + 720), (1.05, .94, .78), 1.0); b = int(512 * .62); f = folds(256, b, lin('#efe0bd'), .01, .86, .5); g[:b] = f; g[b - 7:b] *= .5; put('n6', 1536, 512, g); g = room(256, 512, (20, 30, 340, 670), (1.05, .96, .80), 1.0, 1.6, R6); leafy = Image.new('L', (256, 512), 0); dr = ImageDraw.Draw(leafy); rp = random.Random(5); [dr.line((128 + rp.uniform(-20, 20), 512, 128 + math.sin(t) * 105, 512 - abs(math.cos(t)) * rp.uniform(90, 190)), fill=255, width=7) for t in [rp.uniform(-1.3, 1.3) for _ in range(26)]]; g[np.asarray(leafy.filter(ImageFilter.GaussianBlur(1.6))) > 90] *= (.10, .16, .10); put('n7', 1792, 512, g)
    im = Image.open(G + 'osrooms.png').convert('RGB'); ow, oh = im.size; t_ = im.crop((int(ow * .5), int(oh * .505), ow, int(oh * .505 + oh * .165))).resize((1024, 512), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2)); a = lin01(np.asarray(t_, float) / 255); put('w0', 0, 0, a * np.asarray((1.06, .98, .84))[None, None, :] * .95)
    g = room(1024, 512, (travel[0] + 10, travel[1] + 2, travel[0] + 1014, travel[1] + 504), (1.04, .98, .88), .95); y = np.arange(512)[:, None]; sl = ((y % 22) < 17); bl = np.repeat((np.where(sl, .74 - .010 * (y % 22), .30))[..., None], 1024, 1) * lin('#efdcae')[None, None, :] * 1.05; cut = [330, 210, 400, 300]; [g.__setitem__((slice(0, cut[i]), slice(i * 256 + 3, i * 256 + 253)), bl[:cut[i], i * 256 + 3:i * 256 + 253]) for i in range(4)]; put('w1', 1024, 0, g)
    out = np.clip(A3, 0, 1); out = np.where(out <= .0031308, out * 12.92, 1.055 * np.power(np.maximum(out, 1e-6), 1 / 2.4) - .055); Image.fromarray((out * 255 + .5).astype(np.uint8)).save(G + 'chtnight.png'); return C3
lin01 = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4)
P3 = prints3()
def histile():
    """HIS OWN FLOOR (src/chapters/e3/e3c4.js, makePeranakanTiles): a red flower of eight petals in every tile, green between them, blue rings meeting at the corners, on cream; here sixteen tiles of twenty centimetres, each fired a little otherwise, joints, chips, and the walk worn down the middle of it"""
    from PIL import ImageDraw; T = 512; n = 4; im = Image.new('RGB', (n * T, n * T)); rt = random.Random(83); HX = lambda h, k: tuple(int(max(0, min(255, int(h[i:i + 2], 16) * k))) for i in (1, 3, 5))
    for i in range(n):
        for j in range(n):
            k = rt.uniform(.90, 1.05); t = Image.new('RGB', (T, T), HX('#efe6d2', k)); d = ImageDraw.Draw(t); u = T / 128
            for r, c in ((30, '#2f6a7a'), (18, '#efe6d2')): [d.ellipse((x - r * u, y - r * u, x + r * u, y + r * u), fill=HX(c, k)) for x in (0, T) for y in (0, T)]
            for m, off, a9, b9, c, a0 in ((8, 24, 16, 7, '#b8342a', 0), (4, 44, 11, 5, '#3e8a52', math.pi / 4)):
                for p in range(m):
                    a = a0 + p * 2 * math.pi / m; cx, cy = T / 2 + math.cos(a) * off * u, T / 2 + math.sin(a) * off * u; d.polygon([(cx + math.cos(a) * math.cos(s) * a9 * u - math.sin(a) * math.sin(s) * b9 * u, cy + math.sin(a) * math.cos(s) * a9 * u + math.cos(a) * math.sin(s) * b9 * u) for s in [q_ * math.pi / 14 for q_ in range(28)]], fill=HX(c, k))
            d.ellipse((T / 2 - 10 * u, T / 2 - 10 * u, T / 2 + 10 * u, T / 2 + 10 * u), fill=HX('#e8b84a', k)); d.rectangle((4 * u, 4 * u, T - 4 * u, T - 4 * u), outline=HX('#2f6a7a', k), width=int(3 * u)); g = int(1.1 * u); d.rectangle((0, 0, T, g), fill=(106, 100, 88)); d.rectangle((0, 0, g, T), fill=(106, 100, 88)); d.rectangle((0, T - g, T, T), fill=(106, 100, 88)); d.rectangle((T - g, 0, T, T), fill=(106, 100, 88)); im.paste(t, (i * T, j * T))
    a = np.asarray(im.resize((1024, 1024), Image.LANCZOS), float); r9 = np.random.default_rng(6); f = sum(np.kron(r9.normal(0, 1, (1024 // c, 1024 // c)), np.ones((c, c))) * w for c, w in ((2, .010), (4, .012), (16, .014), (64, .020))); a = a * (1 + f)[..., None]; chips = r9.random((256, 256)) > .9975; chips = np.kron(chips, np.ones((4, 4))) > 0; a[chips] = a[chips] * .6 + 60; Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(G + 'chtfive.png')
histile()
def nightpane(a, b, y0, y1, z, wide=False, i=0):
    """a lit window: by day the pane is there as any other's; by night what stands behind it, laid a finger in front of the pane (the game shows it only then)"""
    if os.environ.get('DAYW'): return      # (a picture of the street by day)
    x0, v0, x1, v1 = P3['w%d' % (i % 2) if wide else 'n%d' % (i % 8)]; q('nitw', (a, y0, z), (b, y0, z), (b, y1, z), (a, y1, z), uv=[(x0, v0), (x1, v0), (x1, v1), (x0, v1)])
M.update(nitw=dict(tex=G + 'chtnight.png', uv='cell', unlit=True, glow=1.0, lamp=1.15, nlamp=3.0, seen=1.15, night=1), cht=dict(tex=G + 'chtprint.png', uv='cell', rough=.5, dirt=.15), goods=dict(tex=G + 'chtprint.png', uv='cell', rough=.5, dirt=.1), steelw=dict(col=tuple(lin('#3b4247')), rough=.45, metal=.3, dirt=.2), dark=dict(col=(.020, .021, .024), rough=.9, dirt=0), cloth=dict(col=tuple(lin('#d8d4c8')), rough=.95, dirt=.1), balu=dict(tex=PL, tile=(1.4, 1.4), col=tint('#eeeae0', PL), rough=.7, dirt=.3), grass=dict(tex=T1 + 'grass_path_2_diff.jpg', nor=T1 + 'grass_path_2_nor_gl.jpg', bump=.8, tile=(2.0, 2.0), col=(.80, .92, .62), rough=.95, dirt=.3),
         walk=dict(tex=T1 + 'red_brick_pavers_diff.jpg', nor=T1 + 'red_brick_pavers_nor_gl.jpg', bump=.6, tile=(1.6, 1.6), col=(.95, .90, .86), rough=.8, dirt=.45), terr=dict(tex=T1 + 'terrazzo_tiles_diff.jpg', tile=(1.2, 1.2), rough=.35, dirt=.4), wtile=dict(tex=T1 + 'long_white_tiles_diff.jpg', tile=(1.2, 1.2), rough=.25, dirt=.3), marble=dict(col=(.82, .81, .78), rough=.2, dirt=.1), ac=dict(col=tuple(lin('#dcdad2')), rough=.5, dirt=.5), grillb=dict(col=(.10, .10, .11), rough=.6, dirt=.1),
         tubel=dict(col=(.90, .95, 1), unlit=True, glow=.9, lamp=16.0, nlamp=95.0, seen=9.0), polel=dict(col=(1, .70, .34), unlit=True, glow=1.2, lamp=0, nlamp=170.0, seen=12.0), shoplit=dict(col=(1, .92, .80), unlit=True, glow=1.0, lamp=34.0, nlamp=70.0, seen=10.0), five=dict(tex=G + 'chtfive.png', tile=(.8, .8), col=(.86, .84, .80), rough=.34, dirt=.45), soff=dict(M['soff'], col=tint('#e9dfc8', PL)))
M['bulb'] = dict(M['bulb'], nlamp=110.0, lamp=20.0, seen=14.0); [M.__setitem__(k, dict(M[k], nlamp=v)) for k, v in (('gred', .9), ('gblue', .7), ('gyel', 1.5), ('gwhi', 1.8))]
M['rslat'] = dict(M['slat']); M['kerb'] = dict(tex=T1 + 'smooth_concrete_floor_diff.jpg', nor=T1 + 'smooth_concrete_floor_nor_gl.jpg', bump=.5, tile=(1.4, 1.4), col=tint('#b6b2a8', T1 + 'smooth_concrete_floor_diff.jpg'), rough=.88, dirt=.45); M['road'] = dict(M['road'], col=tint('#7a766e', '/home/user/gm/tx/asphalt_02_diff_1k.jpg'));      # (2 Jan 2027: as light as a road that lies in our sun, and as his: at 31 s of ending C it was less than half his)
M['polel'] = dict(M['polel']); M['leafd'] = dict(col=(.045, .075, .025), rough=.9, dirt=0)
for h in H:
    k, lv = 'h%06x' % h['wall'], 'l%06x' % h['louv']
    if k not in M: M[k] = dict(tex=PL, nor=PN, bump=.35, tile=(2.2, 2.2), col=tint(HEX(h['wall']), PL), rough=.9, dirt=.5)
    if lv not in M: M[lv] = dict(col=tuple(lin(HEX(h['louv']))), rough=.5, dirt=.25)
R9 = random.Random(12); FL = 3.2      # (his floors: 3.2 metres each)
def c2(m, n, a, b, c, d): x0, y0, x1, y1 = P2[n]; q(m, a, b, c, d, uv=[(x0, y0), (x1, y0), (x1, y1), (x0, y1)])
def leaf(x0, x1, y0, y1, z, m, lod, back=False):
    """one louvred shutter, flat, facing out: its frame and two fields of slats"""
    t = .055; mid = (y0 + y1) / 2; f = 'f' if lod else 'fudlr'; [box(m, *e, z, z + .034, f) for e in ((x0, x0 + t, y0, y1), (x1 - t, x1, y0, y1), (x0 + t, x1 - t, y0, y0 + .08), (x0 + t, x1 - t, y1 - .07, y1), (x0 + t, x1 - t, mid - .035, mid + .035))]; [louvre(x0 + t, x1 - t, a, b, z + .024, m, False, lod) for a, b in ((y0 + .08, mid - .035), (mid + .035, y1 - .07))]
def turned(x0, x1, y0, y1, z, lod):
    """white balusters behind an open window, as the old ones have to the knee"""
    n = max(4, round((x1 - x0) / .13)); box('balu', x0, x1, y1 - .05, y1, z - .05, z + .03, 'fud'); h = y1 - .05 - y0
    for i in range(n):
        c = x0 + (i + .5) * (x1 - x0) / n
        if lod: box('balu', c - .025, c + .025, y0, y1 - .05, z - .02, z + .015, 'flr'); continue
        S.lathe('balu', (c, y0, z - .01), 'y', [(.034, 0), (.021, h * .12), (.036, h * .32), (.018, h * .62), (.034, h * .92), (.034, h)], 6)
def square(c, y0, y1, w, z, wall, lv, lod, how, lit=False, depth=.17):
    """a square window of the early kind: its reveal, a sill and a little cornice; `how`: shut, open (its shutters against the wall, balusters and the dark room behind), glass, grille, curtain"""
    a, b = c - w / 2, c + w / 2; zz = z - depth; q('mould', (a, y0, zz), (a, y0, z), (a, y1, z), (a, y1, zz)); q('mould', (b, y0, z), (b, y0, zz), (b, y1, zz), (b, y1, z)); q('mould', (a, y1, z), (b, y1, z), (b, y1, zz), (a, y1, zz)); q('mould', (a, y0, zz), (b, y0, zz), (b, y0, z), (a, y0, z)); hw = w / 2
    mould('mould', a - .09, b + .09, [(z, y0 - .085), (z + .06, y0 - .07), (z + .075, y0 - .03), (z + .075, y0 + .004), (z, y0 + .010)], 'lr'); mould('mould', a - .12, b + .12, [(z, y1 + .09), (z + .03, y1 + .10), (z + .05, y1 + .15), (z + .11, y1 + .18), (z + .12, y1 + .215), (z, y1 + .225)], 'lr'); [box('mould', x - .045, x + .045, y0 + .01, y1 + .09, z, z + .028, 'flr') for x in (a - .045, b + .045)]; box('mould', a, b, y1, y1 + .09, z, z + .028, 'f')
    if how == 'shut': (leaf(a, c - .004, y0, y1, zz + .05, lv, lod), leaf(c + .004, b, y0, y1, zz + .05, lv, lod)); return
    for X0, X1, Y0, Y1 in ((a, a + .05, y0, y1), (b - .05, b, y0, y1), (a + .05, b - .05, y1 - .05, y1), (a + .05, b - .05, y0, y0 + .05), (c - .022, c + .022, y0, y1)): box(lv, X0, X1, Y0, Y1, zz, zz + .045, 'flrud' if not lod else 'f')
    q('pane' if lit or how in ('glass', 'grille') else 'dark', (a, y0, zz + .004), (b, y0, zz + .004), (b, y1, zz + .004), (a, y1, zz + .004)); lit and nightpane(a + .02, b - .02, y0 + .02, y1 - .02, zz + .010, i=int(abs(c) * 97 + y0 * 31))
    if how == 'curtain': [[q('cloth', (x0 + (x1 - x0) * i / 6, y0 + .04, zz + .012 + .012 * (i % 2)), (x0 + (x1 - x0) * (i + 1) / 6, y0 + .04, zz + .012 + .012 * ((i + 1) % 2)), (x0 + (x1 - x0) * (i + 1) / 6, y1 - .05, zz + .012 + .012 * ((i + 1) % 2)), (x0 + (x1 - x0) * i / 6, y1 - .05, zz + .012 + .012 * (i % 2))) for i in range(6)] for x0, x1 in ((a + .05, a + w * .36), (b - w * .36, b - .05))]
    if how == 'grille': n = max(4, round(w / .14)); [S.cyl('grillb', (a + .05 + (i + .5) * (w - .1) / n, y0, z - .05), (a + .05 + (i + .5) * (w - .1) / n, y1, z - .05), .008, 6, caps=False) for i in range(n)]; [box('grillb', a, b, y0 + (y1 - y0) * k - .008, y0 + (y1 - y0) * k + .008, z - .058, z - .042, 'fud') for k in (.05, .5, .95)]
    if how in ('open', 'curtain'): turned(a + .05, b - .05, y0 + .05, y0 + .66, z - .07, lod); leaf(a - hw - .03, a - .03, y0, y1, z + .034, lv, lod); leaf(b + .03, b + hw + .03, y0, y1, z + .034, lv, lod)
def steel(a, b, y0, y1, z, wall, lod, lit=False, depth=.14):
    """a strip of steel casements, as the thirties had"""
    zz = z - depth; q('mould', (a, y0, zz), (a, y0, z), (a, y1, z), (a, y1, zz)); q('mould', (b, y0, z), (b, y0, zz), (b, y1, zz), (b, y1, z)); q('mould', (a, y1, z), (b, y1, z), (b, y1, zz), (a, y1, zz)); q('mould', (a, y0, zz), (b, y0, zz), (b, y0, z), (a, y0, z)); q('pane', (a, y0, zz + .004), (b, y0, zz + .004), (b, y1, zz + .004), (a, y1, zz + .004)); lit and nightpane(a + .01, b - .01, y0 + .01, y1 - .01, zz + .010, True, int(abs(a) * 53)); n = max(2, round((b - a) / .62)); w = (b - a) / n
    for i in range(n + 1): x = a + i * w; box('steelw', x - .022, x + .022, y0, y1, zz, zz + .04, 'flr')
    [box('steelw', a, b, Y - .018, Y + .018, zz, zz + .036, 'fud') for Y in (y0 + .02, y0 + (y1 - y0) * .30, y0 + (y1 - y0) * .72, y1 - .02)]; (not lod) and [box('steelw', a + (i + .5) * w - .010, a + (i + .5) * w + .010, y0 + (y1 - y0) * .30, y0 + (y1 - y0) * .72, zz, zz + .028, 'flr') for i in range(n)]
    box('mould', a - .22, b + .22, y1 + .09, y1 + .16, z - .01, z + .34, 'fudlr', b=.01); box('mould', a - .12, b + .12, y0 - .09, y0 - .03, z - .01, z + .12, 'fudlr', b=.008)
def holes(wall, x0, x1, y0, y1, z, O):
    """the wall of one floor, its openings left out"""
    O = sorted(O); X = [x0] + [v for o in O for v in (o[0], o[1])] + [x1]
    for i in range(0, len(X), 2): X[i + 1] - X[i] > 1e-4 and q(wall, (X[i], y0, z), (X[i + 1], y0, z), (X[i + 1], y1, z), (X[i], y1, z))
    for a, b, c, d in O: c > y0 and q(wall, (a, y0, z), (b, y0, z), (b, c, z), (a, c, z)); d < y1 and q(wall, (a, d, z), (b, d, z), (b, y1, z), (a, y1, z))
def storey(h, w, f, lod, lv, wall, rg, tt):
    """one upper floor, from .20 to 3.40, in the row's own frame (the first floor's)"""
    x0, x1 = -w / 2, w / 2; z = .004; n = 3 if w > 5.5 else 2; A_ = w - .6; sl = A_ / n; C = [-A_ / 2 + sl * (i + .5) for i in range(n)]; n0 = len(S.C); lit = rg.random() < .34
    if h['style'] == 'late':
        ww = min(1.05, sl - .55); y0, sp, rise = (.34, 2.28, .36) if f == 0 else (.74, 2.28, .36); holes(wall, x0, x1, .20, 3.02, z, [(c - ww / 2, c + ww / 2, y0, 3.02) for c in C])
        for i, c in enumerate(C):
            arched(c, y0, sp, ww, rise, 3.02, z, wall, lv, lv, lit and i == 1, lod); (f > 0 and not lod) and (tiled('rose%d' % tt, c - ww / 2 + .06, c + ww / 2 - .06, .27, y0 - .11, z + .008, .36), edged('edge%d' % tt, c - ww / 2, c + ww / 2, .22, y0 - .085, z + .012, .05)); mould('mould', c - ww / 2 - .07, c + ww / 2 + .07, [(z, y0 - .075), (z + .05, y0 - .06), (z + .07, y0 - .02), (z + .07, y0 + .004), (z, y0 + .01)], 'lr')
            if f == 0: box('mould', c - ww / 2 - .14, c + ww / 2 + .14, y0 - .10, y0 - .03, z, z + .30, 'fudlr', b=.01); turned(c - ww / 2 - .06, c + ww / 2 + .06, y0 - .03, y0 + .62, z + .24, lod)
        [pilaster((C[i] + C[i + 1]) / 2, .20, 3.02, .24, z, lod, tile='rose%d' % tt if not lod else None, out=.07) for i in range(n - 1)]
    elif h['style'] == 'early':
        ww = min(.98, sl - .78) if sl < 1.95 else .98; y0, y1 = .68, 2.58; holes(wall, x0, x1, .20, 3.02, z, [(c - ww / 2, c + ww / 2, y0, y1) for c in C])
        for i, c in enumerate(C): how = rg.choices(('shut', 'open', 'glass', 'grille', 'curtain'), (.40, .30, .10, .10, .10))[0]; square(c, y0, y1, ww, z, wall, lv, lod, 'shut' if h['kind'] == 'upper' else how if sl - ww > ww + .1 or how not in ('open', 'curtain') else 'shut', lit and i == 0)
    else:
        a, b = x0 + .62, x1 - .62; y0, y1 = .92, 2.42; holes(wall, x0, x1, .20, 3.02, z, [(a, b, y0, y1)]); steel(a, b, y0, y1, z, wall, lod, lit); [mould('mould', x0, x1, [(z, y), (z + .035, y + .01), (z + .035, y + .05), (z, y + .06)]) for y in (.36, .50, .64)]; [box('mould', s * (w / 2 - .30) - .09, s * (w / 2 - .30) + .09, .20, 3.02, z, z + .16, 'flr', b=.02) for s in (-1, 1)]
    # where a cooler hangs, where washing has been left: his own odds
    if h['kind'] not in ('upper', 'kopi', 'mart') and rg.random() < .45:
        c = (C[0] + C[1]) / 2 if h['style'] == 'early' else x0 + .55; box('ac', c - .40, c + .40, 1.02, 1.58, z + .02, z + .32, 'fudlr', b=.012); S.cyl('grillb', (c + .1, 1.30, z + .322), (c + .1, 1.30, z + .326), .22, 20); [S.cyl('ac', (c + .1, 1.30, z + .327), (c + .1, 1.30, z + .329), r, 20, caps=True) for r in (.05,)]; (not lod) and [S.lathe('ac', (c + .1, 1.30, z + .326), 'z', [(r, 0), (r, .006), (r - .008, .006), (r - .008, 0)], 20) for r in (.20, .16, .12, .08)]; S.tube('ac', [(c - .3, 1.02, z + .1), (c - .3, .72, z + .06), (c - .3, .22, z + .05)], .018, 6)
    if f < h['nUp'] - 1: q(wall, (x0, 3.02, z), (x1, 3.02, z), (x1, 3.40, z), (x0, 3.40, z)); mould('mould', x0, x1, [(z, 3.20), (z + .05, 3.22), (z + .05, 3.28), (z + .10, 3.33), (z + .10, 3.39), (z, 3.40)])
    S.moved(n0, at=(0, FL * f, 0))
def roof9(x0, x1, z, k, lod, wall, T):
    """the whole roof as his has it: the boarded eaves with their scallops, the front slope to a ridge over the house's middle, the back slope, the ridge's capping, a gable at each end"""
    global TOPY; was = TOPY; TOPY = T; n0 = len(S.C); q(wall, (x0, T - .88, z), (x1, T - .88, z), (x1, T - .08, z), (x0, T - .08, z)); mould('mould', x0, x1, [(z, T - .46), (z + .05, T - .44), (z + .05, T - .38), (z, T - .37)]); brackets(x0, x1, T - .12, z, lod); q('plank', (x0, T - .13, z), (x1, T - .13, z), (x1, T - .10, z + .78), (x0, T - .10, z + .78)); w = .125; n = round((x1 - x0) / w); w = (x1 - x0) / n
    if not lod:
        for i in range(n):
            a, b, y, Z = x0 + i * w, x0 + (i + 1) * w, T - .30, z + .80; m = ('tcream', k)[i % 2]; q(m, (a, y + .05, Z), (b, y + .05, Z), (b, T - .02, Z), (a, T - .02, Z)); g = [(a, y + .05), (a + w * .14, y + .018), (a + w * .36, y), (a + w * .64, y), (a + w * .86, y + .018), (b, y + .05)]; P = A([(x, yy, Z) for x, yy in g]); S.chart(m, P, [tuple(range(len(P)))], P[:, [0, 1]], (0, 0, 1))
    else: q(k, (x0, T - .27, z + .80), (x1, T - .27, z + .80), (x1, T - .02, z + .80), (x0, T - .02, z + .80))
    mould('pipe', x0, x1, [(z + .81 + .065 * (1 - math.cos(t)), T - .02 - .065 * math.sin(t)) for t in np.linspace(0, math.pi, 6)]); e0, y0 = z + .86, T + .02; zr, rise = -4.42, 1.85; zb = -9.0; sl = rise / (e0 - zr); yr = y0 + rise; c = .235; m_ = round((x1 - x0) / c); c = (x1 - x0) / m_; rows = 2 if not lod else 0; rl = .30
    for j in range(rows):
        for i in range(m_):
            X = x0 + i * c; za, zz = e0 - j * rl, e0 - (j + 1) * rl - .03; ya, yb = y0 + j * rl * sl + .016, y0 + (j + 1) * rl * sl; Q = [(0, 0), (c * .30, -.004), (c * .42, .030), (c * .60, .048), (c * .78, .030), (c * .90, -.002), (c, 0)]
            for (u0, h0), (u1, h1) in zip(Q, Q[1:]): q('tile', (X + u0, ya + h0, za), (X + u1, ya + h1, za), (X + u1, yb + h1, zz), (X + u0, yb + h0, zz)); (j == 0 or h0 > .01 or h1 > .01) and q('gap' if j == 0 else 'tile', (X + u0, ya - .014, za), (X + u1, ya - .014, za), (X + u1, ya + h1, za), (X + u0, ya + h0, za))
    zf, yf = e0 - rows * rl, y0 + rows * rl * sl; o = S.lm; S.lm = o * .5; q('roof', (x0, yf + .01, zf), (x1, yf + .01, zf), (x1, yr, zr), (x0, yr, zr)); q('roof', (x1, y0, zb), (x0, y0, zb), (x0, yr, zr), (x1, yr, zr)); box('tile', x0, x1, yr - .02, yr + .10, zr - .13, zr + .13, 'fbu', b=.03)
    S.lm = o * .35
    for x, s in ((x0 + .02, -1), (x1 - .02, 1)):
        g = [(z - .02, T - .9), (z - .02, T), (e0 - .5, y0 + .5 * sl - .06), (zr, yr - .05), (zb + .15, y0), (zb + .15, T - .9)]; P = A([(x, yy, zz) for zz, yy in g]); S.chart(wall, P, [tuple(range(len(P))) if s < 0 else tuple(range(len(P)))[::-1]], P[:, [2, 1]], (s, 0, 0))
    S.lm = o; TOPY = was
def parapet(x0, x1, z, wall, lod, T, yr):
    """the thirties' head: a flat wall over the roof, stepped to its middle, its year, its pole"""
    w = x1 - x0; top = T + 1.05; q(wall, (x0, T - .88, z), (x1, T - .88, z), (x1, top, z), (x0, top, z)); mould('mould', x0, x1, [(z, T - .20), (z + .22, T - .17), (z + .30, T - .10), (z + .30, T - .02), (z, T)]); B = [(x0, x1, top), (-w * .19, w * .19, top + .5), (-w * .10, w * .10, top + .8)]
    for i, (a, b, t) in enumerate(B):
        i and box(wall, a, b, B[i - 1][2], t, z - .20, z + .012 * i, 'flr'); box('mould', a - .03, b + .03, t, t + .08, z - .22, z + .07, 'fulrdb', b=.01)
    c2('cht', 'y%d' % yr, (-w * .15, T + .42, z + .008), (w * .15, T + .42, z + .008), (w * .15, T + .42 + w * .30 * 150 / 410, z + .008), (-w * .15, T + .42 + w * .30 * 150 / 410, z + .008)); S.cyl('steel', (0, top + .8, z - .08), (0, top + 2.5, z - .08), .025, 8); o = S.lm; S.lm = o * .3; q(wall, (x1, T - .9, z - .2), (x0, T - .9, z - .2), (x0, top, z - .2), (x1, top, z - .2)); q('kerb', (x0, T - .05, z - .2), (x1, T - .05, z - .2), (x1, T - .05, -8.9), (x0, T - .05, -8.9)); S.lm = o
def below(h, w, wall, lod, rg):
    """the ground floor at the back of its five-foot way"""
    x0, x1 = -w / 2 + .25, w / 2 - .25; z = SHOP; k = h['kind']; top = SOF - .25; hd = GY + 3.0
    if k in ('kopi', 'mart'):
        Dd = 5.0; zb = z - Dd; fl, wl = ('ftile', 'shopw') if k == 'kopi' else ('terr', 'wtile'); S.lm *= .8; q(fl, (x0, GY + .004, z), (x1, GY + .004, z), (x1, GY + .004, zb), (x0, GY + .004, zb)); q('soff', (x0, hd, zb), (x1, hd, zb), (x1, hd, z), (x0, hd, z)); q(wl, (x0, GY, zb), (x1, GY, zb), (x1, hd, zb), (x0, hd, zb)); q(wl, (x0, GY, z), (x0, GY, zb), (x0, hd, zb), (x0, hd, z)); q(wl, (x1, GY, zb), (x1, GY, z), (x1, hd, z), (x1, hd, zb)); S.lm /= .8
        q(wall, (x0, hd, z), (x1, hd, z), (x1, SOF, z), (x0, SOF, z)); box('steel', x0, x1, hd - .28, hd, z - .30, z - .02, 'fdb', b=.01)      # (its shutter rolled up in its box)
        for a in (-w / 4, w / 4):
            for b in (1.2, 3.2): box('shoplit', a - .6, a + .6, hd - .07, hd - .04, z - b - .03, z - b + .03, 'fdlrb')
        if k == 'kopi':
            box('tgreen', x0, x1, GY + 1.30, GY + 1.36, zb, zb + .014, 'fu'); box('tbrown', -w * .28, w * .30, GY, GY + 1.02, zb + .5, zb + 1.1, 'fulr', b=.01); cell('cab', 'cab', (x1 - .95, GY + .1, zb + .62), (x1 - .25, GY + .1, zb + .62), (x1 - .25, GY + 1.8, zb + .62), (x1 - .95, GY + 1.8, zb + .62)); box('steel', x1 - .99, x1 - .21, GY, GY + 1.86, zb + .05, zb + .60, 'fulr'); cell('board', 'menu', (-.9, GY + 1.75, zb + .02), (.7, GY + 1.75, zb + .02), (.7, GY + 2.75, zb + .02), (-.9, GY + 2.75, zb + .02))
            for a, b in ((-w * .27, z - 1.0), (w * .22, z - 1.2), (-w * .05, z - 2.7)): S.lathe('marble', (a, GY + .73, b), 'y', [(.36, 0), (.37, .012), (.36, .028), (0, .03)], 18); S.cyl('iron', (a, GY, b), (a, GY + .73, b), .035, 8, caps=False); S.lathe('iron', (a, GY, b), 'y', [(.20, 0), (.19, .02), (.04, .05)], 12); [(S.lathe('tbrown', (a + math.cos(t) * .58, GY + .43, b + math.sin(t) * .58), 'y', [(.16, 0), (.165, .018), (.16, .03), (0, .034)], 12), [S.cyl('tbrown', (a + math.cos(t) * .58 + math.cos(u) * .15, GY, b + math.sin(t) * .58 + math.sin(u) * .15), (a + math.cos(t) * .58 + math.cos(u) * .11, GY + .43, b + math.sin(t) * .58 + math.sin(u) * .11), .012, 5, caps=False) for u in (.8, 2.4, 3.9, 5.5)]) for t in (.4, 1.9, 3.5, 5.0)]
        else:
            for a in (-1.35, 0, 1.35):
                for s in (-1, 1): X = a + s * .26; c2('goods', 'g%d' % (s > 0), *(((X, GY + .12, z - .9 - (0 if s > 0 else 2.6)), (X, GY + .12, z - .9 - (2.6 if s > 0 else 0)), (X, GY + 1.62, z - .9 - (2.6 if s > 0 else 0)), (X, GY + 1.62, z - .9 - (0 if s > 0 else 2.6)))))
                c2('goods', 'g0', (a - .26, GY + .12, z - .89), (a + .26, GY + .12, z - .89), (a + .26, GY + 1.62, z - .89), (a - .26, GY + 1.62, z - .89)); box('white', a - .27, a + .27, GY, GY + .12, z - 3.5, z - .88, 'flru'); box('white', a - .27, a + .27, GY + 1.62, GY + 1.68, z - 3.5, z - .88, 'flru')
            cell('cab', 'cab', (x0 + .3, GY + .1, zb + .7), (x0 + 1.4, GY + .1, zb + .7), (x0 + 1.4, GY + 2.0, zb + .7), (x0 + .3, GY + 2.0, zb + .7)); cell('cab', 'cab', (x1 - 1.5, GY + .1, zb + .7), (x1 - .4, GY + .1, zb + .7), (x1 - .4, GY + 2.0, zb + .7), (x1 - 1.5, GY + 2.0, zb + .7)); box('white', x0 + .2, x0 + 1.5, GY, GY + .95, z - .9, z - .35, 'fulr', b=.01)
        return
    up = h.get('up') or 0; a, b = x0 + .18, x1 - .18; q(wall, (x0, top, z), (x1, top, z), (x1, SOF, z), (x0, SOF, z)); [q(wall, (u, GY, z), (v, GY, z), (v, top, z), (u, top, z)) for u, v in ((x0, a), (b, x1))]; sm = ('slat', 'slat2')[int(abs(h['x0'])) % 2]; dark = not h['far'] and h['x0'] < -10.4 < h['x1']
    if not dark: rolling(a, b, GY + up, z, sm, half=up > 0)
    else:      # the shop two doors west: the part of its shutter before which his dark window stands (ending A) is a piece of its own, which the chapter takes away while the window shows
        m_ = -10.4 - 1.4 - (h['x0'] + h['x1']) / 2; rolling(a, m_, GY, z, sm); rr = lambda m, y0, y1, X0, X1: mould(m, X0, X1, [v for i in range(int(round((y1 - y0) / .078))) for v in ((z, y0 + i * .078), (z + .012, y0 + i * .078 + .008), (z + .012, y0 + i * .078 + .050), (z, y0 + i * .078 + .060))] + [(z, y1)])
        rr('rslat', GY + .02, GY + 2.56, m_, b); rr(sm, GY + 2.56, SOF - .51, m_, b); box('steel', b - .075, b, GY + 2.56, SOF - .53, z - .05, z + .045, 'flr'); box('mould', m_, b + .05, SOF - .53, SOF - .25, z - .1, z + .16, 'fudlr', b=.01)
    if up:      # a dark shop behind it: its floor, a few cartons and a stool as far as one sees
        zb = z - 2.4; q('ftile', (a, GY + .004, z), (b, GY + .004, z), (b, GY + .004, zb), (a, GY + .004, zb)); q('dark', (a, GY, zb), (b, GY, zb), (b, GY + 1.6, zb), (a, GY + 1.6, zb)); q('dark', (a, GY, z), (a, GY, zb), (a, GY + 1.6, zb), (a, GY + 1.6, z)); q('dark', (b, GY, zb), (b, GY, z), (b, GY + 1.6, z), (b, GY + 1.6, zb)); [box('tcream', c - .24, c + .24, GY, GY + e, z - g - .2, z - g + .2, 'fulr', b=.01) for c, e, g in ((a + .5, .42, .7), (a + 1.02, .36, .9), (b - .6, .5, .8))]
def house(h, lod):
    """one house of his street, built facing +z, its middle at nought"""
    w = h['x1'] - h['x0'] - .004; x0, x1 = -w / 2, w / 2; z = .004; wall = 'h%06x' % h['wall']; lv = 'l%06x' % h['louv']; rg = random.Random(int(h['x0'] * 10) + (7 if h['far'] else 0)); tt = rg.randrange(3); T = 3.9 + FL * (h['nUp'] - 1)
    if h['kind'] == 'upper': box(wall, x0, x1, SOF, .20, z - .45, z, 'fd')      # (the antique shop's own front is the chapter's: its board hangs on this)
    else:
        beam(x0, x1, z, lod); s = h.get('sign'); below(h, w, wall, lod, rg)
        if s is not None: a, b = x0 + .42, x1 - .42; hh = min(.29, (b - a) * 148 / 1020 / 2); box('tbrown', a - .04, b + .04, -.02 - hh - .04, -.02 + hh + .04, z + .17, z + .235, 'fbudlr', b=.008); c2('cht', 's%d' % s, (a, -.02 - hh, z + .238), (b, -.02 - hh, z + .238), (b, -.02 + hh, z + .238), (a, -.02 + hh, z + .238))
        if s in (10, 3) and h['kind'] == '':      # its hanging board, over the walk's edge
            X = x0 + .34; box('iron', X - .02, X + .02, 1.98, 2.02, z, z + .86, 'udlr'); box('tbrown', X - .05, X + .05, .30, 2.0, z + .12, z + .78, 'fbudlr', b=.008); n = 'b%d' % (s == 3); [c2('cht', n, *(((X + e * .053, .33, z + (.75 if e > 0 else .15)), (X + e * .053, .33, z + (.15 if e > 0 else .75)), (X + e * .053, 1.97, z + (.15 if e > 0 else .75)), (X + e * .053, 1.97, z + (.75 if e > 0 else .15))))) for e in (-1, 1)]
    # (his own side of the street is never seen over his head but far down the road and aslant: its upper floors one step plainer)
    global FAR9; was9 = FAR9; FAR9 = max(FAR9, 0 if h['far'] else 1); lod = max(lod, FAR9)
    for f in range(h['nUp']): storey(h, w, f, lod, lv, wall, rg, tt)
    if h['style'] == 'deco': parapet(x0, x1, z, wall, lod, T, rg.randrange(3))
    else: roof9(x0, x1, z, lv, lod, wall, T)
    FAR9 = was9; o = S.lm; S.lm = o * .22; [q(wall, *(((x, -.3, z - .02), (x, -.3, -8.9), (x, T - .88, -8.9), (x, T - .88, z - .02)) if s > 0 else ((x, -.3, -8.9), (x, -.3, z - .02), (x, T - .88, z - .02), (x, T - .88, -8.9)))) for x, s in ((x1, 1), (x0, -1))]; S.lm = o
def post(hue, lod, T, k, y0=True):
    """where two houses meet: the tall pilaster up the taller one's height, the rain pipe, the post at the walk's edge"""
    for f in range(k): n0 = len(S.C); pilaster(0, .20, 3.02, .40, .004, lod or f > 0, out=.12); S.moved(n0, at=(0, FL * f, 0))
    pier(0, 'mould', lod, w=.42); box(hue, -.262, .262, GY, SOF, SHOP - .06, SHOP + .11, 'flr', b=.01); S.cyl('pipe', (.30, GY + .1, .07), (.30, T - .22, .07), .042, 8, caps=False); (not lod) and [box('steel', .24, .36, y - .015, y + .015, .0, .12, 'fudlr') for y in (GY + .9, GY + 2.3, .9, 2.4)]
NEAR9 = lambda h: abs((h['x0'] + h['x1']) / 2) < (15 if h['far'] else 17) or (not h['far'] and -32 < h['x0'] < 0)
def setrow(far): global GY, SHOP; (GY, SHOP) = (-4.05, -1.98) if far else (-3.70, -2.18); return 4.20 if far else 3.70
HOWFAR = lambda c: max(0., -22 - c, c - 1.5)
def build():
    global FAR9
    for far in (True, False):
        up = setrow(far); R = [h for h in H if bool(h['far']) == far]; zf, turn = (16.0, 180) if far else (2.2, 0)
        for h in R:
            c = (h['x0'] + h['x1']) / 2; d = abs(c); lod = 0 if NEAR9(h) else 1; FAR9 = 0 if not lod and HOWFAR(c) < 9 else 1 if HOWFAR(c) < 27 else 2; lod = FAR9; S.lm = (1.0 if d < 9 else .62 if d < 17 else .34 if d < 34 else .2) * (1.0 if not lod else .8); S.page = 0 if d < 20 else 1; n0 = len(S.C); house(h, lod); S.moved(n0, turn=(0, turn, 0), at=(c, up, zf))
        E = sorted({round(v, 3) for h in R for v in (h['x0'], h['x1'])})
        for e in E:
            N = [h for h in R if abs(h['x0'] - e) < .01 or abs(h['x1'] - e) < .01]; t = max(N, key=lambda h: h['nUp']); d = abs(e); lod = 0 if any(NEAR9(h) for h in N) and d < 22 else 1; FAR9 = 0 if not lod and HOWFAR(e) < 9 else 1 if HOWFAR(e) < 27 else 2; lod = FAR9; S.lm = 1.1 if not lod else .3; S.page = 0 if d < 20 else 1; n0 = len(S.C); post('h%06x' % t['wall'], lod, 3.9 + FL * (min(h['nUp'] for h in N) - 1), min(h['nUp'] for h in N)); S.moved(n0, turn=(0, turn, 0), at=(e, up, zf))
    FAR9 = 0; ground()
def ground():
    """the two ways' floors and ceilings, the kerbs, the drain, the road and its paint, the planted strip"""
    B = [(-74, -40, .16, 1), (-40, -20, .34, 1), (-20, 20, .62, 0), (20, 40, .3, 1), (40, 74, .16, 1)]; fz = lambda m, a, b, z0, z1, y: q(m, (a, y, z1), (b, y, z1), (b, y, z0), (a, y, z0)); cz = lambda m, a, b, z0, z1, y: q(m, (a, y, z0), (b, y, z0), (b, y, z1), (a, y, z1))
    for a, b, k, pg in B:
        S.page = pg; S.lm = k * 1.5
        for u, v in (((a, -4.1), (4.1, b)) if a == -20 else ((a, b),)): fz('five', u, v, .0, 2.2, .003); cz('soff', u, v, .0, 2.2, 3.388)      # (before the antique shop his own tiles and ceiling stay)
        fz('five', a, b, 16.0, 18.0, .15); cz('soff', a, b, 16.0, 18.0, 3.89); S.lm = k; fz('road', a, b, 2.90, 15.06, -.03); fz('grass', a, b, 15.14, 15.86, .10); box('kerb', a, b, .0, .155, 15.86, 16.0, 'uf'); n = int((b - a) / 1.0)
        for i in range(n): u, v = a + i * (b - a) / n + .004, a + (i + 1) * (b - a) / n - .004; box('kerb', u, v, -.06, .16, 14.98, 15.14, 'bu', b=.012 if not pg else 0); box('kerb', u, v, -.06, .0, 2.2, 2.44, 'fu'); box('kerb', u, v, -.10, .14, 2.44, 2.60, 'fub', b=.012 if not pg else 0)
        fz('drain', a, b, 2.60, 2.90, -.09); [box('iron', a + i * .5 + .02, a + i * .5 + .46, -.045, -.03, 2.60, 2.90, 'u') for i in range(int((b - a) / .5)) if not pg and i % 4 == 0]; [fz('yel', a, b, z - .045, z + .045, -.027) for z in (3.06, 3.20, 14.66, 14.80)]; [fz('line', x, x + 3, 8.60, 8.72, -.027) for x in np.arange(a + 1, b - 3, 6.0)]
    S.page = 0; S.lm = 1.0
def crown(x, y, z, k):
    """a street tree's crown as what it is to the light: leaves with gaps between them, and never inside a house (2 Jan 2027: it was one solid ball two metres round its stem, a metre and a half of it within the houses' walls, and where it stood in them they were black as soot by night)"""
    rt = random.Random(70 + k)
    for i in range(30):
        a, b, r = rt.uniform(0, 6.283), rt.uniform(-1, 1), rt.uniform(.35, 1) ** .6; c = math.sqrt(1 - b * b); R = rt.uniform(.16, .30); zz = min(z + math.sin(a) * c * r * 1.15, 15.62 - R); S.lathe('leafd', (x + math.cos(a) * c * r * 1.7, y + b * r * 1.25, zz), 'y', [(0, -R * .7), (R, 0), (0, R * .7)], 6)
def outside():
    """his lamps, as light alone (their tubes, heads and poles are the chapter's own: they come on one after another), and what of his throws a shade: the crowns in the planted strip, the antique shop's own front and room"""
    S.page = 9; o = S.lm; S.lm = .2; [box('tubel', x - .55, x + .55, 3.33, 3.36, 1.115, 1.185, 'dfb') for x in range(-51, 52, 6) if abs(x) >= 3.2]; [box('polel', x - .11, x + .11, 7.02, 7.05, 13.75, 14.25, 'd') for x in range(-56, 57, 16)]; [box('tubel', x - .55, x + .55, 3.83, 3.86, 17.0, 17.07, 'dfb') for x in range(-48, 49, 12)]
    if 'look' not in sys.argv: [crown(x, 6.0, 14.75, i) for i, x in enumerate((-60, -47, -34.5, -22, -5.5, 4.5, 17.5, 27, 39, 55, 66))]; q('dark', (-3.0, 0, -9), (3.0, 0, -9), (3.0, 3.6, -9), (-3.0, 3.6, -9)); [q('dark', *(((x, 0, 0), (x, 0, -9), (x, 3.6, -9), (x, 3.6, 0)) if s > 0 else ((x, 0, -9), (x, 0, 0), (x, 3.6, 0), (x, 3.6, -9)))) for x, s in ((-3.0, 1), (3.0, -1))]; q('dark', (-3, 3.5, 0), (3, 3.5, 0), (3, 3.5, -9), (-3, 3.5, -9)); S.lm = o
S.evened = .2; S.page = 0
SUN = (-3, 6, 8); COL = (1, .90, .74); POW = 3.1; SKYK = 1.0; PAGES = 2; TOP = 3.0; NTOP = 2.2; OUT, KEY = 'cht', 'ph_cht'; ENV = [(0.0, 1.6, 6.5)]; ENVX = .2; EXP = .2; LEAN = dict(an=1024, bn=1024)
SIZES = {'rowprint.png': (1024, 1024), 'chtprint.png': (2048, 2048), 'rowfloor.png': (256, 256), 'fiveft.png': (256, 256), 'chtfive.png': (1024, 1024), 'chtnight.png': (1024, 512), **{k: (1024, 1024) for k in ('painted_plaster_wall_diff_1k.jpg', 'clay_roof_tiles_03_diff_1k.jpg', 'asphalt_02_diff_1k.jpg')}, **{k: (512, 512) for k in ('painted_plaster_wall_nor_gl_1k.jpg', 'clay_roof_tiles_03_nor_gl_1k.jpg', 'asphalt_02_nor_gl_1k.jpg', 'granite_wall_diff_1k.jpg', 'granite_wall_nor_gl_1k.jpg', 'worn_planks_diff_1k.jpg', 'plastered_wall_04_diff_1k.jpg')}}
# (across: what an upstairs window on this street looks out at: masters/up/e4c5/room3)
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz)); CAM = dict(shop=at(0, 1.6, -3.2, .05, .02, 1), road=at(-.5, 1.6, 1.4, -.55, .12, .9), walk=at(-4.2, 1.6, 1.1, -1, .02, .03), up=at(1.5, 1.6, 1.6, .5, .42, 1), row=at(8, 1.7, 9.5, -1, .18, .95), ours=at(4, 1.7, 12.5, -.45, .2, -1), across=at(9, 5.4, 4.4, 0, .03, 1)); C = {**CAM, **{k + 'W': v for k, v in CAM.items()}}
if __name__ == '__main__': run(globals())
