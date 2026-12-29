"""ferry.py · THE TEKONG FERRY'S SALOON AS IT IS (30 Dec 2026, Chad's R320: "I believe the ferry interior ... can all be improved further ... I suggest you compare to some real photos"): from photographs taken aboard: big leaning windows in black rubber between white pillars, a deep white sill, teal moulded seats with a slot to hold, a white
panelled ceiling with square lamps, steel poles to the ceiling, the white door with its porthole. No strap, curtain or rack: there are none. Every seat, window and bulkhead where the film's cabin had them (hw 1.82, h 2.16, z -5 to 12), so his seat, his lens and every recruit are where they were.
   python ferry.py look|bake|out|env"""
import sys, os, json, math; sys.path.insert(0, '/home/user/Encounters/tools/stage'); from kit import *; G = '/home/user/gm/'; TK = G + 'tk/'; TX = '/home/user/tx/'; pt = lambda col, rough=.5, t=5, **k: dict(tex=G + 'clean.png', tile=(t, t), col=col, rough=rough, **k)
M = dict(gel=pt((.80, .81, .80), .32, grey=.72), ceil=pt((.86, .87, .87), .28, grey=.80), joint=dict(col=(.20, .21, .22), rough=.9), rubber=dict(col=(.012, .012, .013), rough=.5), teal=pt((.07, .37, .39), .34, 2), tealb=pt((.055, .31, .33), .40, 2), slot=dict(col=(.006, .02, .022), rough=.9), steel=dict(col=(.62, .64, .66), rough=.25, metal=.9), floor=dict(tex=TX + 'laminate_floor_02_diff.jpg', nor=TX + 'laminate_floor_02_nor_gl.jpg', tile=(1.5, 1.5), turn=1, col=(.62, .68, .74), rough=.42, bump=.5),
         nose=dict(col=(.70, .48, .03), rough=.6), lamp=dict(col=(1, .985, .95), unlit=True, glow=1.0, lamp=16.0), dark=dict(col=(.03, .033, .037), rough=.6), beige=pt((.66, .60, .50), .55), red=dict(col=(.52, .02, .015), rough=.35), vest=pt((.72, .16, .02), .8), pane=dict(col=(.55, .66, .68), rough=.03, kind='pane', alpha=.055, env=.5), signs=dict(tex=TK + 'tksigns.png', uv='cell', rough=.5), glowsign=dict(tex=TK + 'tksigns.png', uv='cell', unlit=True, glow=.95, lamp=1.2), sea=dict(col=(.035, .10, .105), rough=.35))
S = Set(M, dens=62, cut=3.2); q, box = S.q, S.box; CEL = json.load(open(TK + 'tksigns.json')) if os.path.exists(TK + 'tksigns.json') else {}
HW, H, Z0, Z1 = 1.77, 2.14, -4.94, 11.94; SX = [-1.32, -.74, .74, 1.32]; SZ = [-3.4 + .85 * i for i in range(14)]; PZ = [-5 + 1.7 * k for k in range(11)] + [12.0]
def cell(m, n, a, b, c, d): u0, v0, u1, v1 = CEL[n]; q(m, a, b, c, d, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
def rounded(pts, r, n=5):
    """a shape's outline with its corners rounded: a list of arcs, one a corner"""
    out = []; k = len(pts)
    for i in range(k):
        p, a, b = A(pts[i], float), unit(A(pts[i - 1], float) - A(pts[i], float)), unit(A(pts[(i + 1) % k], float) - A(pts[i], float)); half = math.acos(np.clip(a @ b, -1, 1)) / 2; d = r / math.tan(half); c = p + unit(a + b) * (r / math.sin(half)); u, v = p + a * d - c, p + b * d - c; t0 = math.atan2(u[1], u[0]); t1 = math.atan2(v[1], v[0]); dt = (t1 - t0 + math.pi) % (2 * math.pi) - math.pi; out.append([c + r * A([math.cos(t0 + dt * j / n), math.sin(t0 + dt * j / n)]) for j in range(n + 1)])
    return out
def wall(s):
    """one side: under the glass, the leaning windows with their rubber, the head and the cove"""
    N = A([-s, 0, 0], float); eu = A([0, 0, s], float); at = lambda p, d=0.0: A([s * HW, p[1], p[0] * s]) - N * d; x = s * HW                                            # (u runs along +z on the right-hand side, along -z on the left)
    f = lambda m, y0, y1, xa, xb: q(m, *((lambda Q: Q if s > 0 else Q[::-1])([(xa, y0, Z0), (xa, y0, Z1), (xb, y1, Z1), (xb, y1, Z0)]))); f('gel', .10, .80, x, x); f('dark', 0, .10, x - s * .02, x - s * .02); q('dark', (min(x, x - s * .02), .10, Z1), (max(x, x - s * .02), .10, Z1), (max(x, x - s * .02), .10, Z0), (min(x, x - s * .02), .10, Z0)); f('gel', 1.955, 2.03, x, x - s * .01); f('gel', 2.03, H, x - s * .01, x - s * .22)
    a, b = sorted((x + s * .02, x - s * .15)); box('gel', a, b, .80, .865, Z0, Z1, 'ud' + ('l' if s > 0 else 'r'), b=.022); [box('joint', *sorted((x - s * .0015, x)), .10, .80, z - .003, z + .003, 'l' if s > 0 else 'r') for z in PZ[1:-1]]
    for i, (za, zb) in enumerate(zip(PZ, PZ[1:])):
        L = .11; za, zb = max(za, Z0), min(zb, Z1); w0 = .075 if i else .16; w1 = .075 if i < len(PZ) - 2 else .16; lean = lambda y: -L + 2 * L * (y - .90) / 1.025; l0, l1 = (1 if i else 0), (1 if i < len(PZ) - 2 else 0); cell_ = [(za + l0 * lean(.865), .865), (zb + l1 * lean(.865), .865), (zb + l1 * lean(1.955), 1.955), (za + l0 * lean(1.955), 1.955)]; hole = [(za + w0 - (L if i else 0), .90), (zb - w1 - L, .90), (zb - w1 + (L if i < len(PZ) - 2 else 0), 1.925), (za + w0 + L, 1.925)]
        if s < 0: cell_ = [(-u, v) for u, v in cell_][::-1]; hole = [(-u, v) for u, v in hole][::-1]; k0 = min(range(4), key=lambda j: cell_[j][0] + cell_[j][1]); cell_ = cell_[k0:] + cell_[:k0]; hole = hole[k0:] + hole[:k0]
        arcs = rounded(hole, .12); P, F, T = [at(c) for c in cell_], [], [tuple(c) for c in cell_]; first = []
        for j, ar in enumerate(arcs):
            b0 = len(P); first.append(b0); P += [at(p) for p in ar]; T += [tuple(p) for p in ar]; F += [(j, b0 + t + 1, b0 + t) for t in range(len(ar) - 1)]
        for j in range(4): n = len(arcs[0]); F.append((j, (j + 1) % 4, first[(j + 1) % 4], first[j] + n - 1))
        S.chart('gel', P, F, T, N); O = [p for ar in arcs for p in ar]; k = len(O); c0 = np.mean(O, 0); per = np.r_[0, np.cumsum([np.linalg.norm(O[(t + 1) % k] - O[t]) for t in range(k)])]
        P, NN, T = [], [], []
        for t in range(k + 1): p = O[t % k]; tg = unit(O[(t + 1) % k] - O[t - 1 if t % k else k - 1]); nn = eu * -tg[1] + A([0, 1., 0]) * tg[0]; P += [at(p), at(p, .075)]; NN += [nn, nn]; T += [(per[t], 0), (per[t], .075)]
        S.chart('gel', P, [(2 * t, 2 * t + 2, 2 * t + 3, 2 * t + 1) for t in range(k)], T, NN)
        R = [c0 + (p - c0) * (1 + .017 / np.linalg.norm(p - c0)) for p in O]; I = [c0 + (p - c0) * (1 - .008 / np.linalg.norm(p - c0)) for p in O]; S.chart('rubber', [at(p, -.004) for p in R] + [at(p, -.007) for p in I], [(t, (t + 1) % k, k + (t + 1) % k, k + t) for t in range(k)], [tuple(p) for p in R] + [tuple(p) for p in I], N); S.poly('pane', [tuple(p) for p in O], at((0, 0), .07) if 0 else (s * (HW + .07), 0, 0), eu, (0, 1, 0))
def surf(m, g, flip=False):
    g = A(g, float); nv, nu = g.shape[:2]; du = np.gradient(g, axis=1); dv = np.gradient(g, axis=0); n = np.cross(du, dv); n /= np.linalg.norm(n, axis=2, keepdims=True); n = -n if flip else n; lu = np.r_[0, np.cumsum(np.linalg.norm(np.diff(g[nv // 2], axis=0), axis=1))]; lv = np.r_[0, np.cumsum(np.linalg.norm(np.diff(g[:, nu // 2], axis=0), axis=1))]; ix = lambda j, i: j * nu + i
    S.chart(m, g.reshape(-1, 3), [((ix(j, i), ix(j, i + 1), ix(j + 1, i + 1), ix(j + 1, i)) if not flip else (ix(j, i), ix(j + 1, i), ix(j + 1, i + 1), ix(j, i + 1))) for j in range(nv - 1) for i in range(nu - 1)], [(lu[i], lv[j]) for j in range(nv) for i in range(nu)], n.reshape(-1, 3))
def smooth(P, n):
    """a line through the points given, evenly laid and rounded"""
    from scipy.interpolate import PchipInterpolator; P = A(P, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; u = np.linspace(0, 1, n) ** .88 * t[-1]; return np.stack([PchipInterpolator(t, P[:, k])(u) for k in range(3)], 1)
def seat():
    n = len(S.C); pr = [(.250, .418, .20), (.262, .446, .225), (.215, .466, .245), (.06, .452, .25), (-.09, .446, .25), (-.170, .474, .25), (-.206, .545, .25), (-.236, .70, .25), (-.266, .86, .25), (-.294, 1.01, .249), (-.309, 1.09, .238), (-.317, 1.135, .216), (-.320, 1.156, .192), (-.3215, 1.168, .160), (-.322, 1.172, .120)]; pr = smooth(pr, 27); U = np.linspace(-1, 1, 15); g = np.zeros((len(pr), 15, 3))
    for j, (z, y, w) in enumerate(pr): up = z < -.16; e = .055 * np.abs(U) ** 3; g[j, :, 0] = U * w; g[j, :, 1] = y + (0 if up else .8) * e; g[j, :, 2] = z + (1 if up else 0) * e
    dz = np.array([(-.006, -.02) if pr[j][0] > -.16 else (-.024, 0) for j in range(len(pr))]); k = g.copy(); k[:, :, 2] += dz[:, None, 0]; k[:, :, 1] += dz[:, None, 1]; surf('teal', g); surf('tealb', k, flip=True)
    rim = [g[0, i] for i in range(15)] + [g[j, 14] for j in range(1, len(pr))] + [g[-1, i] for i in range(13, -1, -1)] + [g[j, 0] for j in range(len(pr) - 2, 0, -1)]; rb = [k[0, i] for i in range(15)] + [k[j, 14] for j in range(1, len(pr))] + [k[-1, i] for i in range(13, -1, -1)] + [k[j, 0] for j in range(len(pr) - 2, 0, -1)]; t = len(rim); c = np.mean(rim, 0); rim, rb = rim + rim[:1], rb + rb[:1]; S.chart('teal', [p for a, b in zip(rim, rb) for p in (a, b)], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(t)], [(i * .05, d) for i in range(t + 1) for d in (0, .05)], [unit(p - c) for p in rim for _ in (0, 1)])
    y, z = 1.085, -.3355; q('slot', (.085, y - .014, z - .0006), (-.085, y - .014, z - .0006), (-.085, y + .014, z - .0036), (.085, y + .014, z - .0036)); q('slot', (-.085, y - .014, z + .0275), (.085, y - .014, z + .0275), (.085, y + .014, z + .0245), (-.085, y + .014, z + .0245))
    for x in (-.17, .17): S.tube('steel', [(x, .012, .15), (x, .012, -.14), (x, .05, -.16), (x, .40, -.04)], .0135, 7); S.cyl('steel', (x, .012, .13), (x, .42, .10), .0135, 7, caps=False)
    box('vest', -.16, .16, .28, .385, -.10, .12, 'fbudlr', b=.02); box('dark', -.02, .02, .278, .387, -.103, .123, 'fbu', b=.004); return n, len(S.C)
def build():
    [wall(s) for s in (-1, 1)]; q('floor', (-HW, 0, Z1), (HW, 0, Z1), (HW, 0, Z0), (-HW, 0, Z0)); [box('nose', x - .02, x + .02, 0, .004, Z0, Z1, 'u') for x in (-.455, .455)]
    X = [-1.55, -.62, .62, 1.55]
    for x0, x1 in zip(X, X[1:]): q('ceil', (x0, H, Z0), (x1, H, Z0), (x1, H, Z1), (x0, H, Z1))
    [box('joint', x - .004, x + .004, H - .002, H, Z0, Z1, 'd') for x in X[1:-1]]; [box('joint', -1.55, 1.55, H - .002, H, z - .003, z + .003, 'd') for z in np.arange(Z0 + .85, Z1, .85)]
    for i in range(10):
        z = -4.1 + 1.7 * i
        for x in (-1.07, 1.07): box('steel', x - .155, x + .155, H - .012, H, z - .155, z + .155, 'dfblr', b=.004); q('lamp', (x - .13, H - .0135, z - .13), (x + .13, H - .0135, z - .13), (x + .13, H - .0135, z + .13), (x - .13, H - .0135, z + .13))
        z += .85; box('gel', -.30, .30, H - .010, H, z - .10, z + .10, 'dfblr', b=.004); [box('dark', -.27, .27, H - .0115, H - .010, z - .075 + k * .042, z - .055 + k * .042, 'd') for k in range(4)]
        if i % 3 == 1: S.lathe('gel', (0, H, z + .42), (A([0, 0, 1.]), A([-1., 0, 0]), A([0, -1., 0])), [(.055, 0), (.055, .022), (.03, .034), (0, .034)], 14)
        if i % 2: S.lathe('dark', (0, H, z - .42), (A([0, 0, 1.]), A([-1., 0, 0]), A([0, -1., 0])), [(.075, 0), (.075, .006), (0, .006)], 16)
    for i, z in enumerate(PZ[1:-1]):
        if i % 2 == 0: [(S.cyl('steel', (x, 0, z), (x, H, z), .0165, 12, caps=False), S.lathe('steel', (x, 0, z), 'y', [(.045, 0), (.045, .008), (.018, .014)], 12), S.lathe('steel', (x, H, z), (A([0, 0, 1.]), A([-1., 0, 0]), A([0, -1., 0])), [(.045, 0), (.045, .008), (.018, .014)], 12)) for x in (-.42, .42)]
    a, b = seat(); T = [(x, z) for z in SZ for x in SX]
    for x, z in T[1:]: S.again(a, b, at=(x, 0, z))
    for i in range(a, b): C = S.C[i]; S.C[i] = (C[0], C[1] + A([T[0][0], 0, T[0][1]]), *C[2:])
    # forward: the bulkhead, its door with a round light, two screens, what a ship must have on its wall
    z = Z1; bk = lambda m, x0, x1, y0, y1, d=0.0: q(m, (x1, y0, z - d), (x0, y0, z - d), (x0, y1, z - d), (x1, y1, z - d)); bk('beige', -HW, HW, 0, 1.0); bk('gel', -HW, HW, 1.0, H); box('steel', -HW, HW, .985, 1.015, z - .012, z, 'bud'); box('steel', -.44, .44, .0, 1.97, z - .02, z, 'blru', b=.006); box('gel', -.39, .39, .02, 1.92, z - .035, z - .018, 'blru', b=.008)
    ax = (A([-1., 0, 0]), A([0, 1., 0]), A([0, 0, -1.])); S.lathe('steel', (0, 1.50, z - .034), ax, [(.175, 0), (.175, .014), (.135, .02), (.125, .006)], 26); S.lathe('dark', (0, 1.50, z - .034), ax, [(.126, .006), (0, .006)], 26); S.tube('steel', [(.30, .92, z - .04), (.30, .92, z - .10), (.30, 1.10, z - .10), (.30, 1.10, z - .04)], .011, 8); box('steel', -.36, .36, .06, .26, z - .037, z - .034, 'b')
    for x in (-1.13, 1.13): box('dark', x - .37, x + .37, 1.32, 1.76, z - .06, z, 'budlr', b=.012); cell('glowsign', 'screen', (x + .345, 1.345, z - .0612), (x - .345, 1.345, z - .0612), (x - .345, 1.735, z - .0612), (x + .345, 1.735, z - .0612))
    sg = lambda m, n, x, y, w, h: (box('steel', x - w / 2 - .008, x + w / 2 + .008, y - .008, y + h + .008, z - .012, z, 'budlr'), cell(m, n, (x + w / 2, y, z - .0135), (x - w / 2, y, z - .0135), (x - w / 2, y + h, z - .0135), (x + w / 2, y + h, z - .0135)))
    sg('glowsign', 'muster', 0, 1.985, .68, .12); sg('signs', 'jackets', -.72, 1.10, .30, .18); sg('signs', 'nosmoke', .72, 1.06, .20, .20); S.lathe('red', (-1.52, .09, z - .12), 'y', [(0, 0), (.062, 0), (.065, .02), (.065, .36), (.05, .41), (.018, .43), (.018, .47), (0, .47)], 16); box('dark', -1.56, -1.48, .55, .575, z - .14, z - .10, 'fbudlr'); S.tube('dark', [(-1.52, .57, z - .12), (-1.45, .54, z - .13), (-1.445, .28, z - .13)], .009, 6)
    z = Z0; q('gel', (-HW, 0, z), (HW, 0, z), (HW, H, z), (-HW, H, z)); box('steel', -.44, .44, 0, 1.97, z, z + .02, 'flru', b=.006); box('gel', -.39, .39, .02, 1.92, z + .018, z + .035, 'flru', b=.008); box('steel', -.21, .21, 1.985, 2.10, z, z + .012, 'fudlr'); cell('glowsign', 'exit', (-.20, 1.993, z + .0135), (.20, 1.993, z + .0135), (.20, 2.092, z + .0135), (-.20, 2.092, z + .0135))
SUN = (.84, .34, .44); COL = (1, .92, .80); POW = 4.6; OUT, KEY = 'ferry', 'ph_tkferry'
def outside():
    S.page = 9; q('sea', (-300, -2.45, 300), (300, -2.45, 300), (300, -2.45, -300), (-300, -2.45, -300)); box('gel', HW + .13, HW + .33, -2.6, .70, -8, 14, 'ur'); box('gel', -HW - .33, -HW - .13, -2.6, .70, -8, 14, 'ul'); q('gel', (-2.1, 2.24, 14), (2.1, 2.24, 14), (2.1, 2.24, -8), (-2.1, 2.24, -8)); q('gel', (-2.1, 2.235, -8), (2.1, 2.235, -8), (2.1, 2.235, 14), (-2.1, 2.235, 14))
E1, E2 = (1.32, 1.30, -.85), (1.02, 1.32, -.65); C = {'f-across': (E1, (E1[0] - 2.13, 1.32, E1[2] + 4.5)), 'f-fwd': (E1, (E1[0] - .6, 1.15, E1[2] + 5)), 'f-win': (E2, (E2[0] + 5, 1.40, E2[2] + 1.17)), 'f-pane': ((.4, 1.35, 2.2), (1.8, 1.35, 3.6)), 'f-fwdW': (E1, (E1[0] - 1.6, 1.25, E1[2] + 5))}
ENV = (.5, 1.35, 1.4); ENVX = .4
if __name__ == '__main__':
    import set; set.run(globals())
