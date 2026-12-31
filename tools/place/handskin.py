"""handskin.py <arms.json> <out folder> [size] · REAL SKIN FOR THE PLAYER'S OWN HAND (28 Dec 2026; Chad's R307, R308: "improve lighting and graphics all around ... all the older chapters suddenly feels like old 2000s game"). The hand of every picture of play is one flat colour (main.js 0xC08E6E): it reads as plastic. Its shape, its bones, its poses stay;
this paints what a hand's skin has, worked out from its own bones as it lies unbent, in its own map: red over the joints and at the finger tips, the creases over every knuckle and inside every bend, nails, the veins and the cords of the back, a crease or three in the palm, the fine net every skin has. The mean of it is the colour it had.
  arms.json: positions, normals, map, weights, joints and their bind matrices (tools/place/handdump.mjs)     ->  hand_skin.jpg (colour)   hand_grain.jpg (which way the surface leans: red, green; how rough: blue)"""
import json, sys, numpy as np, cv2
D = json.load(open(sys.argv[1])); OUT = sys.argv[2]; M = int(sys.argv[3]) if len(sys.argv) > 3 else 2048
P = np.array(D['pos']) * 1000.0; NR = np.array(D['nor']); U = np.array(D['uv']); I = np.array(D['idx']).reshape(-1, 3); JI = np.array(D['ji']); JW = np.array(D['jw']); names = D['joints']
J = {n: np.linalg.inv(np.array(b).reshape(4, 4).T)[:3, 3] * 1000.0 for n, b in zip(names, D['ib'])}
R = np.array([n.endswith('.R') or n.endswith('R') for n in names]); wr = (JW * R[JI]).sum(1); T = I[(wr[I] > 0.5).all(1)]
F = ['f_index', 'f_middle', 'f_ring', 'f_pinky', 'thumb']; WF = np.stack([(JW * np.array([n.startswith(f + '.') and n.endswith('R') for n in names])[JI]).sum(1) for f in F], 1); WH = (JW * np.array([(n == 'hand.R' or n.startswith('palm')) and n.endswith('R') for n in names])[JI]).sum(1)
nz = lambda v: v / np.maximum(1e-9, np.linalg.norm(v, axis=-1, keepdims=True)); smo = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
# ---- every point of the map: where on the hand it is, which way it looks, whose it is
pos = np.zeros((M, M, 3), np.float32); nor = np.zeros((M, M, 3), np.float32); wf = np.zeros((M, M, 5), np.float32); wh = np.zeros((M, M), np.float32); isl = np.zeros((M, M), np.uint8)
for t in T:
    q = U[t] * M - 0.5; x0, y0 = np.floor(q.min(0)).astype(int) - 1; x1, y1 = np.ceil(q.max(0)).astype(int) + 2; x0, y0 = max(0, x0), max(0, y0); x1, y1 = min(M, x1), min(M, y1)
    a, b, c = q; d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
    if abs(d) < 1e-9 or x1 <= x0 or y1 <= y0: continue
    X, Y = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); u = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / d; v = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / d; k = (u >= -0.02) & (v >= -0.02) & (u + v <= 1.02)
    if not k.any(): continue
    w = np.stack([1 - u - v, u, v], -1)[k]; yy, xx = Y[k], X[k]; pos[yy, xx] = w @ P[t]; nor[yy, xx] = w @ NR[t]; wf[yy, xx] = w @ WF[t]; wh[yy, xx] = w @ WH[t]; isl[yy, xx] = 1
K = isl > 0; p = pos[K]; n = nz(nor[K]); w5 = wf[K]; whk = wh[K]; print('points', K.sum())
# ---- the hand's own axes
W = J['hand.R']; fwd = nz(J['f_middle.03.R'] - W); ac = J['f_pinky.03.R'] - J['f_index.03.R']; ac = nz(ac - fwd * (ac @ fwd)); palm = np.cross(fwd, ac); dors = -palm
rng = np.random.default_rng(7)
def lattice(q, s, seed):      # soft noise in space, -1..1: no seam where two pieces of the map meet
    g = np.random.default_rng(seed).random((64, 64, 64)).astype(np.float32) * 2 - 1; x = q / s + seed * 7.31; i = np.floor(x).astype(int); f = x - i; f = f * f * (3 - 2 * f); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1): r = r + g[(i[:, 0] + dx) % 64, (i[:, 1] + dy) % 64, (i[:, 2] + dz) % 64] * (f[:, 0] if dx else 1 - f[:, 0]) * (f[:, 1] if dy else 1 - f[:, 1]) * (f[:, 2] if dz else 1 - f[:, 2])
    return r
def cells(q, s, seed):        # the net of fine lines: nought on a line, one in the middle of a cell
    g = np.random.default_rng(seed).random((48, 48, 48, 3)).astype(np.float32); x = q / s; i = np.floor(x).astype(int); d1 = np.full(len(q), 9.0, np.float32); d2 = d1.copy()
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for dz in (-1, 0, 1):
                c = i + [dx, dy, dz]; o = c + g[c[:, 0] % 48, c[:, 1] % 48, c[:, 2] % 48]; e = np.linalg.norm(x - o, axis=1).astype(np.float32); m = e < d1; d2 = np.where(m, d1, np.minimum(d2, e)); d1 = np.where(m, e, d1)
    return np.clip((d2 - d1) / 0.45, 0, 1)
red = np.zeros(len(p)); dark = np.zeros(len(p)); pale = np.zeros(len(p)); H = np.zeros(len(p)); rough = np.full(len(p), 0.62); nail = np.zeros(len(p)); blue = np.zeros(len(p)); back = smo(-0.15, 0.45, n @ dors)
who = w5.argmax(1); on = w5.max(1); piece = cv2.connectedComponents(isl)[1]
for f, name in enumerate(F):
    j = [J['%s.0%d.R' % (name, k)] for k in (1, 2, 3)]; m = on > 0.02; m &= who == f; q = p[m]; nn = n[m]
    v3 = ((JW * np.array([n == name + '.03.R' for n in names])[JI]).sum(1) > 0.6) & (wr > 0.5); Q3 = P[v3]; e = np.linalg.norm(Q3 - j[2], axis=1); a3 = nz(Q3[e > 0.72 * e.max()].mean(0) - j[2]); tip = j[2] + a3 * ((Q3 - j[2]) @ a3).max(); C = j + [tip]
    # which way the back of this finger looks: every finger lies in its map as two pieces, its back and its inside; the middle of all the ways the back's last joint looks (the thumb's back: away from the fingers)
    g0 = dors if name != 'thumb' else nz(dors * 0.55 - ac * 0.95); sel = m & (((p - j[2]) @ a3) > 0); ids = piece[K][sel]; cand = [(float((n[sel][ids == i].mean(0)) @ g0), i) for i in np.unique(ids) if (ids == i).sum() > 200]; dd = nz(n[sel][ids == max(cand)[1]].mean(0)); dd = nz(dd - a3 * (dd @ a3)); print(name, 'last joint', np.linalg.norm(tip - j[2]).round(1), 'mm; its back looks', dd.round(2))
    L = [np.linalg.norm(C[k + 1] - C[k]) for k in range(3)]; best = np.full(len(q), 1e9); u = np.zeros(len(q)); seg = np.zeros(len(q), int); ax = np.zeros((len(q), 3))
    for k in range(3):
        a = nz(C[k + 1] - C[k]); t = (q - C[k]) @ a; c = np.clip(t, 0 if k else -30, L[k]); e = np.linalg.norm(q - C[k] - a * c[:, None], axis=1); z = e < best; best = np.where(z, e, best); u = np.where(z, t, u); seg = np.where(z, k, seg); ax[z] = a
    rad = q - (np.array(C)[seg] + ax * u[:, None]); up = np.where((seg == 2)[:, None], dd, (dors if name != 'thumb' else dd)[None]); lat = nz(np.cross(ax, up)); up = nz(np.cross(lat, ax)); th = np.arctan2((rad * lat).sum(1), (rad * up).sum(1)); top = np.cos(th); half = np.median(np.linalg.norm(rad, axis=1)); wob = lattice(q, 5.0, 11 + f)
    h = np.zeros(len(q)); r_ = np.zeros(len(q)); d_ = np.zeros(len(q))
    for k, (o, wd, am) in ((1, ([-6.2, -4.1, -2.2, -0.4, 1.5, 3.4, 5.4], 0.42, 0.20)), (2, ([-3.1, -1.4, 0.3, 2.0], 0.36, 0.15))):      # over the knuckle: a fan of folds, deepest in its middle
        a = nz(C[k + 1] - C[k - 1]); x = (q - C[k]) @ a; near = np.exp(-(x / (7.5 if k == 1 else 5.0)) ** 2); g = smo(0.15, 0.75, top)
        for i, o1 in enumerate(o): y = x - o1 * (1 + 0.10 * np.abs(th)) - 0.55 * lattice(q, 3.2, 31 + i + 7 * k + 40 * f); fold = np.exp(-(y / wd) ** 2) * (0.7 + 0.3 * lattice(q, 2.0, 61 + i)); h -= am * fold * g * np.clip(near + 0.25, 0, 1); d_ += 0.16 * fold * g * near
        r_ += 0.62 * near * g; r_ += 0.25 * np.exp(-(x / 8.0) ** 2) * (1 - g)
        for o1 in ((-1.3, 1.3) if k == 1 else (0.2,)): y = x - o1 - 0.4 * wob; fold = np.exp(-(y / 0.5) ** 2) * smo(0.1, -0.5, top); h -= 0.26 * fold; d_ += 0.22 * fold      # inside the bend
    x = (q - C[0]) @ nz(C[1] - C[0]); y = x - 0.42 * L[0] - 0.6 * wob; fold = np.exp(-(y / 0.55) ** 2) * smo(0.0, -0.5, top) * (name != 'thumb'); h -= 0.25 * fold; d_ += 0.2 * fold
    x = (q - C[0]) @ nz(C[1] - C[0]); r_ += 0.4 * np.exp(-(x / 9.0) ** 2) * smo(0.3, 0.9, top)
    e3 = (q - C[2]) @ a3 / L[2]; r_ += 0.42 * smo(0.35, 0.95, e3); pl = 0.35 * smo(0.1, -0.6, top)
    # the nail: a plate let into the last joint, its moon, its white edge, the fold round it
    uc, hl, wd = 0.60, 0.335, 0.98 if name != 'thumb' else 1.02; e = np.abs((e3 - uc) / hl) ** 3.2 + np.abs(th / wd) ** 2.6; e = np.where(seg == 2, e, 9.0); inn = smo(1.06, 0.92, e); rim = np.exp(-((e - 1.06) / 0.13) ** 2); h += 0.10 * inn - 0.34 * rim + 0.16 * np.exp(-((e - 1.42) / 0.22) ** 2); h *= 1; d_ += 0.30 * rim; nail[m] = np.maximum(nail[m], inn)
    k9 = (e3 - uc) / hl; moon = smo(0.16, 0.05, np.abs((k9 + 0.92) / 0.42) ** 2 + np.abs(th / 0.62) ** 2 - 0.55) * inn; edge = smo(0.80, 0.90, k9 + 0.05 * (th / wd) ** 2) * inn; pl = np.maximum(pl, 0.9 * edge + 0.45 * moon)
    g9 = smo(0.0, 0.25, on[m]); H[m] += h * g9; red[m] += r_ * g9; dark[m] += d_ * g9; pale[m] += pl * g9
    # where two fingers part the light hardly comes
    if f < 3: web = (C[0] + J['%s.01.R' % F[f + 1]]) / 2 + nz(C[1] - C[0]) * 11; e = np.linalg.norm(p - web, axis=1); dark += 0.32 * np.exp(-(e / 6.5) ** 2); red += 0.25 * np.exp(-(e / 9) ** 2)
# ---- the back of the hand: a cord to every finger, and its veins
hb = np.clip(whk + 0.4 * (on > 0) * 0, 0, 1) * back; x2 = np.stack([(p - W) @ fwd, (p - W) @ ac], 1); at = lambda n9: np.array([(J[n9] - W) @ fwd, (J[n9] - W) @ ac])
def line(pts, wd, amp, wig, seed):
    pts = np.array(pts, float); r = np.full(len(p), 1e9); y = x2 + wig * np.stack([lattice(p, 14.0, seed), lattice(p, 14.0, seed + 1)], 1)
    for a, b in zip(pts[:-1], pts[1:]): v = b - a; t = np.clip(((y - a) @ v) / (v @ v), 0, 1); r = np.minimum(r, np.linalg.norm(y - a - t[:, None] * v, axis=1))
    return np.exp(-(r / wd) ** 2) * amp
root = [at(f + '.01.R') for f in F[:4]]; w0 = np.array([4.0, 0.0])
for k, r in enumerate(root): c = line([w0 + [6, (k - 1.5) * 4.5], r * [0.98, 1]], 2.8, 1.0, 0.8, 100 + k) * hb * smo(8, 34, x2[:, 0]); H += 0.30 * c; pale += 0.06 * c; red += 0.42 * np.exp(-(np.linalg.norm(x2 - r, axis=1) / 7.5) ** 2) * hb; H += 0.5 * np.exp(-(np.linalg.norm(x2 - r, axis=1) / 6) ** 2) * hb
mid = lambda a, b, k: (root[a] * (1 - k) + root[b] * k); V = [[mid(0, 1, 0.5) * [0.93, 1], mid(0, 1, 0.55) * [0.62, 1] + [0, 1], w0 + [26, -6], w0 + [2, -13]], [mid(1, 2, 0.5) * [0.94, 1], mid(1, 2, 0.6) * [0.66, 1], w0 + [30, 5], w0 + [26, -6]], [mid(2, 3, 0.5) * [0.95, 1], mid(2, 3, 0.4) * [0.7, 1], w0 + [32, 11], w0 + [4, 14]], [w0 + [30, 5], w0 + [32, 11]]]
for k, q in enumerate(V): c = line(q, 2.1, 1.0, 3.2, 130 + 3 * k) * hb * (0.75 + 0.25 * lattice(p, 11, 140 + k)); blue += c * 0.55; H += 0.17 * c
# ---- the palm: paler, pinker, its three great lines
pm = np.clip(whk, 0, 1) * smo(0.1, -0.5, n @ dors); pale += 0.42 * smo(0.1, -0.5, n @ dors) * np.clip(whk + 0.0, 0, 1); red += 0.25 * pm
for q in ([root[0] * [0.86, 1] + [0, -3], root[1] * [0.70, 1], root[2] * [0.60, 1], root[3] * [0.62, 1] + [0, 9]], [root[0] * [0.66, 1] + [0, -8], root[1] * [0.52, 1], root[3] * [0.40, 1] + [0, 6]], [root[0] * [0.64, 1] + [0, -8], w0 + [38, -4], w0 + [18, 2], w0 + [4, 0]]): c = line(q, 0.6, 1.0, 1.4, 170) * pm; H -= 0.30 * c; dark += 0.24 * c
for o1 in (0.0, 3.0): c = np.exp(-((x2[:, 0] + 2 - o1 - 1.2 * lattice(p, 9, 190)) / 0.55) ** 2) * smo(0.2, -0.5, n @ dors); H -= 0.2 * c; dark += 0.14 * c      # the wrist's
# ---- the grain
skin = 1 - nail; q = p + 0.35 * np.stack([lattice(p, 1.6, s) for s in (201, 202, 203)], 1); c1 = cells(q, 1.05, 5); c2 = cells(q, 0.52, 6); H += skin * (0.050 * (c1 - 1) + 0.022 * (c2 - 1)); dark += skin * 0.055 * (1 - c1); H += nail * 0.012 * np.sin((p @ ac) * 9.0)
big = lattice(p, 13, 210); med = lattice(p, 4.5, 211); fine = lattice(p, 1.1, 212); rough = 0.60 - 0.05 * med + 0.09 * (1 - c1) + 0.10 * dark; rough = rough * skin + nail * 0.30
# ---- the colours, in light: his own (0xC08E6E) in the middle
lin = lambda h: np.array([((c / 255 + 0.055) / 1.055) ** 2.4 if c / 255 > 0.04045 else c / 255 / 12.92 for c in ((h >> 16) & 255, (h >> 8) & 255, h & 255)]); B = lin(0xC08E6E)
col = np.repeat(B[None], len(p), 0) * (1 + 0.07 * big + 0.06 * med + 0.045 * fine)[:, None]; mix = lambda c, t, k: c * (1 - np.clip(k, 0, 1)[:, None]) + np.asarray(t) * np.clip(k, 0, 1)[:, None]
col = mix(col, lin(0xB4674F), 0.62 * red * (1 + 0.25 * med)); col = mix(col, lin(0xD9AA8E), 0.75 * pale * skin); col = mix(col, lin(0x9C8672), 0.42 * blue)
nc = np.repeat(lin(0xD39C88)[None], len(p), 0) * (1 + 0.05 * med)[:, None]; nc = mix(nc, lin(0xEADBCB), pale); col = col * skin[:, None] + nc * nail[:, None]; col *= (1 - np.clip(dark, 0, 0.62))[:, None]
hm = (on > 0.5) | (whk > 0.5); g = B / col[hm & (n @ dors > 0.2)].mean(0); print('to his colour', g.round(3)); col *= g
# (the wrist's skin gives way to the plain arm before the hand's piece of the map ends: it ended in a straight line across the wrist: 31 Dec 2026)
fd = smo(-9.0, 17.0, (p - W) @ fwd); col = col * fd[:, None] + B * (1 - fd)[:, None]; H = H * fd; rough = rough * fd + 0.62 * (1 - fd)
img = np.zeros((M, M, 3), np.float32); img[K] = col; hh = np.zeros((M, M), np.float32); hh[K] = H; ro = np.full((M, M), 0.62, np.float32); ro[K] = rough
# ---- which way it leans: the heights in millimetres over the map's own millimetres
def out(a, k, n=24):      # past every piece's edge the paint goes on
    a = a.copy(); k = k.copy(); ker = np.ones((3, 3), np.float32)
    for _ in range(n):
        w = cv2.filter2D(k.astype(np.float32), -1, ker, borderType=cv2.BORDER_CONSTANT); b = cv2.filter2D((a * (k[..., None] if a.ndim == 3 else k)).astype(np.float32), -1, ker, borderType=cv2.BORDER_CONSTANT); z = ~k & (w > 0); a[z] = (b[z] / (w[z][:, None] if a.ndim == 3 else w[z])); k |= z
    return a
he, pe = out(hh, K, 3), out(pos, K, 3); he = cv2.GaussianBlur(he, (0, 0), 0.6); dx = np.gradient(he, axis=1); dy = np.gradient(he, axis=0); mu = np.linalg.norm(np.gradient(pe, axis=1), axis=2); mv = np.linalg.norm(np.gradient(pe, axis=0), axis=2); mu = np.clip(cv2.medianBlur(mu.astype(np.float32), 5), 0.05, 2); mv = np.clip(cv2.medianBlur(mv.astype(np.float32), 5), 0.05, 2); print('millimetres a point', np.median(mu[K]).round(3), np.median(mv[K]).round(3))
gx, gy = -dx / mu, -dy / mv; gx[~K] = 0; gy[~K] = 0; l = np.sqrt(gx * gx + gy * gy + 1); G = np.stack([ro * 255, (gy / l * 0.5 + 0.5) * 255, (gx / l * 0.5 + 0.5) * 255], -1); G = out(G, K); s = np.where(img <= 0.0031308, img * 12.92, 1.055 * np.maximum(img, 0) ** (1 / 2.4) - 0.055) * 255; s = out(s, K); m9 = out(K.astype(np.float32), K) > 0; flat = np.array([0xC0, 0x8E, 0x6E], float); s[~m9] = flat; G[~m9] = (158, 127.5, 127.5)
# (the upper half of the map holds the hand: src/place/hand.mjs reads it twice as high; three quarters of its size: a point of a phone's screen each)
save = lambda n9, a, q9: cv2.imwrite(OUT + '/' + n9, cv2.resize(np.clip(a[:M // 2], 0, 255).astype(np.uint8), (M * 3 // 4, M * 3 // 8), interpolation=cv2.INTER_AREA), [1, q9])
save('hand_skin.jpg', s[..., ::-1], 88); save('hand_grain.jpg', G, 90); print('painted')
