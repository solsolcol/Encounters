"""park.py · EAST COAST PARK AT EVENING, the first thing anybody sees of this game (30 Dec 2026, Chad's R363). His set of September: a green disc, a grey box for a path, a blue sheet for a sea, two black boxes for ships. Built again on his own lines (the lawn, the path along the beach at z 3.1 to 5.5, the kerb and the cycling track behind him, the sand to z 11.9, the water beyond, the bench, the bin, the lamp),
from photographs of the park (travelfeed.com, greatruns.com; never committed): grass to the edge of a pale concrete path with its line, sand printed over by a day of feet, dark and wet where the water has been, a low sea with ships at anchor all along its edge, coconut palms, black lamp posts with their lantern heads, concrete tables, a sign.
   python park.py look|bake|out|env <camera ...>"""
import sys, os; sys.path.insert(0, '/home/user/Encounters/masters/up/ch1/block'); import block as B, garden as GA; from block import *; OUT = 'firstpk'; KEY = 'ph_1pk'; os.environ.setdefault('SIZE', '1024'); CE = json.load(open(G + 'first.json'))
M.update({k: GA.M[k] for k in ('grass', 'path', 'earth', 'trees', 'slat', 'post', 'lamp', 'lampd') if k in GA.M}); M.update(path=tx('concrete_pavement', (2.4, 2.4), (1.0, .97, .90), 1, .84), track=tx('asphalt_02', (3, 3), (.95, .90, .88), 1, .9), line=dict(col=(.80, .72, .38), rough=.85), sand=tx('playground_sand', (2.1, 2.1), (1.22, 1.13, .98), 1, .95), wet=tx('damp_beach_sand', (3, 3), (1.05, .98, .86), 1, .45, f0=.05), conc=tx('concrete_pavement', (1.6, 1.6), (1.05, 1.02, .95), 1, .82), hull=dict(col=(.045, .050, .062), rough=.8), hullr=dict(col=(.115, .040, .034), rough=.8), sup=dict(col=(.36, .36, .37), rough=.8),
  c1=dict(col=(.14, .055, .045), rough=.8), c2=dict(col=(.05, .085, .14), rough=.8), c3=dict(col=(.15, .12, .055), rough=.8), c4=dict(col=(.055, .10, .080), rough=.8), paper=dict(tex=G + 'first.png', col=(1, 1, 1), rough=.75, cut=1), postk=dict(col=(.030, .032, .034), rough=.45, f0=.05), glassl=dict(col=(1, .86, .62), unlit=1, glow=1.0, lamp=1.5), rock=tx('concrete_wall_006', (1.2, 1.2), (.52, .50, .47), 1, .95))
S = Set(M, dens=44, cut=5.0); q, box = S.q, S.box
for m_ in (B, GA): m_.S, m_.q, m_.box = S, q, box
SUN = (-2.0, 2.9, 15.0); POW, COL = 3.4, (1, .66, .38); PAGES = 1; TOP = 1.8; SKYK = .75
F = lambda m, x0, x1, y0, y1, z, **k: q(m, (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z), **k); g = lambda m, x0, x1, z0, z1, y=0.0: q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0))
def low(k=.35): S.lm, o = k, S.lm; return o
def ship(x, z, l, turn, seed, kind=0, y=-.6):
    """a ship at anchor: her hull with its flare and forefoot, her deckhouse aft, boxes stacked or a tanker's pipes and derricks, her masts"""
    R = np.random.default_rng(seed); n0 = len(S.C); o = low(.05); b = l * .075; h = l * .058; hm = 'hull' if seed % 3 else 'hullr'
    P = [(-l / 2, h * .95), (-l / 2 + l * .02, 0), (l * .44, 0), (l * .47, h * .35), (l / 2, h * 1.35), (l * .40, h * 1.05), (-l * .46, h)]; [S.poly(hm, P, (0, y, s * b), (1, 0, 0), (0, 1, 0), back=(s < 0)) for s in (-1, 1)]; q(hm, (-l / 2, y + h * .95, -b), (-l / 2, y, -b), (-l / 2, y, b), (-l / 2, y + h * .95, b)); q('sup', (-l * .47, y + h * .99, b), (l * .42, y + h * 1.03, b), (l * .42, y + h * 1.03, -b), (-l * .47, y + h * .99, -b))
    hb = l * (.135 if kind else .165); box('sup', -l * .40, -l * .325, y + h, y + h + hb, -b * .94, b * .94, 'fbudlr'); box('hull', -l * .398, -l * .322, y + h + hb * .82, y + h + hb * .90, -b * 1.0, b * 1.0, 'fblr'); box(hm, -l * .435, -l * .41, y + h, y + h + hb * .92, -b * .3, b * .3, 'fbudlr'); S.cyl('sup', (-l * .36, y + h + hb, 0), (-l * .36, y + h + hb * 1.5, 0), l * .004, 5)
    if kind == 0:
        n = 11; w = l * .70 / n
        for i in range(n):
            for j in range(int(R.integers(2, 6)) if i < n - 1 else 2): box(['c1', 'c2', 'c3', 'c4', 'c1', 'hullr'][int(R.integers(6))], -l * .30 + i * w, -l * .30 + (i + .93) * w, y + h + j * l * .021, y + h + (j + .97) * l * .021, -b * .96, b * .96, 'fbulr')
    else: [box('sup', a * l, a * l + l * .012, y + h, y + h + l * .035, -b * .5, b * .5, 'fbulr') for a in (-.16, .02, .20)]; S.cyl('sup', (-l * .30, y + h + l * .012, 0), (l * .36, y + h + l * .012, 0), l * .004, 5); [S.cyl('sup', (a * l, y + h, 0), (a * l, y + h + l * .075, 0), l * .0035, 5) for a in (.03, .34)]
    S.cyl('sup', (l * .43, y + h * 1.1, 0), (l * .43, y + h * 1.1 + l * .05, 0), l * .003, 5); S.lm = o; S.moved(n0, turn=(0, turn, 0), at=(x, 0, z))
def lampPost(x, z, h=4.6):
    o = low(.5); S.lathe('postk', (x, 0, z), 'y', [(.13, 0), (.13, .05), (.085, .09), (.075, .75), (.045, .82), (.042, h), (.09, h + .02), (.10, h + .06)], 14); S.lathe('glassl', (x, h + .06, z), 'y', [(.085, 0), (.14, .34)], 12); [S.cyl('postk', (x + .09 * math.cos(a), h + .06, z + .09 * math.sin(a)), (x + .15 * math.cos(a), h + .40, z + .15 * math.sin(a)), .008, 5, caps=False) for a in np.arange(4) * math.pi / 2]; S.lathe('postk', (x, h + .40, z), 'y', [(.17, 0), (.17, .02), (.05, .13), (0, .17)], 14); S.lm = o
def table(x, z):
    o = low(.6); S.lathe('conc', (x, .0, z), 'y', [(.30, 0), (.24, .10), (.22, .66), (.62, .70), (.64, .78), (0, .78)], 22); [S.lathe('conc', (x + 1.02 * math.cos(a), 0, z + 1.02 * math.sin(a)), 'y', [(.20, 0), (.22, .06), (.20, .40), (.22, .44), (0, .44)], 14) for a in (.4, 1.6, 2.9, 4.1, 5.3)]; S.lm = o
def build():
    # the lawn to the path; the path in its bays, its line; the kerb and the track behind him
    S.lm = 1.6; g('grass', -3, 3, -1.86, 3.06, .02); S.lm = .8; [g('grass', a, b, -1.86, 3.06, .02) for a, b in ((-9, -3), (3, 9))]; S.lm = .3; [g('grass', a, b, -1.86, 3.06, .02) for a, b in ((-34, -9), (9, 34))]; g('grass', -34, 34, -20, -3.9, .02); S.lm = .8; g('earth', -14, 14, 3.02, 3.12, .024); g('earth', -14, 14, 5.48, 5.62, .024)
    S.lm = 1.1; [box('path', a + .004, a + 2.396, -.02, .06, 3.1, 5.5, 'ufb') for a in np.arange(-9.6, 9.5, 2.4)]; S.lm = .4; [box('path', a + .004, a + 2.396, -.02, .06, 3.1, 5.5, 'ufb') for a in list(np.arange(-33.6, -9.7, 2.4)) + list(np.arange(9.6, 33, 2.4))]; g('line', -34, 34, 4.255, 4.345, .0635)
    S.lm = .9; [box('conc', a + .004, a + .996, -.02, .14, -2.12, -1.88, 'ufblr', b=.012) for a in np.arange(-6, 6, 1.0)]; g('track', -34, 34, -3.8, -2.12, .05); g('line', -34, 34, -2.98, -2.94, .053)
    # a strip of grass, then the sand, falling to the water: dry, then wet
    S.lm = .7; g('grass', -34, 34, 5.6, 6.5, .02); g('earth', -34, 34, 6.45, 6.62, .018)
    X = np.linspace(-34, 34, 35); fall = lambda z: .03 if z < 9.4 else .03 - (z - 9.4) * .035; Z = [6.58, 7.6, 8.6, 9.4, 10.3]
    R = np.random.default_rng(4); H = {(i, j): fall(z) + (R.uniform(-.03, .03) if 0 < j < 4 else 0) for i in range(len(X)) for j, z in enumerate(Z)}; S.lm = .6
    for j, (c, d) in enumerate(zip(Z, Z[1:])): [q('sand', (a, H[i, j + 1], d), (b, H[i + 1, j + 1], d), (b, H[i + 1, j], c), (a, H[i, j], c)) for i, (a, b) in enumerate(zip(X, X[1:]))]
    q('wet', (-34, fall(12.4), 12.4), (34, fall(12.4), 12.4), (34, fall(10.3), 10.3), (-34, fall(10.3), 10.3))
    # what stands by the path: two benches, a bin, lamps, a table with its stools, the sign
    S.lm = .9; [GA.bench(a, b, 0) for a, b in ((3.4, 2.3), (-6.0, 2.5))]; o = low(.6); S.lathe('greenb' if 'greenb' in M else 'postk', (4.6, .02, 2.7), 'y', [(.20, 0), (.23, .74), (.24, .78), (.19, .80), (.17, .74), (0, .74)], 18); S.lm = o; [lampPost(a, b) for a, b in ((-2.2, 2.75), (9.4, 2.75), (-13.6, 2.75), (21, 2.75), (-25, 2.75))]; table(-9.4, 1.0); table(12.4, .9)
    [S.cyl('postk', (a, 0, 6.1), (a, 1.15, 6.1), .03, 8) for a in (6.0, 7.1)]; box('wood', 5.92, 7.18, .62, 1.18, 6.06, 6.10, 'fbudlr', b=.006); u0, v0, u1, v1 = CE['ecp']; q('paper', (7.14, .64, 6.055), (5.96, .64, 6.055), (5.96, 1.16, 6.055), (7.14, 1.16, 6.055), uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    # a groyne of rocks out to the left, low
    for i in range(16): x, z, r = -15.5 + R.uniform(-1.1, 1.1), 8.8 + i * .62, R.uniform(.35, .75); T = np.linspace(0, 2 * math.pi, 8)[:-1]; n0 = len(S.C); S.lathe('rock', (0, 0, 0), 'y', [(r * .95, -.1), (r * 1.05, r * .30), (r * .74, r * .62), (r * .30, r * .78), (0, r * .80)], 7); S.moved(n0, turn=(R.uniform(-14, 14), R.uniform(0, 360), R.uniform(-14, 14)), at=(x, -.12, z))
    # the ships, all along the edge of the sea
    for x, z, l, t, s, k in ((-20, 104, 13.0, 8, 1, 0), (7.5, 112, 15.0, 186, 2, 0), (31, 100, 11.5, 12, 3, 1), (-47, 116, 15.5, 172, 4, 1), (52, 122, 14, 4, 5, 0), (-4.5, 126, 12.5, 176, 6, 1), (-72, 108, 13.5, 10, 7, 0), (78, 110, 15, 190, 8, 0), (19.5, 130, 12, 6, 9, 0), (-32, 131, 13, 188, 10, 0), (104, 118, 13.5, 0, 11, 1), (-101, 114, 14.5, 180, 12, 0)): ship(x, z, l, t, s, k, -.12)
def outside():
    S.page = 9
    for x, z, h in ((-11.0, 2.5, 8.2), (-13.5, -1.5, 7.4), (-9.0, -4.5, 6.8), (-7.5, 1.0, 7.0), (11.5, 2.0, 8.6), (13.5, -2.0, 7.2), (9.5, -5.0, 6.6), (-4.5, -7.5, 7.8), (4.0, -8.0, 7.6), (-15.5, 3.5, 7.8), (-12.0, 6.0, 7.0), (15.5, 4.0, 7.6), (12.0, 6.5, 6.9)): GA.card('1' if x < 0 else '4', x, z, h, x)
    S.page = 0
P1 = lambda ex, ey, ez, yaw, pit, d=3: ((ex, ey, ez), (ex + math.sin(math.radians(yaw)) * math.cos(math.radians(pit)) * d, ey + math.sin(math.radians(pit)) * d, ez + math.cos(math.radians(yaw)) * math.cos(math.radians(pit)) * d))
C = dict(k8=P1(-.03, .27, -.34, -3, -27), k9=P1(.67, .37, -.86, -25, 20), k10=P1(-.08, 1.33, .02, 78, -45), k8W=P1(-.03, .27, -.34, -3, -27), k9W=P1(.67, .37, -.86, -25, 20), farW=P1(0, 1.6, -4, 0, -2)); ENV = (0, 1.4, 1.0)
if __name__ == '__main__': sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from set import run; run(globals())
