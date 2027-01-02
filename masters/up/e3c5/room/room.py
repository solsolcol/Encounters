"""room.py · HIS ROOM IN EPISODE 3, AS SUCH A BEDROOM OF OURS REALLY IS (2 Jan 2027, Chad's R391, R392, R344, R346): the small room of an HDB flat, 3.2 by 3.6 metres, its window on the blocks across. One model for the two chapters that stand in it (chapter 4's end, chapter 5), page a; what only chapter 5's has (the three panes and the grille, the wardrobe, the
second screen on its arm, the air-conditioner) page b; chapter 4's own window of two panes page c.
Every wall, opening, pane, bed, desk, shelf stands where his stood (src/chapters/e3/e3c5.js, WORLD R; e3c4.js, buildRoom). What moves in his films stays his: the desk's top drawer, the chair, the cartons, the door, the curtain the red one sweeps aside, the clocks, the board and its papers, the altar and all that stands on it.
From photographs (kept on the working machine only): StackedHomes' tours of two such flats (aluminium casements under a pelmet, bar grilles, a beam over the window, the air-conditioner with its trunking in the corner), our own photographs of flats' bedrooms. No maker's name.
Three lamps, each followed by itself, so that his hours turn them (lookFrame): his desk lamp, the sky in the window, the lamp on the ceiling.
Free models: the bed (Messy Bed, thethieme), the laundry basket (chanmagomed), the desk lamp (KaramellGlass), all CC BY; surfaces Poly Haven's (CC0)
FOUR=1: chapter 4's own room, a month before: its window of two panes, its shelf two centimetres higher, no wardrobe, no second screen, no air-conditioner, none of chapter 5's cabinet, chair or cartons. Each of the two is lit by itself (ph_hisrm, ph_hisr4): nothing throws a shade in a room where it does not stand
COR=1: THE FLAT'S CORRIDOR OUTSIDE HIS DOOR (2 Jan 2027, Chad's R440, "What's with the black missing things": his film comes in from there, and half the picture was black): a metre and a half wide, four metres long, two metres sixty high, as he had it: the same painted wall with its skirting, the door's lining, a switch, the boards of the floor; at its far end the living room,
   whose lamp is what lights it. And the OUTSIDE OF HIS DOOR, its own piece (`cleaf`), hung on his leaf in the game: it turns with it. One lamp, one picture
   [FOUR=1 | COR=1] python room.py look|bake|out|env|behind [camera ..]"""
import sys, os, math, random; sys.path.insert(0, '/home/user/Encounters/tools/stage'); sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from kit import *; from PIL import Image, ImageDraw, ImageFont
FOUR = os.environ.get('FOUR') == '1'; COR = os.environ.get('COR') == '1'; G = '/home/user/gm/'; TX = '/home/user/tx/'; T2 = G + 'tx/'; O = '/home/user/obja/glb/'; F_ = G + 'fonts/'
def lin(h): c = A([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def tint(h, tex): a = np.asarray(Image.open(tex).convert('RGB').resize((64, 64), Image.BOX)).astype(float) / 255; a = np.where(a < .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).mean((0, 1)); return tuple((lin(h) / a).tolist())
def scan(n, h, tile, rough=.8, bump=.7, one=False, **k): f = (T2 + n + '_diff_1k.jpg', T2 + n + '_nor_gl_1k.jpg') if one else (TX + n + '_diff.jpg', TX + n + '_nor_gl.jpg'); return dict(tex=f[0], nor=f[1], tile=(tile, tile), col=tint(h, f[0]), rough=rough, bump=bump, **k)
IN = lambda h, rough=.85, **k: scan('smoothplaster', h, 2.4, rough, .6, True, dirt=.10, **k); flat = lambda h, rough=.5, **k: dict(col=tuple(lin(h).tolist()), rough=rough, **k); lamp = lambda h, s, lg, glow=1.0: dict(col=tuple(lin(h).tolist()), unlit=True, glow=glow, lamp=s, lg=lg)
def prints():
    """the keys of his laptop and the spines of his books (his own nine titles), drawn once"""
    f = G + 'hisrmprint.png'; W = Image.new('RGB', (1024, 1024), (20, 21, 23)); d = ImageDraw.Draw(W); J = lambda s: ImageFont.truetype(F_ + 'Jost.ttf', s)
    d.rectangle((0, 0, 1023, 460), fill=(30, 31, 34)); y = 24                                                                                     # the keys: six rows
    for n, hh, ws in ((15, 36, None), (14, 62, {13: 1.9}), (14, 62, {0: 1.5, 13: 1.4}), (13, 62, {0: 1.8, 12: 2.1}), (12, 62, {0: 2.3, 11: 2.6}), (9, 62, {3: 5.9})):
        w = [(ws or {}).get(i, 1) for i in range(n)]; u = (976 - 6 * (n - 1)) / sum(w); x = 24.0
        for i in range(n): d.rounded_rectangle((x, y, x + u * w[i], y + hh), 7, fill=(13, 14, 15), outline=(44, 46, 50)); (w[i] == 1 and hh > 40) and d.rectangle((x + 12, y + 11, x + 21, y + 22), fill=(150, 154, 160)); x += u * w[i] + 6
        y += hh + 7
    T = [('Amulets of Siam', '#7a2a24', '#e8d8b0'), ('A Handbook of Meditation', '#2a4a6a', '#e8e0c8'), ('Dhamma for Everyone', '#d8c8a0', '#3a2a1a'), ('Starting a Small Business', '#3a5a3a', '#f0e8d0'), ("The Buddha's Words", '#6a4a2a', '#f0dca0'), ('Singapore Street Directory', '#c8a83a', '#2a2a2a'), ('Night Market Recipes', '#5a2a4a', '#f0d8e0'), ('Teach Yourself Thai', '#2a6a7a', '#f0f0e0'), ('Kindness', '#8a6a3a', '#f8f0d8')]
    for i, (t, bg, fg) in enumerate(T):
        S_ = Image.new('RGB', (520, 100), bg); e = ImageDraw.Draw(S_); [e.line((8 + k, 0, 8 + k, 100), fill=fg) for k in (0, 1, 6)]; [e.line((508 - k, 0, 508 - k, 100), fill=fg) for k in (0, 1, 6)]; s = 44
        while e.textlength(t, font=J(s)) > 440: s -= 2
        e.text((260, 48), t, font=J(s), fill=fg, anchor='mm'); W.paste(S_.rotate(90, expand=True), (4 + i * 104, 480))
    W.save(f); return f
PR = prints(); BOOKH = [.17, .188, .206, .224, .17, .188, .206, .224, .17]; BOOKW = [.028, .036, .044] * 3
M = dict(wall=IN('#bcc7cf'), ceil=IN('#e2e4e0', .9), beam=IN('#dfe1dd', .9), out=IN('#c9c7bf', .9), floor=scan('laminate_floor_02', '#5b3a2a', 1.5, .30, .45, True, dirt=.14), skirt=flat('#b4b2af', .45), wood=scan('oak_veneer_01', '#68422d', .9, .42, .35, True, dirt=.05), woodi=scan('oak_veneer_01', '#4a3022', .9, .7, .3, True), sill=flat('#a5a39b', .45, dirt=.2),
         alu=dict(col=tuple(lin('#cfd2ce').tolist()), rough=.38, metal=.35), seal=flat('#1a1c1e', .8), steel=dict(col=(.56, .57, .58), rough=.3, metal=.9), iron=dict(col=tuple(lin('#45494e').tolist()), rough=.45, metal=.6), white=flat('#eeede8', .35), whitem=flat('#e6e5df', .6), black=flat('#17181a', .45), bezel=flat('#101113', .25), lid=dict(col=tuple(lin('#34363a').tolist()), rough=.42, metal=.55), keys=dict(tex=PR, rough=.55), book=dict(tex=PR, rough=.6),
         woodk=dict(scan('oak_veneer_01', '#68422d', .9, .42, .35, True, dirt=.05), lift=4.0), page=flat('#dcd3bd', .9), lam=flat('#cdc5b6', .42, dirt=.04), lams=flat('#8c867b', .5, dirt=.06),      # (`lams`: the side that stands to the window, a darker board: as pale as its doors it stood there by night white as paper beside his dark doorway, seven times his own: 2 Jan 2027)
          brass=dict(col=(.70, .52, .25), rough=.32, metal=.9), green=flat('#1c3325', .32), grey=flat('#8d9297', .5), rail=flat('#2c2c2f', .45, metal=.5), stain=flat('#3a4a6a', .9), cv=flat('#d9dad7', .5),
         bulb=lamp('#ffd9a0', 1500.0, 'desk', 2.2), skyl=lamp('#ffffff', 9.0, 'sky', 1.0), ceill=lamp('#fff6e8', 42.0, 'ceil', 1.5), livl=dict(col=tuple(lin('#fff0de').tolist()), unlit=True, glow=1.0, lamp=3.0), cdoor=scan('oak_veneer_01', '#68422d', .9, .42, .35, True, dirt=.05), cdoorm=scan('oak_veneer_01', '#5a3826', .9, .42, .3, True, dirt=.05))
[M['floor'].update(tile=(1.5, 1.5))]; M['cov'] = [flat(c, .7) for c in ('#7a2a24', '#2a4a6a', '#d8c8a0', '#3a5a3a', '#6a4a2a', '#c8a83a', '#5a2a4a', '#2a6a7a', '#8a6a3a')]; [M.__setitem__('cov%d' % i, c) for i, c in enumerate(M.pop('cov'))]
S = Set(M, dens=46, cut=3.0); q, box = S.q, S.box; R0 = random.Random(35)
def lm(k): o, S.lm = S.lm, k; return o
X0, X1, Z0, Z1, H = -1.6, 1.6, -1.8, 1.8, 2.7; WZ0, WZ1, WY0, WY1 = -.2, 1.0, .9, 2.1; DL, DR, DH = .48, 1.32, 2.05; TH = .16
up = lambda m, x0, x1, z0, z1, y: q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0)); down = lambda m, x0, x1, z0, z1, y: q(m, (x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1))
wz = lambda m, x0, x1, y0, y1, z, f: q(m, *(((x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)) if f > 0 else ((x1, y0, z), (x0, y0, z), (x0, y1, z), (x1, y1, z))))
wx = lambda m, z0, z1, y0, y1, x, f: q(m, *(((x, y0, z1), (x, y0, z0), (x, y1, z0), (x, y1, z1)) if f > 0 else ((x, y0, z0), (x, y0, z1), (x, y1, z1), (x, y1, z0))))
def cellq(m, a, b, c, d, u0, v0, u1, v1): q(m, a, b, c, d, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def socket(x, y, z, f='z+', two=False, sw=False):
    n0 = len(S.C); w = .146 if two else .086; box('white', -w / 2, w / 2, -.043, .043, 0, .009, 'fudlr', b=.0025); [box('whitem', a - .012, a + .012, -.016, .016, .009, .0125, 'fudlr', b=.001) for a in ((-.036, .036) if two else (0,))]; S.moved(n0, turn=(0, {'z+': 0, 'z-': 180, 'x+': 90, 'x-': -90}[f], 0), at=(x, y, z))
def shell():
    up('floor', X0, X1, Z0, Z1, 0); down('ceil', X0, X1 - .24, Z0, Z1, H); down('beam', X1 - .24, X1, Z0, Z1, H - .22); wx('beam', Z0, Z1, H - .22, H, X1 - .24, -1)      # (the beam over the window, as in every such room)
    wz('wall', X0, X1 - .24, 0, H, Z0, 1); wz('wall', X1 - .24, X1, 0, H - .22, Z0, 1); wx('wall', Z0, Z1, 0, H, X0, 1)
    wz('wall', X0, DL, 0, H, Z1, -1); wz('wall', DR, X1 - .24, 0, H, Z1, -1); wz('wall', X1 - .24, X1, 0, H - .22, Z1, -1); wz('wall', DL, DR, DH, H, Z1, -1)
    wx('wall', Z0, Z1, 0, WY0, X1, -1); wx('wall', Z0, Z1, WY1, H - .22, X1, -1); wx('wall', Z0, WZ0, WY0, WY1, X1, -1); wx('wall', WZ1, Z1, WY0, WY1, X1, -1)
    for a, b, c, d in ((X0, DL - .07, Z0, 0), (DR + .07, X1, Z0, 0)): box('skirt', a, b, 0, .09, Z1 - .014, Z1, 'bu', b=.002)
    box('skirt', X0, X1, 0, .09, Z0, Z0 + .014, 'fu', b=.002); box('skirt', X0, X0 + .014, 0, .09, Z0, Z1, 'ru', b=.002); box('skirt', X1 - .014, X1, 0, .09, Z0, Z1, 'lu', b=.002)
    for a, b in ((DL - .07, DL), (DR, DR + .07)): box('skirt', a, b, 0, DH + .07, Z1 - .022, Z1, 'blr', b=.003)                                                                                   # the door's lining
    box('skirt', DL, DR, DH, DH + .07, Z1 - .022, Z1, 'bud', b=.003); [q('skirt', *(((x, 0, Z1), (x, 0, Z1 + .1), (x, DH, Z1 + .1), (x, DH, Z1)) if x == DL else ((x, 0, Z1 + .1), (x, 0, Z1), (x, DH, Z1), (x, DH, Z1 + .1)))) for x in ()]
    # the window's hole in the wall: its reveals outward, the sill inside (his shallow one), the ledge outside
    q('out', (X1 + .03, WY0, WZ1), (X1 + TH, WY0, WZ1), (X1 + TH, WY0, WZ0), (X1 + .03, WY0, WZ0)); q('out', (X1 + .03, WY1, WZ0), (X1 + TH, WY1, WZ0), (X1 + TH, WY1, WZ1), (X1 + .03, WY1, WZ1))
    q('out', (X1 + .03, WY0, WZ0), (X1 + TH, WY0, WZ0), (X1 + TH, WY1, WZ0), (X1 + .03, WY1, WZ0)); q('out', (X1 + TH, WY0, WZ1), (X1 + .03, WY0, WZ1), (X1 + .03, WY1, WZ1), (X1 + TH, WY1, WZ1))
    box('sill', X1 - .05, X1 + .0, WY0 - .0245, WY0 + .0005, WZ0 - .05, WZ1 + .05, 'ludfb', b=.004)
    box('rail', X1 - .135, X1 - .105, 2.235, 2.265, .4 - 1.0, .4 + 1.0, 'lufdb', b=.006); [S.cyl('rail', (X1 - .12, 2.25, .4 + s * 1.0), (X1 - .12, 2.25, .4 + s * 1.045), .024, 14) for s in (-1, 1)]; [box('rail', X1 - .125, X1, 2.24, 2.26, .4 + s * .82 - .008, .4 + s * .82 + .008, 'udfb') for s in (-1, 1)]
    socket(DL - .055 - .07, 1.3, Z1 - .001, 'z-', sw=True); socket(DL - .055 - .07, .3, Z1 - .001, 'z-'); socket(.36, .3, Z0 + .0005, 'z+', True); socket(-1.06, .3, Z0 + .0005, 'z+', True); socket(X0 + .0005, .62, -.86, 'x+')
    S.lathe('white', (0, H, .1), 'y', [(.205, -.012), (.205, 0)][::-1], 30)
def casement(n):
    """his frame round the opening, `n` panes: aluminium, each leaf with its own rails, a black seal, the handles"""
    fr = lambda z0, z1, y0, y1, w=.030, d=.026: (box('alu', X1 - d, X1 + d, y0, y1, z0, z0 + w, 'lrfb' if 0 else 'fblr', b=.003), box('alu', X1 - d, X1 + d, y0, y1, z1 - w, z1, 'fblr', b=.003), box('alu', X1 - d, X1 + d, y0, y0 + w, z0 + w, z1 - w, 'lru', b=.003), box('alu', X1 - d, X1 + d, y1 - w, y1, z0 + w, z1 - w, 'lrd', b=.003))
    fr(WZ0 - .03, WZ1 + .03, WY0 - .0, WY1 + .03, .030, .030); W = (WZ1 - WZ0) / n
    for i in range(n):
        a, b = WZ0 + W * i, WZ0 + W * (i + 1); fr(a, b, WY0 + .022, WY1, .022, .018); [box('seal', X1 - .004, X1 + .006, WY0 + .044, WY1 - .022, z - .0016, z + .0016, 'lr') for z in (a + .0225, b - .0225)]
        z = b - .011 if i % 2 == 0 else a + .011; y = WY0 + .50; box('steel', X1 - .028, X1 - .018, y - .035, y + .035, z - .009, z + .009, 'lfbud', b=.002); S.bend('steel', [(X1 - .028, y + .012, z), (X1 - .050, y + .012, z), (X1 - .052, y - .07, z)], .0065, 8)
def grille():
    o = lm(.7); x = X1 + .05; [S.cyl('iron', (x, WY0 + .004, WZ0 + (WZ1 - WZ0) * k / 8), (x, WY1 - .004, WZ0 + (WZ1 - WZ0) * k / 8), .0062, 8, caps=False) for k in range(1, 8)]; [box('iron', x - .003, x + .003, y - .010, y + .010, WZ0 + .004, WZ1 - .004, 'lrud', b=.0015) for y in (WY0 + .03, (WY0 + WY1) / 2, WY1 - .03)]; S.lm = o
DT, D0, D1, DZ = .74, -1.0, .3, -1.49
def desk():
    box('wood', D0, D1, DT - .0175, DT + .0175, DZ - .31, DZ + .31, 'fbudlr', b=.005); box('wood', D0 + .015, D0 + .045, 0, DT - .0175, DZ - .29, DZ + .29, 'fblr', b=.002)
    px0, px1, pf = D1 - .42, D1, DZ + .29
    for x in (px0, px1 - .018): box('wood', x, x + .018, 0, DT - .0175, DZ - .29, pf, 'fblr', b=.0015)
    box('wood', px0, px1, 0, DT - .0175, DZ - .29, DZ - .275, 'bf'); [box('woodi', px0 + .018, px1 - .018, y - .008, y, DZ - .275, pf, 'udf') for y in (.522, .688, .112)]
    for y in (.42, .22): box('wood', px0 + .020, px1 - .020, y - .085, y + .085, DZ + .284, DZ + .302, 'fudlr', b=.003); S.cyl('steel', (D1 - .25, y, DZ + .318), (D1 - .17, y, DZ + .318), .0055, 10); [S.cyl('steel', (x, y, DZ + .302), (x, y, DZ + .318), .004, 8, caps=False) for x in (D1 - .245, D1 - .175)]
    box('wood', D0 + .045, px0, .0, .72, DZ - .278, DZ - .262, 'f'); box('black', px0 + .02, px1 - .02, .0, .10, DZ + .24, DZ + .25, 'f')
    n = len(S.C); box('lid', -.165, .165, 0, .014, -.115, .115, 'fbudlr', b=.003); cellq('keys', (-.150, .0143, .022), (.150, .0143, .022), (.150, .0143, -.096), (-.150, .0143, -.096), .002, .558, .998, .998); box('bezel', -.052, .052, .0141, .0146, .034, .100, 'u'); S.cyl('lid', (-.12, .012, -.113), (.12, .012, -.113), .006, 10)      # his laptop (its lid holds his own page: the chapter's)
    n2 = len(S.C); box('lid', -.165, .165, 0, .215, -.004, .004, 'fbudlr', b=.003); box('bezel', -.161, .161, .004, .211, .0036, .0042, 'f'); S.moved(n2, turn=(-17.19, 0, 0), at=(0, .014, -.112)); return n
def laptop_at(n, x, z, ry): S.moved(n, turn=(0, math.degrees(ry), 0), at=(x, DT + .018, z))
def lampm():
    """his lamp, its foot where his stood and its bulb where his hung (his glow is there)"""
    S.model('lmp', O + '7377ec59.glb', at=(-.82, DT + .0175, -1.62), turn=(0, LT, 0), h=.50, skip='02_', lm=.9, px=512, over={'Ceramic': dict(col=(1, .80, .54), unlit=True, glow=1.35, lamp=0, lg='desk')})
MIX = [None, None]; BK = float(os.environ.get('BK', 1)); LT = float(os.environ.get('LT', 53)); BULB = (-.58, 1.0875, -1.41)
def bed():
    """a single bed with its sheet half thrown back, along the wall, its head to the back"""
    def cloth(im):      # (its stripes kept as a faint weave; his colours: the sheet and the blanket navy, the pillows pale)
        l = (im[..., :3] @ A([.3, .59, .11]))[..., None]; o = im.copy(); o[..., :3] = MIX[0] + (MIX[1] - MIX[0]) * np.clip(l, 0, 1); return o
    h = lambda c: A([int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)]); BX, BZ = X0 + .50, .40
    for key, only, a, b in (('bdd', '^Duvet', '#26324b', '#46587c'), ('bds', '^Sheet|^Matress', '#4a5a7c', '#66779a'), ('bdp', '^Pillow_2' if FOUR else '^Pillow', '#aab4bd', '#e3e6e1')): MIX[:] = [h(a), h(b)]; S.model(key, O + 'b49dc177.glb', at=(0, 0, 0), k=1.0, tris=int(os.environ.get('BTRI', 30000)), lm=.9, px=1024, only=only, fix=cloth, frame=((0, 27.4, 0), (.0096 * .80, .0096 * (.868 if FOUR else 1.0), .0096), (BX + .005, .345 - (.07 if FOUR and key == 'bdp' else 0), BZ)))      # (chapter 4: as high as his own bed was, 0.58: as he lies down his eye is 0.66 from the floor, and stood inside the pillow: a black picture, 2 Jan 2027; and the bed is a single one: one pillow, the one his head is on. The second lay between his eye and the desk he looks at, and filled the lower half of that shot)
    for x0, x1 in ((BX - .50, BX - .475), (BX + .475, BX + .50)): box('wood', x0, x1, .16, .36, BZ - .99, BZ + 1.00, 'fbudlr', b=.004)
    box('wood', BX - .50, BX + .50, .16, .36, BZ + .985, BZ + 1.01, 'fbudlr', b=.004); box('wood', BX - .50, BX + .50, .10, .50, BZ - 1.03, BZ - 1.00, 'fbudlr', b=.006); [box('wood', x - .025, x + .025, 0, .16, z - .025, z + .025, 'fblr', b=.003) for x in (BX - .46, BX + .46) for z in (BZ - .95, BZ + .95)]
def beside():
    x0, x1, z0, z1 = X0 + .04, X0 + .44, -1.37, -.99; box('wood', x0 - .008, x1 + .008, .472, .50, z0 - .008, z1 + .008, 'fbudlr', b=.005); [box('wood', x, x + .016, 0, .472, z0, z1, 'fblr', b=.001) for x in (x0, x1 - .016)]; box('wood', x0, x1, 0, .472, z0, z0 + .014, 'bf'); box('woodi', x0 + .016, x1 - .016, .0, .05, z0, z1 - .01, 'uf')
    for y0, y1 in ((.265, .462), (.055, .255)): box('wood', x0 + .018, x1 - .018, y0, y1, z1 - .004, z1 + .014, 'fudlr', b=.003); S.lathe('brass', ((x0 + x1) / 2, (y0 + y1) / 2, z1 + .014), 'z', [(.006, 0), (.006, .012), (.013, .018), (.013, .024), (0, .027)], 16)
def shelf():
    """the board over the bed, its two brackets, his nine books"""
    box('wood', X0, X0 + .24, 1.5875, 1.6125, .3 - .55, .3 + .55, 'rudfb', b=.004)
    for z in (-.10, .70): S.bend('iron', [(X0 + .006, 1.40, z), (X0 + .006, 1.583, z), (X0 + .20, 1.583, z)], .007, 8); S.cyl('iron', (X0 + .006, 1.44, z), (X0 + .15, 1.58, z), .005, 8)
    z = -.15
    for i, (h, w) in enumerate(zip(BOOKH, BOOKW)):
        xa, xb = X0 + .04, X0 + .20; c = 'cov%d' % i; lean = 0
        box(c, xa, xb - .004, 1.6127, 1.6127 + h, z, z + .0022, 'fbu'); box(c, xa, xb - .004, 1.6127, 1.6127 + h, z + w - .0022, z + w, 'fbu'); box('page', xa + .003, xb - .006, 1.6140, 1.6127 + h - .003, z + .0022, z + w - .0022, 'u')
        pts = [(xb - .004 + .0045 * math.sin(math.pi * k / 4), z + w * k / 4) for k in range(5)]; u0 = (4 + i * 104) / 1024
        for k in range(4): (xa_, za), (xb_, zb) = pts[k], pts[k + 1]; cellq('book', (xb_, 1.6127, zb), (xa_, 1.6127, za), (xa_, 1.6127 + h, za), (xb_, 1.6127 + h, zb), u0 + 100 / 1024 * (1 - (k + 1) / 4), 1 - 1000 / 1024, u0 + 100 / 1024 * (1 - k / 4), 1 - 480 / 1024)
        z += w + .004
def only5():
    """what chapter 5's room has besides: three panes and the grille, the wardrobe, the second screen on its arm, the air-conditioner and its trunking"""
    casement(3); grille(); cx, z = -.08, Z1 - .28; x0, x1, zf = cx - .45, cx + .45, z - .27
    box('lam', x0, x1, .06, 1.90, zf + .02, Z1 - .004, 'lu', b=.003); box('lams', x1 - .0005, x1, .06, 1.90, zf + .02, Z1 - .004, 'r'); box('black', x0 + .02, x1 - .02, 0, .06, zf + .05, zf + .06, 'b'); box('lam', x0 - .006, x1 + .006, 1.90, 1.925, zf - .004, Z1 - .004, 'bulrd', b=.004)
    for s in (-1, 1): a, b = sorted((cx + s * .003, cx + s * .447)); box('lam', a, b, .065, 1.895, zf, zf + .019, 'blrud', b=.0025); hx = cx + s * .03; S.cyl('brass', (hx, .92, zf - .024), (hx, 1.08, zf - .024), .0055, 10); [S.cyl('brass', (hx, y, zf), (hx, y, zf - .024), .0045, 8, caps=False) for y in (.94, 1.06)]
    n = len(S.C); box('black', -.06, .06, 0, .012, -.05, .05, 'fbudlr', b=.004); S.cyl('black', (0, .012, 0), (0, .32, 0), .014, 14); S.bend('black', [(0, .30, 0), (0, .40, 0), (0, .42, .016)], .012, 10); box('bezel', -.22, .22, .285, .555, .020, .040, 'fbudlr', b=.004); box('black', -.16, .16, .33, .51, .0, .021, 'budlr', b=.008); box('iron', -.215, .215, .2865, .2935, .0398, .0403, 'f'); S.moved(n, turn=(0, math.degrees(-.18), 0), at=(.12, DT + .018, -1.68))
    # the air-conditioner over the door: a shell with a rounded front, the grille on its top, its trunking to the corner
    x0, x1, yc, zb = .9 - .42, .9 + .42, 2.42, Z1; P = [(.0, .135), (-.13, .135), (-.175, .115), (-.198, .07), (-.203, .0), (-.196, -.07), (-.17, -.115), (-.12, -.134), (.0, -.134)]; S.poly('white', [(-a, b) for a, b in P], (x0, yc, zb), (0, 0, -1), (0, 1, 0), depth=x1 - x0, side='white') if 0 else None
    n = len(P)
    for (a0, b0), (a1, b1) in zip(P, P[1:]): q('white', (x1, yc + b0, zb + a0), (x0, yc + b0, zb + a0), (x0, yc + b1, zb + a1), (x1, yc + b1, zb + a1))
    for x, f in ((x0, -1), (x1, 1)):
        for (a0, b0), (a1, b1) in zip(P, P[1:]): t = ((x, yc, zb - .06), (x, yc + b0, zb + a0), (x, yc + b1, zb + a1)); S.chart('white', list(t) if f < 0 else [t[0], t[2], t[1]], [(0, 1, 2)], [(0, 0), (.1, 0), (.1, .1)], [(f, 0, 0)] * 3)
    [box('black', x0 + .03, x1 - .03, yc + .1355, yc + .1358, zb - .125 + k * .016, zb - .117 + k * .016, 'u') for k in range(7)]; box('black', x0 + .05, x1 - .05, yc - .1345, yc - .1335, zb - .165, zb - .125, 'd'); box('cv', x1 - .004, X1 - .01, yc - .02, yc + .05, zb - .065, zb - .002, 'bud', b=.006); box('cv', X1 - .075, X1 - .004, .10, yc + .05, zb - .065, zb - .002, 'bl', b=.006)
def corridor():
    dx, hw, z0, z1, hc = (DL + DR) / 2, .775, Z1 + TH, Z1 + 4.2, 2.575; a, b = dx - hw, dx + hw; o = lm(1.0)
    up('floor', a, b, Z1 + .0, z1, 0); down('ceil', a, b, z0, z1, hc)
    wz('wall', a, DL - .07, 0, hc, z0, 1); wz('wall', DR + .07, b, 0, hc, z0, 1); wz('wall', DL - .07, DR + .07, DH + .07, hc, z0, 1); wx('wall', z0, z1, 0, hc, a, 1); wx('wall', z0, z1, 0, hc, b, -1)
    for x0, x1, y0, y1, f in ((DL - .07, DL, 0, DH + .07, 'flr'), (DR, DR + .07, 0, DH + .07, 'flr'), (DL, DR, DH, DH + .07, 'fdu')): box('wood', x0, x1, y0, y1, z0 - .004, z0 + .018, f, b=.004)      # the lining, in the door's own wood
    for x, f in ((DL, 1), (DR, -1)): wx('wood', Z1 + .0, z0, 0, DH, x, f)                                                                                                                         # and the depth of the wall in it
    down('wood', DL, DR, Z1 + .0, z0, DH); box('skirt', a, DL - .07, 0, .09, z0, z0 + .014, 'fu', b=.002); box('skirt', DR + .07, b, 0, .09, z0, z0 + .014, 'fu', b=.002)
    box('skirt', a, a + .014, 0, .09, z0, z1, 'ru', b=.002); box('skirt', b - .014, b, 0, .09, z0, z1, 'lu', b=.002); socket(a + .0005, 1.3, z0 + .55, 'x+', sw=True); S.lathe('white', (dx, hc, z0 + 1.55), 'y', [(.14, -.045), (.15, -.02), (.15, 0)][::-1], 28); S.lm = o
def cleaf():
    """the outside of his door: a flush leaf of the same wood, its two rails and stile lines, the lever on its plate (the leaf 0.82 by 2.05, its middle where his stands, shut)"""
    o = lm(1.6); x0, x1, z = DL + .01, DR - .01, Z1 - .0045; wz('cdoor', x0, x1, .006, DH - .004, z, 1); fr = .105
    for a, b, c, d in ((x0 + fr, x1 - fr, .20, .98), (x0 + fr, x1 - fr, 1.10, DH - .13)):
        for p in ((a, b, c, c + .014), (a, b, d - .014, d), (a, a + .014, c, d), (b - .014, b, c, d)): box('cdoorm', *p, z, z + .007, 'fudlr', b=.003)
    box('steel', x0 + .038, x0 + .078, .93, 1.10, z, z + .006, 'fudlr', b=.002); S.cyl('steel', (x0 + .058, 1.03, z + .006), (x0 + .058, 1.03, z + .040), .009, 12); S.bend('steel', [(x0 + .058, 1.03, z + .040), (x0 + .075, 1.03, z + .046), (x0 + .165, 1.03, z + .046)], .0085, 10); S.lm = o
def basket(): S.model('bsk', O + '2049ca95.glb', at=(X0 + .23, 0, Z1 - .22), turn=(0, 40, 0), w=.38, lm=.8, px=512)
def build():
    if COR: S.page = 0; corridor(); cleaf(); return
    S.page = 0; shell(); n0 = len(S.C); laptop_at(desk(), *((-.08, -1.43, -.08) if FOUR else (-.2, -1.43, -.08)))
    for i in range(n0, len(S.C)):      # (the inner side of the desk's drawers: a lens stands a hand before it in his film of the shy one, and a third of that picture was black (R440): what light there is under a desk, drawn four times as strong on that one board)
        c = S.C[i]; m_, lo, hi = A(c[1]).mean(0), A(c[1]).min(0), A(c[1]).max(0)
        if c[0] == 'wood' and abs(m_[0] - (D1 - .42)) < .004 and hi[1] - lo[1] > .5 and hi[0] - lo[0] < .004: S.C[i] = type(c)(['woodk', *c[1:]])
    n = 0; lampm(); bed(); beside(); n = len(S.C); shelf()
    if FOUR: S.moved(n, turn=(0, 0, 0), at=(0, .02, 0)); S.page = 1; casement(2)
    else: S.page = 1; only5(); basket()
def outside():
    """what gives the light, and what of his stands here for its shade: the altar's cabinet, the chair, the cartons, the door's leaf, the curtains, the bin"""
    if COR:      # (the living room's lamp, seen from nowhere in his film: it stands behind the lens; a little of his own room's light comes out at the door as it opens: left out, for the door is shut when this is followed)
        S.page = 9; o = lm(.1); dx = (DL + DR) / 2; wz('livl', dx - .775, dx + .775, .15, 2.45, Z1 + 4.9, -1); wz('black', dx - 1.6, dx + 1.6, -.1, 2.9, Z1 + 5.2, -1); wz('black', DL - .1, DR + .1, 0, DH + .1, Z1 - .06, 1); S.lm = o; return
    S.page = 9; o = lm(.2); b = lambda m, x, z, w, d, h, y=0: box(m, x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2)
    S.lathe('bulb', BULB, 'y', [(0, .026), (.018, .018), (.026, 0), (.018, -.018), (0, -.026)], 14); wx('skyl', -2.0, 2.8, .4, 4.4, X1 + 1.6, -1); S.lathe('ceill', (0, H - .061, .1), 'y', [(0, 0), (.185, 0)], 28)
    b('wood', .9, Z1 - .025, .82, .04, DH); [box('out', X1 + TH, X1 + TH + .1, *c) for c in ((-1, 5, -4, WZ0, 'lb'), (-1, 5, WZ1, 5, 'lf'), (-1, WY0, WZ0, WZ1, 'lu'), (WY1, 5, WZ0, WZ1, 'ld'))]
    if FOUR: [b('stain', X1 - .12, z, .05, .42, 1.5, .73) for z in (WZ0 + .08, WZ1 - .08)]; S.lm = o; return      # (his curtains, drawn half across)
    b('wood', 1.36, .40, .48, 1.40, .70); b('black', -.32, -.98, .46, .46, .08, .42); b('black', -.32, -.78, .42, .06, .5, .55); b('page', .705, -1.58, .62, .34, .26); b('black', -.78, -1.58, .2, .2, .26); [b('stain', X1 - .12, z, .05, .16, 1.3, .93) for z in (WZ0 - .06, WZ1 + .06)]
    S.lm = o
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 2; TOP = 2.4; OUT, KEY = ('hiscor', 'ph_hiscor') if COR else ('hisr4', 'ph_hisr4') if FOUR else ('hisrm', 'ph_hisrm'); ENV = [(.35, 1.25, .25)]; ENVX = -.6; LG = ['desk', 'sky', 'ceil']; SHARE = {p: (('desk',), ('sky',), ('ceil',)) for p in 'ab'}; LEAN = dict(b=512, bm=256, am=1024) if FOUR else dict(am=1024, bm=1024, b=1024); SIZES = {'hisrmprint.png': (1024, 1024)}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz)); C = dict(desk=at(.35, 1.45, .25, -.5, -.3, -1), door=at(.9, 1.6, 1.5, -.55, -.25, -1), bed=at(1.0, 1.5, -.9, -1, -.35, .55), win=at(-.5, 1.3, .3, 1, -.05, .05), ward=at(-.6, 1.5, -1.0, .35, -.1, 1), mat=at(.62, .75, .4, 1, .05, 0), low=at(-.1, .95, -.45, -.35, -.2, -1), shelf=at(-.5, 1.6, .3, -1, .05, 0), cor=at(1.15, 1.85, -.02, .6, .25, -.28), key=at(-.2, 1.1, -1.05, .0, -.75, -.6))
C.update(film=((.9, 1.62, 3.0), (.9, 1.5, 0)), film2=((.9, 1.62, 3.0), (-.3, .84, -1.5)), cback=((.9, 1.5, 2.1), (.9, 1.2, 5.5)))
if COR: PAGES = 1; LG = []; SHARE = {}; LEAN = {}; SIZES = {}; ENV = [(.9, 1.3, 3.4)]; ENVX = .0
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
