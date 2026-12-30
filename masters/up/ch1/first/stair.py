"""stair.py · THE STAIRWELL LANDING OF THE FIRST FILM, as an old block's third floor is at night (30 Dec 2026, Chad's R363: "it must be a total upgrade, even in buildings, floor, wall, environments, objects, props"). His set of September was boxes: coloured cards for slippers, three white squares on a green card for a notice board. Built again on his own lines (the floor at .02, the back wall at z -3.08,
eight steps of .28 by .17 from x 2.05, the half landing, the flight above, the lift at x -2.3, the board at 1.7, the rack at .6, the tube at .2, 4.0, -1.4), from photographs of old lift lobbies (uchify.com, "Old HDB lift access"; stackedhomes.com; never committed): a tiled wall to the shoulder with its band of colour, painted plaster over it, a lift with a slit of glass in each leaf,
a floor of screed cut in bays, steps with their ribbed edges, a steel rail with a bar every hand's breadth, pipes and conduits run on the wall.
   python stair.py look|bake|out|env <camera ...>"""
import sys, os; sys.path.insert(0, '/home/user/Encounters/masters/up/ch1/block'); import block as B; from block import *; OUT = 'firstst'; KEY = 'ph_1st'; os.environ.setdefault('SIZE', '1024'); CE = json.load(open(G + 'first.json'))
M.update(floor=dict(tex=G + 'cfloor.png', nor=TX + 'smooth_concrete_floor_nor_gl.jpg', tile=(1.9, 1.9), col=(.92, .95, .92), bump=.8, rough=.42, f0=.05), joint=dict(col=L_('3f403b'), rough=.95), plaster=pt((.70, .69, .63), .82, 3.2), ceil=pt((.62, .63, .60), .9, 4), dado=tx('long_white_tiles', (1.15, 1.15), (.66, .72, .66), 1, .26, f0=.05), band=tx('long_white_tiles', (1.15, 1.15), (.10, .26, .19), 1, .24, f0=.05), step=dict(tex=G + 'cfloor.png', nor=TX + 'smooth_concrete_floor_nor_gl.jpg', tile=(1.6, 1.6), col=(.86, .87, .84), bump=.8, rough=.6), nose=tx('dashed_anti_skid_tiles', (.42, .42), (1.0, .86, .52), 1, .7),
  soff=pt((.60, .61, .58), .9, 3), rail=dict(col=L_('2f6a4a'), rough=.36, f0=.06), leafd=dict(col=(.40, .42, .41), rough=.34, f0=.30), jamb=dict(col=(.30, .31, .30), rough=.38, f0=.25), shaft=dict(col=(.02, .022, .024), rough=.3), alu=dict(col=(.52, .54, .54), rough=.38, f0=.22), felt=dict(col=L_('1e4a30'), rough=.95), paper=dict(tex=G + 'first.png', col=(1, 1, 1), rough=.85), pane=dict(col=(.05, .06, .06), rough=.05, kind='glass', f0=.06),
  dig=dict(tex=G + 'first.png', col=(1, 1, 1), unlit=1, glow=1.0, lamp=1.2), btn=dict(col=(1, .24, .10), unlit=1, glow=1.0, lamp=6.0), tubeG=dict(col=(.86, 1, .93), unlit=1, glow=1.0, lamp=620.0), cup=dict(col=(.72, .73, .70), rough=.5), black=dict(col=(.03, .03, .03), rough=.5), stain=pt((.42, .41, .36), .9, 2))
S = Set(M, dens=62, cut=6.0); q, box = S.q, S.box; B.S, B.q, B.box = S, q, box; SUN = (0, 1, 0); POW, COL = 0.0, (1, 1, 1); PAGES = 1; TOP = 1.7; SKYK = .05
F = lambda m, x0, x1, y0, y1, z, **k: q(m, (x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z), **k)
def low(k=.35): S.lm, o = k, S.lm; return o
def pic(n, x0, x1, y0, y1, z, m='paper'): u0, v0, u1, v1 = CE[n]; F(m, x0, x1, y0, y1, z, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
Y0, ZB, XL, XR, YC = .02, -3.08, -3.38, 5.48, 4.05; RUN, RISE, X0 = .28, .17, 2.05; XE = X0 + 8 * RUN
def build():
    # the floor in bays, each a hair apart; the wall behind: tile to the shoulder, its band, plaster over
    Xs, Zs = [XL, -2.0, .5, X0 + 1.0 if False else 3.0, XR], [ZB, -2.0, -.5, 1.0, 2.5, 3.0]; j = .008
    for a, b in zip(Xs, Xs[1:]):
        for c, d in zip(Zs, Zs[1:]): q('floor', (a + j, Y0, d - j), (b - j, Y0, d - j), (b - j, Y0, c + j), (a + j, Y0, c + j))
    o = low(.3); q('joint', (XL, Y0 - .012, 3.0), (XR, Y0 - .012, 3.0), (XR, Y0 - .012, ZB), (XL, Y0 - .012, ZB)); S.lm = o
    L0, L1 = -2.87, -1.73                                                              # (the lift's opening)
    for a, b in ((XL, L0), (L1, XR)): F('dado', a, b, Y0, 1.18, ZB); F('band', a, b, 1.18, 1.36, ZB + .001); F('plaster', a, b, 1.36, YC, ZB)
    F('plaster', L0, L1, 2.34, YC, ZB); o = low(.5); [box('stain', a, b, Y0, Y0 + .10, ZB, ZB + .014, 'fu') for a, b in ((XL, L0), (L1, X0))]; [box('alu', a, b, 1.36, 1.376, ZB, ZB + .010, 'fud') for a, b in ((XL, L0), (L1, XR))]; S.lm = o
    q('dado', (XR, Y0, ZB), (XR, Y0, 3.0), (XR, 1.36 + 1.36, 3.0), (XR, 1.36 + 1.36, ZB)); q('plaster', (XR, 2.72, ZB), (XR, 2.72, 3.0), (XR, YC, 3.0), (XR, YC, ZB)); q('dado', (XL, Y0, 3.0), (XL, Y0, ZB), (XL, 1.36, ZB), (XL, 1.36, 3.0)); q('plaster', (XL, 1.36, 3.0), (XL, 1.36, ZB), (XL, YC, ZB), (XL, YC, 3.0)); q('ceil', (XL, YC, ZB), (XR, YC, ZB), (XR, YC, 3.0), (XL, YC, 3.0))
    # the open side: a parapet with its coping, two columns
    box('plaster', -3.38, 5.48, Y0, 1.02, 3.0, 3.16, 'bu'); box('step', -3.38, 5.48, 1.02, 1.07, 2.96, 3.20, 'budf'); [box('plaster', x - .16, x + .16, Y0, YC, 2.84, 3.16, 'blrf') for x in (-3.0, 3.6)]
    # THE STAIR
    for i in range(8):
        a = X0 + i * RUN; y0, y1 = Y0 + i * RISE - (.0 if i else .0), (i + 1) * RISE; y0 = i * RISE if i else Y0; q('step', (a, y0, ZB), (a, y0, -1.2), (a, y1, -1.2), (a, y1, ZB)); q('step', (a + .052, y1, -1.2), (a + RUN if i < 7 else XE, y1, -1.2), (a + RUN if i < 7 else XE, y1, ZB), (a + .052, y1, ZB)); q('nose', (a - .004, y1 + .004, -1.2), (a + .052, y1 + .004, -1.2), (a + .052, y1 + .004, ZB), (a - .004, y1 + .004, ZB)); q('nose', (a - .004, y1 - .03, ZB), (a - .004, y1 - .03, -1.2), (a - .004, y1 + .004, -1.2), (a - .004, y1 + .004, ZB))
    P = [(X0, Y0)] + [p for i in range(8) for p in ((X0 + i * RUN, (i + 1) * RISE), (X0 + (i + 1) * RUN, (i + 1) * RISE))] + [(XR, 8 * RISE), (XR, Y0)]; S.poly('plaster', P[:-2] + [(XE, Y0)], (0, 0, -1.2), (1, 0, 0), (0, 1, 0)); y = 8 * RISE; q('step', (XE, y, .8), (XR, y, .8), (XR, y, ZB), (XE, y, ZB)); q('plaster', (XE, Y0, -1.2), (XE, Y0, .8), (XE, y, .8), (XE, y, -1.2)); F('plaster', XE, XR, Y0, y, .8)
    [box('stain', a, a + RUN, (i + 1) * RISE, (i + 1) * RISE + .10, ZB, ZB + .012, 'fu') for i in range(8) for a in (X0 + i * RUN,)]; box('stain', XE, XR, y, y + .10, ZB, ZB + .012, 'fu')
    # the flight above, seen from under: its slab, and the steps' teeth along its side
    sl = math.tan(.586); at = lambda x: 1.36 + .06 + (XE - x) * RISE / RUN; X1 = XE - 14 * RUN; und = lambda x: at(x) - .02
    q('soff', (X1, und(X1), .8), (X1, und(X1), -1.2), (XE, und(XE), -1.2), (XE, und(XE), .8)); T = [(XE, und(XE))]
    for i in range(14): T += [(XE - i * RUN, at(XE - i * RUN) + .16 + RISE * .5), (XE - (i + 1) * RUN, at(XE - i * RUN) + .16 + RISE * .5)]
    T += [(X1, und(X1))]; S.poly('plaster', T[::-1], (0, 0, .8), (1, 0, 0), (0, 1, 0)); S.poly('plaster', T, (0, 0, -1.2), (1, 0, 0), (0, 1, 0), back=True)
    # its rail: posts, a bar every hand's breadth, a round handrail rising with them
    o = low(.6); hz = -1.235; ny = lambda x: (x - X0) / RUN * RISE + RISE
    for k in range(17): x = X0 + .07 + k * RUN / 2; b = (int((x - X0) / RUN) + 1) * RISE; t = ny(x) + .74; S.cyl('rail', (x, b, hz), (x, t, hz), .0085, 6, caps=False)
    for x in (X0 + .03, X0 + 4 * RUN + .03, XE - .03): b = (min(7, int((x - X0) / RUN)) + 1) * RISE; S.cyl('rail', (x, b, hz), (x, ny(x) + .84, hz), .021, 10); S.lathe('rail', (x, b, hz), 'y', [(.05, 0), (.05, .008), (.021, .010)], 10)
    S.bend('rail', [(X0 - .16, ny(X0) + .62, hz), (X0 - .10, ny(X0) + .80, hz), (X0 + .10, ny(X0 + .10) + .84, hz), (XE - .10, ny(XE - .10) + .84, hz), (XE + .10, ny(XE) + .90, hz), (XE + .14, ny(XE) + .90, hz + .16), (XE + .14, ny(XE) + .90, .70)], .024, 10); S.cyl('rail', (X0 + .03, ny(X0) + .10, hz), (XE - .03, ny(XE) + .06, hz), .012, 8, caps=False)
    for k in range(13): z = -1.05 + k * .145; S.cyl('rail', (XE + .14, y, z), (XE + .14, y + 1.02, z), .0085, 6, caps=False)
    S.lm = o
    # THE LIFT
    o = low(.8); z0 = ZB; [box('jamb', *s, Y0, 2.34, z0 - .10, z0 + .03, 'flr') for s in ((L0, L0 + .09), (L1 - .09, L1))]; box('jamb', L0, L1, 2.20, 2.34, z0 - .10, z0 + .03, 'fd'); xc = (L0 + L1) / 2
    for s in (-1, 1): a, b = sorted((xc + s * .003, xc + s * .48)); box('leafd', a, b, Y0 + .01, 2.20, z0 - .10, z0 - .075, 'flr'); w = sorted((xc + s * .13, xc + s * .25)); box('alu', w[0] - .018, w[1] + .018, .98, 1.86, z0 - .075, z0 - .066, 'fudlr'); F('pane', *w, 1.0, 1.84, z0 - .064)
    F('shaft', L0 + .09, L1 - .09, Y0, 2.20, z0 - .099); box('alu', L0 + .09, L1 - .09, Y0, Y0 + .012, z0 - .10, z0 + .02, 'fu'); box('black', xc - .20, xc + .20, 2.41, 2.58, z0, z0 + .035, 'fudlr'); pic('dig', xc - .16, xc + .16, 2.43, 2.56, z0 + .037, 'dig'); x = -1.55; box('alu', x - .055, x + .055, .98, 1.26, z0, z0 + .014, 'fudlr'); [S.lathe('btn' if k else 'cup', (x, 1.17 - .10 * (1 - k), z0 + .014), 'z', [(.022, 0), (.022, .008), (0, .010)], 14) for k in (1, 0)]
    # pipes and conduits on the wall
    S.cyl('pipe', (-1.36, Y0, z0 + .065), (-1.36, YC, z0 + .065), .052, 14, caps=False); [S.lathe('pipe', (-1.36, yy, z0 + .065), 'y', [(.052, 0), (.064, .01), (.064, .07), (.052, .08)], 14) for yy in (.55, 2.35)]; [box('steel', -1.43, -1.29, yy, yy + .03, z0, z0 + .07, 'fudlr') for yy in (.3, 1.6, 3.0)]; [S.cyl('cup', (xx, 1.376, z0 + .014), (xx, YC, z0 + .014), .011, 8, caps=False) for xx in (.12, .155)]; box('cup', .07, .205, 2.62, 2.74, z0, z0 + .045, 'fudlr'); S.cyl('cup', (.14, YC - .014, z0), (.14, YC - .014, -1.55), .011, 8, caps=False)
    # THE BOARD: a sliding glass front in aluminium, felt, what is pinned; the floor's number painted beside it
    a, b, c, d, z = 1.22, 2.18, 1.42, 2.10, z0; box('alu', a, b, c, d, z, z + .055, 'udlr'); F('felt', a + .03, b - .03, c + .03, d - .03, z + .012); [box('alu', *s, z + .012, z + .058, 'fudlr') for s in ((a, a + .03, c, d), (b - .03, b, c, d), (a, b, c, c + .03), (a, b, d - .03, d), (1.685, 1.71, c, d))]
    for n, x, yy, w, h in (('lift', 1.29, 1.60, .20, .278), ('party', 1.51, 1.66, .16, .222), ('mosq', 1.74, 1.58, .19, .264), ('lost', 1.965, 1.70, .155, .215), ('clean', 1.44, 1.455, .21, .15), ('fly1', 1.95, 1.49, .17, .12)): pic(n, x, x + w, yy, yy + h, z + .016)
    pic('floor', .20, .66, 1.72, 2.18, z0 + .003); pic('fly2', .78, .95, 1.62, 1.742, z0 + .003); pic('fly0', -.62, -.43, 1.50, 1.636, z0 + .003)
    # the tube that has gone green, on its batten, and the dead one
    for x, z, on in ((.2, -1.4, 1), (3.6, .6, 0)): box('cup', x - .66, x + .66, YC - .055, YC, z - .045, z + .045, 'fbdlr'); [box('cup', e - .02, e + .02, YC - .11, YC - .055, z - .02, z + .02, 'fbdlr') for e in (x - .62, x + .62)]; S.cyl('tubeG' if on else 'cup', (x - .60, YC - .092, z), (x + .60, YC - .092, z), .016, 10, caps=False)
    S.lm = o
    # what has blown in: a flyer or two, a bin by the wall
    o = low(.6)
    for n, x, z, t, w in (('fly0', -.30, -1.90, .4, .21), ('fly1', .92, -2.42, 1.9, .21), ('fly2', -1.42, -.92, 2.6, .20)): u0, v0, u1, v1 = CE[n]; h = w * .714; co, si = math.cos(t), math.sin(t); K = [(x + co * p * w / 2 + si * r * h / 2, Y0 + .004 + (.008 if p * r > 0 else 0), z - si * p * w / 2 + co * r * h / 2) for p, r in ((-1, 1), (1, 1), (1, -1), (-1, -1))]; q('paper', *K, uv=[(u0, v0), (u1, v0), (u1, v1), (u0, v1)])
    S.lathe('leafd', (-.86, Y0, -2.78), 'y', [(.15, 0), (.17, .60), (.185, .62), (.185, .64), (.16, .64), (.15, .30), (0, .30)], 20); S.lm = o
    S.thing('/home/user/gm/plain/w4shoerack.glb', .60, Y0, -2.90, 0, h=.72); S.thing('/home/user/gm/plain/w5slippers.glb', 1.24, Y0, -2.50, .5, w=.27)
def outside(): pass
P2 = lambda ex, ey, ez, yaw, pit, d=3: ((ex, ey, ez), (ex + math.sin(math.radians(yaw)) * math.cos(math.radians(pit)) * d, ey + math.sin(math.radians(pit)) * d, ez + math.cos(math.radians(yaw)) * math.cos(math.radians(pit)) * d))
C = dict(s15=P2(-1.03, .22, -.11, 125, 5), s18=P2(-.87, .26, -.21, 125, 6), s20=P2(.79, 3.25, -.44, -169, -80), s23=P2(-.14, 1.93, .04, 142, -48), s25=P2(-.55, 1.35, .25, 135, -18), s15W=P2(-1.03, .22, -.11, 125, 5), s25W=P2(-.55, 1.35, .25, 135, -18)); ENV = (.6, 1.2, -1.2)
if __name__ == '__main__': sys.path.insert(0, '/home/user/Encounters/masters/up/e2c1/tekong'); from set import run; run(globals())
