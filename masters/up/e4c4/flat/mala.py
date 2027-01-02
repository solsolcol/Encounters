"""mala.py · MALA'S FLAT AND THE CORRIDOR OUTSIDE IT, AS SUCH A FLAT REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R344, R346, R363, R454). Episode 4 chapter 4: the walk to her gate, the history, the blessing and every ending stand in these rooms, and every wall, floor and ceiling of them was a flat painted face.
It is the same flat, HDB's 4-room unit of 1993 to 96 on his own plan (masters/v27.0/parts/b_flat.js: the living room x -0.80 to 2.85, her room, the passage, the dining room and the kitchen behind it; the corridor 1.75 m wide, its beams every 3.4 m, its battens at the same eight places), in his own colours. What a real one has: speckled tiles of thirty
centimetres with their joints and a skirting cut from the same tile, plaster that was rolled, not printed, a small plaster cove under the slab, timber frames round every door, sliding windows with their sashes, seals and catches, white bars outside them, a curtain on a rail pushed to both ends, switches, the breaker box by the door and the wires in plastic trunking painted over
with the wall; a kitchen one cooks in: tiled to the chest, a counter on cabinets, a steel sink under the window, a stove, a pressure cooker; outside: a ground stone floor with a shallow drain along the parapet, a plastered parapet under a wide coping, beams, the gas and the water on their brackets, each flat's breaker box beside its door.
From photographs (looked at on the working machine, never committed): StackedHomes' tours of flats of the 1980s and 1990s, HDB's own MyNiceHome (living heritage), BiblioAsia's pages on HDB homes and their corridors, and the plan drawn for this chapter (docs/research/V27.0-HDB.md).
His furniture, the doors' leaves, the gate, the glass, the shrine, the fans, the tubes' fittings, the plants and the pictures stay his own and stand in this light. Four lamps, each followed by itself: the living room's tube (it dies in the blessing), the dining room's, the flames at her shrine, and the corridor's battens, which come in through the bars when the tube is dead.
   python mala.py look|bake|out|env|surf|behind [camera ..]"""
import os, sys, math, random
D9 = os.path.dirname(os.path.abspath(__file__)); F4 = '/home/user/Encounters/masters/up/ch4/flat/flat4.py'; __file__ = F4; src_ = open(F4, encoding='utf-8').read(); exec(compile(src_[:src_.index('def terrazzo():')], 'flat4.py', 'exec'), globals()); __file__ = D9 + '/mala.py'
from PIL import Image
def cloud(g, n, s): return np.asarray(Image.fromarray((g.random((s, s)) * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), float) / 255
def tiles(f, k, base, var, gap, gcol, spk, seed, n=1024):
    """fired tiles, k by k: each a shade of its own, specks big and small, the joint between them sunk and a little dirty"""
    f = G + f
    if os.path.exists(f): return f
    g = np.random.default_rng(seed); a = np.ones((n, n, 3)) * A(base, float) / 255; c = n // k; yy, xx = np.mgrid[0:n, 0:n]
    for i in range(k):
        for j in range(k): a[i * c:(i + 1) * c, j * c:(j + 1) * c] *= 1 + var * (g.random() - .5) + var * .18 * (g.random(3) - .5)
    if spk:
        for s, lo, hi, dk, lt in ((n, .955, .05, .34, .20), (n // 2, .93, .07, .26, .16), (n // 4, .965, .03, .20, .12)): q_ = np.asarray(Image.fromarray((g.random((s, s)) * 255).astype(np.uint8)).resize((n, n), Image.BILINEAR), float) / 255; a *= (1 - spk * dk * np.clip((q_ - lo) / .03, 0, 1) + spk * lt * np.clip((hi - q_) / .03, 0, 1))[..., None]
    a *= (1 + .045 * (cloud(g, n, 7) - .5) + .03 * (cloud(g, n, 36) - .5))[..., None]; e = np.minimum(np.minimum(xx % c, c - 1 - xx % c), np.minimum(yy % c, c - 1 - yy % c)) + .5 * (cloud(g, n, 128) - .5); m = np.clip((gap - e) / 1.3, 0, 1)[..., None]; a = a * (1 - m) + A(gcol, float) / 255 * (1 + .25 * (cloud(g, n, 60)[..., None] - .5)) * m
    Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(f); return f
def stone(f, base, C, n9, seed, big=9.0, n=1024):
    """poured stone ground flat: chips in a grey bed (his corridor's own greys and browns)"""
    from PIL import ImageDraw; f = G + f
    if os.path.exists(f): return f
    r = random.Random(seed); N2 = n * 2; W = Image.new('RGB', (N2, N2), base); px = np.asarray(W).astype(np.int16) + np.random.RandomState(seed).randint(-9, 10, (N2, N2, 1)); W = Image.fromarray(np.clip(px, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(W)
    for _ in range(n9):
        R9 = 2.2 + big * 1.6 * r.random() ** 2.4; x, y, a, el = r.random() * N2, r.random() * N2, r.random() * 3.1416, .5 + .5 * r.random(); m = r.randint(5, 8); P_ = [(R9 * (.75 + .35 * r.random()) * math.cos(6.2832 * i / m), R9 * el * (.75 + .35 * r.random()) * math.sin(6.2832 * i / m)) for i in range(m)]; c = [int(v * (.86 + .28 * r.random())) for v in r.choice(C)]
        for dx in (0, N2, -N2):
            for dy in (0, N2, -N2):
                Q = [(x + dx + u * math.cos(a) - v * math.sin(a), y + dy + u * math.sin(a) + v * math.cos(a)) for u, v in P_]
                if min(p[0] for p in Q) < N2 and max(p[0] for p in Q) > 0 and min(p[1] for p in Q) < N2 and max(p[1] for p in Q) > 0: d.polygon(Q, fill=tuple(min(255, v) for v in c))
    W.resize((n, n), Image.LANCZOS).save(f); return f
FT = tiles('mala30b.png', 4, (194, 177, 149), .055, 1.8, (104, 92, 74), 1.0, 41207); KT = tiles('malak15.png', 4, (148, 78, 56), .17, 2.4, (84, 68, 58), .35, 7713); WT = tiles('malaw15.png', 4, (238, 239, 234), .035, 2.0, (186, 186, 178), 0, 7714); CS = stone('malacorr.png', '#87857f', [(58, 58, 56), (198, 196, 188), (150, 122, 92), (116, 114, 108)], 5200, 5150); BG = stone('malagran.png', '#2c2b2d', [(66, 64, 66), (118, 114, 112), (22, 21, 22), (84, 74, 70)], 9000, 51, 5.0)
M = dict(floor=dict(tex=FT, tile=(1.2, 1.2), rough=.20, envk=.55, dirt=.14), kfloor=dict(tex=KT, tile=(.6, .6), rough=.42, envk=.4, dirt=.30), wtile=dict(tex=WT, tile=(.6, .6), rough=.14, envk=.5, dirt=.22), skirt=dict(tex=FT, tile=(1.2, 1.2), rough=.26, envk=.4, dirt=.25),
         wall=IN('#d9cdb4', .88, dirt=.10), hers=IN('#cfd8c8', .88, dirt=.10), front=IN('#cdc5b2', .88, dirt=.10), ceil=IN('#e6e4de', .94), wall3=IN('#4b463c', .92), cove=IN('#e9e7e1', .9), jamb=scan('oak_veneer_01', '#553722', .9, .42, .35, True, dirt=.15), sill=dict(tex=BG, tile=(1.0, 1.0), rough=.22, envk=.5), dark=flat('#0b0a0c', .95),
         alu=dict(col=tuple(lin('#b6babc').tolist()), rough=.36, metal=.45), seal=flat('#1a1c1e', .8), grille=dict(col=tuple(lin('#e2e2dc').tolist()), rough=.45, dirt=.2), steel=dict(col=(.56, .57, .58), rough=.26, metal=.9), iron=dict(col=tuple(lin('#3f4144').tolist()), rough=.45, metal=.6), white=flat('#ece9df', .36), whitem=flat('#dedacd', .6), pvc=flat('#ddd3bc', .5, dirt=.12), black=flat('#141516', .5), rail=dict(col=(.60, .56, .48), rough=.3, metal=.8),
         cloth=scan('rough_linen', '#a87f4c', .6, .95, .6, True), cloth2=scan('rough_linen', '#c9c0a6', .8, .95, .6, True), cab=flat('#d9cfba', .34, dirt=.12), cabe=flat('#8f8676', .5), counter=dict(tex=BG, tile=(1.0, 1.0), rough=.16, envk=.6), tin=dict(col=(.62, .62, .62), rough=.22, metal=.95), red=flat('#8e231c', .4), flame=flat('#20242c', .3), glassj=flat('#8a5a24', .3),
         cfloor=dict(tex=CS, tile=(1.1, 1.1), rough=.30, envk=.4, dirt=.35), joint=flat('#514f4a', .8), drain=P('#77746c', .85, 2.2, dirt=.6), outw=P('#c9c2b2', .88, 3.0, dirt=.45), cope=P('#bdb5a4', .8, 2.4, dirt=.45), osoff=P('#c0bcb1', .92, 3.0, dirt=.22), pier=P('#c9c2b2', .88, 3.0, dirt=.4), gas=flat('#cfae33', .45, dirt=.2), water=dict(col=tuple(lin('#8e9294').tolist()), rough=.4, metal=.6, dirt=.2), valve=flat('#9a2a22', .45), mbox=flat('#8d8b84', .46, metal=.25, dirt=.25), fix=flat('#dcdbd4', .5),
         battl=lamp('#eef3ff', 120.0, 'batt', 1.0), tubel=lamp('#eef3ff', 150.0, 'tube', 1.0), dinel=lamp('#eef3ff', 150.0, 'dine', 1.0), altl=lamp('#ffa648', 1500.0, 'altar', 1.0), gobo=dict(col=(.18, .13, .09), rough=.8, gobo=1))
S = Set(M, dens=60, cut=3.0); q, box = S.q, S.box; R9 = random.Random(44)
a_, b_ = src_.index('def lm(k):'), src_.index('def living():'); helpers = src_[a_:b_].replace(src_[src_.index('X0, X1, Z0, Z1, H, TH = '):src_.index('up = lambda m')], ''); exec(compile(helpers, 'flat4.py', 'exec'), globals())      # (the same hands as the boy's flat: walls with their openings, plates, skirtings)
H, T = 2.55, .12; WL, WH, WK = (.62, 2.80, .90, 2.10), (2.95, 6.40, .90, 2.10), (4.72, 6.45, 1.00, 2.10); B3W = (-3.45, -1.0, .90, 2.10); CX0, CX1, CP, CS_, CY = -26.0, 26.0, -1.90, 2.65, -.10; NB = [-10.2, 10.2, 20.4]; BAY = 3.4
def cove(runs, d=.05):
    """the small plaster cove under the slab, in a run along each wall"""
    for f, a, b, c in runs:
        lo = H - d; k = 3; A9 = [(math.pi / 2) * i / k for i in range(k + 1)]; pr = [(d * (1 - math.cos(t)), lo + d * math.sin(t)) for t in A9]
        for (u0, v0), (u1, v1) in zip(pr, pr[1:]):
            if f == 'z+': q('cove', (a, v0, c + u0), (b, v0, c + u0), (b, v1, c + u1), (a, v1, c + u1))
            elif f == 'z-': q('cove', (b, v0, c - u0), (a, v0, c - u0), (a, v1, c - u1), (b, v1, c - u1))
            elif f == 'x+': q('cove', (c + u0, v0, b), (c + u0, v0, a), (c + u1, v1, a), (c + u1, v1, b))
            else: q('cove', (c - u0, v0, a), (c - u0, v0, b), (c - u1, v1, b), (c - u1, v1, a))
def frame_x(x, f, z0, z1, h, d=T, m='jamb'):
    """a door's timber frame in a wall that faces +x (f 1) or -x: its lining through the wall, its face on the plaster"""
    a, b = (x - d, x) if f > 0 else (x, x + d); wz(m, a, b, 0, h, z0, 1); wz(m, a, b, 0, h, z1, -1); down(m, a, b, z0, z1, h); u, v = (x, x + .015) if f > 0 else (x - .015, x); k = 'r' if f > 0 else 'l'
    box(m, u, v, 0, h + .055, z0 - .055, z0, k + 'fb', b=.003); box(m, u, v, 0, h + .055, z1, z1 + .055, k + 'fb', b=.003); box(m, u, v, h, h + .055, z0, z1, k + 'ud', b=.003)
def frame_z(z, f, x0, x1, h, d=T, m='jamb', lo=0):
    a, b = (z - d, z) if f > 0 else (z, z + d); wx(m, a, b, lo, h, x0, 1); wx(m, a, b, lo, h, x1, -1); down(m, x0, x1, a, b, h); u, v = (z, z + .015) if f > 0 else (z - .015, z); k = 'f' if f > 0 else 'b'
    box(m, x0 - .055, x0, lo, h + .055, u, v, k + 'lr', b=.003); box(m, x1, x1 + .055, lo, h + .055, u, v, k + 'lr', b=.003); box(m, x0, x1, h, h + .055, u, v, k + 'ud', b=.003)
def shell():
    up('floor', -.80, 6.55, .18, 5.10, 0); up('floor', -.80, 3.05, 5.10, 5.15, 0); up('floor', 3.05, 6.55, 5.10, 7.60, 0); up('floor', -1.75, -.80, 4.37, 5.40, 0); up('kfloor', 3.05, 6.55, 7.60, 8.33, 0); up('kfloor', 4.72, 6.55, 8.33, 10.10, 0); up('floor', -.92, -.80, 2.70, 3.60, 0); box('steel', 3.05, 6.55, 0, .004, 7.585, 7.615, 'ufb', b=.001)
    down('ceil', -.80, 6.55, .18, 5.15, H); down('ceil', 3.05, 6.55, 5.15, 8.33, H); down('ceil', 4.72, 6.55, 8.33, 10.10, H); down('ceil', -1.75, -.80, 4.37, 5.15, H); down('ceil', -1.75, -.92, 5.15, 5.40, H)
    wallz('front', -.80, 6.55, 0, H, .18, 1, [(-.5, 0, .5, 2.10), (WL[0], WL[2], WL[1], WL[3]), (WH[0], WH[2], WH[1], WH[3])])
    wallx('wall', .18, 4.37, 0, H, -.80, 1, [(2.70, 0, 3.60, 2.10)]); wallz('wall', -1.75, -.80, 0, H, 4.37, 1); wallx('wall', 4.37, 5.40, 0, H, -1.75, 1, [(4.45, 0, 5.25, 2.10)]); wallz('wall', -1.75, -.92, 0, H, 5.40, -1, [(-1.75, 0, -.95, 2.10)]); wallx('wall', 5.15, 5.40, 0, H, -.92, -1)
    wallz('wall', -.92, 3.05, 0, H, 5.15, -1, [(1.55, 0, 2.35, 2.10)]); wallx('wall', 5.15, 8.33, 0, H, 3.05, 1); wallz('wtile', 3.05, 4.72, 0, H, 8.33, -1, [(3.35, 0, 4.10, 2.10)]); wallx('wtile', 8.33, 10.10, 0, H, 4.72, 1)
    wallz('wtile', 4.72, 6.55, 0, 1.5, 10.10, -1, [(WK[0], WK[2], WK[1], 1.5)]); wallz('wall', 4.72, 6.55, 1.5, H, 10.10, -1, [(WK[0], 1.5, WK[1], WK[3])])
    wallx('hers', .18, 5.10, 0, H, 6.55, -1); wallx('wall', 5.10, 7.60, 0, H, 6.55, -1); wallx('wtile', 7.60, 10.10, 0, 1.5, 6.55, -1); wallx('wall', 7.60, 10.10, 1.5, H, 6.55, -1); wallz('hers', 3.80, 6.55, 0, H, 3.55, -1); wallz('hers', 3.80, 6.55, 0, H, 3.67, 1); wx('hers', 3.55, 3.67, 0, H, 3.80, -1)
    wallz('wall3', -1.81, -.92, 0, H, 4.25, -1); wallx('wall3', .18, 4.25, 0, H, -.92, -1, [(2.70, 0, 3.60, 2.10)])      # (the dark room behind the door that eases open: the two walls it shares with these)
    frame_x(-.80, 1, 2.70, 3.60, 2.10); frame_z(5.15, -1, 1.55, 2.35, 2.10); frame_x(-1.75, 1, 4.45, 5.25, 2.10); frame_z(8.33, -1, 3.35, 4.10, 2.10); wx('jamb', 5.40, 5.52, 0, 2.10, -.95, -1); down('jamb', -1.75, -.95, 5.40, 5.52, 2.10); box('jamb', -1.75, -.95, 2.10, 2.155, 5.385, 5.40, 'bd', b=.003)
    frame_z(.18, 1, -.5, .5, 2.10, .18); box('steel', -.5, .5, 0, .006, .05, .13, 'ufb', b=.002); wz('sill', -.5, .5, CY, 0, 0, -1); up('sill', -.5, .5, 0, .05, 0); up('sill', -.5, .5, .13, .18, 0)                       # the front door: its frame through the whole wall, a step down to the corridor
    skirts('skirt', [('x+', .18, 2.645, -.80), ('x+', 3.655, 4.37, -.80), ('z+', -1.75, -.80, 4.37), ('x+', 5.305, 5.40, -1.75), ('z-', -.95, -.92, 5.40), ('x-', 5.15, 5.40, -.92), ('z-', -.92, 1.495, 5.15), ('z-', 2.405, 3.05, 5.15), ('x+', 5.15, 7.60, 3.05), ('x-', .18, 7.60, 6.55), ('z-', 3.80, 6.55, 3.55), ('z+', 3.80, 6.55, 3.67), ('x-', 3.55, 3.67, 3.80), ('z+', -.80, -.555, .18), ('z+', .555, 6.55, .18)], h=.10, t=.009)
    cove([('z+', -.80, 6.55, .18), ('x+', .18, 4.37, -.80), ('z-', -.92, 3.05, 5.15), ('x+', 5.15, 7.60, 3.05), ('x-', .18, 7.60, 6.55), ('z-', 3.80, 6.55, 3.55), ('z+', 3.80, 6.55, 3.67), ('x-', 3.55, 3.67, 3.80)])
def window(w, z0, z1, inside=True, outside=True, grille=None, detail=True):
    """a sliding window in a wall z0 to z1 thick: the plaster turned into the opening, the frame with its tracks, sashes one before the other, each with its seal and its catch; the bars outside"""
    x0, x1, y0, y1 = w; zf = (z0 + z1) / 2; f0, f1 = zf - .045, zf + .045; o = lm(1.0); t = .045
    for a, f in ((x0, 1), (x1, -1)): wx('outw', z0, f0, y0, y1, a, f) if outside else None; wx('front' if z1 < 1 else 'wall', f1, z1, y0, y1, a, f) if inside else None
    if outside: down('outw', x0, x1, z0, f0, y1); up('cope', x0, x1, z0, f0, y0)
    if inside: down('front' if z1 < 1 else 'wall', x0, x1, f1, z1, y1)
    for a, b, c, d, k in ((x0, x0 + .035, y0, y1, 'fbr'), (x1 - .035, x1, y0, y1, 'fbl'), (x0 + .035, x1 - .035, y0, y0 + .035, 'fbu'), (x0 + .035, x1 - .035, y1 - .035, y1, 'fbd')): box('alu', a, b, c, d, f0, f1, k, b=.003)
    n = max(2, round((x1 - x0) / .9)); W = (x1 - x0 - .07) / n
    for i in range(n):
        a, b = x0 + .035 + W * i - (t / 2 if i else 0), x0 + .035 + W * (i + 1) + (t / 2 if i < n - 1 else 0); z = (zf - .034, zf - .006) if i % 2 else (zf + .006, zf + .034); c, d = y0 + .037, y1 - .037
        for p in ((a, a + t, c, d, 'fblr'), (b - t, b, c, d, 'fblr'), (a + t, b - t, c, c + t, 'fbud'), (a + t, b - t, d - t, d, 'fbud')): box('alu', *p[:4], *z, p[4], b=.003)
        if detail:
            for p in ((a + t, a + t + .004, c + t, d - t, 'fr'), (b - t - .004, b - t, c + t, d - t, 'fl'), (a + t, b - t, c + t, c + t + .004, 'fu'), (a + t, b - t, d - t - .004, d - t, 'fd')): box('seal', *p[:4], z[0] + .006, z[1] - .006, p[4])
            if i % 2 == 0: x = b - t / 2; y = (c + d) / 2; box('black', x - .009, x + .009, y - .05, y + .05, z[1], z[1] + .010, 'fudlr', b=.003)
    if grille is not None:
        gz = grille; k = x0 + .11
        while k < x1 - .05: S.cyl('grille', (k, y0, gz), (k, y1, gz), .0078, 8, caps=False); k += .12
        for y in (y0 + .02, (y0 + y1) / 2, y1 - .02): box('grille', x0, x1, y - .010, y + .010, gz - .0045, gz + .0045, 'fbud', b=.0015)
        for x in (x0 + .02, x1 - .02):
            for y in (y0 + .02, y1 - .02): box('grille', x - .010, x + .010, y - .010, y + .010, gz + .0045, 0, 'udlr') if gz < 0 else None
    S.lm = o
def drape(m, x0, x1, y0, y1, z, folds, amp=.030, seed=1):
    """a curtain pushed to its end of the rail: deep folds that stand close at the head and open toward the hem, both its sides"""
    r = random.Random(seed); n = folds * 6; ph = [r.uniform(-.35, .35) for _ in range(n + 1)]; rows = [(y1, .55), (y1 - .10, .75), ((y0 + y1) / 2, 1.0), (y0, 1.18)]
    def at(i, k): u = i / n; y, g = rows[k]; c = (x0 + x1) / 2; w = (x1 - x0) * (1 + .10 * (g - 1)); return (c + (u - .5) * w + .006 * ph[i] * g, y, z + amp * g * math.sin(u * folds * 2 * math.pi) + .006 * ph[i])
    for k in range(len(rows) - 1):
        for i in range(n): a, b, c, d = at(i, k + 1), at(i + 1, k + 1), at(i + 1, k), at(i, k); q(m, a, b, c, d); q(m, b, a, d, c)
def rail(x0, x1, y, z):
    S.cyl('rail', (x0, y, z), (x1, y, z), .011, 12); [S.lathe('rail', (x, y, z), 'x', [(0, -.022), (.017, -.012), (.020, 0), (.017, .012), (0, .022)], 14) for x in (x0, x1)]
    for x in (x0 + .05, (x0 + x1) / 2, x1 - .05): box('rail', x - .008, x + .008, y - .012, y + .012, .18, z, 'udlr', b=.001); box('rail', x - .018, x + .018, y - .035, y + .035, .18, .184, 'fudlr', b=.001)
def fittings():
    window(WL, 0, .18, grille=-.05); window(WH, 0, .18, grille=-.05); n0 = len(S.C); window((-(WK[1] - WK[0]) / 2, (WK[1] - WK[0]) / 2, WK[2], WK[3]), 0, .18); S.moved(n0, turn=(0, 180, 0), at=((WK[0] + WK[1]) / 2, 0, 10.28))      # (the kitchen's looks the other way)
    for w in (WL, WH): box('sill', w[0] - .04, w[1] + .04, .872, .901, .135, .212, 'fudlr', b=.006)
    box('sill', WK[0], WK[1] + .03, .972, 1.001, 10.062, 10.145, 'bulr', b=.006)
    rail(.46, 2.90, 2.225, .262); drape('cloth', .50, .76, .80, 2.215, .262, 5, seed=3); drape('cloth', 2.60, 2.84, .80, 2.215, .262, 5, seed=4); rail(2.98, 6.48, 2.225, .262); drape('cloth2', 3.02, 3.30, .80, 2.215, .262, 5, seed=5); drape('cloth2', 6.12, 6.44, .80, 2.215, .262, 6, seed=6)
    # switches and sockets; the breaker box by the door; the wires' trunking, painted over with the wall
    e = .0005; plate(-.80 + e, 1.25, .40, 'x+', 3, .146); plate(-.80 + e, 1.25, .54, 'x+', kind='fan'); plate(-.80 + e, 1.25, 3.76, 'x+', 1); plate(1.42, 1.25, 5.15 - e, 'z-', 1); plate(6.55 - e, 1.22, 2.96, 'x-', 1); plate(3.94, 1.25, 3.67 + e, 'z+', 2); plate(3.05 + e, 1.25, 5.36, 'x+', 2)
    for x, y, z, f in ((-.80 + e, .32, .80, 'x+'), (-.80 + e, .32, 2.50, 'x+'), (.98, .32, 5.15 - e, 'z-'), (6.55 - e, .32, .92, 'x-'), (4.90, .32, 3.67 + e, 'z+'), (6.55 - e, 1.22, 7.90, 'x-'), (6.55 - e, 1.22, 8.06, 'x-'), (3.05 + e, .32, 7.00, 'x+'), (6.55 - e, 1.22, 9.30, 'x-')): plate(x, y, z, f, kind='socket')
    o = lm(.8); box('white', -.80, -.735, 1.90, 2.20, .27, .61, 'rfbud', b=.006); box('whitem', -.735, -.728, 1.925, 2.175, .295, .585, 'rfbud', b=.003); box('black', -.728, -.7275, 2.02, 2.09, .34, .54, 'r'); S.lm = .6
    box('pvc', -.80, -.787, 2.20, H - .05, .415, .440, 'rfb', b=.002); box('pvc', -.80, -.787, 1.323, 1.90, .388, .412, 'rfb', b=.002); box('pvc', -.80, .20, H - .013, H, 3.588, 3.612, 'dfb', b=.002); box('pvc', -.80, -.787, .363, H - .05, .790, .810, 'rfb', b=.002); box('pvc', .97, .99, .10, .277, 5.137, 5.15, 'blr', b=.002); box('pvc', 3.05, 3.063, 1.293, H - .05, 5.35, 5.37, 'rfb', b=.002); box('pvc', 4.838, 4.862, H - .013, H, 5.15, 6.05, 'dlr', b=.002); S.lm = o
def kitchen():
    """where she cooks: an L of cabinets under black stone, the steel sink under the window with its tap, the stove beside it, what stands on such a counter"""
    y, t = .815, .035; o = lm(1.0); box('cabe', 4.74, 6.55, 0, .09, 9.60, 9.62, 'b'); box('cabe', 6.03, 6.05, 0, .09, 9.14, 9.60, 'l')
    sx0, sx1, sz0, sz1 = 5.02, 5.56, 9.62, 9.98                                                                     # the bowl of the sink
    for a, b, c, d in ((4.722, sx0, 9.52, 10.098), (sx1, 6.548, 9.52, 10.098), (sx0, sx1, 9.52, sz0), (sx0, sx1, sz1, 10.098), (5.95, 6.548, 9.12, 9.52)): up('counter', a, b, c, d, y + t)
    box('counter', 4.722, 5.95, y, y + t, 9.52, 9.53, 'b', b=.004); box('counter', 5.95, 5.96, y, y + t, 9.12, 9.52, 'l', b=.004); wz('counter', 5.95, 6.548, y, y + t, 9.12, -1); down('cabe', 4.722, 5.95, 9.52, 9.56, y); box('counter', 4.722, 6.548, y + t, y + t + .05, 10.085, 10.098, 'bu', b=.003); box('counter', 6.535, 6.548, y + t, y + t + .05, 9.12, 10.085, 'lu', b=.003)
    wz('cabe', 4.74, 5.99, .09, y, 9.566, -1); wx('cabe', 9.13, 9.566, .09, y, 5.996, -1); W = (5.97 - 4.74) / 3
    for i in range(3): a = 4.74 + W * i; box('cab', a + .003, a + W - .003, .095, y - .008, 9.545, 9.563, 'bfudlr', b=.004); S.cyl('steel', (a + (W - .05 if i % 2 == 0 else .05), .56, 9.525), (a + (W - .05 if i % 2 == 0 else .05), .70, 9.525), .005, 8); [S.cyl('steel', (a + (W - .05 if i % 2 == 0 else .05), v, 9.525), (a + (W - .05 if i % 2 == 0 else .05), v, 9.545), .004, 6, caps=False) for v in (.575, .685)]
    box('cab', 5.975, 5.993, .095, y - .008, 9.135, 9.537, 'lrudfb', b=.004); S.cyl('steel', (5.955, .56, 9.19), (5.955, .70, 9.19), .005, 8); [S.cyl('steel', (5.955, v, 9.19), (5.975, v, 9.19), .004, 6, caps=False) for v in (.575, .685)]; wz('cab', 5.99, 6.55, 0, y, 9.13, -1)
    r0 = y + t + .002; d0 = r0 - .17                                                                                                     # the bowl: a pressed steel rim, four sides, its floor and the waste
    for a, b, c, d in ((sx0 - .02, sx1 + .02, sz0 - .02, sz0), (sx0 - .02, sx1 + .02, sz1, sz1 + .02), (sx0 - .02, sx0, sz0, sz1), (sx1, sx1 + .02, sz0, sz1)): up('steel', a, b, c, d, r0)
    wz('steel', sx0, sx1, d0, r0, sz0, 1); wz('steel', sx0, sx1, d0, r0, sz1, -1); wx('steel', sz0, sz1, d0, r0, sx0, 1); wx('steel', sz0, sz1, d0, r0, sx1, -1); up('steel', sx0, sx1, sz0, sz1, d0); S.lathe('black', ((sx0 + sx1) / 2, d0 + .001, (sz0 + sz1) / 2), 'y', [(.040, 0), (.036, .002), (0, .002)], 18)
    x, z = (sx0 + sx1) / 2, 10.04; S.lathe('steel', (x, y + t, z), 'y', [(.024, 0), (.024, .008), (.014, .016), (.012, .05)], 18); S.bend('steel', [(x, y + t + .04, z), (x, y + t + .26, z), (x, y + t + .30, z - .08), (x, y + t + .22, z - .17)], .0095, 12); box('steel', x + .012, x + .055, y + t + .055, y + t + .068, z - .006, z + .006, 'fbudlr', b=.003)
    a, b, c, d = 5.74, 6.42, 9.60, 9.98; k = y + t; box('steel', a, b, k + .012, k + .075, c, d, 'bfudlr', b=.010); box('black', a + .04, b - .04, k, k + .012, c + .04, d - .04, 'bflr')      # the stove: two rings, their supports, two knobs
    for cx in (5.91, 6.25):
        S.lathe('black', (cx, k + .075, 9.80), 'y', [(.095, 0), (.090, .004), (.055, .003), (.045, .018), (0, .020)], 24); [box('iron', cx - .088 if h_ else cx - .004, cx + .088 if h_ else cx + .004, k + .098, k + .106, 9.796 if h_ else 9.712, 9.804 if h_ else 9.888, 'fbudlr', b=.001) for h_ in (0, 1)]; S.lathe('black', (cx, k + .043, c), 'z', [(.020, 0), (.018, -.016), (0, -.018)][::-1], 16)
    px, pz = 5.91, 9.80; p0 = k + .107; S.lathe('tin', (px, p0, pz), 'y', [(0, 0), (.098, .001), (.106, .012), (.106, .125), (.110, .128)], 30); S.lathe('tin', (px, p0, pz), 'y', [(.112, .126), (.112, .138), (.088, .156), (.030, .164), (0, .165)], 30); S.lathe('black', (px, p0 + .164, pz), 'y', [(.012, 0), (.014, .016), (.010, .034), (0, .036)], 14); box('black', px - .31, px - .105, p0 + .096, p0 + .120, pz - .013, pz + .013, 'fbudl', b=.006); box('black', px + .105, px + .150, p0 + .098, p0 + .118, pz - .018, pz + .018, 'fbudr', b=.005)      # the pressure cooker, its weight, its two handles
    S.lathe('tin', (6.30, k, 9.33), 'y', [(0, 0), (.100, .001), (.104, .006), (.104, .060), (.106, .062), (.106, .072), (.098, .078), (0, .079)], 30); S.lathe('tin', (6.44, k, 9.50), 'y', [(0, 0), (.040, .001), (.042, .090), (.044, .104), (0, .106)], 20); S.lathe('glassj', (6.46, k, 9.18), 'y', [(0, 0), (.036, .001), (.038, .11), (.030, .125)], 18); S.lathe('red', (6.46, k + .124, 9.18), 'y', [(.034, 0), (.034, .018), (0, .019)], 18)      # the round tin of spices, a steel tumbler, a jar
    for i in range(3): S.lathe('tin', (4.86, k + .004 + i * .012, 9.80), 'y', [(0, 0), (.090, .001), (.112, .010), (.114, .012)] + ([(.112, .0115), (.088, .0025), (0, .002)] if i == 2 else []), 26)
    a, b, c, d = 6.22, 6.548, 9.16, 10.08; box('cab', a, b, 1.52, 2.12, c, d, 'lbd', b=.004); wx('cabe', c + .44, c + .446, 1.53, 2.11, a - .0006, -1); [S.cyl('steel', (a - .020, 1.56, v), (a - .020, 1.68, v), .005, 8) for v in (c + .39, c + .50)]; up('cabe', a, b, c, d, 2.12); S.lm = o      # the cupboard over them
def corridor():
    """the access corridor, from end to end: a bay between every two beams"""
    beams = sorted({round(-3.65 + BAY * i, 3) for i in range(-8, 10) if CX0 + .3 < -3.65 + BAY * i < CX1 - .3}); e = [CX0] + beams + [CX1]; far = lambda x: .55 if abs(x) > 14 else .8 if abs(x) > 9 else 1.0
    wins = [B3W, WL, WH]; doors = [0.0] + NB; holes = [(-.5, CY, .5, 2.10)] + [(w[0], w[2], w[1], w[3]) for w in wins]; nbw = []
    for nx in (-20.4, -10.2, 10.2, 20.4):
        if nx == -20.4: continue
        for w in wins:
            a, b = max(CX0 + .3, nx + w[0]), min(CX1 - .3, nx + w[1])
            if b - a >= .8: nbw.append((a, b, .90, 2.10)); holes.append((a, .90, b, 2.10))
    for a, b in zip(e, e[1:]):
        o = lm(far((a + b) / 2)); l, r = a + (.008 if a > CX0 else 0), b - (.008 if b < CX1 else 0); up('cfloor', l, r, -1.63, 0, CY); up('joint', b - .008, b + .008, -1.63, 0, CY) if b < CX1 else None
        up('drain', a, b, -1.75, -1.63, CY - .022); wz('drain', a, b, CY - .022, CY, -1.63, -1); wz('outw', a, b, CY - .022, .90, -1.75, 1); wz('outw', a, b, -.5, .90, CP, -1); box('cope', a, b, .90, .96, CP - .045, -1.705, 'fbud', b=.010); down('osoff', a, b, CP, 0, CS_); wz('outw', a, b, CS_, 3.05, CP, -1)
        H9 = [(max(h[0], a), h[1], min(h[2], b), h[3]) for h in holes if h[0] < b - .001 and h[2] > a + .001]; wallz('outw', a, b, CY, CS_, 0, -1, H9); S.lm = o
    for i, x in enumerate(beams):
        o = lm(far(x)); box('osoff', x - .11, x + .11, CS_ - .30, CS_, CP + .004, 0, 'lrdb', b=.006)
        if round((x + 3.65) / BAY) % 2 == 0: box('pier', x - .12, x + .12, .96, CS_ - .30, CP, CP + .24, 'fblr', b=.008)
        S.lm = o
    for x in [-3.65 + BAY / 2 - 2 * BAY * i for i in range(4) if -3.65 + BAY / 2 - 2 * BAY * i > CX0 + .7] + [-3.65 + BAY / 2 + 2 * BAY * (i + 1) for i in range(4) if -3.65 + BAY / 2 + 2 * BAY * (i + 1) < CX1 - .7]:
        box('fix', x - .63, x + .63, CS_ - .046, CS_, -.945, -.855, 'fblrd', b=.006); box('battl', x - .60, x + .60, CS_ - .060, CS_ - .046, -.930, -.870, 'dfblr', b=.004)
    for w in [B3W] + nbw: o = lm(far(w[0])); window(w, 0, .18, grille=-.05, detail=abs(w[0]) < 12); S.lm = o
    for nx in NB: o = lm(far(nx)); frame_z(0, -1, nx - .47, nx + .47, 2.10, .02, lo=CY); wz('dark', nx - .47, nx + .47, CY, 2.10, .05, -1); S.lm = o
    frame_z(0, -1, -.5, .5, 2.10, .001, lo=CY)
    o = lm(.5); S.cyl('gas', (CX0, 2.38, -.07), (CX1, 2.38, -.07), .0215, 12, caps=False); S.cyl('water', (CX0, 2.27, -.075), (CX1, 2.27, -.075), .0255, 12, caps=False); x = CX0 + .6
    while x < CX1 - .1: box('water', x - .012, x + .012, 2.352, 2.408, -.098, 0, 'bdlru', b=.002); x += 1.6
    x = CX0 + 1.4
    while x < CX1 - .1: box('water', x - .012, x + .012, 2.238, 2.302, -.106, 0, 'bdlru', b=.002); x += 1.6
    for dx in doors:
        S.lathe('water', (dx + .62, 2.27, -.075), 'x', [(.026, -.05), (.036, -.045), (.036, -.028), (.030, -.020), (.030, .020), (.036, .028), (.036, .045), (.026, .05)], 14); S.cyl('steel', (dx + .62, 2.29, -.075), (dx + .62, 2.335, -.075), .005, 8); box('valve', dx + .575, dx + .675, 2.332, 2.340, -.085, -.065, 'fbudlr', b=.003)
        S.lm = .9 if dx == 0 else .6; a, b = dx - .90, dx - .60; box('mbox', a, b, 1.41, 1.83, -.11, 0, 'budlr', b=.006); box('mbox', a + .012, b - .012, 1.422, 1.818, -.118, -.11, 'budlr', b=.003); [box('black', a + .06, b - .06, v, v + .006, -.1185, -.118, 'b') for v in (1.76, 1.775, 1.79)]; S.lathe('steel', (b - .035, 1.62, -.118), 'z', [(0, -.006), (.011, -.005), (.011, 0)], 14); S.lm = .5
    S.lm = o
def light():
    """what gives light and is not drawn: the tubes in his own fittings, the flames at her shrine"""
    S.page = 9; o = lm(.05); S.cyl('tubel', (-.36, 2.430, 3.60), (.76, 2.430, 3.60), .0135, 10); S.cyl('dinel', (4.85, 2.430, 6.09), (4.85, 2.430, 7.21), .0135, 10); [S.lathe('altl', p, 'y', [(.002, -.014), (.008, -.004), (.006, .010), (0, .022)], 10) for p in ((-.15, 1.55, 4.72), (.32, .475, 4.80))]; S.lm = o
def furniture():
    if os.path.exists(D9 + '/occ-e4c4.npz'): stand_occ(D9 + '/occ-e4c4.npz')
def build(): S.page = 0; shell(); fittings(); kitchen(); S.page = 1; corridor(); S.page = 0
def outside(): furniture(); light(); S.page = 0
SUN = (0, 1, 0); COL = (1, 1, 1); POW = 1e-6; SKYK = 0.0; PAGES = 2; TOP = 2.6; FILL = ((.020, .019, .022), 1.5); FILLTO = 'batt'; OUT, KEY = 'mala', 'ph_mala'; ENV = [(1.0, 1.3, 2.4), (-2.0, 1.4, -.9)]; ENVX = .4; SHAPE = {'tube': (.22, .52)}; LG = ['tube', 'dine', 'altar', 'batt']; SHARE = dict(a=(('tube', 'dine'), ('altar',), ('batt',)), b=(('batt',), ('tube', 'dine'), ('altar',)))
LEAN = dict(a=2048, b=2048, am=1024, bm=1024); SIZES = {'mala30b.png': (1024, 1024), 'malacorr.png': (1024, 1024), 'malaw15.png': (512, 512), 'malak15.png': (512, 512), 'malagran.png': (512, 512)}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz)); C = dict(altar=at(.4, 1.45, 1.4, -.10, -.06, 1), left=at(2.3, 1.45, 2.9, -1, -.06, -.28), win=at(.2, 1.45, 3.9, .35, -.10, -1), hers=at(3.2, 1.5, 2.9, .8, -.14, -.7), dine=at(3.6, 1.5, 4.4, .35, -.12, 1), kit=at(5.1, 1.5, 7.5, .28, -.22, 1), up=at(1.2, 1.1, 1.0, -.2, .75, .8), corr=at(-6.4, 1.5, -.95, 1, -.07, .16), corr2=at(3.2, 1.45, -1.3, -1, -.08, .22), gate=at(.9, 1.5, -1.5, -.55, -.10, 1), night=at(.4, 1.45, 4.4, .15, -.10, -1))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
