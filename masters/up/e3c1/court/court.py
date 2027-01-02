"""court.py · THE TEMPLE'S FORECOURT, AS SUCH A COURT REALLY IS (2 Jan 2027, Chad's R391, R344, R346, R367 "Why are there some object, models, props, characters, environments, with no shadows?", R454). Episode 3 chapters 1 and 2: the ground between the gate and the steps, the compound's wall, the gate's two pillars, the front steps and their cheek walls, the ring round the
great tree and the flank of the second hall were flat painted faces, and on a phone nothing in the whole yard threw a shade.
It is the same court, on his very numbers and in his own colours: the big worn slabs of a metre and twenty with the paler path from the gate to the steps and its kerbs, grass under the walls, white limewash on a plinth with moulded panels between the piers, stone copings, fourteen steps of pale stone. Every gold thing, every roof, the nagas, the guardians, the temple itself,
the jars, hedges, spirit house and trees stay his and stand in this light: his own low sun of the morning (16, 6.5, 18), its long soft shades from the gate, the wall, the trees and the temple, followed once.
From photographs (looked at on the working machine, never committed): six temples' courts on photodharma.net (Wat Rachatiwat's court of warm stone slabs, its white wall of moulded panels and lotus posts; Wat Suthat's polished flags and clipped trees), and a visitor's page of Wat Hat Yai Nai in Songkhla.
   python court.py look|bake|out|env|surf|behind [camera ..]"""
import os, sys, math, random
DC = os.path.dirname(os.path.abspath(__file__)); YARD = '/home/user/Encounters/masters/up/e4c1/yard/yard.py'; __file__ = YARD; src_ = open(YARD, encoding='utf-8').read(); exec(compile(src_[:src_.index('def ways(p):')], 'yard.py', 'exec'), globals()); __file__ = DC + '/court.py'
from scipy.ndimage import gaussian_filter as GF9, zoom as ZM9
def flags(f, scan_, n, metres, base, seed, px=2048, spread=.055, joint=(104, 92, 74), jw=.007, worn=.5):
    """big worn slabs, n by n in one picture: each cut from another part of a real scanned stone and turned its own way, its own shade, its edges chipped, soil in the joints, water stains that run over several; and the relief that belongs to it"""
    f = G + f
    if os.path.exists(f) and os.path.exists(f[:-4] + 'n.png'): return f
    g = np.random.default_rng(seed); src = np.asarray(Image.open(TX + scan_ + '_diff.jpg').convert('RGB')).astype(np.float32); nr = np.asarray(Image.open(TX + scan_ + '_nor_gl.jpg').convert('RGB')).astype(np.float32) / 127.5 - 1; src /= src.reshape(-1, 3).mean(0); k = px // n; out = np.zeros((px, px, 3), np.float32); hx, hy = np.zeros((px, px), np.float32), np.zeros((px, px), np.float32); c0 = np.array([int(base[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
    def soft(cells, lo=-1, hi=1):      # noise that closes on itself
        a = g.uniform(lo, hi, (cells, cells)).astype(np.float32); a = np.pad(a, 2, mode='wrap'); a = ZM9(a, px / cells, order=3); m = int(2 * px / cells); return a[m:m + px, m:m + px]
    for j in range(n):
        for i in range(n):
            s = src.shape[0]; w = min(s - 1, int(k * 1.35)); x0, y0 = g.integers(0, s - w, 2); t = int(g.integers(0, 4)); a = np.rot90(src[y0:y0 + w, x0:x0 + w], t); b = np.rot90(nr[y0:y0 + w, x0:x0 + w], t); rs = lambda q: np.stack([np.asarray(Image.fromarray(q[..., c]).resize((k, k), Image.BILINEAR)) for c in range(3)], -1)
            a, b = rs(a), rs(b); sh = 1 + g.normal(0, spread); hue = g.normal(0, .016); out[j * k:(j + 1) * k, i * k:(i + 1) * k] = (1 + (a - 1) * .72) * c0 * sh * np.array([1 + hue, 1, 1 - hue * 1.6], np.float32); nx, ny = b[..., 0], b[..., 1]
            for _ in range(t): nx, ny = -ny, nx
            hx[j * k:(j + 1) * k, i * k:(i + 1) * k] = nx * .8 + g.normal(0, .010); hy[j * k:(j + 1) * k, i * k:(i + 1) * k] = ny * .8 + g.normal(0, .010)
    out *= (1 + .060 * soft(5) + .045 * soft(17))[..., None]; stain = np.clip(soft(9) - .35, 0, 1) * worn; out *= 1 - stain[..., None] * np.array([.20, .23, .30], np.float32)
    yy, xx = np.mgrid[0:px, 0:px].astype(np.float32); wob = soft(64) * .0022 + soft(200) * .0016; u, v = ((xx / px) * n) % 1, ((yy / px) * n) % 1; cell = metres / n; d = np.minimum(np.minimum(u, 1 - u), np.minimum(v, 1 - v)) * cell + wob; J = np.clip((jw - d) / (jw * .55), 0, 1); E = np.clip(1 - (d - jw) / .018, 0, 1) * (1 - J)
    out *= 1 - .16 * E[..., None]; out = out * (1 - J[..., None]) + np.array(joint, np.float32) * (1 + .25 * soft(200))[..., None] * J[..., None]; H = -J * .006 - E * .0012; gy, gx = np.gradient(GF9(H, .8, mode='wrap'), metres / px); nx, ny = hx * (1 - J) - gx, hy * (1 - J) + gy; nz = np.sqrt(np.clip(1 - np.clip(nx ** 2 + ny ** 2, 0, .9), .1, 1)); N = np.stack([nx, ny, nz], -1); N /= np.linalg.norm(N, axis=-1, keepdims=True)
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(f); Image.fromarray(np.clip(N * 127.5 + 127.5, 0, 255).astype(np.uint8)).save(f[:-4] + 'n.png'); return f
Y1 = flags('courtslab.png', 'painted_concrete_02', 4, 4.8, '#cabfa9', 11); Y2 = flags('courtpath.png', 'painted_concrete_02', 4, 2.6, '#dad4c5', 29, px=1024, spread=.035, joint=(112, 102, 84), jw=.005, worn=.35); Y3 = flags('courtstone.png', 'painted_concrete_02', 2, 2.4, '#cfc6b3', 7, px=1024, spread=.02, joint=(150, 140, 122), jw=.0035, worn=.5)
fl9 = lambda f, t, rough, **k: dict(tex=f, nor=f[:-4] + 'n.png', tile=(t, t), rough=rough, bump=1.0, **k)
M.update(yslab=fl9(Y1, 4.8, .74, dirt=.3), ypath=fl9(Y2, 2.6, .66, dirt=.22), ystone=fl9(Y3, 2.4, .76, dirt=.45), ystep=fl9(Y3, 2.4, .70, dirt=.28), ywall=P('#efe8da', .93, 2.6, dirt=.55), ywhite=P('#f1ece0', .9, 2.6, dirt=.32), yjoint=flat('#8d8370', .95), ygrass=dict(scan('leafy_grass', '#8f9a66', 2.0, .97, .9, dirt=.2)) if os.path.exists(TX + 'leafy_grass_diff.jpg') else M['verge'], ysoil=scan('red_dirt_mud_01', '#5a4632', 1.6, .97, 1.0, dirt=.2), yroof=flat('#b4683a', .7), ygold=flat('#c99a3c', .5), ytemple=flat('#d8b48c', .85), ydark=flat('#4a3a2c', .8))
S = Set(M, dens=30, cut=6.0); q, box = S.q, S.box
SF, SW, SC, RH9, TD = 3.9, 2.4, .8, 2.456 / 14, 3.9 / 14; GT, HW = 15.0, 2.2; BX, BZ = 6.2, 4.6; X0, X1, Z0, Z1 = -15.0, 21.5, -23.5, 15.0; UX, UZ0, UZ1 = 10.6, -9.0, 6.0
def wz(m, x0, x1, y0, y1, z, f): q(m, *([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)] if f > 0 else [(x1, y0, z), (x0, y0, z), (x0, y1, z), (x1, y1, z)]))
def wx(m, z0, z1, y0, y1, x, f): q(m, *([(x, y0, z1), (x, y0, z0), (x, y1, z0), (x, y1, z1)] if f > 0 else [(x, y0, z0), (x, y0, z1), (x, y1, z1), (x, y1, z0)]))
def ground():
    o = lm(1.35); K = 1.42; up('yslab', X0, -K, Z0, Z1, 0); up('yslab', K, X1, Z0, Z1, 0); up('yslab', -K, K, Z0, .30, 0); up('ypath', -1.30, 1.30, .30, Z1, .002); up('yslab', -HW - .05, HW + .05, Z1, Z1 + .5, 0); S.lm = .9
    for s in (-1, 1): box('ystone', *sorted((s * 1.30, s * 1.42)), 0, .05, .30, Z1 - .1, 'urlfb', b=.012)
    def verge(x0, x1, z0, z1, ax, side):
        up('ygrass', x0, x1, z0, z1, .012)
        if ax == 'x': box('ystone', *sorted((side, side + (.1 if side > (x0 + x1) / 2 else -.1))), 0, .06, z0, z1, 'urlfb', b=.012)
        else: box('ystone', x0, x1, 0, .06, *sorted((side, side + (.1 if side > (z0 + z1) / 2 else -.1))), 'urlfb', b=.012)
    verge(-14.82, -13.72, -22.8, 14.3, 'x', -13.72); verge(-14.4, -3.5, 13.72, 14.82, 'z', 13.72); verge(2.8, 8.8, 13.72, 14.82, 'z', 13.72); verge(-7.1, 7.1, -23.32, -22.22, 'z', -22.22); S.lm = o
def run(a, b, at_, ax, side, both=False, out=False):
    """a length of the compound's wall: a plinth, limewashed panels in their mouldings between square piers every four metres and a half, a stone coping whose edge throws a line of shade. ax: which way it runs; side: which way its inner face looks"""
    L = b - a; n = int(L / 4.5 + 1e-6) + 1; ps = [a + 4.5 * i for i in range(n)]; t = .18; W9 = (lambda m, p0, p1, y0, y1, off, f: wz(m, p0, p1, y0, y1, at_ + off, f)) if ax == 'x' else (lambda m, p0, p1, y0, y1, off, f: wx(m, p0, p1, y0, y1, at_ + off, f)); B9 = (lambda m, p0, p1, y0, y1, o0, o1, fc, **k: box(m, p0, p1, y0, y1, at_ + o0, at_ + o1, fc, **k)) if ax == 'x' else (lambda m, p0, p1, y0, y1, o0, o1, fc, **k: box(m, at_ + o0, at_ + o1, y0, y1, p0, p1, fc, **k))
    ALL = 'urlfb'
    for f in ((side,) if not both else (side, -side)):
        W9('ywall', a, b, .385, 2.34, f * t, f); o = lm(.8); lo, hi = sorted((f * t, f * (t + .05))); B9('ywhite', a, b, 0, .40, lo, hi, 'u' + ('f' if f > 0 else 'b') if ax == 'x' else 'u' + ('r' if f > 0 else 'l'), b=.014); lo, hi = sorted((f * t, f * (t + .035))); B9('ywhite', a, b, 2.29, 2.36, lo, hi, 'ud' + (('f' if f > 0 else 'b') if ax == 'x' else ('r' if f > 0 else 'l')), b=.010)
        for p0, p1 in zip(ps, ps[1:] + [b]):      # the moulded frame of each panel
            u0, u1 = p0 + .28 + .22, p1 - .28 - .22
            if u1 - u0 < .8: continue
            lo, hi = sorted((f * t, f * (t + .014))); fc = (('f' if f > 0 else 'b') if ax == 'x' else ('r' if f > 0 else 'l'))
            for c0, c1, y0, y1 in ((u0, u1, .62, .68), (u0, u1, 2.06, 2.12), (u0, u0 + .06, .68, 2.06), (u1 - .06, u1, .68, 2.06)): B9('ywhite', c0, c1, y0, y1, lo, hi, 'ud' + fc + ('lr' if ax == 'x' else 'fb'), b=.005)
        S.lm = o
    o = lm(.8); B9('ystone', a, b, 2.36, 2.42, -.25, .25, 'dfb' if ax == 'x' else 'dlr', b=.008); B9('ystone', a - (.05 if ax == 'x' else 0), b + (.05 if ax == 'x' else 0), 2.42, 2.56, -.31, .31, 'udfb' if ax == 'x' else 'udlr', b=.022)
    for p in ps: B9('ywhite', p - .33, p + .33, 0, .44, -.33, .33, ALL, b=.016); B9('ywhite', p - .28, p + .28, .44, 2.48, -.28, .28, 'rlfb', b=.010); B9('ywhite', p - .315, p + .315, 2.48, 2.545, -.315, .315, 'udrlfb', b=.012); B9('ywhite', p - .28, p + .28, 2.545, 2.70, -.28, .28, 'rlfb', b=.008)
    S.lm = o
def walls():
    run(X0, -HW - .6, GT, 'x', -1, both=True); run(HW + .6, X1, GT, 'x', -1, both=True); run(X0, X1, Z0, 'x', 1); run(Z0, GT, X0, 'z', 1); run(Z0, GT, X1, 'z', -1)
def gate():
    """two square pillars with their corners in relief, a base and a neck; the white beam over them and the small block the spire stands on"""
    o = lm(1.6)
    for s in (-1, 1):
        x = s * (HW + .3); box('ywhite', x - .54, x + .54, 0, .10, GT - .54, GT + .54, 'urlfb', b=.012); box('ywhite', x - .51, x + .51, .10, .48, GT - .51, GT + .51, 'urlfb', b=.018); box('ywhite', x - .48, x + .48, .48, .56, GT - .48, GT + .48, 'urlfb', b=.016); box('ywall', x - .43, x + .43, .56, 3.60, GT - .43, GT + .43, 'rlfb', b=.004)
        for a in (-1, 1):
            for b in (-1, 1): box('ywhite', *sorted((x + a * .45, x + a * .30)), .56, 3.60, *sorted((GT + b * .45, GT + b * .30)), 'rlfb', b=.008)
        for y0, y1, k in ((1.02, 1.10, .445), (3.10, 3.18, .445), (3.60, 3.68, .49), (3.68, 3.82, .46)): box('ywhite', x - k, x + k, y0, y1, GT - k, GT + k, 'udrlfb', b=.010)
    box('ywhite', -3.15, 3.15, 3.96, 4.45, GT - .5, GT + .5, 'udrlfb', b=.014); box('ywhite', -3.20, 3.20, 4.37, 4.45, GT - .55, GT + .55, 'udrlfb', b=.012); box('ywhite', -.65, .65, 6.05, 6.55, GT - .65, GT + .65, 'udrlfb', b=.014); S.lm = o
def steps():
    o = lm(2.0)
    for k in range(14):
        z1 = SF - k * TD; y0, y1 = k * RH9, (k + 1) * RH9; wz('ystep', -SW, SW, y0, y1, z1, 1); up('ystep', -SW, SW, z1 - TD, z1, y1)
        for i in range(-1, 2): x = i * 1.2 + (.6 if k % 2 else 0); wz('yjoint', x - .0025, x + .0025, y0 + .004, y1 - .028, z1 + .0012, 1); up('yjoint', x - .0025, x + .0025, z1 - TD + .004, z1 - .052, y1 + .0012)
    top, foot, ped = 2.956, .5, SF + 1.45
    for s in (-1, 1):
        xi, xo = s * SW, s * (SW + SC)
        for x, f in ((xi, -s), (xo, s)): wx('ywall', -1.1, 0, 0, top, x, f); P4 = [(x, 0, 0), (x, 0, SF), (x, foot, SF), (x, top, 0)]; q('ywall', *(P4 if f < 0 else P4[::-1])); wx('ywall', SF, ped, 0, foot, x, f)
        a, b = sorted((xi, xo)); wz('ywall', a, b, 0, foot, ped, 1); up('ywhite', a, b, SF, ped, foot); up('ywhite', a, b, -1.1, 0, top); q('ywhite', (a, foot, SF), (b, foot, SF), (b, top, 0), (a, top, 0))
        S.lm = 1.2; n9 = unit(A([0, SF, top - foot], float)); box('ywhite', *sorted((xo, xo + s * .04)), 0, .16, -1.1, ped + .04, 'u' + ('r' if s > 0 else 'l') + 'fb', b=.012); box('ywhite', a - .0, b + .0, 0, .16, ped, ped + .04, 'uf', b=.012)
        for x, f in ((xi, -1), (xo, 1)):      # a moulding under the edge, down the slope and level at the foot
            d = s * f * .028; bar('ywhite', (x + d / 2, top - .075, -.02), (x + d / 2, foot - .075, SF + .01), abs(d), .07, top=tuple(n9.tolist())); box('ywhite', *sorted((x, x + d)), foot - .11, foot - .04, SF, ped, 'ud' + ('r' if d > 0 else 'l') + 'fb', b=.006); box('ywhite', *sorted((x, x + d)), top - .11, top - .04, -1.1, 0, 'ud' + ('r' if d > 0 else 'l') + 'fb', b=.006)
        S.lm = 2.0
    S.lm = o
def ring():
    o = lm(1.8); S.lathe('ywhite', (BX, 0, BZ), 'y', [(2.03, 0), (2.03, .09), (1.97, .12), (1.905, .17), (1.895, .41), (1.94, .45), (1.965, .49), (1.965, .545), (1.80, .56), (1.795, .48)], 44); S.lathe('ysoil', (BX, .535, BZ), 'y', [(1.82, 0), (1.2, .035), (0, .06)], 32); S.lm = o
def second():
    """the flank of the ordination hall over the east side of the yard: a stepped base, white wall with its pilasters between his painted windows"""
    o = lm(.95)
    for a, y0, y1 in ((.50, 0, .30), (.38, .30, .52), (.25, .52, .70)): box('ystone', UX - a, 21.4, y0, y1, UZ0 - a, UZ1 + a, 'ulfb', b=.018)
    box('ywhite', UX - .10, 21.0, .70, .92, UZ0 - .10, UZ1 + .10, 'ulfb', b=.02); wx('ywall', UZ0, UZ1, .92, 6.1, UX, -1); wz('ywall', UX, 21.0, .92, 6.1, UZ1, 1); wz('ywall', UX, 21.0, .92, 6.1, UZ0, -1); box('ywhite', UX - .06, 21.0, 5.62, 5.78, UZ0 - .06, UZ1 + .06, 'udlfb', b=.012); L = UZ1 - UZ0; w = [UZ0 + 1.7 + i * (L - 3.4) / 4 for i in range(5)]
    for z in [UZ0 + .24] + [(a + b) / 2 for a, b in zip(w, w[1:])] + [UZ1 - .24]: box('ywhite', UX - .07, UX, .92, 5.62, z - .19, z + .19, 'lfb', b=.010); box('ywhite', UX - .095, UX, .92, 1.12, z - .23, z + .23, 'ulfb', b=.010); box('ywhite', UX - .095, UX, 5.42, 5.62, z - .23, z + .23, 'dlfb', b=.010)
    S.lm = o
def outside():
    """what shades the court and is not drawn: his temple, the second hall's roof, the gate's small roofs, the trees; the jars, hedges, guardians, spirit house and stalls come out of the game itself"""
    S.page = 9; o = lm(.1); box('ytemple', -5.6, 5.5, 2.4, 7.0, -14.3, -2.6, 'urlfb'); box('ytemple', -7.0, 7.1, 0, 2.44, -18.2, -.02, 'urlfb'); [q('yroof', *(p if s > 0 else p[::-1])) for s in (-1, 1) for p in ([(0, 13.0, -18.0), (0, 13.0, -.6), (s * 7.4, 6.4, -.6), (s * 7.4, 6.4, -18.0)],)]; [S.cyl('ytemple', (x, 2.4, -.9), (x, 7.0, -.9), .28, 10) for x in (-4.6, -1.8, 2.0, 4.7)]
    for s in (-1, 1): q('yroof', *([(15.8, 10.4, -9.9), (15.8, 10.4, 6.9), (15.8 + s * 6.4, 5.6, 6.9), (15.8 + s * 6.4, 5.6, -9.9)][::1 if s > 0 else -1])); q('yroof', *([(-3.5, 5.2, GT), (3.5, 5.2, GT), (3.5, 4.55, GT + s * .95), (-3.5, 4.55, GT + s * .95)][::1 if s > 0 else -1])); q('yroof', *([(-2.8, 5.95, GT), (2.8, 5.95, GT), (2.8, 5.25, GT + s * .95), (-2.8, 5.25, GT + s * .95)][::1 if s > 0 else -1]))
    S.cyl('ygold', (0, 6.5, GT), (0, 8.4, GT), .42, 8)
    for x, y, z, r, h in ((BX, 8.2, BZ, 3.3, 5.4), (-4.6, 3.6, 17.2, 1.2, 2.0), (4.6, 3.4, 17.4, 1.1, 1.9), (-12.6, 4.6, 10.8, 1.7, 2.8), (-12.4, 5.0, 7.9, 1.8, 3.0), (19.0, 4.7, 12.0, 1.7, 2.8)): blob('leafy', x, y, z, r * 2, h, r * 2, 2.2); S.cyl('beam', (x, 0, z), (x, y, z), .34 if r > 3 else .13, 9)
    if os.path.exists(DC + '/occ-court.npz'): stand_occ(DC + '/occ-court.npz')
    S.lm = o; S.page = 0
def build(): S.page = 0; ground(); steps(); ring(); S.page = 1; walls(); gate(); second(); S.page = 0
FILL = ((.19, .17, .16), 5.0); PAGES = 2; SUN = (16, 6.5, 18); COL = (1, .72, .46); POW = 4.4; SKYK = .8; TOP = 1.9; OUT, KEY = 'wcourt', 'ph_wcourt'; ENV = [(0, 1.6, 7.0)]; ENVX = -.7; SIZES = {'courtslab.png': (2048, 2048), 'courtslabn.png': (1024, 1024), 'courtpath.png': (1024, 1024), 'courtpathn.png': (512, 512), 'courtstone.png': (1024, 1024), 'courtstonen.png': (512, 512)}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz))
C = dict(walk=at(0, 1.62, 12.8, 0, .06, -1), face=at(0, 1.62, 9.0, 0, .12, -1), tree=at(-1.0, 1.62, 8.6, .9, .02, -.45), west=at(1.0, 1.62, 7.6, -1, .02, .25), back=at(0, 1.62, 4.6, 0, .05, 1), side=at(3.4, 1.55, 3.4, -.5, .0, -.9), hall=at(6.5, 1.62, 9.6, .8, .12, -.7), down=at(-2.6, 1.5, 6.2, .7, -.55, -.5))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    sys.modules.pop('set', None); import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
