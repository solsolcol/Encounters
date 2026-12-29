"""camp.py · THE BLOCK ACROSS THE SQUARE, as the men see it from their own (30 Dec 2026, Chad's R320): the same real block as square.py's, stood where the film and the evening's fall-in have it (its face at x 33, z -23 to 23, turned to them), its corridor lamps burning at night, some rooms lit behind their curtains. Two lights: the morning's, and the evening's with its lamps alone.
   python camp.py look|bake|out|env      (NIGHT=1: by its own lamps)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import square as Q; from square import *
M.update(tube=dict(col=(1, .99, .93), unlit=True, glow=1.0, lamp=0, nlamp=26.0), litw=dict(col=(1, .80, .50), unlit=True, glow=.55, lamp=0, nlamp=1.1, night=1), litc=dict(col=(.86, .93, 1), unlit=True, glow=.50, lamp=0, nlamp=1.1, night=1))
def lamps(xa, xb, zf, seed):
    """the corridor's tubes, every other bay, and the rooms that still have a light on"""
    n = max(1, round((xb - xa) / P0)); w = (xb - xa) / n; zc = zf + 1.75; R = np.random.default_rng(seed + 40)
    for k, y in enumerate(FL):
        for i in range(n):
            x = xa + (i + .5) * w
            if (i + k) % 2 == 0: box('hull', x - .62, x + .62, y + 2.70, y + 2.77, zf + .82, zf + .94, 'dfblr', b=.008); S.cyl('tube', (x - .57, y + 2.685, zf + .88), (x + .57, y + 2.685, zf + .88), .018, 7)
            if R.random() < .42 and (i * 5 + k * 3 + seed) % 7 != 2: a, b = x - .13, x + 1.33; m = 'litw' if R.random() < .6 else 'litc'; q(m, (b, y + .97, zc - .038), (a, y + .97, zc - .038), (a, y + 2.10, zc - .038), (b, y + 2.10, zc - .038))
    for i in range(n):
        if i % 2 == 0: x = xa + (i + .5) * w; box('hull', x - .62, x + .62, 2.86, 2.93, zf - .80, zf - .68, 'dfblr', b=.008); S.cyl('tube', (x - .57, 2.845, zf - .74), (x + .57, 2.845, zf - .74), .018, 7)
def build():
    n = len(S.C); face(-23, -4.6, 0, seed=1); lamps(-23, -4.6, 0, 1); face(4.6, 23, 0, seed=4); lamps(4.6, 23, 0, 4); gabled(-23, 23, 0, 10); tower(-4.6, 4.6, -.6, 18.9, 'BLK 5')
    for y in [2.2 + 3.0 * k for k in range(5)]: [S.cyl('tube', (x - .5, y + 1.28, .16), (x + .5, y + 1.28, .16), .018, 7) for x in (-2.3, 2.3)]
    S.lm = .6; q('pave', (-24.5, .03, 0), (24.5, .03, 0), (24.5, .03, -2.05), (-24.5, .03, -2.05)); box('kerb', -24.5, 24.5, -.06, .035, -2.2, -2.05, 'ub'); S.lm = 1.0; [(box('kerb', a, b, 0, .40, -1.75, -.55, 'udlrfb', b=.02), box('leaf', a + .1, b - .1, .40, 1.0, -1.65, -.65, 'ulrfb', b=.10)) for a, b in ((-4.4, -1.4), (1.4, 4.4))]
    S.moved(n, turn=(0, 90, 0), at=(33.0, -.02, 0))
PAGES = 1; SUN = (-.46, .52, .72); OUT, KEY = 'camp', 'ph_tkcamp'; ENV = (18, 1.7, 0)
def outside(): S.page = 9; q('asphalt', (8, -.03, 40), (30.8, -.03, 40), (30.8, -.03, -40), (8, -.03, -40)); q('grass', (30.8, -.06, 60), (120, -.06, 60), (120, -.06, -60), (30.8, -.06, -60)); q('cream', (8.4, 0, 30), (8.4, 0, -30), (8.4, 12, -30), (8.4, 12, 30))
C = {'c-1': ((7.6, 1.62, .4), (12.6, 2.1, .4)), 'c-line': ((14, 1.62, 1), (19, 2.2, .5)), 'c-lineW': ((14, 1.62, 1), (19, 2.2, .5))}
if __name__ == '__main__':
    import set; set.run(globals())
