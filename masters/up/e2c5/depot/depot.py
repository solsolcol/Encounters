"""depot.py · THE CAMP OF HIS LAST DAYS, AS AN OLDER INFANTRY CAMP OF OURS REALLY IS (1 Jan 2027, Chad's R363, R391, R392): the apron of "The Last Question": the company line with its open corridors, the stores under their long verandah, the hall at its end, the blocks behind, the guardhouse at the gate.
From photographs: Guillemard Camp's blocks (long corridors under white slabs, blank end walls, a flat roof standing out over them), the two-storey lines of Woodlands Camp, the Kranji stores (the verandah on its posts, boards hung from it, the drain along the road). Every wall, hatch, post and door stands where the chapter had it,
in its colours and at its hour; what the chapter moves or speaks with (its signs, flag, lorries, people, washing) is the chapter's own and is not here.
   python depot.py look|bake|out|env|behind"""
import sys, os, math; sys.path.insert(0, '/home/user/Encounters/tools/stage'); sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from kit import *; from PIL import Image
G = '/home/user/gm/'; TX = '/home/user/tx/'; T2 = G + 'tx/'; LB = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
def lin(h): c = A([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def tint(h, tex): a = np.asarray(Image.open(tex).convert('RGB').resize((64, 64), Image.BOX)).astype(float) / 255; a = np.where(a < .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).mean((0, 1)); return tuple((lin(h) / a).tolist())
def scan(n, h, tile, rough=.8, bump=.7, one=False, **k): f = (T2 + n + '_diff_1k.jpg', T2 + n + '_nor_gl_1k.jpg') if one else (TX + n + '_diff.jpg', TX + n + '_nor_gl.jpg'); return dict(tex=f[0], nor=f[1], tile=(tile, tile), col=tint(h, f[0]), rough=rough, bump=bump, **k)
P = lambda h, rough=.75, t=4.0, **k: scan('painted_plaster_wall', h, t, rough, .6, True, **k); flat = lambda h, rough=.5, **k: dict(col=tuple(lin(h).tolist()), rough=rough, **k)
M = dict(wall=P('#dfd8c4'), dado=P('#8f8b72', .6), white=P('#e9e6dc', .7, 3.0), band=P('#8e9b74', .7, 3.0), soff=P('#dcd8cc', .85, 5.0), shade=P('#cfc8b4', .85, 5.0), inner=P('#d9d4c2', .85, 4.0), asphalt=scan('asphalt_04', '#635d57', 4.2, .92, .9), patch=scan('asphalt_04', '#57524d', 3.1, .9, .8), road=scan('clean_asphalt', '#5b5651', 5.0, .9, .7),
         conc=scan('grey_plaster_03', '#a5a094', 2.6, .85, .5), floor=scan('grey_plaster_03', '#8f8a7f', 3.2, .55, .5), pave=scan('concrete_pavers_02', '#a29a8c', 2.4, .85, .8), grass=dict(tex=G + 'grass.png', tile=(3, 3), col=(.98, .68, 2.1), rough=.95), roof=scan('box_profile_metal_sheet', '#71392a', 2.0, .6, 1.0), groof=scan('box_profile_metal_sheet', '#7f8a78', 2.0, .55, 1.0),
         shut=scan('painted_metal_shutter', '#b4b3aa', 2.0, .5, 1.0), wood=scan('oak_veneer_01', '#8a6b4a', 1.4, .55, .5, True), parq=scan('laminate_floor_02', '#9a7448', 2.2, .35, .4, True), door=flat('#43504a', .5), frame=flat('#8a9194', .4, metal=.5), steel=dict(col=(.58, .60, .61), rough=.38, metal=.8), dsteel=flat('#4d5257', .5, metal=.4), cgreen=flat('#59635a', .55), dark=flat('#16181a', .8), hole=dict(col=(.012, .013, .015), rough=.9),
         glass=dict(col=(.05, .075, .085), rough=.07, kind='glass'), bars=flat('#9aa0a0', .45, metal=.5), yel=flat('#d6a92f', .7), wline=flat('#dcd9d0', .8), black=flat('#1d1e20', .7), red=flat('#a8271d', .5), lamp=flat('#e8eae6', .4), tube=dict(col=(.95, .98, 1), unlit=True, glow=1.1, lamp=6.0), day=dict(col=(.86, .93, 1), unlit=True, glow=.9, lamp=2.6), curt=flat('#7c1f1c', .9), green=flat('#1f3b2a', .6), ply=scan('worn_planks', '#7a6a52', 1.6, .7, .6, True),
         olive=flat('#4f5a3c', .8), canvas=flat('#5d6146', .9), card=flat('#9c7d55', .85), gun=flat('#26282a', .45, metal=.3), rubber=flat('#1a1a1b', .6), paper=flat('#e9e6da', .8), pvc=flat('#d3cdbb', .5), w0=flat('#55603f', .95), w1=flat('#e8e6de', .95), w2=flat('#2f5f9e', .95), w3=flat('#4b5638', .95), w4=flat('#d9d4c4', .95))
S = Set(M, dens=24, cut=9.0); q, box = S.q, S.box
def wall(m, x0, x1, y0, y1, z, holes=(), dado=None):
    """a wall that looks toward +z, cut round its openings (a, b, c, d: from x a to b, from y c to d); below `dado` in the darker paint"""
    ys = sorted({y0, y1, *([dado] if dado and y0 < dado < y1 else []), *[v for h in holes for v in h[2:] if y0 < v < y1]})
    for c, d in zip(ys, ys[1:]):
        u = x0; k = 'dado' if dado and d <= dado + 1e-6 else m
        for a, b in sorted((h[0], h[1]) for h in holes if h[2] < d - 1e-6 and h[3] > c + 1e-6):
            if a > u + 1e-4: q(k, (u, c, z), (a, c, z), (a, d, z), (u, d, z))
            u = max(u, b)
        if x1 > u + 1e-4: q(k, (u, c, z), (x1, c, z), (x1, d, z), (u, d, z))
def reveal(a, b, c, d, z, t, m='wall', sides='lrtb'):
    if 'l' in sides: q(m, (a, c, z), (a, c, z - t), (a, d, z - t), (a, d, z))
    if 'r' in sides: q(m, (b, c, z - t), (b, c, z), (b, d, z), (b, d, z - t))
    if 't' in sides: q(m, (a, d, z - t), (b, d, z - t), (b, d, z), (a, d, z))
    if 'b' in sides: q(m, (a, c, z), (b, c, z), (b, c, z - t), (a, c, z - t))
def room(a, b, c, d, z, depth, lo=None, m='inner', fl='floor'):
    """a room behind an opening: its own floor, ceiling and three walls, looking toward +z"""
    q(m, (a, c, z - depth), (b, c, z - depth), (b, d, z - depth), (a, d, z - depth)); q(m, (a, c, z), (a, c, z - depth), (a, d, z - depth), (a, d, z)); q(m, (b, c, z - depth), (b, c, z), (b, d, z), (b, d, z - depth)); q('soff', (a, d, z - depth), (b, d, z - depth), (b, d, z), (a, d, z)); q(fl, (a, c, z), (b, c, z), (b, c, z - depth), (a, c, z - depth))
def about(a, b, c, d, A0, A1, Y1, z, m='inner'):
    """the inner side of the wall round an opening (looking toward -z), of a room from A0 to A1, up to Y1"""
    for u, v, y0, y1 in ((A0, a, 0, Y1), (b, A1, 0, Y1), (a, b, 0, c), (a, b, d, Y1)):
        if v > u + 1e-4 and y1 > y0 + 1e-4: q(m, (v, y0, z), (u, y0, z), (u, y1, z), (v, y1, z))
def louv(a, b, c, d, z, panes=2, blades=6, near=True):
    """a window of glass blades in its aluminium frame, bars behind them, a dim room"""
    f = .035; box('frame', a, b, c, c + f, z - .07, z, 'fu'); box('frame', a, b, d - f, d, z - .07, z, 'fd'); n = panes; w = (b - a) / n
    for i in range(n + 1): x = a + i * w; box('frame', max(a, x - f / 2) if 0 < i < n else (a if i == 0 else b - f), min(b, x + f / 2) if 0 < i < n else (a + f if i == 0 else b), c + f, d - f, z - .07, z, 'flr')
    h = (d - c - 2 * f) / blades
    for i in range(n):
        for k in range(blades): y = c + f + k * h; q('glass', (a + i * w + f / 2, y + .006, z - .012), (a + (i + 1) * w - f / 2, y + .006, z - .012), (a + (i + 1) * w - f / 2, y + h + .012, z - .062), (a + i * w + f / 2, y + h + .012, z - .062))
    if near: [S.cyl('bars', (x, c + f, z - .10), (x, d - f, z - .10), .007, 5, caps=False) for x in np.arange(a + .12, b - .05, .13)]
    q('hole', (a, c, z - .16), (b, c, z - .16), (b, d, z - .16), (a, d, z - .16))
def slatdoor(x, y, z, w=.95, h=2.05, near=True):
    """a slatted door in its steel frame"""
    a, b = x - w / 2, x + w / 2; box('dsteel', a - .05, a, y, y + h + .05, z - .10, z + .02, 'flr'); box('dsteel', b, b + .05, y, y + h + .05, z - .10, z + .02, 'flr'); box('dsteel', a, b, y + h, y + h + .05, z - .10, z + .02, 'fd'); s = .11; zf = z - .035
    box('door', a + .004, a + s, y + .012, y + h - .004, zf - .04, zf, 'fr'); box('door', b - s, b - .004, y + .012, y + h - .004, zf - .04, zf, 'fl'); [box('door', a + s, b - s, u, v, zf - .04, zf, 'fud') for u, v in ((y + .012, y + .20), (y + .95, y + 1.07), (y + h - .12, y + h - .004))]; n = 9 if near else 4
    for u, v in ((y + .20, y + .95), (y + 1.07, y + h - .12)):
        e = (v - u) / n; [q('door', (a + s, u + k * e, zf - .006), (b - s, u + k * e, zf - .006), (b - s, u + (k + 1) * e - .004, zf - .032), (a + s, u + (k + 1) * e - .004, zf - .032)) for k in range(n)]
    q('hole', (a + s, y + .20, zf - .036), (b - s, y + .20, zf - .036), (b - s, y + h - .12, zf - .036), (a + s, y + h - .12, zf - .036)); S.cyl('steel', (b - .055, y + 1.0, zf), (b - .055, y + 1.0, zf + .05), .012, 7); S.cyl('steel', (b - .055, y + 1.0, zf + .05), (b - .155, y + 1.0, zf + .05), .010, 7)
def batten(x, y, z, along='x', on=False, l=1.2):
    """a fluorescent batten under a ceiling at y"""
    d = l / 2; e = (d, .03) if along == 'x' else (.03, d); box('lamp', x - e[0], x + e[0], y - .05, y, z - e[1], z + e[1], 'fbdlr', b=.004); c = (d - .05, 0) if along == 'x' else (0, d - .05); S.cyl('tube' if on else 'lamp', (x - c[0], y - .085, z - c[1]), (x + c[0], y - .085, z + c[1]), .016, 8); [box('lamp', x + s * c[0] - .012, x + s * c[0] + .012, y - .105, y - .05, z + s * c[1] - .014, z + s * c[1] + .014) for s in (-1, 1)]
def pipe(x, y0, y1, z, r=.045, m='pvc'): S.cyl(m, (x, y0, z), (x, y1, z), r, 9, caps=False); [S.cyl('dsteel', (x, y, z), (x, y + .035, z), r + .008, 9, caps=False) for y in np.arange(y0 + .5, y1, 1.6)]
def condenser(x, y, z, w=.84, h=.56, d=.30):
    """an air-conditioner's outside half on its brackets"""
    box('lamp', x - w / 2, x + w / 2, y, y + h, z, z + d, 'fudlr', b=.012); S.lathe('dark', (x - .10, y + h / 2, z + d + .002), 'z', [(.215, 0), (.205, .012), (.19, .0), (0, .001)], 20); [S.lathe('lamp', (x - .10, y + h / 2, z + d + .006), 'z', [(r + .006, 0), (r + .006, .008), (r, .008), (r, 0)], 18) for r in (.05, .10, .15, .19)]; [box('dsteel', x + s * .30 - .02, x + s * .30 + .02, y - .04, y, z - .02, z + d, 'fdlr') for s in (-1, 1)]; S.tube('pvc', [(x + w / 2 - .03, y + .1, z + .05), (x + w / 2 + .05, y + .1, z + .03), (x + w / 2 + .05, y - 1.0, z + .03)], .018, 6)
DX = [-12.6, -9.4, -6.2, -3.0, .2]; CX = [-10.11, -6.91, -3.71, -.51, 2.69]
def line():
    """the company line: two floors of rooms behind open corridors, the stair tower at its end (the front edge of its slabs at z 0)"""
    x0, x1 = -14.0, 5.0; D = 1.55
    for s, (y, top) in enumerate(((.15, 3.295), (3.62, 6.893))):
        hi = [(x - .525, x + .525, y, y + 2.10) for x in DX] + [(x + .95, x + 2.25, y + 1.12, y + 2.07) for x in DX]; xr = CX[-1] if s == 0 else x1; wall('wall', x0 + .2, xr, y, top, -D, [h for h in hi if h[1] < xr], dado=y + 1.0)
        for x in DX: slatdoor(x, y, -D); reveal(x + .95, x + 2.25, y + 1.12, y + 2.07, -D, .22, 'white'); louv(x + .97, x + 2.23, y + 1.14, y + 2.05, -D - .05); box('white', x + .88, x + 2.32, y + 1.07, y + 1.12, -D, -D + .07, 'fudlr')
        q('floor', (x0, y, 0), (xr, y, 0), (xr, y, -D), (x0, y, -D)); q('soff', (x0, top, -D), (xr, top, -D), (xr, top, 0), (x0, top, 0)); [batten(x + .8, top, -.85) for x in DX]; S.tube('pvc', [(x0 + .3, top - .03, -D + .12), (xr, top - .03, -D + .12)], .014, 6)
        [S.tube('pvc', [(x + .68, top - .03, -D + .12), (x + .68, y + 1.45, -D + .02)], .010, 5) for x in DX]; [box('lamp', x + .64, x + .72, y + 1.30, y + 1.45, -D, -D + .035, 'fudlr', b=.004) for x in DX]
        q('shade', (x0 + .2, y, 0), (x0 + .2, y, -D), (x0 + .2, top, -D), (x0 + .2, top, 0)) if 0 else q('shade', (x0 + .2, y, -.0), (x0 + .2, y, -D), (x0 + .2, top, -D), (x0 + .2, top, -.0)); q('shade', (xr - .012, y, -D), (xr - .012, y, 0), (xr - .012, top, 0), (xr - .012, top, -D))
    for c in CX[:-1]: box('white', c - .14, c + .14, 0, 6.90, -.29, -.01, 'fblr', b=.015)
    # the solid bay by the stairs, where the hose cabinet hangs
    wall('wall', CX[-1], x1, 0, 3.30, 0, dado=1.15); q('wall', (CX[-1], 0, -D), (CX[-1], 0, 0), (CX[-1], 3.30, 0), (CX[-1], 3.30, -D)) if 0 else None; box('white', CX[-1] - .14, CX[-1] + .14, 3.62, 6.90, -.29, -.01, 'fblr', b=.015)
    box('conc', x0, CX[-1], 0, .15, -.12, 0, 'fu'); wall('white', x0, x0 + .2, 0, 6.9, 0)
    # the slab between the floors, its green edge; the railing
    box('band', x0, x1, 3.30, 3.62, -.30, .03, 'fudlr', b=.01); ry = 3.62; [S.cyl('white', (x0 + .1, ry + h, -.07), (x1, ry + h, -.07), r, 8, caps=False) for h, r in ((1.02, .026), (.12, .016))]
    for x in np.arange(x0 + .22, x1, .125): box('white', x - .007, x + .007, ry + .12, ry + 1.0, -.077, -.063, 'fblr')
    for x in np.arange(x0 + .1, x1, 1.6): S.cyl('white', (x, ry, -.07), (x, ry + 1.02, -.07), .022, 8, caps=False)
    for i, (x, w, h, k) in enumerate(((.84, .47, .74, 'w3'), (-5.57, .70, .77, 'w2'), (3.48, .44, .76, 'w2'), (-5.15, .61, .66, 'w0'), (-10.60, .65, .64, 'w4'), (2.62, .56, .81, 'w3'), (-8.53, .61, .69, 'w0'), (-11.45, .47, .63, 'w0'), (-7.91, .63, .61, 'w4'), (-4.01, .67, .56, 'w2'), (1.55, .66, .50, 'w0'), (-7.05, .57, .68, 'w3'), (-1.84, .42, .58, 'w2'), (-12.2, .54, .60, 'w1'))):
        R = np.random.default_rng(i + 7); n = 12; X = np.linspace(x - w / 2, x + w / 2, n + 1); f = R.uniform(8, 15); ph = R.uniform(0, 6); Zf = -.07 + .034 + .013 * np.sin(X * f + ph) + .005 * np.sin(X * f * 2.3); yt = ry + 1.052; yb = ry + 1.05 - h * (1 - .03 * np.sin(X * 3 + ph)); hb = h * .55
        for j in range(n): a, b = X[j], X[j + 1]; q(k, (a, yb[j], Zf[j] + .02), (b, yb[j + 1], Zf[j + 1] + .02), (b, yt - .03, Zf[j + 1] * .6 - .07 * .4 + .016), (a, yt - .03, Zf[j] * .6 - .07 * .4 + .016)); q(k, (a, yt - .03, Zf[j] * .6 - .028 + .016), (b, yt - .03, Zf[j + 1] * .6 - .028 + .016), (b, yt, -.07), (a, yt, -.07)); q(k, (b, yt - hb, -.112), (a, yt - hb, -.112), (a, yt, -.07), (b, yt, -.07)); q(k, (b, yb[j + 1], Zf[j + 1] + .017), (a, yb[j], Zf[j] + .017), (a, yt - .03, Zf[j] * .6 - .03 + .013), (b, yt - .03, Zf[j + 1] * .6 - .03 + .013))
    # the flat roof standing out over the corridor, its fascia, gutter and pipes
    box('white', x0 - .35, x1, 6.90, 7.20, -9.0, .62, 'fbudl', b=.012); box('band', x0 - .35, x1, 7.18, 7.36, -.10, .625, 'fudlb'); [pipe(c + .22, .16, 6.88, -.16) for c in (CX[0], CX[2], CX[4])]; [S.tube('pvc', [(c + .22, 6.88, -.16), (c + .22, 6.90, -.16)], .05, 8) for c in (CX[0], CX[2])]
    # its blank end wall, as such blocks have
    q('white', (x0, 0, -9.0), (x0, 0, 0), (x0, 6.9, 0), (x0, 6.9, -9.0)); [box('band', x0 - .03, x0, y, y + .32, -9.0, 0, 'lud') for y in (3.30,)]; S.poly('green', [(-.34, 0), (.34, 0), (.34, 1.1), (-.34, 1.1)], (x0 - .006, 4.5, -4.2), (0, 0, 1), (0, 1, 0)) if 0 else None
    # boots and slippers outside the rooms, racks and bins: a line in use
    for j, x in enumerate((-11.55, -8.35, -5.15, -1.95)):
        for h in (.0, .26): box('steel', x - .42, x + .42, .15 + h + .16, .15 + h + .18, -D + .05, -D + .34, 'fud')
        [S.cyl('steel', (x + a, .15, -D + b), (x + a, .62, -D + b), .009, 6, caps=False) for a in (-.41, .41) for b in (.06, .33)]
        for h in (.18, .44):
            for i in range(4):
                if (i * 3 + j + int(h * 10)) % 5 == 0: continue
                bx = x - .32 + i * .21; z = -D + .20
                for e in (-.045, .045): S.lathe('rubber', (bx + e, .15 + h, z - .05), 'y', [(.040, 0), (.043, .03), (.040, .09), (.036, .17), (.038, .185), (.030, .186), (0, .15)], 9); box('rubber', bx + e - .036, bx + e + .036, .15 + h, .15 + h + .055, z - .03, z + .13, 'fudlr', b=.015)
    for x, k in ((-7.55, 'dado'), (1.72, 'olive')): S.lathe(k, (x, .15, -D + .30), 'y', [(.17, 0), (.20, .55), (.215, .56), (.215, .60), (.12, .68), (0, .69)], 16)
    box('wood', -4.75, -3.95, 1.55, 2.25, -D, -D + .03, 'fudlr', b=.006); box('paper', -4.68, -4.02, 1.62, 2.18, -D + .03, -D + .033, 'f'); [box('wline', -4.62 + i * .21, -4.47 + i * .21, 1.68 + (i % 2) * .05, 1.90 + (i % 2) * .05, -D + .034, -D + .036, 'f') for i in range(3)]
def tower():
    """the stair tower: an opening at its foot with the first flight going up, blocks of openings for air; its front 20 cm before the line's"""
    a, b, z, H = 5.0, 8.0, .20, 7.8; d = (5.72, 7.02, 0, 2.35); V = [(5.55, 7.45, 2.95, 3.75), (5.55, 7.45, 6.35, 7.15)]
    wall('wall', a, b, 0, H, z, [d, *V], dado=1.15); q('wall', (a, 0, -9.0), (a, 0, z), (a, H, z), (a, H, -9.0)); q('wall', (b, 0, z), (b, 0, -9.0), (b, H, -9.0), (b, H, z)); box('white', a - .18, b + .18, H, H + .24, -9.1, z + .22, 'fbudlr', b=.012); reveal(*d, z, .22, 'wall', 'lrt')
    for c in V:
        reveal(*c, z, .20, 'white'); q('hole', (c[0], c[2], z - .6), (c[1], c[2], z - .6), (c[1], c[3], z - .6), (c[0], c[3], z - .6)); n = 7; w = (c[1] - c[0]) / n; h = (c[3] - c[2]) / 3
        [box('white', c[0] + i * w - .022, c[0] + i * w + .022, c[2], c[3], z - .16, z - .01, 'flr') for i in range(1, n)]; [box('white', c[0], c[1], c[2] + j * h - .022, c[2] + j * h + .022, z - .16, z - .01, 'fud') for j in (1, 2)]
    room(a + .1, b - .1, 0, 2.9, z - .22, 2.5, m='shade'); about(d[0], d[1], 0, d[3], a + .1, b - .1, 2.9, z - .22, 'shade'); [box('conc', 5.72, 7.02, k * .165, (k + 1) * .165, z - .75 - (k + 1) * .27, z - .75 - k * .27, 'fu') for k in range(7)]; S.tube('bars', [(7.06, .9, z - .75), (7.06, 2.05, z - 2.64)], .022, 8); [S.cyl('bars', (7.06, k * .165 + .1, z - .88 - k * .27), (7.06, k * .165 + .98, z - .88 - k * .27), .010, 6, caps=False) for k in range(7)]
    [S.cyl('dsteel', (x, .0, z + .06), (x, 7.8, z + .06), .035, 8, caps=False) for x in (7.72,)]; box('lamp', 6.2, 6.54, 2.48, 2.62, z, z + .12, 'fudlr', b=.02)
AR, ST, DO = 3.6, -1.6, -8.2      # (the armoury's hatch, the stores' hatch and the office's door, seen from in front)
def rifle(x, y, z, lean=.10):
    """a rifle standing in its rack, muzzle up"""
    n = len(S.C); box('gun', -.022, .022, .02, .30, -.05, .055, 'fblru', b=.006); box('gun', -.019, .019, .30, .56, -.03, .04, 'fblru', b=.005); S.cyl('gun', (0, .56, .0), (0, .78, .0), .011, 7); box('gun', -.012, .012, .34, .50, .04, .11, 'fudlr', b=.004); box('gun', -.016, .016, .42, .58, -.085, -.03, 'bfudlr', b=.004); S.moved(n, turn=(-math.degrees(lean), 0, 0), at=(x, y, z))
def stores():
    """the stores block, one floor under a long verandah: the wall looks toward +z at z 0 (its right is the chapter's left)"""
    x0, x1, H = -12.0, 7.0, 4.20; A_ = (AR - 1.45, AR + 1.45, 1.06, 2.66); B_ = (ST - 1.45, ST + 1.45, 1.06, 2.66); O_ = (DO - .525, DO + .525, 0, 2.15); W_ = (-6.95, -5.65, 1.10, 2.15); V = [(c - .75, c + .75, 3.52, 3.92) for c in (5.95, .98, -4.3, -10.9)]
    wall('wall', x0, x1, 0, H + .05, 0, [A_, B_, O_, W_, *V], dado=1.05)
    for h in (A_, B_): reveal(*h, 0, .22, 'white'); box('conc', h[0] - .04, h[1] + .04, 1.03, 1.065, -.24, .03, 'fudlr', b=.004)
    for v in V: reveal(*v, 0, .12, 'white'); [q('white', (v[0], v[2] + k * .1, -.02), (v[1], v[2] + k * .1, -.02), (v[1], v[2] + k * .1 + .085, -.09), (v[0], v[2] + k * .1 + .085, -.09)) for k in range(4)]; q('hole', (v[0], v[2], -.12), (v[1], v[2], -.12), (v[1], v[3], -.12), (v[0], v[3], -.12))
    reveal(*W_, 0, .22, 'white'); louv(W_[0] + .02, W_[1] - .02, W_[2] + .02, W_[3] - .02, -.05); box('white', W_[0] - .07, W_[1] + .07, W_[2] - .05, W_[2], 0, .07, 'fudlr')
    # the armoury: bars over its hatch, a lit room, the rifles in their racks
    a, b, c, d = A_; [S.cyl('bars', (x, c, -.09), (x, d, -.09), .011, 7, caps=False) for x in np.linspace(a + .10, b - .10, 20)]; [box('bars', a, b, y - .012, y + .012, -.105, -.075, 'fudb') for y in (c + .05, 1.86, d - .05)]; box('dsteel', AR - .42, AR + .42, c, c + .34, -.10, -.07, 'fblru'); room(a - .35, b + .35, 0, 3.2, -.22, 3.1); about(a, b, c, d, a - .35, b + .35, 3.2, -.22); batten(AR, 3.2, -1.3, on=True, l=1.5)
    for z, y in ((-2.55, .28), (-2.95, 1.30)):
        box('cgreen', a - .2, b + .2, y - .12, y - .02, z - .18, z + .22, 'fud', b=.005); box('cgreen', a - .2, b + .2, y + .46, y + .53, z - .06, z + .02, 'fud', b=.005); [rifle(x, y, z + .04) for x in np.arange(a + .02, b, .165)]
    [S.cyl('cgreen', (x, 0, -2.35), (x, 1.05, -2.35), .018, 6, caps=False) for x in (a - .2, AR, b + .2)]
    # the stores: its shutter half up, shelves of kit behind
    a, b, c, d = B_; q('shut', (a + .02, 2.14, -.07), (b - .02, 2.14, -.07), (b - .02, d, -.07), (a + .02, d, -.07)); box('steel', a + .02, b - .02, 2.06, 2.14, -.085, -.055, 'fbud', b=.004); [box('steel', x, x + .05, c, d, -.10, -.04, 'flr') for x in (a, b - .05)]; box('shut', a - .1, b + .1, d, d + .34, .0, .26, 'fudlr', b=.02); room(a - .35, b + .35, 0, 3.2, -.22, 3.3); about(a, b, c, d, a - .35, b + .35, 3.2, -.22); batten(ST, 3.2, -1.3, on=True, l=1.5)
    R = np.random.default_rng(5); z = -2.95
    for y in (.45, .98, 1.52, 2.06): box('steel', a - .2, b + .2, y - .03, y, z - .26, z + .26, 'fud')
    [box('steel', x - .02, x + .02, 0, 2.5, z + e - .02, z + e + .02, 'fblr') for x in (a - .2, ST - .55, ST + .55, b + .2) for e in (-.25, .25)]
    for y in (.45, .98, 1.52, 2.06):
        x = a - .12
        while x < b:
            k = R.integers(0, 4); w = float(R.uniform(.26, .40))
            if k == 0: box('card', x, x + w, y, y + .30, z - .2, z + .2, 'fulr', b=.006)
            elif k == 1: [box(('olive', 'canvas')[i % 2], x, x + w * .9, y + i * .06, y + i * .06 + .056, z - .17, z + .19, 'fulr', b=.014) for i in range(int(R.integers(2, 6)))]
            elif k == 2: S.lathe('olive', (x + .15, y, z + .05), 'y', [(.15, 0), (.145, .06), (.12, .13), (.06, .175), (0, .185)], 14)
            else: S.lathe('canvas', (x + .14, y + .14, z - .22), 'z', [(0, 0), (.12, .0), (.14, .04), (.14, .38), (.12, .42), (0, .42)], 12)
            x += w + .06
    # the office: its door, and the long counters before the three
    box('wood', O_[0] + .03, O_[1] - .03, .02, 2.12, -.09, -.045, 'flru'); [box('wood', O_[0] + u, O_[0] + v, c, d, -.045, -.030, 'fudlr', b=.01) for u, v in ((.14, .49), (.56, .91)) for c, d in ((.22, .95), (1.12, 1.95))]; box('dsteel', O_[0], O_[0] + .04, 0, 2.15, -.12, .02, 'flr'); box('dsteel', O_[1] - .04, O_[1], 0, 2.15, -.12, .02, 'flr'); box('dsteel', O_[0], O_[1], 2.11, 2.15, -.12, .02, 'fd'); S.cyl('steel', (O_[0] + .11, 1.02, -.045), (O_[0] + .11, 1.02, .02), .012, 8); S.lathe('steel', (O_[0] + .11, 1.02, .02), 'z', [(.014, 0), (.028, .012), (.028, .034), (0, .046)], 12)
    for c, z0 in ((AR, 0), (ST, 0), (-8.4, .29)):
        w = 1.30; box('steel' if c != -8.4 else 'ply', c - w, c + w, .985, 1.03, z0 - (.0 if z0 == 0 else 0), .91, 'fudlrb', b=.008); box('cgreen', c - w + .03, c + w - .03, .10, .985, .36, .80, 'flrb'); box('black', c - w + .06, c + w - .06, 0, .10, .40, .74, 'flr'); n = 8; e = (2 * w - .06) / n; [box('dsteel', c - w + .03 + i * e - .004, c - w + .03 + i * e + .004, .12, .97, .80, .803, 'f') for i in range(1, n)]
    for x in (-8.15, -9.35): [S.cyl('dsteel', (x, 0, z), (x, .42, z), .018, 7, caps=False) for z in (1.64, 1.90)]; S.tube('dsteel', [(x, .42, 1.62), (x, .42, 1.92)], .016, 7)
    [box('wood', -9.55, -8.05, .42, .455, 1.60 + i * .115, 1.70 + i * .115, 'fbudlr', b=.006) for i in range(3)]
    # the verandah: its slab and green edge, its posts, lamps and fans; the drain along it; the roof behind
    ze = 2.0; box('soff', x0 - .8, x1 + .8, 4.20, 4.22, -.8, ze, 'd'); box('band', x0 - .8, x1 + .8, 4.17, 4.44, ze - .02, ze + .10, 'fbud', b=.01); [box('band', *sorted((x, x + s * .1)), 4.17, 4.44, -.8, ze + .10, 'fbudlr') for x, s in ((x0 - .8, -1), (x1 + .8, 1))]; q('conc', (x0 - .8, 4.42, ze), (x1 + .8, 4.42, ze), (x1 + .8, 4.52, .2), (x0 - .8, 4.52, .2))
    for x in (6.4, 1.0, -5.0, -11.4): box('white', x - .12, x + .12, 0, 4.20, 1.68, 1.92, 'fblr', b=.016); box('white', x - .16, x + .16, 4.06, 4.20, .0, 1.96, 'fdlr'); box('black', x - .125, x + .125, 0, .42, 1.675, 1.925, 'fblr', b=.016); [box('yel', x - .127, x + .127, y, y + .08, 1.673, 1.927, 'fblr', b=.016) for y in (.06, .22)]
    [batten(x, 4.20, 1.0) for x in (3.7, -1.9, -8.2)]; S.tube('pvc', [(x0 - .5, 4.17, .05), (x1 + .5, 4.17, .05)], .014, 6); [S.tube('pvc', [(x, 4.17, .05), (x, 4.17, 1.0)], .010, 5) for x in (3.7, -1.9, -8.2)]
    for x in (1.0 + 2.0, -5.0 + 1.4): pass
    for x in (5.1, -3.3, -10.2):
        S.cyl('lamp', (x, 4.20, .95), (x, 3.72, .95), .014, 8, caps=False); S.lathe('lamp', (x, 3.60, .95), 'y', [(0, 0), (.07, .01), (.09, .05), (.085, .11), (.04, .14), (0, .15)], 14)
        for k in range(3): n = len(S.C); box('lamp', .08, .62, -.004, .004, -.062, .062, 'fbudlr'); S.moved(n, turn=(9, 0, 0)); S.moved(n, turn=(0, 20 + 120 * k, 0), at=(x, 3.66, .95))
    pipe(x1 - .28, .1, 4.1, .07); pipe(-11.75, .1, 4.1, .07); box('dsteel', -11.45, -10.95, 1.78, 2.28, 0, .16, 'fudlr', b=.008); S.tube('pvc', [(-11.2, 2.28, .05), (-11.2, 4.17, .05)], .016, 6); box('red', 5.72, 6.16, .95, 1.45, 0, .16, 'fudlr', b=.01); box('dsteel', .55, .95, 1.55, 2.05, 0, .12, 'fudlr', b=.008); S.tube('pvc', [(.75, 2.05, .05), (.75, 4.17, .05)], .016, 6)
    # the notice board's frame; what lies on the counters: torches in their tray, a clipboard
    [box('wood', *e, 0, .078, 'fudlr', b=.004) for e in ((-10.37, -10.32, 1.15, 2.05), (-9.18, -9.13, 1.15, 2.05), (-10.37, -9.13, 2.01, 2.05), (-10.37, -9.13, 1.15, 1.19))]; q('card', (-10.33, 1.18, .072), (-9.17, 1.18, .072), (-9.17, 2.02, .072), (-10.33, 2.02, .072))
    box('dsteel', ST + .42, ST + 1.12, 1.03, 1.045, .40, .72, 'fbudlr', b=.003); [(S.cyl('black', (ST + .50 + i * .11, 1.066, .66), (ST + .50 + i * .11, 1.066, .52), .018, 9), S.cyl('black', (ST + .50 + i * .11, 1.066, .52), (ST + .50 + i * .11, 1.066, .45), .020, 9, r2=.029)) for i in range(6)]
    n = len(S.C); box('ply', -.17, .17, 0, .008, -.23, .23, 'fbudlr', b=.002); box('paper', -.15, .15, .008, .011, -.20, .17, 'ufblr'); box('steel', -.05, .05, .008, .022, -.225, -.185, 'fbudlr', b=.003); S.moved(n, turn=(0, 14, 0), at=(ST - .80, 1.03, .62))
    q('groof', (x0 - .5, 4.52, .2), (x1 + .5, 4.52, .2), (x1 + .5, 5.55, -3.4), (x0 - .5, 5.55, -3.4)); q('groof', (x1 + .5, 4.52, -7.0), (x0 - .5, 4.52, -7.0), (x0 - .5, 5.55, -3.4), (x1 + .5, 5.55, -3.4))
    # its two ends
    for x, s in ((x0, -1), (x1, 1)):
        T = [(0, 0), (-6.4, 0), (-6.4, 4.5), (-3.4, 5.45), (0, 4.5)]; S.poly('wall', [(-s * u, v) for u, v in T], (x, 0, 0), (0, 0, -s), (0, 1, 0)); n = len(S.C); louv(-.65, .65, 1.5, 2.45, .02, 2, 6, near=False); box('white', -.74, .74, 1.42, 1.50, 0, .08, 'fudlr'); [box('white', *e, 0, .05, 'fudlr') for e in ((-.74, -.66, 1.5, 2.45), (.66, .74, 1.5, 2.45), (-.74, .74, 2.45, 2.53))]; S.moved(n, turn=(0, 90 * s, 0), at=(x, 0, -3.2)); q('dado', *[(x + s * .004, y, z) for y, z in (((0, -6.4), (0, 0), (1.05, 0), (1.05, -6.4)) if s < 0 else ((0, 0), (0, -6.4), (1.05, -6.4), (1.05, 0)))])
    condenser(x1 + .0, 2.9, -9.0) if 0 else None
def hall():
    """the multi-purpose hall: cream walls between posts, three tall doorways, a red metal roof; inside, its floor, its stage and curtains (front at z 0, looking toward +z)"""
    X, H = 11.0, 6.9; OP = [(c - 1.6, c + 1.6, 0, 3.6) for c in (-6.5, 0, 6.5)]; HW = [(c - 1.6, c + 1.6, 4.72, 5.68) for c in (-6.5, 6.5)]; wall('wall', -X, X, 0, H, 0, [*OP, *HW], dado=.55)
    for o in OP: reveal(*o, 0, .30, 'white', 'lrt'); box('white', o[0] - .12, o[1] + .12, 3.6, 3.78, 0, .10, 'fudlr', b=.01); [box('white', *sorted((x, x + s * .12)), 0, 3.6, 0, .06, 'fudlr', b=.008) for x, s in ((o[0], -1), (o[1], 1))]
    for o in OP:      # folding doors of green steel, drawn back to both sides
        for x, s in ((o[0] + .03, 1), (o[1] - .03, -1)):
            for k in range(3):
                n = len(S.C); box('cgreen', 0, .78, .04, 3.52, -.02, .02, 'fbudlr', b=.004); [box('dsteel', .06, .72, y, y + .03, -.026, .026, 'fb') for y in (.7, 1.6, 2.5)]; S.moved(n, turn=(0, (72 if k % 2 else -72) * 1 if s > 0 else (108 if k % 2 else -108), 0), at=(x + s * (.04 + k * .13), 0, -.14 - (.0 if k % 2 else .0)))
    for w in HW: reveal(*w, 0, .22, 'white'); louv(w[0] + .02, w[1] - .02, w[2] + .02, w[3] - .02, -.05, 4, 7, near=False); box('white', w[0] - .1, w[1] + .1, w[3], w[3] + .07, 0, .45, 'fudlr'); box('white', w[0] - .1, w[1] + .1, w[2] - .06, w[2], 0, .10, 'fudlr')
    for c in (-10.82, -8.7, -4.3, 4.3, 8.7, 10.82): box('white', c - .18, c + .18, 0, H, 0, .20, 'flr', b=.015); box('conc', c - .21, c + .21, 0, .5, 0, .23, 'flru', b=.012)
    box('band', -3.55, 3.55, 4.72, 5.68, 0, .028, 'fudlr', b=.004); [box('lamp', c - .17, c + .17, 3.92, 4.08, 0, .26, 'fudlr', b=.02) for c in (-4.3 + .9, 4.3 - .9)]
    # the roof, its gutter and pipes, the ends of the hall
    e = .95; zr, yr = -6.0, 10.2; ye = 6.95; k = (yr - ye) / (e - zr); q('roof', (-X - .7, ye, e), (X + .7, ye, e), (X + .7, yr, zr), (-X - .7, yr, zr)); q('roof', (X + .7, ye, 2 * zr - e), (-X - .7, ye, 2 * zr - e), (-X - .7, yr, zr), (X + .7, yr, zr)); [box('roof', -X - .7 + i * .62, -X - .7 + i * .62 + .05, 0, .001, 0, .001, 'u') for i in ()]
    q('soff', (-X - .7, ye - .07, -.02), (X + .7, ye - .07, -.02), (X + .7, ye - .07, e), (-X - .7, ye - .07, e)); box('pvc', -X - .75, X + .75, ye - .12, ye + .06, e - .02, e + .14, 'fudlr', b=.02); S.cyl('roof', (-X - .7, yr + .02, zr), (X + .7, yr + .02, zr), .13, 8); [S.tube('pvc', [(c, ye - .08, e + .05), (c, ye - .45, .30), (c, .2, .30)], .055, 9) for c in (-4.62, 4.62, -9.0, 9.0)]
    for x, s in ((-X, -1), (X, 1)):
        T = [(0, 0), (-12.0, 0), (-12.0, H), (zr, yr - .15), (0, H)]; S.poly('wall', [(-s * u, v) for u, v in T], (x, 0, 0), (0, 0, -s), (0, 1, 0)); [q('roof', *[(x + s * .7, y, z) for y, z in L][::w_]) for L in (((ye - .2, e), (ye, e), (yr, zr), (yr - .2, zr)), ((yr - .2, zr), (yr, zr), (ye, 2 * zr - e), (ye - .2, 2 * zr - e))) for w_ in (1, -1)]; [q('soff', *[(a_, y, z) for a_, y, z in ((x, ya, za), (x + s * .7, ya, za), (x + s * .7, yb, zb), (x, yb, zb))][::w_]) for (ya, za), (yb, zb) in (((ye - .05, e), (yr - .05, zr)), ((yr - .05, zr), (ye - .05, 2 * zr - e))) for w_ in ((1,) if (s > 0) == (za < zb) else (-1,))]
        for z in (-3.0, -6.0, -9.0): n = len(S.C); louv(-1.0, 1.0, 4.7, 5.7, .02, 3, 7, near=False); S.moved(n, turn=(0, 90 * s, 0), at=(x, 0, z))
    # inside
    Y, Z = .03, -11.6; q('parq', (-X + .2, Y, -.30), (X - .2, Y, -.30), (X - .2, Y, Z), (-X + .2, Y, Z)); q('inner', (-X + .2, 0, 0), (-X + .2, 0, Z), (-X + .2, H, Z), (-X + .2, H, 0)); q('inner', (X - .2, 0, Z), (X - .2, 0, 0), (X - .2, H, 0), (X - .2, H, Z)); wall('inner', -X + .2, X - .2, 0, H, Z, [(-4.6, 4.6, 1.0, 5.2)]); q('soff', (-X + .2, H, Z), (X - .2, H, Z), (X - .2, H, 0), (-X + .2, H, 0)); q('inner', (X - .2, 3.62, -.30), (-X + .2, 3.62, -.30), (-X + .2, H, -.30), (X - .2, H, -.30))
    wall('ply', -4.9, 4.9, 0, 1.0, Z + .9); q('ply', (-4.9, 1.0, Z + .9), (4.9, 1.0, Z + .9), (4.9, 1.0, Z - 1.6), (-4.9, 1.0, Z - 1.6)); q('hole', (-4.6, 1.0, Z - 1.6), (4.6, 1.0, Z - 1.6), (4.6, 5.2, Z - 1.6), (-4.6, 5.2, Z - 1.6))
    for x0_, x1_ in ((-4.6, -1.5), (1.5, 4.6)):      # the curtains, in folds
        n = 46; xs = np.linspace(x0_, x1_, n); zs = Z - .25 + .07 * np.sin(np.arange(n) * 1.25); [q('curt', (xs[i], 1.02, zs[i]), (xs[i + 1], 1.02, zs[i + 1]), (xs[i + 1], 5.0, zs[i + 1]), (xs[i], 5.0, zs[i])) for i in range(n - 1)]
    n = 90; xs = np.linspace(-4.6, 4.6, n); zs = Z - .05 + .05 * np.sin(np.arange(n) * 1.35); [q('curt', (xs[i], 4.55, zs[i]), (xs[i + 1], 4.55, zs[i + 1]), (xs[i + 1], 5.2, zs[i + 1]), (xs[i], 5.2, zs[i])) for i in range(n - 1)]
    for s in (-1, 1): [q('day', *[(s * (X - .21), y, z) for y, z in (((4.6, c - 1.1), (4.6, c + 1.1), (5.9, c + 1.1), (5.9, c - 1.1)) if s > 0 else ((4.6, c + 1.1), (4.6, c - 1.1), (5.9, c - 1.1), (5.9, c + 1.1)))]) for c in (-3.0, -6.0, -9.0)]
    [box('wline', *sorted((a, b)), Y + .002, Y + .004, *sorted((c, d)), 'u') for a, b, c, d in ((-6.7, 6.7, -2.0, -2.05), (-6.7, 6.7, -8.1, -8.15), (-6.7, -6.65, -2.0, -8.1), (6.65, 6.7, -2.0, -8.1), (-.025, .025, -2.0, -8.1))]
    for x in (-8.6, -7.6, 7.7, 8.7):
        for k in range(7): box('dsteel' if k % 2 else 'red', x - .22, x + .22, .42 + k * .075, .44 + k * .075, -10.6, -10.15, 'fulr')
        [S.cyl('steel', (x + a, .03, z), (x + a, .9, z), .012, 6, caps=False) for a in (-.2, .2) for z in (-10.58, -10.18)]
def far(w, h, n, sd, tank=None):
    """a block behind: floors of open corridor under white slabs, green edges, blank ends (w wide about x 0, its front at z 0 looking toward +z)"""
    sh = h / n; X = w / 2; m = max(2, round(w / 3.4)); e = w / m; D = 1.3; R = np.random.default_rng(sd)
    for s in range(n):
        y = s * sh; t = y + sh - .30; hs = []; box('band', -X, X, t, t + .30, -.2, .04, 'fud'); wall('shade', -X + .005, X - .005, y, t, -D); q('soff', (-X, t, -D), (X, t, -D), (X, t, 0), (-X, t, 0)); q('floor', (-X, y + .01, 0), (X, y + .01, 0), (X, y + .01, -D), (-X, y + .01, -D)); q('shade', (-X + .01, y, 0), (-X + .01, y, -D), (-X + .01, t, -D), (-X + .01, t, 0)); q('shade', (X - .01, y, -D), (X - .01, y, 0), (X - .01, t, 0), (X - .01, t, -D))
        if s: box('wall', -X, X, y, y + .98, -.16, 0, 'fb'); box('white', -X, X, y + .98, y + 1.06, -.20, .03, 'fudb')
        for i in range(m):
            x = -X + (i + .5) * e; a = x - e * .36; q('door', (a, y, -D + .02), (a + .88, y, -D + .02), (a + .88, y + 2.05, -D + .02), (a, y + 2.05, -D + .02)); u, v = x + .02, x + e * .40; box('white', u - .06, v + .06, y + 1.02, y + 2.12, -D, -D + .04, 'fudlr'); q('glass' if R.random() < .7 else 'hole', (u, y + 1.08, -D + .045), (v, y + 1.08, -D + .045), (v, y + 2.06, -D + .045), (u, y + 2.06, -D + .045)); [box('frame', u, v, y + c - .012, y + c + .012, -D + .045, -D + .06, 'fud') for c in (1.28, 1.48, 1.68, 1.88)]; box('frame', (u + v) / 2 - .018, (u + v) / 2 + .018, y + 1.08, y + 2.06, -D + .045, -D + .062, 'flr')
            if s and R.random() < .22:      # washing over the parapet
                for k in range(int(R.integers(1, 4))): c = x - 1.1 + k * .62; q(('olive', 'paper', 'canvas', 'olive')[int(R.integers(0, 4))], (c, y + .45, .035), (c + .48, y + .45, .035), (c + .48, y + 1.065, .035), (c, y + 1.065, .035))
    for i in range(m + 1): x = min(max(-X + i * e, -X + .13), X - .13); box('white', x - .13, x + .13, 0, h - .3, -.26, .02, 'flrb')
    box('white', -X - .4, X + .4, h, h + .26, -9.0, .55, 'fudlr'); box('band', -X - .4, X + .4, h + .26, h + .40, -9.0, .55, 'fulr')
    for x, s in ((-X, -1), (X, 1)):
        q('white', *[(x, y, z) for y, z in (((0, -9.0), (0, 0), (h, 0), (h, -9.0)) if s < 0 else ((0, 0), (0, -9.0), (h, -9.0), (h, 0)))])
        for k in range(1, n): box('band', *sorted((x, x + s * .03)), k * sh - .30, k * sh, -9.0, 0, 'udlr')
    box('conc', -X - .6, X + .6, -.02, .03, 0, 1.25, 'fulr'); box('hole', -X - .6, X + .6, .030, .032, .80, 1.05, 'u'); [box('dsteel', x, x + .03, .032, .036, .80, 1.05, 'u') for x in np.arange(-X - .5, X + .6, .5)]
    if tank: x = tank; box('white', x - 1.6, x + 1.6, h + .9, h + 2.6, -5.6, -3.2, 'fbudlr', b=.03); box('band', x - 1.7, x + 1.7, h + 2.6, h + 2.74, -5.7, -3.1, 'fbudlr'); [box('white', x + a - .12, x + a + .12, h + .2, h + .9, z - .12, z + .12, 'fblr') for a in (-1.4, 1.4) for z in (-5.4, -3.4)]
def gate():
    """the guardhouse, the boom and the road out (in the chapter's own places)"""
    x0, x1, z0, z1 = -23.8, -20.6, -6.7, -3.7; W_ = (-.95, .95, 1.05, 2.15)
    n = len(S.C); wall('wall', -1.5, 1.5, 0, 2.9, 0, [W_], dado=.95); reveal(*W_, 0, .12, 'white'); [box('frame', x - .02, x + .02, 1.05, 2.15, -.09, -.05, 'flr') for x in (-.93, 0, .93)]; [box('frame', -.95, .95, y - .02, y + .02, -.09, -.05, 'fud') for y in (1.07, 2.13)]; q('glass', (-.95, 1.05, -.075), (.95, 1.05, -.075), (.95, 2.15, -.075), (-.95, 2.15, -.075)); box('conc', -1.05, 1.05, 1.0, 1.05, -.05, .16, 'fudlr', b=.006); batten(0, 2.9, .28, 'z') if 0 else None; S.moved(n, turn=(0, 90, 0), at=(x1, 0, (z0 + z1) / 2))
    n = len(S.C); wall('wall', -1.6, 1.6, 0, 2.9, 0, [(-.2, .75, 0, 2.1)], dado=.95); slatdoor(.275, 0, -.0, .85, 2.05); S.moved(n, at=((x0 + x1) / 2, 0, z1)); q('wall', (x1, 0, z0), (x0, 0, z0), (x0, 2.9, z0), (x1, 2.9, z0)); q('wall', (x0, 0, z0), (x0, 0, z1), (x0, 2.9, z1), (x0, 2.9, z0)); box('band', x0 - .35, x1 + .55, 2.9, 3.12, z0 - .35, z1 + .45, 'fbudlr', b=.012); q('soff', (x0 - .3, 2.895, z0 - .3), (x1 + .5, 2.895, z0 - .3), (x1 + .5, 2.895, z1 + .4), (x0 - .3, 2.895, z1 + .4)); condenser(x0 + .9, 1.0, z1 + .0, .7, .5, .26) if 0 else None
    b = -20.4; box('white', b - .2, b + .2, 0, 1.12, -3.3, -2.9, 'fbudlr', b=.02); box('red', b - .205, b + .205, .5, .72, -3.305, -2.895, 'fblr'); S.cyl('wline', (b, 1.0, -3.6), (b, 1.0, 3.05), .055, 10, r2=.035); [S.cyl('red', (b, 1.0, -2.6 + k * 1.0), (b, 1.0, -2.1 + k * 1.0), .057 - k * .003, 10, caps=False) for k in range(6)]; box('dsteel', b - .16, b + .16, .82, 1.16, -4.0, -3.55, 'fbudlr', b=.02); [S.cyl('dsteel', (b, 0, 3.05), (b, .94, 3.05), .03, 8)]; S.lathe('red', (b + .07, 1.0, .1), 'x', [(.30, 0), (.30, .012), (0, .012)], 8); S.text('paper', 'STOP', LB, .2, (b + .084, .93, .1), eu=(0, 0, -1), depth=.003, width=.42)
    S.lm = .35
    for z, s in ((-3.35, -1), (3.55, 1)): [box(('black', 'wline')[k % 2], -34 + k * .9, -33.1 + k * .9, 0, .14, *sorted((z, z + s * .16)), 'fbulr') for k in range(20)]
    for k in range(7): box(('yel', 'black')[k % 2], -18.2, -17.75, .004, .045, -3.0 + k * .9, -2.1 + k * .9, 'ulr')
    n = len(S.C); [S.cyl('dsteel', (a, 0, 0), (a, 2.2, 0), .03, 8) for a in (-.85, .85)]; box('wline', -.95, .95, 1.25, 2.15, -.02, .02, 'fbudlr', b=.01); [S.text('red' if i == 0 else 'black', t, LB, .2, (0, y, .021), depth=.002, width=w) for i, (t, y, w) in enumerate((('STOP', 1.86, .62), ('ALL VISITORS TO REPORT', 1.62, 1.66), ('AT GUARDROOM', 1.38, 1.05)))]; S.moved(n, turn=(0, -72, 0), at=(-18.9, 0, 4.6)); S.lm = 1.0
def ground():
    S.lm = .55; a = (-16.0, 16.0, -8.0, 8.1); g = lambda m, x0, x1, z0, z1, y=0: q(m, (x0, y, z1), (x1, y, z1), (x1, y, z0), (x0, y, z0)); D1, D2 = (-7.62, -7.30), (5.14, 5.42)
    for z0, z1 in ((a[2], D1[0]), (D1[1], D2[0]), (D2[1], a[3])): g('asphalt', a[0], a[1], z0, z1)
    S.lm = 1.0
    for z0, z1, x0, x1 in ((*D1, a[0], a[1]), (*D2, -7.8, 12.8)):      # the drains, under their gratings
        box('conc', x0, x1, -.01, .004, z0 - .07, z0, 'u'); box('conc', x0, x1, -.01, .004, z1, z1 + .07, 'u'); g('hole', x0, x1, z0, z1, -.03)
        for x in np.arange(x0, x1 - .5, 1.0): box('dsteel', x + .01, x + .04, -.005, .005, z0, z1, 'u'); box('dsteel', x + .96, x + .99, -.005, .005, z0, z1, 'u'); [box('dsteel', x + .04, x + .96, -.005, .004, z0 + e * (z1 - z0) - .007, z0 + e * (z1 - z0) + .007, 'u') for e in np.linspace(.04, .96, 9)]
    g('asphalt', a[0], -7.8, *D2); g('asphalt', 12.8, a[1], *D2); S.lm = .5
    for x0, x1, z0, z1 in ((-5.4, -3.9, -5.6, -4.5), (2.4, 7.9, -.75, -.15), (9.2, 11.6, -5.9, -4.9), (-1.2, .6, 2.5, 3.1)): g('patch', x0, x1, z0, z1, .0025)
    g('floor', -7.0, 12.0, 5.60, 7.5, .004); S.lm = .9      # the verandah's floor
    for z in (-6.9, 4.95): box('wline', a[0], a[1], .002, .006, z - .06, z + .06, 'u')
    for x in (-12.35, -8.95):      # the lorries' bays
        zc = -5.45 + 1.13; L, W = 7.9, 3.25; z0 = max(zc - L / 2, D1[1] + .02); [box('yel', x + s * W / 2 - .05, x + s * W / 2 + .05, .003, .008, z0, zc + L / 2, 'u') for s in (-1, 1)]; box('yel', x - W / 2, x + W / 2, .003, .008, zc + L / 2 - .05, zc + L / 2 + .05, 'u'); [box('conc', x + s * .75 - .55, x + s * .75 + .55, 0, .12, -7.18, -7.0, 'fbudlr', b=.02) for s in (-1, 1)]; [S.cyl('patch', (x + u, .0045, z), (x + u, .005, z), r, 14) for u, z, r in ((.2, -3.3, .34), (-.3, -2.6, .22), (.35, -.9, .17))]
    for x, z in ((-2.0, -3.4), (8.6, .9)): S.cyl('dsteel', (x, .0, z), (x, .007, z), .33, 24); S.lathe('conc', (x, 0, z), 'y', [(.42, 0), (.42, .008), (.335, .008)], 24)
    # the gate's road, the grass, the ground before the hall, the covered way
    S.lm = .35; g('road', -38, -16, -3.2, 3.4); S.lm = .10
    for x0, x1, z0, z1 in ((-100, -38, -100, 100), (-38, -16, -100, -3.2), (-38, -16, 3.4, 100), (-16, 21, 8.1, 100), (-16, 21, -100, -8.0), (21, 100, -100, 100)): g('grass', x0, x1, z0, z1, -.006)
    S.lm = .7; g('grass', 16.3, 19.3, -6.6, -1.7, -.006); g('asphalt', 16.0, 19.3, -11.5, -6.6, .0); [box('wline', *sorted((a_, b_)), .002, .006, *sorted((c_, d_)), 'u') for a_, b_, c_, d_ in ((16.4, 19.2, -6.75, -6.65), (16.4, 19.2, -11.4, -11.3), (19.1, 19.2, -11.4, -6.65))]; g('grass', 16.3, 19.3, 1.7, 2.3, -.006); g('grass', 16.3, 19.3, 5.3, 11.5, -.006); g('pave', 19.3, 21.0, -11.5, 11.5, .0); g('pave', 16.0, 19.3, -1.7, 1.7, .0); g('pave', 16.0, 19.3, 2.3, 5.3, .0); g('grass', 16.0, 21.0, 11.5, 30, -.006); g('grass', 16.0, 21.0, -30, -11.5, -.006); S.lm = 1.0
    for z0, z1 in ((-6.6, -1.7), (1.7, 2.3), (5.3, 11.5)): box('conc', 16.0, 16.3, -.01, .12, z0, z1, 'fbudlr', b=.02); box('conc', 19.2, 19.3, -.01, .05, z0, z1, 'fbudlr')
    for x in (17.0, 20.72): [box('white', x - .09, x + .09, 0, 2.78, z - .09, z + .09, 'fblr', b=.012) for z in (2.6, 5.0)]; [box('black', x - .094, x + .094, 0, .35, z - .094, z + .094, 'fblr', b=.012) for z in (2.6, 5.0)]
    box('soff', 16.75, 20.98, 2.78, 2.80, 2.35, 5.25, 'd'); box('band', 16.70, 20.98, 2.75, 2.98, 2.30, 5.30, 'fbudlr', b=.01); [batten(x, 2.78, 3.8, 'z') for x in (18.0, 20.0)]
    # the flagpole's foot, the lamp posts, the notice's posts
    S.lathe('conc', (12.4, 0, -1.0), 'y', [(.78, 0), (.78, .16), (.56, .18), (.56, .34), (.0, .35)], 28); S.cyl('wline', (12.4, .34, -1.0), (12.4, 8.0, -1.0), .062, 12, r2=.040); S.lathe('yel', (12.4, 7.98, -1.0), 'y', [(0, 0), (.06, .02), (.085, .08), (.06, .14), (0, .165)], 12); box('steel', 12.34, 12.46, 1.1, 1.3, -.93, -.90, 'fudlr')
    for x in (-4.8, 4.45): S.lathe('frame', (x, 0, -7.35), 'y', [(.13, 0), (.13, .3), (.085, .34), (.05, 6.1)], 10); S.tube('frame', [(x, 6.05, -7.35), (x, 6.25, -7.0), (x, 6.30, -6.3)], .028, 8); box('frame', x - .11, x + .11, 6.26, 6.36, -6.45, -5.85, 'fbudlr', b=.03); box('lamp', x - .08, x + .08, 6.25, 6.262, -6.38, -5.95, 'd'); box('dsteel', x - .07, x + .07, .9, 1.3, -7.27, -7.255, 'flrud')
    for dx in (-1.5, 1.5): S.cyl('frame', (11.2 + dx, 0, -7.12), (11.2 + dx, 2.45, -7.12), .035, 10)
    box('frame', 11.2 - 1.76, 11.2 + 1.76, 1.68, 2.42, -7.115, -7.078, 'fbudlr', b=.006)
def build():
    n = len(S.C); line(); tower(); S.moved(n, at=(0, 0, -8.0)); n = len(S.C); stores(); S.moved(n, turn=(0, 180, 0), at=(0, 0, 7.5)); n = len(S.C); S.lm = .8; hall(); S.moved(n, turn=(0, -90, 0), at=(21.0, 0, 0)); S.lm = 1.0; ground(); S.page = 1; S.lm = .5
    for (w, h, k, sd, tank), turn, at in (((32, 13.6, 4, 1, -2.0), 180, (-10, 0, 15.5)), ((36, 16.8, 5, 2, None), 0, (-16, 0, -19)), ((20, 10.4, 3, 3, None), 0, (20, 0, -13))): n = len(S.C); far(w, h, k, sd, tank); S.moved(n, turn=(0, turn, 0), at=at)
    S.lm = 1.0; gate(); S.page = 0
def outside():
    """(the trees past the fence, as shade alone: the chapter draws its own)"""
    S.page = 9; W = lambda a, b, h: (q('grass', a, b, (b[0], h, b[2]), (a[0], h, a[2])), q('grass', b, a, (a[0], h, a[2]), (b[0], h, b[2])))
    W((-60, 0, -46), (60, 0, -46), 9); W((-60, 0, 48), (60, 0, 48), 9); W((46, 0, -46), (46, 0, 48), 9)
S.evened = .2
PAGES = 2; SUN = (-20, 11, -14); COL = (1, .88, .70); POW = 4.4; SKYK = .8; TOP = 1.7; OUT, KEY = 'depot', 'ph_dep'; ENV = [(0, 1.6, 0)]; ENVX = -.7; SIZES = {}
at = lambda x, y, z, dx, dy, dz: ((x, y, z), (x + dx, y + dy, z + dz))
C = dict(s5=at(-10.28, 1.765, 3.116, .976, 0, -.217), s9=at(-6.16, 1.70, -.227, .554, 0, -.832), s13=at(-2.6, 1.6, 1.5, -.05, -.16, .98), s17=at(-1.04, 1.55, 1.95, .22, -.24, .945), s22=at(1.5, 1.66, .83, .85, -.02, .527), s27=at(3.39, 1.66, 1.70, .82, -.02, .572), p0=at(-10, 1.62, .6, 1, 0, 0), p1=at(-10, 1.62, .6, 0, 0, -1), p2=at(-10, 1.62, .6, -1, 0, 0), p3=at(-10, 1.62, .6, 0, 0, 1), m1=at(4, 1.62, -2, -.9, .08, -.5), m2=at(9, 1.62, -3, -.6, .05, .8), m3=at(13, 1.62, 0, 1, .05, .1), m4=at(-1.6, 1.62, 4.2, .0, .0, 1), m5=at(3.6, 1.62, 4.2, -1, .05, .5))
C = {**C, **{k + 'W': v for k, v in C.items()}}
if __name__ == '__main__':
    import runpy; sys.modules.pop('set', None); import importlib.util; sp = importlib.util.spec_from_file_location('stage_set', '/home/user/Encounters/masters/up/e2c1/tekong/set.py'); m_ = importlib.util.module_from_spec(sp); sp.loader.exec_module(m_); m_.run(globals())
