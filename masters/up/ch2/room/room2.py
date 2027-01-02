"""room2.py · THE BOY'S BEDROOM BY NIGHT, AND THE PASSAGE OUTSIDE ITS DOOR (2 Jan 2027, Chad's R391, R392, R344, R346, R454; the same family's flat as masters/up/ch4/flat/flat4.py, whose walls, stone and fittings it takes). Episode 1, chapter 2. The bedroom, 3.8 by 4.4 metres, 2.6 high: seven tenths of everything his shots see here is a wall or a ceiling of one plain colour.
Every wall, opening, pane, bar, frame and lamp stands where his stood (masters/up/ch2/parts/world.js, world_bed.js): the window x -0.85 to 0.65, 0.95 to 2.10 in the far wall, its six bars; the door x 0.62 to 1.48, 2.05 high in the near one; the passage 1.56 wide behind it with its batten lamp. His colours stay: the cool grey wall, the paler ceiling, the grey stone floor.
HIS OWN WORDS FOR ITS LIGHT, in that file: "The sodium streetlight, well outside and low, so it comes through the louvres almost flat and lays the room out in bars. It is the only reason you can see anything." On a phone, where no lamp of his throws a shadow, those bars were never there. Here the street's lamp is followed through his nine louvres and his six bars once, and every phone has them.
From photographs (looked at on the working machine, never committed): the 1980s flats of StackedHomes' tours, BiblioAsia and MyNiceHome, as for flat4.py: plaster under many coats of emulsion, a cove where wall and ceiling meet, timber skirting, aluminium louvres in their clips, terrazzo poured in one piece, a batten with one bare tube in the passage.
Four lamps, each followed by itself, so that his scenes turn them: the street's, the altar's red candle, the passage's tube, and what comes round the corner from the living room.
   python room2.py look|bake|out|env|surf|behind [camera ..]"""
import sys, os, math
D2 = os.path.dirname(os.path.abspath(__file__)); F4 = '/home/user/Encounters/masters/up/ch4/flat/flat4.py'; __file__ = F4; src_ = open(F4, encoding='utf-8').read(); exec(compile(src_[:src_.index('def living():')], 'flat4.py', 'exec'), globals()); __file__ = D2 + '/room2.py'
RX, RZ, RH, RW = 1.9, 2.2, 2.6, .12; WA, WB, WC, WD = -.85, .65, .95, 2.10; DA, DB, DH = .62, 1.48, 2.05; HA, HB, HN, HF = -3.4, 3.6, RZ + RW, RZ + RW + 1.56; N0 = -RZ


def stone2():
    """his own floor here (makeTerrazzo: a cooler grey than the living room's, the same kinds of chip), drawn once, finer, ground flat"""
    f = G + 'room2stoneb.png'; n = 1024
    if os.path.exists(f): return f
    r = random.Random(2); W = Image.new('RGB', (n * 2, n * 2), '#85868a'); px = np.asarray(W).astype(np.int16) + np.random.RandomState(2).randint(-6, 7, (n * 2, n * 2, 1)); W = Image.fromarray(np.clip(px, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(W); C_ = ['#9aa0a6', '#c9c4bb', '#4e5157', '#b8ada0', '#7d8a94']
    for k in range(5600):
        s = (2.0 + 11.0 * r.random() ** 2.3) * 1.1; x, y, a, el = r.random() * n * 2, r.random() * n * 2, r.random() * math.pi, .5 + .5 * r.random(); m = r.randint(5, 8); pts = [(s * (.75 + .35 * r.random()) * math.cos(2 * math.pi * i / m), s * el * (.75 + .35 * r.random()) * math.sin(2 * math.pi * i / m)) for i in range(m)]; c = np.array([int(v[i:i + 2], 16) for v in [r.choice(C_)] for i in (1, 3, 5)], float) * (.86 + .28 * r.random()); h = tuple(int(min(255, v)) for v in c)
        for dx in (0, n * 2, -n * 2):
            for dy in (0, n * 2, -n * 2):
                q_ = [(x + dx + u * math.cos(a) - v * math.sin(a), y + dy + u * math.sin(a) + v * math.cos(a)) for u, v in pts]
                if min(p[0] for p in q_) < n * 2 and max(p[0] for p in q_) > 0 and min(p[1] for p in q_) < n * 2 and max(p[1] for p in q_) > 0: d.polygon(q_, fill=h)
    W.resize((n, n), Image.LANCZOS).save(f); return f


ST2 = stone2()
M.update(ter2=dict(tex=ST2, tile=(1.6, 1.6), rough=.22, envk=.55, dirt=.10), w2=scan('smoothplaster', '#98a0aa', 2.1, .84, .95, True, dirt=.14), w2h=scan('smoothplaster', '#98a0aa', 2.1, .84, .95, True, dirt=.14), c2=scan('smoothplaster', '#b6bdc5', 2.6, .92, .7, True, dirt=.05), c2h=scan('smoothplaster', '#b6bdc5', 2.6, .92, .7, True, dirt=.05), cov2=flat('#b6bdc5', .85), sk2=flat('#6b727e', .42, dirt=.2), fr2=flat('#c6c0b2', .38, dirt=.10),
         sodl=lamp('#ffb267', 12000.0, 'street'), sodg=lamp('#ffb267', float(os.environ.get('GLOW', 52)), 'street'), altl=lamp('#ff5a30', 878.0, 'altar'), tubel=lamp('#ffd9a2', 210.0, 'hall', 1.0), livl=lamp('#ffc98e', 26.0, 'living')      # (each as strong where it falls as his own: 44 at the street's lamp, falling by 1.1; 3.4 at the candle, by 1.7; 3.4 at the passage's, by 1.6)
         , glas2=dict(col=(.3, .33, .36), rough=.2, gobo=1), night2=flat('#0a0c12', .95))
S = Set(M, dens=60, cut=3.0); q, box = S.q, S.box


def cove(rect, h, faces, m='cov2', r=.07):
    """a plaster cove: a quarter of a round from the wall to the ceiling, mitred at the corners. rect: x0 x1 z0 z1 of the room"""
    x0, x1, z0, z1 = rect; n = 5; P_ = [(r - r * math.sin(a), h - r + r * (1 - math.cos(a))) for a in np.linspace(0, math.pi / 2, n + 1)][::-1]      # (d from the wall, height): from the ceiling down to the wall
    for (d0, y0), (d1, y1) in zip(P_, P_[1:]):
        R0, R1 = (x0 + d0, x1 - d0, z0 + d0, z1 - d0), (x0 + d1, x1 - d1, z0 + d1, z1 - d1); nn = lambda *v: unit(v); c = A([d1 - d0, y1 - y0], float); c /= np.linalg.norm(c); a, b = -c[1], c[0]      # (out of the plaster, into the room)
        if a < 0: a, b = -a, -b
        b = -abs(b)
        if 'n' in faces: q(m, (R1[0], y1, R1[2]), (R1[1], y1, R1[2]), (R0[1], y0, R0[2]), (R0[0], y0, R0[2]), n=nn(0, b, a))
        if 's' in faces: q(m, (R1[1], y1, R1[3]), (R1[0], y1, R1[3]), (R0[0], y0, R0[3]), (R0[1], y0, R0[3]), n=nn(0, b, -a))
        if 'w' in faces: q(m, (R1[0], y1, R1[3]), (R1[0], y1, R1[2]), (R0[0], y0, R0[2]), (R0[0], y0, R0[3]), n=nn(a, b, 0))
        if 'e' in faces: q(m, (R1[1], y1, R1[2]), (R1[1], y1, R1[3]), (R0[1], y0, R0[3]), (R0[1], y0, R0[2]), n=nn(-a, b, 0))


def bedroom():
    """floor, four walls, ceiling, cove and skirting: plaster one sees was floated by hand and painted many times"""
    o = lm(1.0); up('ter2', -RX, RX, -RZ, RZ, 0); down('c2', -RX, RX, -RZ, RZ, RH)
    wallz('w2', -RX, RX, 0, RH, -RZ, 1, [(WA, WC, WB, WD)]); wallz('w2', -RX, RX, 0, RH, RZ, -1, [(DA, 0, DB, DH)]); wallx('w2', -RZ, RZ, 0, RH, -RX, 1); wallx('w2', -RZ, RZ, 0, RH, RX, -1)
    cove((-RX, RX, -RZ, RZ), RH, 'nswe'); skirts('sk2', [('z+', -RX, RX, -RZ), ('z-', -RX, DA - .056, RZ), ('z-', DB + .056, RX, RZ), ('x+', -RZ, RZ, -RX), ('x-', -RZ, RZ, RX)], h=.092, t=.016); S.lm = o


def window2():
    """the opening with its plaster returns and its stone sill, an aluminium frame, the clips his louvres sit in with their two levers, his six bars, each square and where it was"""
    o = lm(1.2); zo = N0 - RW; f0, f1 = N0 - .075, N0 - .030; w = .038
    for a, f in ((WA, 1), (WB, -1)): wx('w2', f1, N0, WC, WD, a, f); wx('outw', zo - .02, f0, WC, WD, a, f)
    down('w2', WA, WB, f1, N0, WD); down('outw', WA, WB, zo - .02, f0, WD); up('cope', WA, WB, zo - .05, f0, WC - .01); box('sk2', WA - .035, WB + .035, WC - .028, WC + .001, f1, N0 + .034, 'fudlr', b=.005)
    for a, b, c, d, f in ((WA, WA + w, WC, WD, 'fbr'), (WB - w, WB, WC, WD, 'fbl'), (WA + w, WB - w, WC, WC + w, 'fbu'), (WA + w, WB - w, WD - w, WD, 'fbd')): box('alu', a, b, c, d, f0, f1, f, b=.003)
    for i in range(9):      # (a clip at each end of each of his nine blades: bent aluminium, riveted to the jamb)
        y = WC + .09 + i * .125
        for s, x in ((1, WA + w), (-1, WB - w)): n0 = len(S.C); box('alu', 0, .016, -.042, .042, -.0055, .0055, 'fbudr' if s > 0 else 'fbudl', b=.0015); S.moved(n0, turn=(math.degrees(-.42), 0, 0), at=(x if s > 0 else x - .016, y, N0 - .02)); S.lathe('steel', (x + s * .008, y, N0 - .010), 'z', [(.0045, 0), (.004, .002), (0, .0028)], 8)
    for s, x in ((1, WA + w + .010), (-1, WB - w - .010)): y = WC + .30; box('steel', x - .007, x + .007, y - .04, y + .04, f1, f1 + .010, 'fudlr', b=.002); S.cyl('steel', (x, y + .02, f1 + .010), (x, y - .055, f1 + .030), .0045, 9); S.lathe('black', (x, y - .058, f1 + .031), 'y', [(0, -.016), (.007, -.012), (.007, .006), (0, .010)], 10)
    for i in range(6): x = -.10 - .75 + .14 + i * (1.22 / 5); box('iron', x - .010, x + .010, WC, WD, N0 + .020, N0 + .040, 'fblr', b=.0025)
    for y in (WC + .10, (WC + WD) / 2, WD - .10): box('iron', WA, WB, y - .009, y + .009, N0 + .026, N0 + .034, 'fbud', b=.0015)
    S.lm = o


def doorway():
    """the lining through the wall, its stop, an architrave on both faces with a step in it, a saddle of stone"""
    o = lm(1.3); z0, z1 = RZ, RZ + RW
    for s, x in ((1, DA), (-1, DB)): wx('fr2', z0, z1, 0, DH, x, s); box('fr2', *sorted((x, x + s * .011)), 0, DH - .011, z0 + .050, z0 + .068, 'fbr' if s > 0 else 'fbl', b=.002)
    down('fr2', DA, DB, z0, z1, DH); box('fr2', DA, DB, DH - .011, DH, z0 + .050, z0 + .068, 'fbd', b=.002); up('ter2', DA, DB, z0, z1, .004)
    for s, z in ((-1, z0), (1, z1)):
        for a, b, t in ((0, .056, .014), (.038, .056, .021)):
            za, zb = sorted((z, z + s * t)); f = 'f' if s > 0 else 'b'
            box('fr2', DA - b, DA - a, 0, DH + b, za, zb, f + 'lr', b=.0025); box('fr2', DB + a, DB + b, 0, DH + b, za, zb, f + 'lr', b=.0025); box('fr2', DA - a, DB + a, DH + a, DH + b, za, zb, f + 'ud', b=.0025)
    S.lm = o


def hall():
    """the passage: the same stone and plaster, his batten with its one tube and its caps, a switch by the door"""
    o = lm(.8); up('ter2', HA, HB, HN, HF, .004); down('c2h', HA, HB, HN, HF, RH); wallz('w2h', HA, HB, 0, RH, HF, -1); wallz('w2h', HA, HB, 0, RH, HN, 1, [(DA, 0, DB, DH)]); wallx('w2h', HN, HF, 0, RH, HB, -1)
    cove((HA - .07, HB, HN, HF), RH, 'nse'); skirts('sk2', [('z-', HA, HB, HF), ('z+', HA, DA - .056, HN), ('z+', DB + .056, 2.13, HN), ('z+', 2.97, HB, HN), ('x-', HN, HF, HB)], h=.092, t=.016)
    x, z = 1.05 + .30, HN + .78; box('white', x - .33, x + .33, RH - .052, RH, z - .030, z + .030, 'fbdlr', b=.006); S.cyl('tubel', (x - .295, RH - .072, z), (x + .295, RH - .072, z), .013, 12, caps=False); [box('white', x + s * .312 - .017, x + s * .312 + .017, RH - .092, RH - .048, z - .018, z + .018, 'fbdlr', b=.004) for s in (-1, 1)]
    plate(DA - .20, 1.28, HN + .0005, 'z+', 2); S.lm = o


S.evened = .10


def build(): S.page = 0; bedroom(); window2(); doorway(); S.page = 1; hall(); S.page = 0


def outside():
    """for the light only: his louvres, the night, his street lamp (small and far, so that each bar's shade is a bar), the candle at the altar, what comes round the corner from the living room; what stands in the room, taken from the game itself"""
    S.page = 9; o = lm(.05)
    for i in range(9):
        y = WC + .09 + i * .125; n0 = len(S.C); box('glas2', WA + .04, WB - .04, -.0375, .0375, -.003, .003, 'fbudlr'); S.moved(n0, turn=(math.degrees(-.42), 0, 0), at=(0, y, N0 - .02))
    e, t = A([-.10 - .5, 3.0, -6.2], float), A([-.10 + .6, .3, 1.2], float); d = unit(t - e); r = unit(np.cross(d, A([0, 1, 0], float))); u = np.cross(r, d); k = .075; p = [e + r * a * k + u * b * k for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; p = [tuple(float(c) for c in v) for v in p]; q('sodl', *p); q('sodl', *p[::-1])
    wz('sodg', -3.3, 3.1, .1, 6.2, -7.0, 1)      # (what a street of lamps and the lit corridors across it throw in through a window beside the one lamp's bars, soft and level: the wall by the door, the floor and the door's pale frame had nothing but the bars, and beside them his door, lit whole by his own lamp, stood alone: R457. Six times as much since the evening of 2 January: his louvres are frosted glass and glow in a street lamp's light, and his own floor lies warm from the desk to the door, ten times what the bars alone had left on it)
    S.lathe('altl', (1.56, 1.80, 1.25), 'y', [(0, -.050), (.036, -.034), (.046, 0), (.036, .034), (0, .050)], 16);      # (as large as the red glass it burns in, so that the shade it throws is soft; its cabinet's roof is left out of the shade: his own picture has its glow on the ceiling)
    S.lathe('livl', (HA - .6, 1.55, HN + .9), 'y', [(0, -.11), (.09, -.07), (.11, 0), (.09, .07), (0, .11)], 14)
    box('night2', -RX - .5, -RX - RW, -.2, RH + .2, -RZ - .1, RZ + .2, 'l'); box('night2', RX + RW, RX + .5, -.2, RH + .2, -RZ - .1, RZ + RW, 'r'); box('night2', HA, HB + .2, RH + .03, RH + .2, -RZ - .1, HF + .2, 'u'); box('night2', HA, HB + .2, -.2, -.03, -RZ - .1, HF + .2, 'd'); S.lm = o
    if os.path.exists(D2 + '/occ-ch2.npz'): stand_occ(D2 + '/occ-ch2.npz')


# (FILL: the street lamp's own colour, thrown about the room by everything it falls on: Chad's R457, "Why zavier's room in ep 1 has surfaces that are totally black? Why is his room so dark?": no surface of it black. Held against his own pictures lamp by lamp, fourteen moments of them (lampfit.js): what lies in the dark there is his night's blue, a little under half of it blue; the street's orange stays in its bars)
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 2; TOP = .8; SHAPE = {'altar': (.80, 1.42)}; FILL = ((.036, .046, .066), 1.5); FILLTO = 'street'; OUT, KEY = 'room2', 'ph_room2'; ENV = [(.35, 1.3, .1), (.9, 1.4, HN + .8)]; ENVX = .4; LG = ['street', 'altar', 'hall', 'living']; SHARE = dict(a=(('street',), ('altar',), ('hall', 'living')), b=(('hall',), ('living',), ('street', 'altar'))); SIZES = {'room2stoneb.png': (1024, 1024)}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz))
C = dict(play=at(.45, 1.5, .55, -.75, -.10, -1), win=at(.9, 1.4, 1.6, -.5, -.05, -1), bed=at(.6, 1.35, .3, -1, -.15, -.35), door=at(-.7, 1.45, -1.2, .6, -.02, 1), hall=at(.95, 1.5, 1.2, .25, -.05, 1), up=at(.2, .6, .9, -.1, .9, -.7), pas=at(-1.6, 1.5, HN + .7, 1, -.05, .1), alt=at(-.9, 1.4, .1, 1, .05, .55))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util
    sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
