# places.py (v33.0) · what shines in each place of the hotel, for bake.cpp: writes <out>/<place>.txt. Each lamp's own colour is its real one; how strong each
# group is drawn is the game's to say (b_world.js RL). python3 -I places.py <out dir>
import sys, os, json
OUT = sys.argv[1]
WARM = (1.0, 0.60, 0.28); BULB = (1.0, 0.70, 0.40)
# a paint by what it is, never by its number (the export numbers them as it meets them: 22 Dec 2026, a second export had the shades at 23, 19 and 22): the lamps' shades by their own glow
def paints(n):
    try: N = json.load(open(os.path.join(OUT, n + '.names')))
    except Exception: return []
    return ['drop %d' % i for i, q in enumerate(N) if q[4].startswith('806030')]
def w(n, L): open(os.path.join(OUT, n + '.txt'), 'w').write('\n'.join(L) + '\n')
def s(*a): return ' '.join('%.5g' % v if not isinstance(v, str) else v for v in a)
# a room, in roomKit's own terms: X(e) metres in from the corridor's wall, Z(d) metres out from the wall the pair share
def room(n, px, side, zs, dirz, doorz, W=4.08, D=6.8, H=2.6):
    X = lambda e: px + side * (1.07 + e); Z = lambda d: zs + dirz * d; L = []
    x0, x1 = sorted((X(0.06), X(D - 0.06))); z0, z1 = sorted((Z(0.06), Z(W - 0.06)))
    L.append(s('grid', x0, 0.05, z0, x1, H - 0.05, z1, 34, 14, 21))
    L += paints(n)                                                                         # (the drawn shades give way to the baker's)
    for g, ne in (('lampA', 2.41), ('lampB', 4.79)):
        L += ['group ' + g, s('cone', X(ne), 0.8, Z(0.22), 0.16, 0.11, 0.22, *[v * 7 for v in WARM]), s('ball', X(ne), 0.955, Z(0.22), 0.03, *[v * 260 for v in BULB])]
    L += ['group main', s('disc', X(4.4), H - 0.085, Z(W / 2), 0, -1, 0, 0.21, 42, 35, 27)]
    # the window over the lit city: what comes DOWN through it is the sky's cold violet, what goes UP the street's sodium
    a, b = Z(0.45), Z(W - 0.45); ux = b - a; f = side * dirz                                # u x v must look back into the room (-side in x)
    q = (X(D - 0.03), 0.57, a, 0, 0, ux, 0, 1.83, 0) if ux * 1.83 * side < 0 or False else (X(D - 0.03), 0.57, b, 0, 0, -ux, 0, 1.83, 0)
    # (0,0,uz) x (0,v,0) = (-uz*v, 0, 0): it faces -x when uz > 0
    uz = abs(ux) if side > 0 else -abs(ux); zz = min(a, b) if uz > 0 else max(a, b)
    L += ['group win', s('quad', X(D - 0.03), 0.57, zz, 0, 0, uz, 0, 1.83, 0, 0.16, 0.19, 0.34, 0.80, 0.46, 0.20)]
    uz = -0.84 if side > 0 else 0.84                                                       # the door, open on the corridor: it shines into the room
    L += ['group door', s('quad', X(0.02), 0.02, doorz - uz / 2, 0, 0, uz, 0, 2.05, 0, 1.0, 0.66, 0.36)]
    ex = sorted((X(0.56), X(1.24))); ux = (ex[1] - ex[0]) * dirz; xx = ex[0] if ux > 0 else ex[1]   # (ux,0,0) x (0,v,0) = (0,0,ux*v)
    L += ['group bath', s('quad', xx, 0.004, Z(1.985), ux, 0, 0, 0, 0.012, 0, 26, 20, 13)]
    ce = 3.72; ux = -1.0 * dirz; xx = X(ce) - ux / 2
    L += ['group tv', s('quad', xx, 0.84, Z(W - 0.30), ux, 0, 0, 0, 0.6, 0, 0.75, 0.85, 1.1)]
    w(n, L)
room('r914', 0, 1, -27.74, 1, -24.4); room('r916', 0, 1, -27.86, -1, -31.2)
room('r1203', 0, -1, -86.74, 1, -83.4); room('r1205', 0, -1, -86.86, -1, -90.2)
# a corridor: a pair of drums on every bay's line, the downlights down its middle, what falls out of the open doors and the lift
def corridor(n, pz, doors, side):
    L = [s('grid', -0.89, 0.05, pz - 32.94, 0.89, 2.5, pz + 3.14, 10, 13, 145)]
    L += paints(n)
    for i in range(9):
        z = pz + 1.6 - 4.2 * i; L.append('group l%d' % i)
        for sd in (-1, 1):
            x = sd * 0.95 - sd * 0.15; L += [s('cone', x, 1.87, z, 0.1, 0.075, 0.2, *[v * 9 for v in WARM]), s('ball', x, 1.965, z, 0.026, *[v * 330 for v in BULB])]
    L.append('group down'); z = pz + 3.2 - 1.05
    while z > pz - 33 + 0.6: L.append(s('disc', 0, 2.592, z, 0, -1, 0, 0.056, 46, 33, 20)); z -= 2.1
    for g, dz in doors:
        uz = 0.84 if side > 0 else -0.84
        L += ['group ' + g, s('quad', side * 0.94, 0.02, dz - uz / 2, 0, 0, uz, 0, 2.05, 0, 1.0, 0.62, 0.30)]
    L += ['group lift', s('quad', 0.44, 0.02, pz + 3.19, -0.88, 0, 0, 0, 2.05, 0, 1.0, 0.94, 0.84)]
    w(n, L)
corridor('c9', 0, [('d914', -24.4), ('d916', -31.2)], 1); corridor('c12', -80, [('d1203', -83.4), ('d1205', -90.2)], -1)
# the lobby: the cove round its tray, the downlights, the sconces, the desk's lamp and screen, the picture light, the street through its glass
L = [s('grid', -5.92, 0.06, 70.08, 5.92, 3.22, 82.92, 40, 12, 44)]
L += ['group cove', s('quad', -5.2, 3.46, 70.77, 10.4, 0, 0, 0, 0.12, 0, 9, 6.2, 3.5), s('quad', -5.23, 3.46, 82.9, 0, 0, -12.1, 0, 0.12, 0, 9, 6.2, 3.5), s('quad', 5.23, 3.46, 70.8, 0, 0, 12.1, 0, 0.12, 0, 9, 6.2, 3.5)]
L += ['group down']
for x in (-4.2, -2.4, 2.4, 4.2): L.append(s('disc', x, 3.285, 70.45, 0, -1, 0, 0.05, 60, 43, 26))
for z in (71.8, 74.2, 77.4, 80.2): L.append(s('disc', -5.55, 3.285, z, 0, -1, 0, 0.05, 60, 43, 26))
for z in (71.8, 80.2): L.append(s('disc', 5.55, 3.285, z, 0, -1, 0, 0.05, 60, 43, 26))
for x, z in ((-3, 74), (3, 74), (-3, 78.5), (3, 78.5), (0, 76)): L.append(s('disc', x, 3.585, z, 0, -1, 0, 0.07, 75, 54, 32))
L += ['group sconce']
for x, z, nx, nz in ((-2.2, 70, 0, 1), (2.2, 70, 0, 1), (6, 73.9, -1, 0), (6, 77.8, -1, 0)):
    L += [s('cone', x + nx * .17, 2.01, z + nz * .17, 0.115, 0.085, 0.22, *[v * 9 for v in WARM]), s('ball', x + nx * .17, 2.12, z + nz * .17, 0.028, *[v * 330 for v in BULB])]
L += ['group desk', s('quad', -4.94, 1.23, 75.63, 0, 0, -0.46, 0, 0.28, 0, 1.6, 2.0, 2.8), s('disc', -4.7, 1.62, 74.2, 0, -1, 0, 0.07, 60, 40, 20), s('quad', 5.70, 3.27, 75.5, 0.12, 0, 0, 0, 0, 0.7, 14, 9.5, 5)]
L += ['group street', s('quad', 5.9, 0.05, 82.95, -11.8, 0, 0, 0, 3.4, 0, 0.12, 0.13, 0.20, 0.55, 0.34, 0.17)]
w('lobby', L)
