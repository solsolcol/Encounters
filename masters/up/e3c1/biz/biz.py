"""biz.py · HIS CAR CAMERA BUSINESS, A REAL PLACE (1 Jan 2027, Chad's R392: "Many chapters still look bad, like the part about the car amera business .. those laptop on table"; R391: "I still dont see a big enough visual upgrade you promised"): the table, his laptop and his cameras where his film had them (episode 3 chapter 1, 19.4 to 33.6 s; chapter 2, 10 to 20.5 s; the lens glides along the table's front, 0.78 m to its left to 0.24 to its right, half a metre off),
in a one-man unit at night: a solid oak top on steel legs, the cameras in their rows, their boxes, parcels waiting for the courier, the label, the tape, the cutter, the cable, a notebook of orders, a paper cup; behind it a dim painted wall with plank shelves of the same boxes, slips pinned to a cork board, a window with its blind and the towers beyond. A lamp on an arm over the cameras and a hung one behind make all the light.
   python biz.py look|bake|out|env      BIG=1: the second film's, the business grown: twenty cameras, more boxes
Free models: the laptop (Mikhail Antonov), the carton (3dhdscan), the lamp (KaramellGlass), the tape (sleepingburrito), the cup (Crazy_8), the cable (ABSTRACT_DUCK), all CC BY; the cameras are Chad's own model; the oak and the plaster Poly Haven's (CC0)"""
import sys, os, json, math, random; D_ = os.path.dirname(os.path.abspath(__file__)); exec(compile(open('/home/user/Encounters/masters/up/e2c1/tekong/set.py', encoding='utf-8').read(), 'run.py', 'exec'), globals())
BIG = bool(os.environ.get('BIG')); O = '/home/user/obja/glb/'; TX = '/home/user/gm/tx/'; F_ = '/home/user/gm/fonts/'; T0 = .775
CAMS = [[-0.62, 0.22, 0.30], [-0.47, 0.25, 0.12], [-0.32, 0.23, -0.06], [-0.17, 0.26, 0.10], [-0.02, 0.24, -0.12], [-0.55, 0.06, 0.45], [-0.38, 0.08, 0.20], [-0.21, 0.07, -0.20], [-0.06, 0.09, 0.28]] + ([[-0.66, -0.10, 0.36], [-0.50, -0.09, 0.05], [-0.34, -0.11, 0.22], [-0.18, -0.09, -0.10], [0.02, -0.08, 0.18], [-0.58, -0.25, 0.10], [-0.42, -0.24, 0.32], [-0.26, -0.26, -0.04], [-0.10, -0.25, 0.20], [0.10, 0.12, -0.25], [0.12, 0.28, 0.05]] if BIG else [])
def prints():
    """the box's faces, the parcel's label, the slips, the notebook, the calendar: drawn once"""
    from PIL import Image, ImageDraw, ImageFont, ImageFilter; r = random.Random(7); J = lambda s, f='Jost.ttf', w=None: (lambda q: (w and q.set_variation_by_axes([w]), q)[1])(ImageFont.truetype(F_ + f, s))
    W = Image.new('RGB', (2048, 2048), (24, 25, 28)); d = ImageDraw.Draw(W); C = {}
    def cell(n, x, y, w, h): C[n] = (x / 2048, 1 - (y + h) / 2048, (x + w) / 2048, 1 - y / 2048); return x, y, w, h
    def grad(x, y, w, h, a, b, ang=0): 
        yy, xx = np.mgrid[0:h, 0:w]; t = ((xx / w * math.cos(ang) + yy / h * math.sin(ang)))[..., None]; t = np.clip(t, 0, 1); W.paste(Image.fromarray((A(a) * (1 - t) + A(b) * t).astype(np.uint8)), (x, y))
    # the box's front, 12 by 7.5 cm
    x, y, w, h = cell('front', 0, 0, 960, 600); grad(x, y, w, h, (18, 20, 26), (46, 52, 66), .9); shot = '/home/user/gm/bizcam.png'
    if os.path.exists(shot): s = Image.open(shot).convert('RGBA'); s = s.resize((560, int(560 * s.height / s.width)), Image.LANCZOS); W.paste(s, (x + 372, y + 118), s)
    d.rectangle((x, y, x + 14, y + h), fill=(242, 180, 41)); d.text((x + 52, y + 44), 'DRIVORA', font=J(92, w=800), fill=(244, 246, 250)); d.text((x + 56, y + 150), 'DASHCAM', font=J(50, w=600), fill=(242, 180, 41)); d.text((x + 56, y + 212), '1080P' if not BIG else '4K ULTRA HD', font=J(46, w=500), fill=(214, 220, 230))
    for i, t in enumerate(['Night vision', 'Loop recording', 'G-sensor', '140° wide']): d.ellipse((x + 58, y + 330 + i * 52, x + 74, y + 346 + i * 52), fill=(242, 180, 41)); d.text((x + 92, y + 316 + i * 52), t, font=J(34, w=400), fill=(196, 204, 216))
    # its side, its top
    x, y, w, h = cell('side', 0, 620, 720, 600); grad(x, y, w, h, (30, 34, 43), (20, 22, 28), 1.2); d.rectangle((x, y + h - 130, x + w, y + h), fill=(242, 180, 41)); d.text((x + 40, y + h - 116), 'DRIVORA', font=J(80, w=800), fill=(20, 22, 28))
    for i, t in enumerate(['In the box', '1 x camera', '1 x suction mount', '1 x 3.5 m power cable', '1 x 32 GB card']): d.text((x + 40, y + 40 + i * 66), t, font=J(44 if i else 50, w=400 if i else 700), fill=(214, 220, 230))
    for i in range(46): bx = x + 430 + i * 5; (r.random() < .55 and d.rectangle((bx, y + 330, bx + r.choice((1, 2, 3)), y + 430), fill=(236, 238, 242)))
    x, y, w, h = cell('top', 740, 620, 960, 720); grad(x, y, w, h, (38, 43, 54), (24, 26, 33), .6); d.text((x + 120, y + 260), 'DRIVORA', font=J(170, w=800), fill=(244, 246, 250)); d.rectangle((x + 126, y + 470, x + 520, y + 480), fill=(242, 180, 41))
    # a parcel's label
    x, y, w, h = cell('label', 0, 1240, 520, 780); d.rectangle((x, y, x + w, y + h), fill=(244, 243, 238)); d.rectangle((x + 14, y + 14, x + w - 14, y + h - 14), outline=(20, 20, 20), width=4); d.text((x + 34, y + 30), 'EXPRESS', font=J(72, w=800), fill=(16, 16, 16)); d.rectangle((x + 380, y + 30, x + 490, y + 120), fill=(16, 16, 16)); d.text((x + 404, y + 34), 'A1', font=J(66, w=800), fill=(244, 243, 238)); d.line((x + 14, y + 136, x + w - 14, y + 136), fill=(20, 20, 20), width=4)
    d.text((x + 34, y + 150), 'FROM  DRIVORA', font=J(32, w=600), fill=(20, 20, 20)); d.text((x + 34, y + 192), 'Ubi Road 1, Singapore', font=J(28), fill=(50, 50, 50)); d.line((x + 14, y + 246, x + w - 14, y + 246), fill=(20, 20, 20), width=3); d.text((x + 34, y + 258), 'TO', font=J(32, w=600), fill=(20, 20, 20)); [d.rectangle((x + 100, y + 268 + i * 40, x + 100 + q, y + 286 + i * 40), fill=(66, 66, 66)) for i, q in enumerate((260, 330, 220))]; d.text((x + 34, y + 396), 'S 520 000', font=J(60, w=700), fill=(16, 16, 16)); d.line((x + 14, y + 484, x + w - 14, y + 484), fill=(20, 20, 20), width=4)
    bx = x + 40
    while bx < x + w - 50: q = r.choice((3, 3, 6, 9)); d.rectangle((bx, y + 510, bx + q, y + 690), fill=(12, 12, 12)); bx += q + r.choice((3, 3, 6))
    d.text((x + 90, y + 700), 'SG 0482 1175 36', font=J(38, w=500), fill=(20, 20, 20))
    # the notebook's page: orders in his hand
    x, y, w, h = cell('page', 540, 1360, 480, 660); d.rectangle((x, y, x + w, y + h), fill=(238, 234, 222)); [d.line((x, y + 60 + i * 34, x + w, y + 60 + i * 34), fill=(176, 190, 208), width=2) for i in range(18)]; d.line((x + 66, y, x + 66, y + h), fill=(220, 140, 140), width=2); pen = ImageFont.truetype(F_ + 'Kanit-SemiBold.ttf', 25)
    for i, t in enumerate(['Mon   12', 'Tue   15', 'Wed   19', 'Thu   24', 'Fri    31', 'Sat   46', '', 'order 200 more', 'mounts x 150', 'call courier', '', 'Thailand trip ??']): d.text((x + 84, y + 34 + i * 34), t, font=pen, fill=(34, 46, 110))
    # slips on the board, a calendar's leaf
    for k in range(6): x, y, w, h = cell('slip%d' % k, 1040 + (k % 3) * 220, 1360 + (k // 3) * 250, 200, 230); c = [(240, 226, 140), (236, 236, 232), (200, 222, 238), (242, 206, 190), (238, 238, 234), (214, 232, 200)][k]; d.rectangle((x, y, x + w, y + h), fill=c); [d.rectangle((x + 18, y + 30 + i * 26, x + 18 + r.randint(70, 160), y + 36 + i * 26), fill=(84, 84, 96)) for i in range(r.randint(3, 7))]
    x, y, w, h = cell('cal', 1720, 620, 320, 440); d.rectangle((x, y, x + w, y + h), fill=(240, 238, 232)); d.rectangle((x, y, x + w, y + 84), fill=(176, 40, 34)); d.text((x + 74, y + 14), 'OCTOBER', font=J(42, w=700), fill=(255, 250, 240)); [d.text((x + 22 + (i % 7) * 42, y + 108 + (i // 7) * 60), str(i + 1), font=J(26, w=500), fill=(176, 40, 34) if i % 7 == 6 else (40, 40, 44)) for i in range(31)]
    W.save(G + 'bizprint.png'); return C
PR = prints()
M = dict(oak=dict(tex=TX + 'oak_veneer_01_diff_2k.jpg', nor=TX + 'oak_veneer_01_nor_gl_1k.jpg', bump=.7, tile=(1.05, 1.05), turn=1, col=(1.0, .93, .84), rough=.42, dirt=0), oakd=dict(tex=TX + 'oak_veneer_01_diff_2k.jpg', tile=(1.05, 1.05), turn=1, col=(.62, .52, .44), rough=.55, dirt=.1), steel=dict(col=(.030, .030, .033), rough=.42, metal=.0, dirt=0), wall=dict(tex=TX + 'plastered_wall_04_diff_1k.jpg', nor=TX + 'plastered_wall_04_nor_gl_1k.jpg', bump=.6, tile=(1.7, 1.7), col=(.80, .66, .53), rough=.9, dirt=.2), floor=dict(tex=TX + 'laminate_floor_02_diff_1k.jpg', tile=(1.4, 1.4), col=(.62, .54, .47), rough=.5, dirt=.2), ceil=dict(col=(.50, .47, .43), rough=.95, dirt=.1),
         prt=dict(tex=G + 'bizprint.png', uv='cell', rough=.34, dirt=0), kraft=dict(col=(.46, .33, .21), rough=.88, dirt=.1), tapeb=dict(col=(.40, .27, .15), rough=.25, dirt=0), yellow=dict(col=(.80, .52, .03), rough=.4, dirt=0), screen0=dict(col=(.010, .011, .013), rough=.06, kind='glass', dirt=0), mail=dict(col=(.42, .43, .45), rough=.38, dirt=0, two=1), cork=dict(tex=G + 'clean.png', tile=(.5, .5), col=(.42, .27, .16), rough=.95, dirt=.4), white=dict(col=(.80, .79, .76), rough=.5, dirt=0), black=dict(col=(.018, .018, .020), rough=.45, dirt=0), rubber=dict(col=(.022, .022, .024), rough=.7, dirt=0), red=dict(col=(.52, .045, .035), rough=.4, dirt=0), brass=dict(col=(.55, .40, .18), rough=.35, metal=.6, dirt=0), cover=dict(col=(.050, .062, .090), rough=.6, dirt=0), glass=dict(col=(.02, .022, .026), rough=.05, kind='glass', dirt=0),
         pane=dict(col=(.05, .06, .08), rough=.03, kind='pane', alpha=.10, env=.5, dirt=0), blind=dict(col=(.36, .33, .29), rough=.7, dirt=.1), key=dict(col=(1, .80, .56), unlit=True, glow=1.35, lamp=430.0), bulb=dict(col=(1, .80, .54), unlit=True, glow=1.35, lamp=90.0), hung=dict(col=(1, .74, .45), unlit=True, glow=1.25, lamp=420.0), strip=dict(col=(1, .74, .45), unlit=True, glow=.95, lamp=26.0), shade=dict(col=(.030, .034, .030), rough=.35, dirt=0), shadein=dict(col=(.86, .82, .74), rough=.6, dirt=0, two=1), tower=dict(tex=G + 'biztower.png', uv='cell', col=(1, 1, 1), unlit=True, glow=.9, lamp=.6, seen=1.6), led=dict(col=(.25, 1, .45), unlit=True, glow=1.2, lamp=2.0))
def towers():
    from PIL import Image; g = np.random.default_rng(5); im = np.zeros((512, 512, 3)); im[:] = (.012, .014, .022)
    for k in range(4):
        for i in range(40):
            for j in range(12):
                if g.random() < (.42, .30, .50, .22)[k]: c = A([(1, .82, .55), (1, .93, .78), (.80, .90, 1)][g.integers(3)]) * (.35 + .65 * g.random()); y, x = 6 + i * 12, k * 128 + 5 + j * 10; im[y:y + 7, x:x + 7] = c
    Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)).save(G + 'biztower.png')
towers(); S = Set(M, dens=470, cut=3.0); q, box = S.q, S.box
def cell(m, n, a, b, c, d): x0, y0, x1, y1 = PR[n]; q(m, a, b, c, d, uv=[(x0, y0), (x1, y0), (x1, y1), (x0, y1)])
def retail(x, y, z, ry=0, w=.12, h=.075, d=.09, seal=True):
    n = len(S.C); a, b, c = w / 2, h, d / 2; cell('prt', 'front', (-a, 0, c), (a, 0, c), (a, b, c), (-a, b, c)); cell('prt', 'front', (a, 0, -c), (-a, 0, -c), (-a, b, -c), (a, b, -c)); cell('prt', 'side', (a, 0, c), (a, 0, -c), (a, b, -c), (a, b, c)); cell('prt', 'side', (-a, 0, -c), (-a, 0, c), (-a, b, c), (-a, b, -c)); cell('prt', 'top', (-a, b, c), (a, b, c), (a, b, -c), (-a, b, -c)); S.moved(n, turn=(0, ry, 0), at=(x, y, z))
def flatlabel(x, y, z, ry, w=.075): n = len(S.C); h = w * 1.5; cell('prt', 'label', (-w / 2, 0, h / 2), (w / 2, 0, h / 2), (w / 2, 0, -h / 2), (-w / 2, 0, -h / 2)); S.moved(n, turn=(0, ry, 0), at=(x, y, z))
def mailer(x, y, z, ry, w=.24, d=.17, h=.035, seed=1):
    """a grey courier bag with something in it: a soft lid of a shape, its edges flat"""
    n = len(S.C); r = np.random.default_rng(seed); I, J = 9, 7; P = []; 
    for j in range(J + 1):
        for i in range(I + 1): u, v = i / I * 2 - 1, j / J * 2 - 1; e = max(0, (1 - abs(u) ** 3.2) * (1 - abs(v) ** 3.2)); P.append((u * w / 2, .002 + h * e ** .55 * (1 + .10 * (r.random() - .5)), v * d / 2))
    P = A(P); F = [(j * (I + 1) + i, (j + 1) * (I + 1) + i, (j + 1) * (I + 1) + i + 1, j * (I + 1) + i + 1) for j in range(J) for i in range(I)]; N = np.zeros_like(P)
    for f in F: a, b, c = P[f[0]], P[f[1]], P[f[2]]; m = np.cross(b - a, c - a); [N.__setitem__(k, N[k] + m) for k in f]
    N /= np.linalg.norm(N, axis=1, keepdims=True); S.chart('mail', P, F, P[:, [0, 2]] * 1.05, N); S.moved(n, turn=(0, ry, 0), at=(x, y, z)); flatlabel(x, y + h * 1.03 + .002, z, ry + 3, .085)
def parcel(x, y, z, ry, w, h, d):
    n = len(S.C); box('kraft', -w / 2, w / 2, 0, h, -d / 2, d / 2, 'fblru', b=.002); q('tapeb', (-.024, h + .0008, d / 2), (.024, h + .0008, d / 2), (.024, h + .0008, -d / 2), (-.024, h + .0008, -d / 2)); q('tapeb', (-.024, h - .05, d / 2 + .0008), (.024, h - .05, d / 2 + .0008), (.024, h, d / 2 + .0008), (-.024, h, d / 2 + .0008)); a = min(w * .34, h * .56); cell('prt', 'label', (w * .10, h * .14, d / 2 + .0012), (w * .10 + a, h * .14, d / 2 + .0012), (w * .10 + a, h * .14 + a * 1.3, d / 2 + .0012), (w * .10, h * .14 + a * 1.3, d / 2 + .0012)); S.moved(n, turn=(0, ry, 0), at=(x, y, z))
def table():
    box('oak', -.85, .85, T0 - .040, T0, -.43, .43, 'fbudlr', b=.006); box('steel', -.80, .80, T0 - .075, T0 - .040, -.39, -.35, 'fbdlr', b=.003); box('steel', -.80, .80, T0 - .075, T0 - .040, .35, .39, 'fbdlr', b=.003)
    for x in (-.78, .78):
        for z in (-.37, .37): box('steel', x - .022, x + .022, 0, T0 - .075, z - .022, z + .022, 'fblr', b=.003)
def unsticker(a):
    # (two makers' stickers beside the keys: gone, as from any maker's machine here)
    c = a[..., :3]; m = (c.max(-1) - c.min(-1) > .16) & (c.max(-1) > .22); from scipy.ndimage import binary_dilation; m = binary_dilation(m, iterations=6); a = a.copy(); a[m, :3] = np.median(c[(c.max(-1) < .15)], 0); return a
def laptop():
    n = S.model('lap', O + '975bf43d.glb', at=(.32, T0, -.14), turn=(0, -114.1, 0), d=.345, tris=9000, lm=1.1, angle=60, fix=unsticker)
    # where its glass is, for the page the game draws on it: the largest flat face of the lid that looks at him
    best = (0, None)
    for c in S.C[n:]:
        P, N = c[1], c[5].mean(0); N = N / (np.linalg.norm(N) or 1)
        if N[2] < .5 or np.ptp(P @ N) > .004: continue
        u = unit(np.cross((0, 1, 0), N)); v = np.cross(N, u); a, b = P @ u, P @ v; w = np.ptp(a) * np.ptp(b)
        if w > best[0]: best = (w, (N, u, v, a.min(), a.max(), b.min(), b.max(), float((P @ N).max())))
    N, u, v, a0, a1, b0, b1, dd = best[1]; at = u * (a0 + a1) / 2 + v * (b0 + b1) / 2 + N * dd; json.dump(dict(at=[round(float(x), 5) for x in at], n=[round(float(x), 5) for x in N], w=round(float(a1 - a0), 5), h=round(float(b1 - b0), 5)), open(D_ + '/screen.json', 'w')); print('GLASS', open(D_ + '/screen.json').read())
def goods():
    for x, z, ry in CAMS: S.model('cam', G + 'actioncam.glb', at=(x, T0, z), turn=(0, math.degrees(ry), 0), k=1.0, tris=3600, lm=1.8, px=512)
    if not BIG: L = [(-.735, 0, -.315, 6), (-.60, 0, -.325, -5), (-.725, 1, -.315, -7), (-.605, 1, -.32, 8), (-.665, 2, -.315, 3)]
    else: L = [(-.775 + (i % 2) * .008, i, -.345, (i * 37 % 13) - 6) for i in range(5)]
    for x, i, z, a in L: retail(x, T0 + i * .0752, z, a)
    if not BIG:
        n = len(S.C); box('cover', -.105, .105, 0, .010, -.15, .15, 'fblru', b=.003); cell('prt', 'page', (-.098, .0125, .143), (.098, .0125, .143), (.098, .0125, -.143), (-.098, .0125, -.143)); box('white', -.098, .098, .010, .0122, -.143, .143, 'fblr', b=0); S.moved(n, turn=(0, 14, 0), at=(-.36, T0, -.26))
        n = len(S.C); S.cyl('black', (-.07, .0045, 0), (.062, .0045, 0), .0042, 10); S.lathe('brass', (.062, .0045, 0), 'x', [(.0042, 0), (.0012, .010), (0, .011)], 10); S.moved(n, turn=(0, 38, 0), at=(-.32, T0 + .0128, -.22))
    S.model('lamp', O + '7377ec59.glb', at=(.04, T0, -.365), turn=(0, -127, 0), h=.58, skip='02_', lm=.8, px=512, over={'Ceramic': dict(col=(1, .80, .54), unlit=True, glow=1.35, lamp=90.0), 'Material_13|05_-': dict(col=(.86, .82, .74), rough=.5)})
    S.model('cup', O + 'e77b65a8.glb', at=(.66, T0, .06), turn=(0, 200, 0), h=.112, lm=1.2, px=512); S.model('tape', O + '855679aa.glb', at=(.60, T0, .27), turn=(0, 150, 0), w=.13, tris=3500, lm=1.0)
    S.model('usb', O + 'e2d9a8d5.glb', at=(.02 if not BIG else .30, T0, -.02 if not BIG else .29), turn=(0, 30, 0), w=.17, tris=5000, lm=1.0, px=256)
    # by his right hand: the next labels, the cutter, his telephone, a spare mount
    for i, (x, z, a) in enumerate(((.155, .262, -8), (.163, .266, 5), (.158, .258, -2))): flatlabel(x, T0 + .0006 + i * .0004, z, a, .098)
    n = len(S.C); box('yellow', -.078, .040, 0, .013, -.010, .010, 'fblru', b=.004); box('black', -.050, .010, .0005, .0150, -.0065, .0065, 'fblru', b=.003); box('steel', .040, .066, .004, .0052, -.0058, .0058, 'fblru', b=0); S.moved(n, turn=(0, -24, 0), at=(.305, T0, .30))
    n = len(S.C); box('black', -.036, .036, 0, .0082, -.073, .073, 'fblru', b=.0035); q('screen0', (-.0335, .0085, .066), (.0335, .0085, .066), (.0335, .0085, -.066), (-.0335, .0085, -.066)); S.moved(n, turn=(0, 17, 0), at=(.435, T0, .215))
    n = len(S.C); S.lathe('rubber', (0, 0, 0), 'y', [(0, 0), (.034, 0), (.036, .004), (.026, .012), (.014, .018), (.012, .030), (0, .031)][1:], 24); S.cyl('black', (0, .028, 0), (.020, .046, .012), .0065, 12); S.lathe('black', (.024, .050, .014), 'y', [(0, -.010), (.010, -.006), (.012, 0), (.010, .006), (0, .010)], 14); S.moved(n, at=(.045, T0, .36))
    mailer(.72, T0, -.30, 12, seed=3); mailer(.70, T0 + .036, -.29, -9, seed=4); BIG and mailer(.73, T0 + .072, -.30, 4, seed=8)
def room():
    """behind the table: seen past the cameras, out of focus and dim; what stands there is what such a unit has"""
    X0, X1, Z0, Z1, H = -2.6, 2.7, -2.15, 1.9, 2.75; S.page = 1; S.lm = .22; q('floor', (X0, 0, Z1), (X1, 0, Z1), (X1, 0, Z0), (X0, 0, Z0)); q('ceil', (X0, H, Z0), (X1, H, Z0), (X1, H, Z1), (X0, H, Z1))
    wx0, wx1, wy0, wy1 = -2.05, -.95, .95, 2.15                                                     # the window
    for a, b, c, d in ((X0, wx0, 0, H), (wx1, X1, 0, H), (wx0, wx1, 0, wy0), (wx0, wx1, wy1, H)): q('wall', (a, c, Z0), (b, c, Z0), (b, d, Z0), (a, d, Z0))
    q('wall', (X0, 0, Z1), (X0, 0, Z0), (X0, H, Z0), (X0, H, Z1)); q('wall', (X1, 0, Z0), (X1, 0, Z1), (X1, H, Z1), (X1, H, Z0)); q('wall', (X1, 0, Z1), (X0, 0, Z1), (X0, H, Z1), (X1, H, Z1))
    for s in ((wx0, wx0, 1), (wx1, wx1, -1)): x = s[0]; (q('white', (x, wy0, Z0), (x, wy0, Z0 - .14), (x, wy1, Z0 - .14), (x, wy1, Z0)) if s[2] > 0 else q('white', (x, wy0, Z0 - .14), (x, wy0, Z0), (x, wy1, Z0), (x, wy1, Z0 - .14)))
    q('white', (wx0, wy0, Z0), (wx1, wy0, Z0), (wx1, wy0, Z0 - .14), (wx0, wy0, Z0 - .14)); [box('black', x - .018, x + .018, wy0, wy1, Z0 - .11, Z0 - .08, 'flr', b=0) for x in (wx0 + .018, (wx0 + wx1) / 2, wx1 - .018)]; [box('black', wx0, wx1, y - .018, y + .018, Z0 - .11, Z0 - .08, 'fud', b=0) for y in (wy0 + .018, wy1 - .018)]
    for i in range(17): y = wy1 - .05 - i * .040; n = len(S.C); box('blind', wx0 + .03, wx1 - .03, -.0012, .0012, -.018, .018, 'fbud', b=0); S.moved(n, turn=(-32, 0, 0), at=(0, y, Z0 - .035))
    box('blind', wx0 + .02, wx1 - .02, wy1 - .035, wy1 - .002, Z0 - .062, Z0 - .010, 'fbdlr', b=.004); box('blind', wx0 + .03, wx1 - .03, wy1 - .05 - 17 * .040 - .010, wy1 - .05 - 17 * .040 + .008, Z0 - .05, Z0 - .02, 'fbudlr', b=.003)
    nr = lambda x, y, z: (-.3 + (x + .3) * .13, 1.0 + (y - 1.0) * .13, .5 + (z - .5) * .13)      # (an eighth of the way off and an eighth the size: to him the same; a file that reaches ninety metres rounds every point in it by the centimetre)
    for k, (x, z, w, y1) in enumerate([(-7.5, -34, 9, 26), (-19, -52, 12, 44), (6, -60, 14, 38), (-31, -40, 11, 30), (-2, -88, 18, 60)]): c = (k % 4) * .25; q('tower', nr(x - w / 2, -14, z), nr(x + w / 2, -14, z), nr(x + w / 2, y1, z), nr(x - w / 2, y1, z), uv=[(c, 0), (c + .25, 0), (c + .25, 1), (c, 1)])
    r = random.Random(11)
    for j, y in enumerate((1.02, 1.42, 1.82, 2.22)):                                                # plank shelves on brackets, the stock on them, a warm strip under each to see it by
        j and (box('black', -.50, 1.90, y - .040, y - .030, Z0 + .255, Z0 + .275, 'fblr', b=0), q('strip', (-.50, y - .0405, Z0 + .258), (1.90, y - .0405, Z0 + .258), (1.90, y - .0405, Z0 + .272), (-.50, y - .0405, Z0 + .272)))
        if j == 3: box('oakd', -.55, 1.95, y - .030, y, Z0 + .004, Z0 + .30, 'fudlr', b=.004); break
        box('oakd', -.55, 1.95, y - .030, y, Z0 + .004, Z0 + .30, 'fudlr', b=.004); [box('steel', x - .012, x + .012, y - .055, y - .030, Z0, Z0 + .25, 'fdlr', b=.002) for x in (-.40, .70, 1.80)]; x = -.47
        while x < 1.86:
            if r.random() < .10: x += .16; continue
            k = r.randint(1, 3 if j < 2 else 2); t = r.random(); (([retail(x + .062, y + i * .0752, Z0 + .17, r.uniform(-3, 3)) for i in range(k)], setattr(S, 'xx', .130 + r.random() * .012)) if t < .72 else (parcel(x + .10, y, Z0 + .16, r.uniform(-6, 6), .19, .10 + .06 * r.random(), .15), setattr(S, 'xx', .215)) if t < .90 else ([mailer(x + .12, y + i * .034, Z0 + .16, r.uniform(-8, 8), w=.22, d=.16, seed=int(t * 999) + i) for i in range(k)], setattr(S, 'xx', .25))); x += S.xx
    q('cork', (-.52, 1.98 + .0, Z0 + .012), (.38, 1.98, Z0 + .012), (.38, 2.55, Z0 + .012), (-.52, 2.55, Z0 + .012)) if 0 else None
    S.lm = .30; n = len(S.C); S.model('carton', O + '7ec06f3b.glb', at=(1.75, 0, -1.55), turn=(0, 8, 0), w=.62, tris=1200, lm=.6, px=512); S.model('carton', O + '7ec06f3b.glb', at=(1.70, .30, -1.58), turn=(0, -6, 0), w=.55, tris=1200, lm=.6, px=512); S.model('carton', O + '7ec06f3b.glb', at=(-1.55, 0, -1.50), turn=(0, 14, 0), w=.66, tris=1200, lm=.6, px=512)
    # the cork board between the window and the shelves' end, slips and a calendar
    box('oakd', -.92 + .0, -.60, 1.18, 1.86, Z0, Z0 + .016, 'fudlr', b=.003); q('cork', (-.905, 1.195, Z0 + .017), (-.615, 1.195, Z0 + .017), (-.615, 1.845, Z0 + .017), (-.905, 1.845, Z0 + .017)); cell('prt', 'cal', (-.88, 1.56, Z0 + .019), (-.70, 1.56, Z0 + .019), (-.70, 1.81, Z0 + .019), (-.88, 1.81, Z0 + .019))
    for i, (x, y, a) in enumerate([(-.84, 1.46, 4), (-.75, 1.42, -6), (-.66, 1.68, 3), (-.67, 1.50, -4), (-.84, 1.30, -3), (-.70, 1.28, 6)]): m = len(S.C); cell('prt', 'slip%d' % i, (-.035, -.04, 0), (.035, -.04, 0), (.035, .04, 0), (-.035, .04, 0)); S.moved(m, turn=(0, 0, a), at=(x, y, Z0 + .021 + i * .0006))
    # two hung lamps of a kind: one over the table's front, above his picture, which lights it all; one behind, to the left, in it
    def hang(m, x, z, y): S.lathe('shade', (x, y, z), 'y', [(.150, 0), (.146, .012), (.118, .070), (.060, .118), (.026, .130), (.026, .165), (0, .165)], 28); S.lathe('shadein', (x, y, z), 'y', [(.147, .001), (.112, .066), (.055, .112), (0, .116)][::-1], 28); S.lathe(m, (x, y + .040, z), 'y', [(0, -.026), (.020, -.020), (.030, 0), (.024, .022), (.012, .045), (0, .046)], 16); S.cyl('black', (x, y + .165, z), (x, H, z), .003, 6, caps=False)
    S.lm = .6; hang('key', -.24, .56, 1.50); hang('hung', -.98, -1.18, 1.62); S.lm = 1.0
def build(): S.lm = 1.0; table(); laptop(); goods(); room()
def outside(): pass
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 2; LEAN = {'b': 1024}; TOP = 2.4; OUT, KEY = ('bizb', 'ph_bizb') if BIG else ('biza', 'ph_biza'); ENV = [(-.2, 1.05, .15)]; ENVX = -2.0; EXP = 0.0
def eye(k): e = k * k * (3 - 2 * k) * .85 + k * .15; return ((-.78 + e * 1.02, .95 + e * .07, .56 - e * .04), (-.62 + e * .99, .79 + e * .14, .18 - e * .43))
C = {**{'k%d' % i: eye(i / 4) for i in range(5)}, **{'k%dW' % i: eye(i / 4) for i in range(5)}}
if __name__ == '__main__':
    if sys.argv[1] == 'shot':                                                                        # his camera on nothing, for the box's print
        fresh(); s = Set({}, dens=10); s.model('cam', G + 'actioncam.glb', at=(0, 0, 0), turn=(0, -24, 0), k=10, px=1024); s.uv1 = [None] * len(s.C); s.mesh('all', lambda c: True); day((.4, .8, .6), 5, sky=G + 'sky2.hdr', k=1.0); sc = bpy.context.scene; sc.render.film_transparent = True; c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(c); sc.camera = c; c.data.angle_y = math.radians(24); e = Vector((.0, -2.0, .62)); t = Vector((0, 0, .21)); c.location = e; c.rotation_euler = (t - e).to_track_quat('-Z', 'Y').to_euler(); r = sc.render; r.engine = 'CYCLES'; sc.cycles.samples = 48; r.resolution_x = 700; r.resolution_y = 520; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.filepath = G + 'bizcam.png'; bpy.ops.render.render(write_still=True)
    else: SIZES = {'bizprint.png': (2048, 2048), 'biztower.png': (512, 512), 'oak_veneer_01_diff_2k.jpg': (2048, 2048), 'oak_veneer_01_nor_gl_1k.jpg': (1024, 1024), 'plastered_wall_04_diff_1k.jpg': (512, 512), 'laminate_floor_02_diff_1k.jpg': (512, 512)}; run(globals())
