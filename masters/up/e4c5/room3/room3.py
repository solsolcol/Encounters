"""room3.py · THE UPSTAIRS ROOM WHERE GRANDMASTER PHO RECEIVES PEOPLE, AS SUCH A ROOM REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R363, R344). Episode 4 chapter 5: two and a half minutes of film in a white box. It is the same plain room, four metres by five, in daylight, with the same window, the same door, his
teacher's place, the cloth table and the empty altar shelf where they stood (src/chapters/e4/e4c5.js, buildRoom: x -2 to 2, z 237.5 to 242.5, 2.80 high; the window z 239 to 241, 0.95 to 2.15; the door x -1.6 to -0.75 in the wall across from his teacher). What a real one of its kind has: an old shophouse's upper floor: limewash on brick,
never quite flat; wide boards, pale with washing; white joists under the boards of the floor above; a deep window with its louvred shutters folded back and white bars; a door of four panels; the wires run on the wall; the shophouses across the road in the window.
From photographs (looked at on the working machine, never committed): a house on Everton Road (StackedHomes: white beams, old frames on the wall, shutters standing open), a restored shophouse of a hundred years (StackedHomes: its tall upstairs windows), the conservation office's pages on the shophouse (floorboards tongue and groove on timber
beams, casements with timber shutters); the view is our own Chinatown street of episode 3 (masters/up/e3c4/street), seen from upstairs.
   python room3.py look|bake|out|env|behind [camera ..]"""
import os, sys, math, random
D9 = os.path.dirname(os.path.abspath(__file__)); YARD = '/home/user/Encounters/masters/up/e4c1/yard/yard.py'; __file__ = YARD; src_ = open(YARD, encoding='utf-8').read(); exec(compile(src_[:src_.index('def ways(p):')], 'yard.py', 'exec'), globals()); __file__ = D9 + '/room3.py'
X0, X1, Z0, Z1, H9 = -2.0, 2.0, 237.5, 242.5, 2.80; WZ0, WZ1, WY0, WY1 = 239.0, 241.0, .95, 2.15; DX0, DX1, DH = -1.6, -.75, 2.1; T9 = .30; R9 = random.Random(23)
M.update(lime=scan('smoothplaster', '#ece8dd', 2.4, .92, .7, True, dirt=.14), limet=scan('smoothplaster', '#e4dfd2', 2.4, .92, .7, True, dirt=.2), **{'board%d' % i: scan('oak_veneer_01', c, 1.2, .52, .8, True, dirt=.3) for i, c in enumerate(('#cbbda4', '#c2b397', '#d2c6af'))}, groove=flat('#4a3f33', .95), doorw=scan('oak_veneer_01', '#4d2f1f', 1.2, .42, .8, True, dirt=.25), whitew=P('#e3dfd4', .55, 1.6, dirt=.35), joist=P('#dedace', .6, 1.3, dirt=.4), shut=P('#aebfbd', .5, 1.2, dirt=.45), bars9=flat('#e6e4dc', .4), pvc=flat('#d9d6cb', .45, dirt=.3), sock=flat('#eeece4', .35),
    brass=dict(col=tuple(lin('#b08d4a').tolist()), rough=.35, metal=.8), steel9=dict(col=(.55, .56, .57), rough=.35, metal=.8), pane=dict(col=(.62, .70, .72), rough=.06, kind='glass'), view=dict(tex=G + 'room3view.png', uv='cell', unlit=True, glow=1.15, lamp=22.0, seen=1.15, thru=1), skyv=dict(col=(.74, .84, .95), unlit=True, glow=1.3, lamp=70.0, seen=1.3, thru=1), gobo=dict(col=(0, 0, 0), unlit=True, glow=0, lamp=0, gobo=1), mat9=flat('#a98f5c', .9, dirt=.3), matr=flat('#84493a', .92, dirt=.35), matg=flat('#5f6b4c', .92, dirt=.35), teak9=dict(scan('oak_veneer_01', '#5d4330', 1.0, .5, .6, True, dirt=.3)), clockf=flat('#f4f2ea', .4), black9=flat('#1d1c1a', .5))
def picture():
    """the row across, as our own street's upstairs window sees it, a little paler, as out of a dim room"""
    f = G + 'room3view.png'
    if os.path.exists(G + 'look/acrossW.jpg'):
        im = Image.open(G + 'look/acrossW.jpg').convert('RGB'); a = np.asarray(im, float) / 255; a = np.clip(a * 1.08 + .05, 0, 1); Image.fromarray((a * 255).astype(np.uint8)).resize((1024, 576), Image.LANCZOS).save(f)
picture()
def floor():
    """boards fifteen centimetres wide, each its own piece of the timber, the gaps between them, their nails"""
    o = lm(1.0); up('groove', X0 - T9, X1 + T9, Z0, Z1, -.004); n = 27; w = (X1 - X0) / n
    for i in range(n):
        a, b = X0 + i * w + .0022, X0 + (i + 1) * w - .0022; cut = R9.uniform(238.3, 241.7); u = R9.uniform(0, 7); v = R9.uniform(0, 7)
        for z0, z1 in ((Z0, cut - .002), (cut + .002, Z1)): k = 1 / 1.2; d = R9.uniform(0, 5); q('board%d' % R9.randrange(3), (a, 0, z1), (b, 0, z1), (b, 0, z0), (a, 0, z0), uv=[((a + u) * k, (z1 + d) * k), ((b + u) * k, (z1 + d) * k), ((b + u) * k, (z0 + d) * k), ((a + u) * k, (z0 + d) * k)])
        [S.lathe('steel9', (x, .0006, z), 'y', [(.0035, 0), (.0, .0003)], 6) for z in (238.1, 239.3, 240.5, 241.7, 242.3) for x in (a + .035, b - .035)] if 3 < i < 24 else 0
    S.lm = o
def walls():
    o = lm(1.0); D = Z1 - Z0; W = X1 - X0
    def wall(L, holes, turn, at): n0 = len(S.C); rects('lime', -L / 2, L / 2, 0, H9, holes); S.moved(n0, turn=(0, turn, 0), at=at)
    wall(W, [], 180, (0, 0, Z1)); wall(W, [(DX0, 0, DX1, DH)], 0, (0, 0, Z0)); wall(D, [], 90, (X0, 0, 240)); c = 240.0; wall(D, [(WZ0 - c, WY0, WZ1 - c, WY1)], -90, (X1, 0, c))
    # the window's deep reveal, its sill, its frame of two casements open outward with louvres, the bars
    x0, x1 = X1, X1 + T9; q('limet', (x0, WY0, WZ0), (x1, WY0, WZ0), (x1, WY1, WZ0), (x0, WY1, WZ0)) if 0 else None
    for z, s in ((WZ0, 1), (WZ1, -1)): p = [(x0, WY0, z), (x1, WY0, z), (x1, WY1, z), (x0, WY1, z)]; q('limet', *(p if s < 0 else p[::-1]))
    down('limet', x0, x1, WZ0, WZ1, WY1); box('whitew', x0 - .045, x1 - .06, WY0 - .045, WY0, WZ0 - .06, WZ1 + .06, 'uldfb', b=.008); xf = x1 - .09
    for a, b, y0, y1 in ((WZ0, WZ0 + .055, WY0, WY1), (WZ1 - .055, WZ1, WY0, WY1), (WZ0 + .055, WZ1 - .055, WY1 - .055, WY1), (239.965, 240.035, WY0, WY1 - .055), (WZ0 + .055, WZ1 - .055, WY0, WY0 + .04)): box('whitew', xf - .035, xf + .035, y0, y1, a, b, 'lfbud', b=.004)
    for k in range(1, 15):
        z = WZ0 + .055 + k * (WZ1 - WZ0 - .11) / 15
        if abs(z - 240) > .05: S.cyl('bars9', (xf - .05, WY0 + .03, z), (xf - .05, WY1 - .05, z), .007, 7, caps=False)
    [bar('bars9', (xf - .05, y, WZ0 + .05), (xf - .05, y, WZ1 - .05), .010, .020, top=(1, 0, 0)) for y in (WY0 + .30, WY1 - .30)]
    for z, s in ((WZ0 + .03, -1), (WZ1 - .03, 1)):      # the two shutters, folded back outside: one seen at each edge
        n0 = len(S.C); L = .93; [box('shut', *e, -.018, .018, 'fb' + k) for e, k in (((0, .075, 0, 1.2), 'lr'), ((L - .075, L, 0, 1.2), 'lr'), ((.075, L - .075, 0, .10), 'u'), ((.075, L - .075, 1.11, 1.2), 'd'), ((.075, L - .075, .58, .66), 'ud'))]
        for y0, y1 in ((.10, .58), (.66, 1.11)): n = 10; h = (y1 - y0) / n; [q('shut', (.075, y0 + i * h, .012), (L - .075, y0 + i * h, .012), (L - .075, y0 + (i + 1.05) * h, -.012), (.075, y0 + (i + 1.05) * h, -.012)) for i in range(n)]; [q('shut', (L - .075, y0 + i * h, .012), (.075, y0 + i * h, .012), (.075, y0 + (i + 1.05) * h, -.012), (L - .075, y0 + (i + 1.05) * h, -.012)) for i in range(n)]
        S.moved(n0, turn=(0, -14 * s, 0), at=(x1 + .03, WY0, z))
    # the door: four panels, its frame, a brass knob; the skirting; a picture rail
    z = Z0; box('teak9', DX0 - .09, DX0, 0, DH + .09, z, z + .028, 'flru', b=.006); box('teak9', DX1, DX1 + .09, 0, DH + .09, z, z + .028, 'flru', b=.006); box('teak9', DX0, DX1, DH, DH + .09, z, z + .028, 'fdu', b=.006); w = (DX1 - DX0 - .03) / 2
    reveal((DX0, 0, DX1, DH), .0, 'doorw') if 0 else None; dz = z - .05; box('doorw', DX0 + .006, DX1 - .006, .008, DH - .006, dz - .02, dz, 'f'); up('groove', DX0, DX1, dz - .02, z, .002)
    for a, b in ((DX0, z), (DX1, z)): q('doorw', *(((a, 0, dz), (a, 0, z), (a, DH, z), (a, DH, dz)) if a == DX1 else ((a, 0, z), (a, 0, dz), (a, DH, dz), (a, DH, z))))
    down('doorw', DX0, DX1, dz, z, DH)
    for i in range(2):
        for y0, y1 in ((.16, .92), (1.10, 1.96)): a = DX0 + .09 + i * ((DX1 - DX0 - .09) / 2); b = a + (DX1 - DX0) / 2 - .135; [box('doorw', *e, dz, dz + .010, 'fudlr', b=.003) for e in ((a, b, y0, y0 + .022), (a, b, y1 - .022, y1), (a, a + .022, y0 + .022, y1 - .022), (b - .022, b, y0 + .022, y1 - .022))]; box('doorw', a + .05, b - .05, y0 + .05, y1 - .05, dz, dz + .006, 'fudlr', b=.004)
    S.lathe('brass', (DX1 - .07, 1.0, dz), 'z', [(.026, 0), (.026, .004), (.010, .010), (.010, .035), (.024, .045), (.027, .058), (.018, .068), (.0, .070)], 14); [S.cyl('brass', (DX0 + .004, y - .04, z - .046), (DX0 + .004, y + .04, z - .046), .007, 8) for y in (.3, 1.8)]
    for a, b in ((X0, DX0 - .09), (DX1 + .09, X1)): box('teak9', a, b, 0, .10, Z0, Z0 + .018, 'fu', b=.0); box('teak9', a, b, .10, .112, Z0, Z0 + .011, 'fu')
    box('teak9', X0, X1, 0, .10, Z1 - .018, Z1, 'bu'); box('teak9', X0, X1, .10, .112, Z1 - .011, Z1, 'bu'); box('teak9', X0, X0 + .018, 0, .10, Z0, Z1, 'ru'); box('teak9', X0, X0 + .011, .10, .112, Z0, Z1, 'ru'); box('teak9', X1 - .018, X1, 0, .10, Z0, Z1, 'lu'); box('teak9', X1 - .011, X1, .10, .112, Z0, Z1, 'lu')      # (his own: a skirting of brown wood, four inches)
    S.lm = o
def ceiling():
    """the floor above, seen from under: its boards, the joists they lie on, all limed white long ago"""
    o = lm(.7); down('joist', X0, X1, Z0, Z1, H9 + .17); n = 24; [box('groove', X0 + i * (X1 - X0) / n - .0025, X0 + i * (X1 - X0) / n + .0025, H9 + .169, H9 + .172, Z0, Z1, 'd') for i in range(1, n)]
    for i in range(9): z = Z0 + .25 + i * (Z1 - Z0 - .5) / 8; box('joist', X0, X1, H9 + .005, H9 + .17, z - .036, z + .036, 'dfb', b=.006)
    for a, b, k in ((X0, X0, 'r'), (X1, X1, 'l')): q('limet', *(((a, H9, Z1), (a, H9, Z0), (a, H9 + .17, Z0), (a, H9 + .17, Z1)) if k == 'r' else ((a, H9, Z0), (a, H9, Z1), (a, H9 + .17, Z1), (a, H9 + .17, Z0))))
    q('limet', (X0, H9, Z0), (X1, H9, Z0), (X1, H9 + .17, Z0), (X0, H9 + .17, Z0)); q('limet', (X1, H9, Z1), (X0, H9, Z1), (X0, H9 + .17, Z1), (X1, H9 + .17, Z1)); S.cyl('steel9', (0, H9 - .10, 240.0), (0, H9 + .17, 240.0), .013, 8, caps=False); S.lm = o
def small():
    o = lm(1.2); z = Z0      # by the door: a switch, its trunking up the wall, a socket; over the door a plain clock
    box('sock', DX1 + .17, DX1 + .256, 1.18, 1.266, z, z + .010, 'fudlr', b=.003); [box('sock', DX1 + .185 + k * .036, DX1 + .207 + k * .036, 1.20, 1.245, z + .010, z + .014, 'fudlr') for k in (0, 1)]; box('pvc', DX1 + .203, DX1 + .223, 1.266, H9, z, z + .012, 'flr'); box('pvc', DX1 + .203, X1, H9 - .03, H9 - .008, z, z + .014, 'fud')
    box('sock', X1 - .010, X1, .36, .446, 238.35, 238.50, 'lfbud', b=.003); [q('black9', (X1 - .0105, y0, 238.35 + e), (X1 - .0105, y0, 238.35 + e + .010), (X1 - .0105, y0 + .012, 238.35 + e + .010), (X1 - .0105, y0 + .012, 238.35 + e)) for e in (.03, .09) for y0 in (.385, .41)]; box('pvc', X1 - .014, X1, .446, H9 - .03, 238.415, 238.437, 'lfb')
    S.lathe('black9', (.55, 2.28, z), 'z', [(.135, 0), (.135, .022), (.126, .030), (.120, .024)], 28); S.lathe('clockf', (.55, 2.28, z + .018), 'z', [(.121, .0), (.0, .001)], 28); [bar('black9', (.55 + math.sin(t) * .100, 2.28 + math.cos(t) * .100, z + .020), (.55 + math.sin(t) * .113, 2.28 + math.cos(t) * .113, z + .020), .004 if k % 3 else .007, .002, top=(0, 0, 1), ends=False) for k, t in enumerate([i * math.pi / 6 for i in range(12)])]
    for t, r, w in ((math.radians(98), .062, .008), (math.radians(30), .092, .005)): bar('black9', (.55, 2.28, z + .024), (.55 + math.sin(t) * r, 2.28 + math.cos(t) * r, z + .024), w, .002, top=(0, 0, 1))
    # a woven mat under the table and the cushions, its border, a little worn
    x0, x1, z0, z1 = -1.45, 1.05, 238.75, 241.35; up('mat9', x0, x1, z0, z1, .005); w = .07
    for i, m in enumerate(('matr', 'matg', 'matr')): e = .06 + i * .10; [up(m, *v, .0062) for v in ((x0 + e, x1 - e, z0 + e, z0 + e + w * .6), (x0 + e, x1 - e, z1 - e - w * .6, z1 - e), (x0 + e, x0 + e + w * .6, z0 + e, z1 - e), (x1 - e - w * .6, x1 - e, z0 + e, z1 - e))]
    for a, b, c, d in ((x0, x1, z0, z0), (x0, x1, z1, z1)): q('mat9', *(((a, .0, c), (b, .0, c), (b, .005, c), (a, .005, c))[::-1] if c == z0 else ((a, .0, c), (b, .0, c), (b, .005, c), (a, .005, c))))
    S.lm = o
def outdoors():
    """the other side of the road, nine metres off, and the sky over it"""
    o = lm(.05); x = 11.2; w, h = 15.4, 8.66; y0 = -3.1; q('view', (x, y0, 240 - w / 2), (x, y0, 240 + w / 2), (x, y0 + h, 240 + w / 2), (x, y0 + h, 240 - w / 2), uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); q('skyv', (x + .2, y0 + h - .1, 224), (x + .2, y0 + h - .1, 256), (x + .2, 16, 256), (x + .2, 16, 224)); S.lm = o
S.evened = .18
def build(): S.page = 0; floor(); walls(); ceiling(); small(); outdoors()
def outside():
    """what shades it that is not of it: the cloth table, the cushions, the cabinet; the outside of its walls"""
    # what the panes across the road throw back of the afternoon: two leaning panes on the wall before the collector, where he had them (src/chapters/e4/e4c5.js: 240.42 to 240.96 and 241.03 to 241.50, 0.84 to 1.86 up, leaning 0.30 in a metre): the sun's way is stopped everywhere else
    S.page = 9; o = lm(.1); gx, k9 = 2.95, 4.95 / 4; W_ = lambda z, y: (gx, y + .24 * k9, z - .30 * (y - 1.2) - .95 * k9); ya, yb = .84, 1.86; Z9 = [(240.42, 240.96), (241.03, 241.50)]
    for a, b in ((236.0, Z9[0][0]), (Z9[0][1], Z9[1][0]), (Z9[1][1], 246.0)): q('gobo', W_(a, ya), W_(b, ya), W_(b, yb), W_(a, yb))
    for y0, y1 in ((-4.0, ya), (yb, 7.0)): q('gobo', W_(236.0, y0), W_(246.0, y0), W_(246.0, y1), W_(236.0, y1))
    blob('limet', 0, .17, 240.0, 1.16, .34, .66, 6.0); [blob('matr', x, .06, z, .52, .12, .52, 4.0) for x, z in ((0, 240.78), (0, 239.20), (-1.23, 239.95))]; box('teak9', -1.855, -1.505, .14, 1.94, 241.31, 242.13, 'fbudlr')      # (the cabinet as it stands, a hand from the wall, on its legs)
   
    box('black', X0 - .3, X1 + T9, H9 + .2, H9 + .3, Z0 - .3, Z1 + .3, 'fbudlr'); box('black', X0 - .3, X0 - .02, 0, H9 + .3, Z0 - .3, Z1 + .3, 'l'); box('black', X0 - .3, X1 + T9, 0, H9 + .3, Z0 - .5, Z0 - .25, 'b'); box('black', X0 - .3, X1 + T9, 0, H9 + .3, Z1 + .02, Z1 + .3, 'f'); S.lm = o
FILL = ((.40, .39, .37), 1.6); PAGES = 1; SUN = (4, .24, -.95); COL = (1, .90, .74); POW = 2.0; SKYK = 1.0; TOP = 1.9; OUT, KEY = 'room3', 'ph_room3'; ENV = [(0, 1.3, 239.6)]; ENVX = -.3; SIZES = {}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz))
C = dict(c1=at(1.0, 1.25, 238.3, -.45, -.12, .9), c3=at(-1.2, 1.5, 240.9, .9, .0, -.35), c12=at(.6, .9, 239.3, -.7, -.1, .5), him=at(0, .95, 239.2, 0, -.06, 1), west=at(1.2, 1.1, 240.0, -1, .0, .05), door=at(.3, 1.4, 241.6, -.15, -.02, -1), win=at(-1.4, 1.3, 240.3, 1, .06, -.1))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import runpy; sys.modules.pop('set', None); import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
