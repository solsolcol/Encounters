# people.py (v34.0, 24 Dec 2026) · what shines on the PEOPLE in the places whose walls keep their own look (b_world.js RLP): the lift's car, room 1203, the porch and the street before it. For masters/v33.0/light/bake.cpp, as places.py beside it does for the hotel; coarse, since only people read them. python3 -I people.py <out dir>
import sys, os, json
OUT = sys.argv[1]
WARM = (1.0, 0.60, 0.28); BULB = (1.0, 0.70, 0.40)
def paints(n):
    try: N = json.load(open(os.path.join(OUT, n + '.names')))
    except Exception: return []
    return ['drop %d' % i for i, q in enumerate(N) if q[4].startswith('806030')]
def w(n, L): open(os.path.join(OUT, n + '.txt'), 'w').write('\n'.join(L) + '\n')
def s(*a): return ' '.join('%.5g' % v if not isinstance(v, str) else v for v in a)
# THE LIFT'S CAR (its own frame's floor 9; the one ride there is): one square panel in its ceiling, and what comes in at its doors
L = [s('grid', -0.68, 0.10, 3.44, 0.68, 2.15, 4.80, 5, 6, 5), 'group panel', s('quad', -0.45, 2.325, 3.67, 0.9, 0, 0, 0, 0, 0.9, 5.2, 5.0, 4.6), 'group door', s('quad', 0.45, 0.02, 3.19, 0, 2.05, 0, -0.9, 0, 0, 1.0, 0.66, 0.36)]
w('lift9', L)
# ROOM 1203, exactly as places.py has it, on a coarser grid
W = 4.08; D = 6.8; H = 2.6; side = -1; zs = -86.74; dirz = 1; doorz = -83.4
X = lambda e: side * (1.07 + e); Z = lambda d: zs + dirz * d
x0, x1 = sorted((X(0.06), X(D - 0.06))); z0, z1 = sorted((Z(0.06), Z(W - 0.06)))
L = [s('grid', x0, 0.05, z0, x1, H - 0.05, z1, 19, 8, 12)] + paints('r1203')
for g, ne in (('lampA', 2.41), ('lampB', 4.79)): L += ['group ' + g, s('cone', X(ne), 0.8, Z(0.22), 0.16, 0.11, 0.22, *[v * 7 for v in WARM]), s('ball', X(ne), 0.955, Z(0.22), 0.03, *[v * 260 for v in BULB])]
L += ['group main', s('disc', X(4.4), H - 0.085, Z(W / 2), 0, -1, 0, 0.21, 42, 35, 27)]
a, b = Z(0.45), Z(W - 0.45); uz = -abs(b - a); L += ['group win', s('quad', X(D - 0.03), 0.57, max(a, b), 0, 0, uz, 0, 1.83, 0, 0.16, 0.19, 0.34, 0.80, 0.46, 0.20)]
L += ['group door', s('quad', X(0.02), 0.02, doorz - 0.42, 0, 0, 0.84, 0, 2.05, 0, 1.0, 0.66, 0.36)]
ex = sorted((X(0.56), X(1.24))); L += ['group bath', s('quad', ex[0], 0.004, Z(1.985), ex[1] - ex[0], 0, 0, 0, 0.012, 0, 26, 20, 13)]
L += ['group tv', s('quad', X(3.72) + 0.5, 0.84, Z(W - 0.30), -1.0, 0, 0, 0, 0.6, 0, 0.75, 0.85, 1.1)]
w('r1203', L)
# THE PORCH AND THE STREET BEFORE IT, at night: its two long troughs and the line along its edge; the lobby through its glass; the sodium lamps on both kerbs, the shops across the road and the sky over them all
zp, zd = 83.0, 93.0
L = [s('grid', -8.0, 0.0, 83.3, 8.0, 2.4, 95.3, 9, 5, 9), 'group porch']
for zt in (85.0, 91.0): L.append(s('quad', -4.8, 3.955, zt - 0.05, 9.6, 0, 0, 0, 0, 0.1, 16, 11.4, 6.2))
for px, pz in ((-3, 86), (3, 86), (-3, 90), (3, 90), (0, 88)): L.append(s('disc', px, 3.95, pz, 0, -1, 0, 0.07, 60, 43, 26))
L.append(s('quad', -6.9, 3.76, zd - 0.05, 13.8, 0, 0, 0, 0, 0.06, 9, 6.4, 3.5))
L += ['group lobby', s('quad', -5.9, 0.05, 83.05, 11.8, 0, 0, 0, 3.4, 0, 0.62, 0.44, 0.27)]
L.append('group street')
for i in (-2, -1, 0, 1, 2):
    for z in (95.0, 112.0): L.append(s('disc', 12.5 + 25 * i, 7.6, z, 0, -1, 0, 0.22, 150, 92, 38))
L.append(s('quad', 70, 0.2, 118.0, -140, 0, 0, 0, 6.5, 0, 0.30, 0.20, 0.13)); L.append(s('quad', 70, 6.7, 118.0, -140, 0, 0, 0, 34, 0, 0.045, 0.034, 0.030))
w('front', L)
