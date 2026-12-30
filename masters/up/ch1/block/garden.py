"""garden.py · THE GARDEN BEFORE THE BLOCK (30 Dec 2026, Chad's R363, R346: "very plain and flat and empty"): what one sees from the flat's window under block 464: a lawn worn along its edge, the concrete path every estate has with its joints, a hedge, his own trees (trees.py), lamp posts, a bench, a drain with its grating. The block stands in it for its shade and is not drawn again.
   python garden.py look|bake|out <camera ...>"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import block as B; from block import *; OUT = 'blkgd'; KEY = 'ph_blkgd'; os.environ.setdefault('SIZE', '1024')
TRE = json.load(open(G + 'trees.json')); M.update(grass=dict(tex=G + 'grass.png', tile=(3.2, 3.2), col=(.80, .84, .62), rough=1), path=tx('concrete_pavement', (3.2, 3.2), (.96, .94, .88), 1, .86), earth=dict(tex=G + 'worn.png', tile=(2.4, 2.4), col=L_('7d6a4c'), rough=1), trees=dict(tex=G + 'trees.png', col=(.80, .82, .74), rough=.9, cut=1, two=1, dirt=0, even=.75), post=dict(col=L_('3c4a46'), rough=.5), lamp=dict(col=(1, .82, .58), unlit=1, glow=1.0, lamp=0, nlamp=34.0, night=1), lampd=dict(col=L_('d9d6c8'), rough=.4), slat=pt(L_('8a6a48'), .7, 2), kerb=pt(L_('b4b0a4'), .85, 4))
SUN = (13.0, 20.0, -7.9); POW, COL = 3.6, (1, .92, .78); PAGES = 1; TOP = 1.7
def card(k, x, z, h, turn=0, part=None, y=0.0):
    u0, v0, u1, v1, a = TRE[k]
    if part is not None: w = (u1 - u0) / 4; u0, u1 = u0 + w * part + .002, u0 + w * (part + 1) - .002; a = 1.0
    w = h * a; cut, S.cut = S.cut, 99; o = low(.16 if h > 2 else .25); U = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    for t in (turn, turn + 1.45): c, s = math.cos(t) * w / 2, math.sin(t) * w / 2; q('trees', (x - c, y, z + s), (x + c, y, z - s), (x + c, y + h, z - s), (x - c, y + h, z + s), uv=U, n=(0, .5, .866))
    S.lm = o; S.cut = cut
def hedge(x0, x1, z, h, seed, step=.62):
    R = np.random.default_rng(seed); x = x0
    while x < x1: card('c', x, z + R.uniform(-.12, .12), h * R.uniform(.82, 1.16), R.uniform(-.5, .5), int(R.choice([0, 0, 3, 1])), -.03); x += step * R.uniform(.8, 1.15)
def lampPost(x, z, h=4.3):
    o = low(.4); S.lathe('post', (x, 0, z), 'y', [(.11, 0), (.11, .30), (.055, .42), (.045, h), (0, h)], 10); S.lathe('lampd', (x, h, z), 'y', [(.05, 0), (.20, .06), (.23, .36), (.05, .44), (0, .44)], 12); S.lathe('lamp', (x, h, z), 'y', [(.21, .09), (.238, .33)], 12); S.lm = o
def bench(x, z, turn=0):
    n0 = len(S.C); o = low(.5); [box('slat', -.80, .80, .42, .455, -.20 + i * .14, -.09 + i * .14, 'fudlrb') for i in range(3)]; [box('slat', -.80, .80, .60 + i * .15, .70 + i * .15, -.27 - i * .03, -.235 - i * .03, 'fudlrb') for i in range(2)]; [box('post', e - .03, e + .03, 0, .42, -.20, .16, 'flrb') for e in (-.6, .6)]; [box('post', e - .025, e + .025, .42, .88, -.30, -.26, 'flrbu') for e in (-.6, .6)]; S.lm = o; S.moved(n0, turn=(0, turn, 0), at=(x, 0, z))
def build():
    S.page = 9; B.build(); S.page = 0; g = lambda m, x0, x1, z0, z1, y=0.0: q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0))
    S.lm = .42; g('grass', -16, 26, 5.35, 18); g('grass', -16, 2.95, 1.1, 3.55); g('grass', 4.85, 26, 1.1, 3.55); S.lm = .16; g('grass', -75, -16, -40, 45); g('grass', 26, 85, -40, 45); g('grass', -16, 26, 18, 45); g('grass', -16, 26, -40, -15.2); g('grass', -16, 26, -15.2, 1.1, -.012)
    S.lm = .5; Z = [-16 + 2.1 * i for i in range(21)]; [box('path', a, b - .025, -.02, .035, 3.62, 5.28, 'fub') for a, b in zip(Z, Z[1:])]; [box('path', 3.05, 4.75, -.02, .034, a, a + 1.98, 'fulrb') for a in (.66, 5.32, 7.32, 9.32, 11.32, 13.32, 15.32, 17.32, 19.32, 21.32, 23.32)]; g('earth', -16, 26, 3.52, 3.64, .004); g('earth', -16, 26, 5.26, 5.44, .004)
    S.lm = .4; box('kerb', 1.4, 19.0, -.02, .05, .70, .78, 'fub'); box('kerb', 1.4, 19.0, -.02, .05, 1.02, 1.10, 'fub'); g('dark', 1.4, 19.0, .78, 1.02, .008); [box('grid', x, x + .035, .02, .045, .78, 1.02, 'u') for x in np.arange(1.45, 19, .13) if not 3.0 < x < 4.8]
    hedge(6.4, 18.4, 1.75, .92, 3); hedge(-13.2, -8.4, 4.9 + 1.2, .85, 5); hedge(6.2, 24.5, 5.95, .72, 7); hedge(-6.6, 1.6, 5.95, .70, 9); hedge(-4.6, -1.4, 3.0, .8, 12)
    for k, x, z, h, t in (('1', 11.8, 9.2, 7.4, .3), ('1', -10.8, 9.6, 6.9, 2.1), ('4', 19.6, 11.5, 6.2, .9), ('2', -19.5, 12.0, 7.6, .4), ('1', 27.5, 6.6, 7.8, 1.2), ('4', -13.6, 17.0, 5.8, 0), ('1', 34.0, 14.5, 8.2, .1), ('1', -30.0, 4.0, 8.6, 1.7), ('2', 41.0, 2.0, 8.0, .6), ('1', 31.5, -8.0, 8.8, .9), ('1', -24.0, -9.0, 9.0, .2)): card(k, x, z, h, t); g('earth', x - .55, x + .55, z - .5, z + .5, .006)
    for x, z in ((-5.4, 5.85), (7.4, 5.85), (19.8, 5.85)): lampPost(x, z)
    bench(1.0, 6.3, 180); bench(9.6, 6.6, 180); o = low(.5); S.lathe('post', (2.45, 0, 6.2), 'y', [(.20, 0), (.23, .74), (.24, .78), (.19, .80), (.17, .74), (0, .74)], 14); S.lm = o
def outside(): pass
C = dict(win=((6.2, 5.5, 18.6), (.6, 4.4, 0)), winW=((6.2, 5.5, 18.6), (2, 4.4, 0)), lowW=((8, 1.7, 16), (3, 2.2, 0)))
if __name__ == '__main__': from set import run; run(globals())
