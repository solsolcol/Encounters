"""office.py · THE OFFICE HE WROTE PROGRAMS IN, A REAL ONE (1 Jan 2027, Chad's R392: "the part about working in IT as software engineer, those laptop on table and computers"; R391: "I still dont see a big enough visual upgrade you promised"): episode 3 chapter 1, 9.4 to 19.4 s of its opening, at night, nobody left but his two screens. His own office model's plan, to the centimetre (/tmp/office.json, read off filmoffice.glb):
every desk, screen, chair, the column, the shelf and the window where they were, so his lens passes what it passed. What is made again is everything itself: white benches on steel frames with cloth screens between, screens on their feet with their cables, keyboards key by key, office chairs, a tiled ceiling with its lamps, vents and sprinklers, boards of oak vinyl, windows with blinds half down over the towers of the night, a whiteboard somebody left full, a copier, binders, a water dispenser, the green sign
over the way out; on his desk his papers, his cup, his bag at his feet. Lit by his two screens, one lamp left on at the far end, the sign and the town.
   python office.py look|bake|out|env
Free models: the chairs (AK STUDIO), the paper cup (Crazy_8), CC BY; the plant, the binder, the stationery and the floor Poly Haven's (CC0)"""
import sys, os, json, math, random; D_ = os.path.dirname(os.path.abspath(__file__)); exec(compile(open('/home/user/Encounters/masters/up/e2c1/tekong/set.py', encoding='utf-8').read(), 'run.py', 'exec'), globals())
O = '/home/user/obja/glb/'; TX = '/home/user/gm/tx/'; F_ = '/home/user/gm/fonts/'; PH = '/home/user/ph/'
HIS = [(0.318, 1.122, 1.192, 2.737), (1.015, 1.122, 1.242, -2.843)]                                 # his two screens: middle, and the way they face
MON = [(2.784, 1.035, 7.912, 23, 1, .72), (-0.23, 1.098, 1.163, 73, 0, .72), (-0.281, 1.098, 1.857, 23, 1, .72), (1.915, 1.115, -3.305, 76, 1, .72), (2.606, 1.115, -3.221, 26, 0, .72), (0.124, 1.115, -3.207, 76, 1, .72), (0.815, 1.115, -3.123, 26, 0, .72), (-2.521, 1.032, 5.486, 73, 0, .72), (-2.571, 1.032, 6.181, 23, 1, .72), (-1.878, 1.031, 4.67, 73, 1, .72), (-2.572, 1.031, 4.619, 23, 0, .72), (-1.723, 1.032, 5.979, 73, 0, .72), (-1.672, 1.032, 5.285, 23, 1, .72), (1.936, 1.035, 8.114, 73, 0, .72), (1.885, 1.035, 8.808, 23, 1, .72), (1.313, 1.115, 1.919, 24, 0, .55), (1.784, 1.107, 2.061, 52, 1, .52)]
KEYS = [(3.11, .74, 8.49, 90), (.80, .82, .78, 0), (2.65, .82, .92, 0), (-.61, .81, 1.28, 90), (2.11, .82, -2.85, 180), (.32, .82, -2.75, 180), (-2.9, .74, 5.61, 90), (-2.0, .74, 4.29, 0), (-1.34, .74, 5.86, 90), (1.56, .74, 8.23, 90), (.7, .82, 2.3, 180), (2.24, .82, 2.3, 180)]
CH = [(.72, .22, 0, 1, 5200), (2.42, 1.00, 0, 1, 3600), (.80, 2.62, 0, -1, 3600), (2.38, 2.62, 0, -1, 2600), (-1.02, 1.50, 1, 0, 3600), (-2.2, 3.62, 0, 1, 2600), (-3.40, 5.60, 1, 0, 1800), (-.92, 5.90, -1, 0, 2600), (1.02, 8.28, 1, 0, 1800), (3.58, 8.25, -1, 0, 1800), (.80, -2.38, 0, -1, 2600), (2.62, -2.36, 0, -1, 2600)]
def prints():
    from PIL import Image, ImageDraw, ImageFont; r = random.Random(5); C = {}; J = lambda s, w=None, f='Jost.ttf': (lambda q: (w and q.set_variation_by_axes([w]), q)[1])(ImageFont.truetype(F_ + f, s)); W = Image.new('RGB', (2048, 2048), (240, 240, 238)); d = ImageDraw.Draw(W)
    def cell(n, x, y, w, h): C[n] = (x / 2048, 1 - (y + h) / 2048, (x + w) / 2048, 1 - y / 2048); return x, y, w, h
    x, y, w, h = cell('board', 0, 0, 1400, 700); d.rectangle((x, y, x + w, y + h), fill=(236, 238, 238)); ink = [(30, 40, 110), (160, 34, 30), (26, 100, 60), (34, 34, 38)]
    def bx(a, b, c, e, t, k): d.rounded_rectangle((a, b, c, e), 14, outline=ink[k], width=5); d.text(((a + c) / 2, (b + e) / 2), t, font=J(36, 500), fill=ink[k], anchor='mm')
    def ar(a, b, c, e, k): d.line((a, b, c, e), fill=ink[k], width=5); g = math.atan2(e - b, c - a); [d.line((c, e, c - 24 * math.cos(g + s), e - 24 * math.sin(g + s)), fill=ink[k], width=5) for s in (.45, -.45)]
    d.text((60, 34), 'release 4.2: Friday!!', font=J(58, 600), fill=ink[1]); bx(70, 170, 300, 270, 'bank files', 3); bx(420, 170, 640, 270, 'parser', 0); bx(760, 170, 980, 270, 'ledger', 0); bx(1090, 170, 1330, 270, 'reports', 2); ar(300, 220, 414, 220, 3); ar(640, 220, 754, 220, 0); ar(980, 220, 1084, 220, 0); bx(420, 380, 640, 470, 'retry', 1); ar(530, 270, 530, 374, 1); ar(640, 425, 860, 276, 1); d.text((740, 330), 'why twice??', font=J(38, 500), fill=ink[1])
    for i, t in enumerate(['- log the 2 am failures', '- test with month end', '- ask ops for disk', '- leave: Dec 22 to 31']): d.text((80, 500 + i * 46), t, font=J(38, 500), fill=ink[3 if i < 3 else 2])
    d.ellipse((1020, 400, 1300, 640), outline=ink[2], width=5); d.text((1160, 520), '2 h -> 9 min', font=J(40, 600), fill=ink[2], anchor='mm')
    for k in range(5): x, y, w, h = cell('paper%d' % k, 1420 + (k % 3) * 205, (k // 3) * 290, 196, 276); d.rectangle((x, y, x + w, y + h), fill=(243, 243, 240)); d.rectangle((x + 18, y + 18, x + 18 + r.randint(60, 120), y + 28), fill=(50, 52, 60)); [d.rectangle((x + 18, y + 44 + i * 13, x + 18 + r.randint(90, 160), y + 48 + i * 13), fill=(126, 128, 136)) for i in range(r.randint(10, 16))]; (k % 2 and d.rectangle((x + 100, y + 200, x + 178, y + 256), fill=(120, 150, 196)))
    for k in range(4): x, y, w, h = cell('note%d' % k, 1420 + k * 130, 590, 120, 110); d.rectangle((x, y, x + w, y + h), fill=[(246, 226, 96), (250, 190, 90), (180, 224, 150), (246, 160, 180)][k]); [d.line((x + 14, y + 28 + i * 20, x + r.randint(60, 104), y + 28 + i * 20), fill=(50, 50, 70), width=3) for i in range(3)]
    x, y, w, h = cell('exit', 0, 720, 760, 260); d.rectangle((x, y, x + w, y + h), fill=(8, 120, 58)); d.text((x + 450, y + 130), 'EXIT', font=J(190, 700), fill=(240, 255, 244), anchor='mm'); a, b = x + 120, y + 128; g = (240, 255, 244); d.ellipse((a + 4, b - 92, a + 40, b - 56), fill=g); d.line((a + 10, b - 48, a - 14, b + 20), fill=g, width=30); d.line((a - 14, b + 14, a + 26, b + 44, a + 18, b + 92), fill=g, width=20, joint='curve'); d.line((a - 16, b + 16, a - 48, b + 60, a - 84, b + 62), fill=g, width=20, joint='curve'); d.line((a + 10, b - 40, a + 48, b - 10, a + 72, b - 26), fill=g, width=15, joint='curve'); d.line((a + 4, b - 40, a - 40, b - 26, a - 54, b + 4), fill=g, width=15, joint='curve')
    # spines of files on the shelf
    x, y, w, h = cell('files', 0, 1000, 2048, 260); q = x
    while q < x + w: t = r.randint(38, 66); c = r.choice([(34, 48, 84), (30, 32, 36), (120, 30, 34), (36, 84, 70), (196, 196, 192), (70, 74, 84)]); d.rectangle((q, y, q + t - 2, y + h), fill=c); d.rectangle((q + 6, y + 40, q + t - 8, y + 150), fill=(232, 232, 226)); [d.line((q + 10, y + 58 + i * 18, q + t - 14, y + 58 + i * 18), fill=(90, 90, 96), width=2) for i in range(4)]; d.ellipse((q + t / 2 - 8, y + 200, q + t / 2 + 8, y + 216), fill=(14, 14, 16)); d.rectangle((q + t - 2, y, q + t, y + h), fill=(8, 8, 10)); q += t
    W.save(G + 'offprint.png'); return C
def towers():
    """what stands beyond the glass: blocks of offices, a floor lit here and there, homes further off"""
    from PIL import Image; g = np.random.default_rng(9); im = np.zeros((1024, 1024, 3)); 
    for k in range(4):
        base = A([(.016, .019, .030), (.012, .015, .024), (.020, .022, .032), (.013, .016, .027)][k]); im[:, k * 256:(k + 1) * 256] = base; nx, ny, wx, wy = ((24, 60, 8, 11), (16, 44, 11, 14), (32, 72, 5, 8), (20, 52, 7, 9))[k]; cx, cy = 256 / nx, 1024 / ny; full = g.random(ny) < (.16, .05, .10, .02)[k]
        for i in range(ny):
            for j in range(nx):
                if g.random() < ((.86 if full[i] else (.16, .34, .12, .42)[k])): c = A([(1, .80, .52), (1, .92, .76), (.78, .90, 1), (1, .70, .40)][g.integers(4)]) * (.30 + .70 * g.random()); y, x = int(i * cy + 2), int(k * 256 + j * cx + 2); im[y:y + wy, x:x + wx] = c
    Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)).save(G + 'offtower.png')
PR = prints(); towers()
def tiles():
    """ceiling tiles of 60 cm in their bars, pricked and a little stained"""
    from PIL import Image; g = np.random.default_rng(4); n = 1024; c = n // 2; a = np.ones((n, n, 3)) * A((.86, .86, .84)); yy, xx = np.mgrid[0:n, 0:n]
    for i in range(2):
        for j in range(2): a[i * c:(i + 1) * c, j * c:(j + 1) * c] *= 1 + .05 * (g.random() - .5)
    h = np.asarray(Image.fromarray((g.random((n // 3, n // 3)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255; a *= (1 - .34 * np.clip((h - .82) / .08, 0, 1))[..., None]; e = np.minimum(np.minimum(xx % c, c - 1 - xx % c), np.minimum(yy % c, c - 1 - yy % c)); a = np.where((e < 9)[..., None], A((.90, .90, .89)), np.where(((e >= 9) & (e < 13))[..., None], a * .55, a)); Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(G + 'offceil.png')
tiles()
M = dict(floor=dict(tex=TX + 'laminate_floor_02_diff_1k.jpg', nor=TX + 'laminate_floor_02_nor_gl_1k.jpg', bump=.5, tile=(1.5, 1.5), col=(1.0, .84, .60), rough=.36, dirt=.25), wall=dict(tex=TX + 'plastered_wall_04_diff_1k.jpg', tile=(2.4, 2.4), col=(1.0, .88, .70), rough=.9, dirt=0), ceil=dict(tex=G + 'offceil.png', tile=(1.2, 1.2), col=(.92, .93, .95), rough=.95, dirt=0), white=dict(col=(.80, .81, .82), rough=.34, dirt=.05), edge=dict(col=(.62, .63, .65), rough=.4, dirt=0), frame=dict(col=(.72, .73, .75), rough=.35, dirt=0), oakt=dict(tex=TX + 'oak_veneer_01_diff_1k.jpg', tile=(1.2, 1.2), turn=1, col=(.92, .84, .74), rough=.4, dirt=.05),
         linen=dict(tex=TX + 'rough_linen_diff_1k.jpg', tile=(.5, .5), col=(.62, .66, .74), rough=.95, dirt=.05), black=dict(col=(.016, .017, .019), rough=.42, dirt=0), plastic=dict(col=(.030, .031, .034), rough=.38, dirt=0), key=dict(col=(.040, .041, .045), rough=.46, dirt=0), dark=dict(col=(.05, .05, .055), rough=.7, dirt=0), off=dict(col=(.010, .011, .014), rough=.07, kind='glass', dirt=0), grey=dict(col=(.42, .43, .45), rough=.5, dirt=.05), steel=dict(col=(.45, .46, .48), rough=.3, metal=.6, dirt=0), prt=dict(tex=G + 'offprint.png', uv='cell', rough=.6, dirt=0), board=dict(tex=G + 'offprint.png', uv='cell', rough=.22, dirt=0), glassy=dict(col=(.30, .33, .36), rough=.1, dirt=0),
         his=dict(col=(.42, .62, 1.0), unlit=True, glow=.02, lamp=9.0), lit=dict(col=(.86, .92, 1), unlit=True, glow=1.2, lamp=30.0), nightlamp=dict(col=(.80, .88, 1), unlit=True, glow=.9, lamp=19.0), exit=dict(tex=G + 'offprint.png', uv='cell', unlit=True, glow=1.15, lamp=2.6), tower=dict(tex=G + 'offtower.png', uv='cell', unlit=True, glow=1.0, lamp=.8, seen=2.2), dusk=dict(col=(.09, .115, .20), unlit=True, glow=.22, lamp=34.0, seen=.55), red=dict(col=(1, .12, .08), unlit=True, glow=1.3, lamp=1.5), green=dict(col=(.2, 1, .4), unlit=True, glow=1.2, lamp=1.0), pane=dict(col=(.05, .06, .08), rough=.03, kind='pane', alpha=.10, env=.6, dirt=0), blind=dict(col=(.44, .44, .45), rough=.8, dirt=.1), mug=dict(col=(.70, .72, .74), rough=.25, dirt=0), blue=dict(col=(.05, .10, .30), rough=.8, dirt=0), water=dict(col=(.30, .45, .62), rough=.1, dirt=0))
S = Set(M, dens=74, cut=3.2); q, box = S.q, S.box; H = 3.06
def cell(m, n, a, b, c, d): x0, y0, x1, y1 = PR[n]; q(m, a, b, c, d, uv=[(x0, y0), (x1, y0), (x1, y1), (x0, y1)])
def flat(n, x, z, y, ry, w, m='prt'): c = len(S.C); x0, y0, x1, y1 = PR[n]; h = w * (y1 - y0) / (x1 - x0); cell(m, n, (-w / 2, 0, h / 2), (w / 2, 0, h / 2), (w / 2, 0, -h / 2), (-w / 2, 0, -h / 2)); S.moved(c, turn=(0, ry, 0), at=(x, y, z))
def blob(m, x, y, z, ry, w, h, d, p=2.6, n=(10, 6)):
    """a mouse, a soft lump: a rounded lid on a rounded foot"""
    c = len(S.C); I, J = n; P = [(0, h, 0)]; 
    for j in range(1, J + 1):
        f = j / J * math.pi / 2; r = math.sin(f) ** (2 / p); e = math.cos(f) ** (2 / p) if j < J else 0
        for i in range(I * 2): a = i / I * math.pi; ca, sa = math.cos(a), math.sin(a); P.append((w / 2 * r * math.copysign(abs(ca) ** .8, ca), h * e, d / 2 * r * math.copysign(abs(sa) ** .8, sa)))
    P = A(P); K = I * 2; F = [(0, 1 + (i + 1) % K, 1 + i) for i in range(K)] + [(1 + (j - 1) * K + i, 1 + (j - 1) * K + (i + 1) % K, 1 + j * K + (i + 1) % K, 1 + j * K + i) for j in range(1, J) for i in range(K)]; N = np.zeros_like(P)
    for f in F: g = np.cross(P[f[1]] - P[f[0]], P[f[2]] - P[f[0]]); [N.__setitem__(k, N[k] + g) for k in f]
    if N[0][1] < 0: N = -N; F = [f[::-1] for f in F]
    N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; S.chart(m, P, F, P[:, [0, 2]] * 1.3, N); S.moved(c, turn=(0, ry, 0), at=(x, y, z))
def screen(x, y, z, ry, w=.655, top=.82, on=False, foot=True, cable=True):
    """a screen of its day: a thin black frame, its back swelling, a neck, an oval foot, its two cables"""
    c = len(S.C); h = w * 9 / 16; b = .012; box('plastic', -w / 2 - b, w / 2 + b, -h / 2 - b * 1.6, h / 2 + b, -.016, .0095, 'fudlrb', b=.003)
    q('his' if on else 'off', (-w / 2, -h / 2, .0098), (w / 2, -h / 2, .0098), (w / 2, h / 2, .0098), (-w / 2, h / 2, .0098)); box('plastic', -w * .30, w * .30, -h * .30, h * .30, -.040, -.014, 'udlrb', b=.010); q('green' if on else 'red', (w / 2 - .016, -h / 2 - .012, .0104), (w / 2 - .008, -h / 2 - .012, .0104), (w / 2 - .008, -h / 2 - .009, .0104), (w / 2 - .016, -h / 2 - .009, .0104))
    t = top - y; box('plastic', -.030, .030, t + .012, .02, -.060, -.036, 'fblr', b=.005); S.lathe('plastic', (0, t, -.030), 'y', [(.125, 0), (.127, .006), (.110, .012), (.040, .016), (0, .017)], 24)
    if cable: S.bend('black', [(.05, -h * .22, -.045), (.06, -h * .42, -.075), (.10, t + .10, -.09), (.16, t + .006, -.12), (.26, t + .005, -.20)], .0032, 6)
    S.moved(c, turn=(0, ry, 0), at=(x, y, z))
def keyboard(x, y, z, ry, full=True):
    c = len(S.C); W, D = .440, .138; box('plastic', -W / 2, W / 2, 0, .014, -D / 2, D / 2, 'fblru', b=.004); u = .0182; rows = [(-.052, [(0, 1), (2, 4), (6.5, 4), (11, 4)]), (-.027, [(0, 13), (13, 1, 2)]), (-.0088, [(0, 1, 1.5), (1.5, 12), (13.5, 1, 1.5)]), (.0094, [(0, 1, 1.75), (1.75, 11), (12.75, 1, 2.25)]), (.0276, [(0, 1, 2.25), (2.25, 10), (12.25, 1, 2.75)]), (.0458, [(0, 1, 1.25), (1.25, 1, 1.25), (2.5, 1, 1.25), (3.75, 1, 6.25), (10, 1, 1.25), (11.25, 1, 1.25), (12.5, 1, 1.25), (13.75, 1, 1.25)])]
    lm = S.lm; S.lm = lm * .8
    def cap(a, b, w, d): box('key', a + .0010, a + w - .0010, .014, .0205, b - d / 2 + .0010, b + d / 2 - .0010, 'fblru' if full else 'fu', b=.0022 if full else 0)
    for b, R in rows:
        for s in R:
            k, n, w = s[0], s[1], (s[2] if len(s) > 2 else 1)
            for i in range(n): cap(-W / 2 + .010 + (k + i) * u, b, u * w, u)
    for i in range(3): [cap(W / 2 - .150 + i * u, b, u, u) for b in (-.052, -.027, -.0088)]; cap(W / 2 - .150 + i * u, .0458, u, u)
    cap(W / 2 - .150 + u, .0276, u, u)
    for i in range(4): [cap(W / 2 - .0855 + i * u, b, u, u) for b in (-.027, -.0088, .0094, .0276, .0458) if not (i == 3 and b > -.0088)]
    S.lm = lm; S.bend('black', [(-.05, .008, -D / 2), (-.05, .005, -D / 2 - .05), (-.02, .004, -D / 2 - .12), (.05, .004, -D / 2 - .22)], .0022, 5); S.moved(c, turn=(0, ry, 0), at=(x, y, z))
def mug(x, y, z, ry, m='mug'): c = len(S.C); S.lathe(m, (0, 0, 0), 'y', [(.036, 0), (.040, .004), (.041, .092), (.0385, .094), (.037, .090), (.036, .010), (0, .008)][::1], 22); S.bend(m, [(.040, .076, 0), (.062, .072, 0), (.068, .046, 0), (.058, .022, 0), (.040, .018, 0)], .0050, 8); S.lathe('dark', (0, .070, 0), 'y', [(0, 0), (.0368, 0)][::-1], 18); S.moved(c, turn=(0, ry, 0), at=(x, y, z))
def phone(x, y, z, ry): c = len(S.C); n0 = c; box('plastic', -.095, .095, 0, .018, -.085, .085, 'fblru', b=.006); box('plastic', -.090, .090, .010, .055, -.080, -.055, 'fblru', b=.006); q('glassy', (-.010, .0190, -.040), (.080, .0190, -.040), (.080, .0190, -.052), (-.010, .0190, -.052)); [box('key', -.004 + i * .024, .014 + i * .024, .018, .022, -.028 + j * .022, -.013 + j * .022, 'fblru', b=.002) for i in range(3) for j in range(4)]; box('plastic', -.085, -.040, .022, .046, -.085, .095, 'fblrud', b=.011); S.bend('black', [(-.062, .02, .09), (-.10, .006, .12), (-.12, .005, .05), (-.11, .006, -.04)], .0030, 6); S.moved(c, turn=(0, ry, 0), at=(x, y, z))
def tower_pc(x, z, ry): c = len(S.C); box('plastic', -.09, .09, .012, .42, -.21, .21, 'fblru', b=.006); [box('black', -.075, .075, .06 + i * .018, .068 + i * .018, .210, .213, 'f', b=0) for i in range(9)]; box('dark', -.080, .080, .33, .37, .210, .214, 'fud', b=.002); q('green', (.045, .29, .2135), (.055, .29, .2135), (.055, .30, .2135), (.045, .30, .2135)); S.moved(c, turn=(0, ry, 0), at=(x, 0, z))
def bench(x0, x1, z0, z1, legs=(0, .5, 1), y=.82):
    box('white', x0, x1, y - .025, y, z0, z1, 'fbudlr', b=.003); [box('frame', x0 + .04 + (x1 - x0 - .08) * k - .022, x0 + .04 + (x1 - x0 - .08) * k + .022, 0, y - .025, z0 + .05 if s else z1 - .095, z0 + .095 if s else z1 - .05, 'fblr', b=.003) for k in legs for s in (0, 1)]; [box('frame', x0 + .04 + (x1 - x0 - .08) * k - .022, x0 + .04 + (x1 - x0 - .08) * k + .022, y - .07, y - .025, z0 + .05, z1 - .05, 'lrd', b=0) for k in legs]; box('frame', x0 + .05, x1 - .05, y - .065, y - .025, z0 + .30, z0 + .33, 'fbd', b=0)
def wooden(x0, x1, z0, z1, along='z'):
    box('oakt', x0, x1, .715, .74, z0, z1, 'fbudlr', b=.003); L = (z0 + .06, z1 - .11) if along == 'z' else (x0 + .06, x1 - .12)
    for l in L: (box('grey', x0 + .08, x1 - .08, .02, .715, l, l + .05, 'fblr', b=.003) if along == 'z' else box('grey', l, l + .05, .02, .715, z0 + .08, z1 - .06, 'fblr', b=.003))
def chair(x, z, dx, dz, tris):
    a = math.degrees(math.atan2(dx, dz)); r = random.Random(int(x * 97 + z * 31)); S.model('chair%d' % tris if 0 else 'chair', O + 'af2f07d0.glb', at=(x, 0, z), turn=(0, a + CHF + r.uniform(-14, 14), 0), h=1.03, tris=tris, lm=1.0, px=1024)
CHF = 0.0
def shell():
    X0, X1, Z0, Z1 = -4.6, 7.25, -5.4, 9.71; S.lm = .62; q('floor', (X0, 0, Z1), (X1, 0, Z1), (X1, 0, Z0), (X0, 0, Z0)); S.lm = .50; q('ceil', (X0, H, Z0), (X1, H, Z0), (X1, H, Z1), (X0, H, Z1)); S.lm = .62
    W1 = [(2.35, 4.05), (4.75, 6.75)]; W2 = [(3.85, 5.95), (6.55, 8.95)]; y0, y1 = .98, 2.62                                                # the far wall's windows (x), the right wall's (z)
    xs = [X0]; [xs.extend(w) for w in W1]; xs.append(X1); [q('wall', (b, 0, Z1), (a, 0, Z1), (a, H, Z1), (b, H, Z1)) for a, b in zip(xs[::2], xs[1::2])]; [(q('wall', (b, 0, Z1), (a, 0, Z1), (a, y0, Z1), (b, y0, Z1)), q('wall', (b, y1, Z1), (a, y1, Z1), (a, H, Z1), (b, H, Z1))) for a, b in W1]
    zs = [Z0]; [zs.extend(w) for w in W2]; zs.append(Z1); [q('wall', (X1, 0, a), (X1, 0, b), (X1, H, b), (X1, H, a)) for a, b in zip(zs[::2], zs[1::2])]; [(q('wall', (X1, 0, a), (X1, 0, b), (X1, y0, b), (X1, y0, a)), q('wall', (X1, y1, a), (X1, y1, b), (X1, H, b), (X1, H, a))) for a, b in W2]
    q('wall', (X0, 0, Z1), (X0, 0, Z0), (X0, H, Z0), (X0, H, Z1)); q('wall', (X0, 0, Z0), (X1, 0, Z0), (X1, H, Z0), (X0, H, Z0)); [box('edge', a, b, 0, .09, Z1 - .012, Z1, 'bu', b=0) for a, b in ((X0, X1),)]; box('edge', X1 - .012, X1, 0, .09, Z0, Z1, 'lu', b=0)
    def window(a, b, blind, seed):
        """built looking to -z, its middle at x; its glass, bars, sill and its roller blind"""
        w = b - a; c = len(S.C); d = .16; box('white', -w / 2 - .03, w / 2 + .03, y0 - .03, y0, -.05, d, 'fbudlr', b=.004); [q('wall', *p) for p in (((-w / 2, y1, 0), (w / 2, y1, 0), (w / 2, y1, d), (-w / 2, y1, d)), ((-w / 2, y0, d), (-w / 2, y0, 0), (-w / 2, y1, 0), (-w / 2, y1, d)), ((w / 2, y0, 0), (w / 2, y0, d), (w / 2, y1, d), (w / 2, y1, 0)))]
        n = max(2, round(w / .95)); [box('black', -w / 2 + w * i / n - .024, -w / 2 + w * i / n + .024, y0, y1, d - .05, d - .01, 'blr', b=0) for i in range(n + 1)]; [box('black', -w / 2, w / 2, y - .024, y + .024, d - .05, d - .01, 'bud', b=0) for y in (y0 + .024, y1 - .024, y0 + .5)]
        q('pane', (w / 2, y0, d - .02), (-w / 2, y0, d - .02), (-w / 2, y1, d - .02), (w / 2, y1, d - .02)); box('white', -w / 2 + .01, w / 2 - .01, y1 - .07, y1, .01, .075, 'bdlr', b=.004); q('blind', (w / 2 - .02, blind, .045), (-w / 2 + .02, blind, .045), (-w / 2 + .02, y1 - .05, .045), (w / 2 - .02, y1 - .05, .045)); box('white', -w / 2 + .02, w / 2 - .02, blind - .02, blind + .004, .036, .054, 'fbudlr', b=.004); return c
    for (a, b), bl in zip(W1, (2.22, 2.02)): c = window(a, b, bl, 1); S.moved(c, at=((a + b) / 2, 0, Z1))
    for (a, b), bl in zip(W2, (2.30, 1.74)): c = window(a, b, bl, 2); S.moved(c, turn=(0, 90, 0), at=(X1, 0, (a + b) / 2))
    # beyond the glass: the night over the town, and its towers
    N9 = lambda x, y, z: (.0 + x * .2, 1.4 + (y - 1.4) * .2, .5 + (z - .5) * .2); fx = lambda x, y, z: (lambda p: (p[0], p[1], max(p[2], 9.95)))(N9(x, y, z)); fz = lambda x, y, z: (lambda p: (max(p[0], 7.5), p[1], p[2]))(N9(x, y, z))      # (a fifth of the way off and a fifth the size: to him the same; a file that reaches a hundred metres rounds every point in it by the centimetre)
    q('dusk', (17, -5, 19.4), (-12, -5, 19.4), (-12, 15, 19.4), (17, 15, 19.4)); q('dusk', (19.2, -5, -12), (19.2, -5, 19.4), (19.2, 15, 19.4), (19.2, 15, -12))
    for x, z, w, k, y in [(1, 58, 16, 0, 30), (13, 74, 14, 2, 48), (24, 52, 13, 1, 18), (-14, 66, 18, 3, 24), (38, 66, 20, 0, 36), (-30, 72, 16, 1, 40), (30, 82, 12, 2, 62)]: u = k * .25; q('tower', fx(x + w / 2, -26, z), fx(x - w / 2, -26, z), fx(x - w / 2, y, z), fx(x + w / 2, y, z), uv=[(u, 0), (u + .25, 0), (u + .25, 1), (u, 1)])
    for z, x, w, k, y in [(4, 56, 16, 2, 40), (20, 66, 18, 0, 26), (36, 58, 14, 1, 34), (-14, 70, 20, 3, 30), (52, 76, 16, 2, 56), (-34, 60, 16, 0, 20)]: u = k * .25; q('tower', fz(x, -26, z - w / 2), fz(x, -26, z + w / 2), fz(x, y, z + w / 2), fz(x, y, z - w / 2), uv=[(u, 0), (u + .25, 0), (u + .25, 1), (u, 1)])
    # the ceiling's lamps, vents, sprinklers, speakers, a smoke head
    S.lm = .8
    for x in (-3.0, .0, 3.0, 6.0):
        for z in (-3.6, 0.0, 3.6, 7.2): on = (x, z) == (6.0, 7.2); half = (x, z) in ((-3.0, -3.6), (3.0, -3.6), (-3.0, 3.6)); box('white', x - .61, x + .61, H - .016, H, z - .31, z + .31, 'dfblr', b=0); q('lit' if on else 'nightlamp' if half else 'grey', (x - .575, H - .018, z - .275), (x + .575, H - .018, z - .275), (x + .575, H - .018, z + .275), (x - .575, H - .018, z + .275)); [box('white', x - .575 + i * .164 - .004, x - .575 + i * .164 + .004, H - .034, H - .018, z - .275, z + .275, 'dlr', b=0) for i in range(1, 7)]
    for x, z in ((1.5, 1.8), (-1.5, 5.4), (4.5, 5.4), (1.5, 7.8), (4.5, -1.2)): box('white', x - .3, x + .3, H - .014, H, z - .3, z + .3, 'dfblr', b=0); [box('grey', x - .25 + i * .062, x - .235 + i * .062, H - .022, H - .013, z - .25, z + .25, 'dlr', b=0) for i in range(9)]
    for x, z in ((1.5, 3.6), (-1.5, 1.8), (4.5, 3.0), (4.5, 8.4), (-1.5, 7.8), (1.5, 0.0)): S.cyl('steel', (x, H - .05, z), (x, H, z), .010, 8); S.lathe('steel', (x, H - .055, z), 'y', [(0, -.010), (.020, -.010), (.020, 0)], 10); S.lathe('white', (x, H, z), 'y', [(.034, -.004), (.036, 0)], 14)
    for x, z in ((3.0, 1.8), (.0, 5.4)): S.lathe('white', (x, H, z), 'y', [(0, -.050), (.040, -.046), (.052, -.028), (.054, 0)], 16)
def far():
    """the room's far end, where the one lamp burns: the copier, the shelf of files, water, a plant, the board, the way out"""
    S.lm = .75; x0, x1 = -.55, 1.85; box('frame', x0 - .02, x1 + .02, .88, 2.12, 9.675, 9.71, 'budlr', b=.004); cell('board', 'board', (x1, .90, 9.674), (x0, .90, 9.674), (x0, 2.10, 9.674), (x1, 2.10, 9.674)); box('frame', .2, 1.2, .86, .885, 9.62, 9.675, 'bud', b=.003); [box(m, .3 + i * .16, .42 + i * .16, .885, .899, 9.63, 9.648, 'bu', b=.003) for i, m in enumerate(('blue', 'red', 'black'))] if 0 else None
    # the shelf of files under the window (x 4.26 to 6.0)
    box('white', 4.26, 6.00, 1.25, 1.28, 9.12, 9.49, 'fbudlr', b=.003); [box('white', x - .012, x + .012, 0, 1.25, 9.12, 9.47, 'blr', b=0) for x in (4.27, 4.86, 5.43, 5.99)]; box('white', 4.26, 6.0, 0, .06, 9.14, 9.47, 'b', b=0); r = random.Random(2)
    for y in (.06, .46, .86): box('white', 4.27, 5.99, y - .02, y, 9.12, 9.46, 'bu', b=0); q('dark', (5.99, y, 9.455), (4.27, y, 9.455), (4.27, y + .38, 9.455), (5.99, y + .38, 9.455))
    for y in (.06, .46, .86):
        for a in (4.29, 4.88, 5.45):
            if r.random() < .16: continue
            w = r.uniform(.30, .52); X0, Y0, X1, Y1 = PR['files']; u = r.uniform(0, .6); du = w / 2.4; q('prt', (a + w, y, 9.17), (a, y, 9.17), (a, y + .31, 9.17), (a + w, y + .31, 9.17), uv=[(X0 + u, Y0), (X0 + u + du, Y0), (X0 + u + du, Y1), (X0 + u, Y1)]); q('dark', (a, y + .31, 9.17), (a, y + .31, 9.45), (a + w, y + .31, 9.45), (a + w, y + .31, 9.17)); q('dark', (a, y, 9.45), (a, y, 9.17), (a, y + .31, 9.17), (a, y + .31, 9.45)) ; q('dark', (a + w, y, 9.17), (a + w, y, 9.45), (a + w, y + .31, 9.45), (a + w, y + .31, 9.17))
    # the copier, before the column of wall between the windows
    c = len(S.C); box('mug', -.30, .30, .06, .80, -.31, .31, 'fblr', b=.012); box('grey', -.30, .30, .80, .98, -.31, .31, 'fblr', b=.010); box('mug', -.31, .31, .98, 1.08, -.32, .30, 'fblru', b=.014); box('dark', -.24, .24, .83, .93, -.315, -.30, 'fb', b=0); [box('grey', -.27, .27, .10 + i * .17, .24 + i * .17, -.320, -.31, 'bud', b=.004) for i in range(4)]; [box('dark', -.07, .07, .205 + i * .17, .222 + i * .17, -.324, -.318, 'b', b=0) for i in range(4)]; box('plastic', .05, .29, 1.04, 1.075, -.37, -.29, 'fbudlr', b=.006); q('lit', (.22, 1.0765, -.36), (.10, 1.0765, -.36), (.10, 1.0765, -.31), (.22, 1.0765, -.31)) if 0 else q('green', (.24, 1.0765, -.35), (.225, 1.0765, -.35), (.225, 1.0765, -.335), (.24, 1.0765, -.335)); S.moved(c, turn=(0, 0, 0), at=(6.55, 0, 9.28))
    # the water, the plant
    c = len(S.C); box('mug', -.16, .16, .03, .96, -.16, .16, 'fblru', b=.014); box('dark', -.11, .11, .58, .78, -.166, -.155, 'budlr', b=0); [box(m, x - .012, x + .012, .74, .775, -.19, -.16, 'bdlru', b=.003) for m, x in (('blue', -.05), ('red' if 0 else 'grey', .05))]; S.lathe('water', (0, .96, 0), 'y', [(.05, 0), (.05, .03), (.128, .08), (.133, .12), (.133, .32), (.120, .36), (0, .365)], 22); S.moved(c, at=(2.12, 0, 9.46))
    S.model('plant', PH + 'potted_plant_02/potted_plant_02.gltf', at=(4.40, 0, 9.40), turn=(0, 40, 0), h=1.05, tris=5000, lm=.8, px=512) if 0 else None
    # the way out: a door and its sign, lit
    x = -2.6; box('frame', x - .50, x + .50, 0, 2.12, 9.67, 9.712, 'budlr', b=.006); box('oakt', x - .45, x + .45, .005, 2.07, 9.655, 9.672, 'budlr', b=.002); q('off', (x + .12, 1.05, 9.6535), (x - .02, 1.05, 9.6535), (x - .02, 1.85, 9.6535), (x + .12, 1.85, 9.6535)); box('steel', x - .38, x - .24, 1.02, 1.045, 9.60, 9.62, 'fbudlr', b=.006); box('black', x - .30, x + .30, 2.24, 2.46, 9.655, 9.71, 'udlr', b=.004); cell('exit', 'exit', (x + .29, 2.25, 9.654), (x - .29, 2.25, 9.654), (x - .29, 2.45, 9.654), (x + .29, 2.45, 9.654))
def desks():
    S.lm = 1.5; bench(-.13, 2.98, .60, 1.49); bench(-.13, 2.98, 1.56, 2.45); S.lm = 1.0; bench(-.09, 3.02, -3.47, -2.58); bench(-.09, 3.02, -4.42, -3.53); bench(-.81, -.15, .71, 2.27, legs=(0, 1), y=.81); bench(1.38, 2.94, 6.79, 7.46, legs=(0, 1), y=.81); bench(3.07, 3.74, -3.62, -2.07, legs=(0, 1), y=.81)
    wooden(-3.06, -2.14, 4.99, 6.77); wooden(-2.12, -1.20, 4.98, 6.76); wooden(-3.02, -1.24, 4.04, 4.96, 'x'); wooden(1.37, 2.29, 7.47, 9.25); wooden(2.31, 3.23, 7.46, 9.24)
    # cloth screens between those who face each other
    for x0, x1, z, y0, y1 in ((-.13, 2.98, 1.525, .60, 1.19), (-.09, 3.02, -3.50, .60, 1.19)): box('linen', x0, x1, y0, y1, z - .013, z + .013, 'fbud', b=.003); [box('frame', x - .012, x + .012, y0, y1 + .01, z - .017, z + .017, 'fblru', b=.002) for x in (x0, (x0 + x1) / 2, x1)]; box('frame', x0, x1, y1, y1 + .012, z - .017, z + .017, 'fbu', b=.002)
    for x0, x1, z0, z1, m in ((-2.13 - .013, -2.13 + .013, 5.0, 6.75, 0), (2.30 - .013, 2.30 + .013, 7.48, 9.23, 0)): box('linen', x0, x1, .55, 1.10, z0, z1, 'lrufb', b=.003)
    box('mug', 3.03, 3.59, 0, H, 1.76, 2.32, 'fblr', b=.012) if 0 else box('wall', 3.03, 3.59, 0, H, 1.76, 2.32, 'fblr', b=.010); box('edge', 3.02, 3.60, 0, .09, 1.75, 2.33, 'fblru', b=0)
def things():
    S.lm = 2.2; [screen(x, y, z, math.degrees(ry), on=True, top=.82) for x, y, z, ry in HIS]; S.lm = 1.3; B = [(c[0], c[1]) for c in CH]
    for x, y, z, a, long, w in MON:
        a = math.radians(a); u = (math.cos(a), math.sin(a)) if not long else (-math.sin(a), math.cos(a)); n = (-u[1], u[0]); cx, cz = min(B, key=lambda b: math.hypot(b[0] - x, b[1] - z)); n = n if n[0] * (cx - x) + n[1] * (cz - z) > 0 else (-n[0], -n[1]); top = .82 if y > 1.1 else .81 if y > 1.05 else .74; screen(x, y + (0 if w > .6 else -.04), z, math.degrees(math.atan2(n[0], n[1])), w=min(.655, w * .92), top=top)
    for i, (x, y, z, a) in enumerate(KEYS): S.lm = 2.6 if i == 1 else 1.2; a = a if a != 90 else (90 if x in (3.11, -1.34) else -90); keyboard(x, y, z, a + (180 if i in (1, 2, 7) else 0) + ((-5) if i == 1 else 0), full=i in (1, 2, 3, 10))
    S.lm = 2.4; box('dark', .27, .53, .82, .823, .66, .88, 'fblru', b=.001); blob('plastic', .395, .823, .775, 6, .062, .036, .108); S.lm = 1.4
    for x, y, z, a in ((2.18, .82, .86, 0), (.24, .82, 2.32, 180), (1.80, .82, 2.34, 180), (-.62, .81, .86, 0), (-1.58, .74, 4.30, 0), (-2.92, .74, 5.12, 0), (-1.33, .74, 6.36, 0), (.86, .82, -2.78, 180), (2.62, .82, -2.86, 180), (1.58, .74, 8.70, 90), (3.10, .74, 8.02, 90)): blob('plastic', x, y, z, a, .062, .036, .108, n=(7, 4))
    # his desk: papers, what he wrote down, his cup, the telephone
    S.lm = 2.4; flat('paper0', 1.38, .86, .8204, 12, .21); flat('paper1', 1.41, .84, .8210, 5, .21); flat('paper3', 1.36, .88, .8216, 17, .21); c = len(S.C); box('blue', -.075, .075, 0, .016, -.105, .105, 'fblru', b=.003); q('mug', (-.071, .0025, .1055), (.071, .0025, .1055), (.071, .0135, .1055), (-.071, .0135, .1055)); S.moved(c, turn=(0, -16, 0), at=(.04, .82, .80)); S.cyl('plastic', (.0, .8405, .74), (.09, .8405, .86), .0045, 8)
    S.model('cup', O + 'e77b65a8.glb', at=(.055, .82, 1.02), turn=(0, 160, 0), h=.125, lm=1.0, px=512); mug(1.28, .82, 1.16, 200); phone(1.42, .82, 1.24, 196); [flat('note%d' % i, *p) for i, p in ((0, (.20, .70, .8206, 8, .075)), (1, (1.22, .72, .8206, -12, .075)))]
    for i, (x, y) in enumerate(((-.30, -.165), (.285, .160))): c = len(S.C); cell('prt', 'note%d' % (i + 1), (-.030, -.030, 0), (.030, -.030, 0), (.030, .030, 0), (-.030, .030, 0)); X, Y, Z, R = HIS[i]; S.moved(c, turn=(0, 0, 4 - 9 * i), at=(x, y + (-.022 if i == 0 else .035), .0125)); S.moved(c, turn=(0, math.degrees(R), 0), at=(X, Y, Z))
    S.lm = 1.3; r = random.Random(21)
    for x, z, y in ((2.80, 1.18, .82), (1.62, .98, .82), (.10, 2.10, .82), (1.55, 2.28, .82), (2.78, 2.22, .82), (-.35, 1.0, .81), (-2.7, 6.52, .74), (-1.55, 6.58, .74), (-2.85, 4.55, .74), (1.60, 7.72, .74), (2.95, 7.72, .74), (1.7, 7.1, .81), (2.4, 7.12, .81), (2.55, -3.1, .82), (.10, -3.0, .82), (3.4, -2.9, .81)):
        for i in range(r.randint(1, 4)): flat('paper%d' % r.randint(0, 4), x + r.uniform(-.02, .02), z + r.uniform(-.02, .02), y + .0005 + i * .0006, r.uniform(-25, 25), .21)
        (r.random() < .45 and mug(x + r.uniform(.14, .2) * r.choice((-1, 1)), y, z + r.uniform(-.06, .06), r.uniform(0, 360), r.choice(('mug', 'blue', 'dark'))))
    phone(2.86, .82, .74, 180); phone(1.12, .82, 2.30, 0); phone(-1.6, .74, 5.55, 90)
    S.model('stat', PH + 'stationery_supplies/stationery_supplies.gltf', at=(2.05, .82, 1.28), turn=(0, 40, 0), h=.15, tris=2500, lm=.8, px=256); S.model('bind', PH + 'binder_notebook/binder_notebook.gltf', at=(2.05, .82, 2.02), turn=(0, 14, 0), w=.24, tris=900, lm=.8, px=256)
    # under the benches: their machines; his bag; a bin
    S.lm = .9; [tower_pc(x, z, a) for x, z, a in ((1.24, 1.22, 180), (2.66, 1.22, 180), (.22, 2.00, 0), (2.70, 1.98, 0), (-.30, 1.95, 90), (.2, -3.15, 0), (2.8, -3.1, 0))]; S.lathe('dark', (-.02, 0, .40), 'y', [(0, .008), (.105, .008), (.118, .30), (.124, .305), (.128, .30), (.112, 0)][::-1], 22) if 0 else None
    for c in CH: S.lm = 1.2 if c[4] > 3000 else .8; chair(*c)
def build():
    shell(); far(); desks(); things(); S.lm = 1.0
    # what his lens goes close to has a sheet of its own (and a shape of its own: its points are rounded by its own size): his bench and the one beside it, all that stands on them and under them, his chair
    for i, c in enumerate(S.C):
        a, b = c[1].min(0), c[1].max(0); m = (a + b) / 2
        S.C[i] = (*c[:6], 0 if -.95 < m[0] < 1.75 and -.45 < m[2] < 1.62 and b[1] < 1.6 and np.ptp(c[1][:, 0]) < 3.6 and c[0] not in ('floor', 'ceil', 'wall') else 1, c[7] * (2.6 if -.95 < m[0] < 1.75 and -.45 < m[2] < 1.62 and b[1] < 1.6 and c[0] not in ('floor', 'ceil', 'wall') else 1.9 if c[0] in ('frame', 'grey', 'edge', 'steel') else 1.0))
def outside(): pass
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 2; TOP = 2.4; OUT, KEY = 'office', 'ph_off'; ENV = [(.6, 1.35, -.3)]; ENVX = -1.0; EXP = 0.0; SIZES = {'offprint.png': (2048, 2048), 'offtower.png': (1024, 1024), 'offceil.png': (1024, 1024), 'laminate_floor_02_diff_1k.jpg': (1024, 1024), 'laminate_floor_02_nor_gl_1k.jpg': (512, 512)}
def eye(k):
    e = k * k * (3 - 2 * k); lp = lambda a, b: a + (b - a) * e; Ox, Oz = 1.967, .997; p0, p1 = (4.8, 1.55, 3.9), (1.95, 1.22, 1.15); HD = (1.3, 1.0, 0); yaw = lambda px, pz, tx, tz: math.atan2(px - tx, pz - tz); a, b = yaw(p0[0], p0[2], HD[0], HD[2] - .4), yaw(p1[0], p1[2], HD[0] - .05, HD[2] - .25); y = lp(a, b); pi = lp(-.10, -.16); X, Y, Z = lp(p0[0], p1[0]), lp(p0[1], p1[1]), lp(p0[2], p1[2]); d = (-math.sin(y) * math.cos(pi), math.sin(pi), -math.cos(y) * math.cos(pi)); at = (X + d[0], Y + d[1], Z + d[2]); m = lambda v: (Ox - v[0], v[1], Oz - v[2]); return m((X, Y, Z)), m(at)
C = {**{'o%d' % i: eye(i / 4) for i in range(5)}, **{'o%dW' % i: eye(i / 4) for i in range(5)}}
if __name__ == '__main__': run(globals())
