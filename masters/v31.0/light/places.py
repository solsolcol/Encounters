# places.py (v35.0, 28 Dec 2026) · what shines in each place of episode 5 chapter 3's hotel, for the finale's own tracer (masters/v33.0/light/bake.cpp): writes <out>/<place>.txt. Each lamp's own colour is its real one; how strong each group burns is the game's to say
# (masters/v31.0/parts/b_worldl_light.js rlWant). One room stands for 304, 508 and 214, one corridor for both floors, one car for both floors' cars. python3 -I places.py <out dir>
import sys, os, json
OUT = sys.argv[1]; WARM = (1.0, 0.60, 0.28); BULB = (1.0, 0.70, 0.40); TUBE = (0.88, 0.97, 1.0)
# a drawn lamp's shade gives way to the tracer's own cone (known by its glow: the rooms' shades fff0dc, the desk's is an unlit picture and never comes out of the game)
def paints(n):
    try: N = json.load(open(os.path.join(OUT, n + '.names')))
    except Exception: return []
    return ['drop %d' % i for i, q in enumerate(N) if q[4].startswith('fff0dc')]
def w(n, L): open(os.path.join(OUT, n + '.txt'), 'w').write('\n'.join(L) + '\n')
def s(*a): return ' '.join('%.5g' % v if not isinstance(v, str) else v for v in a)
def lamp(x, y, z, r0, r1, h): return [s('cone', x, y, z, r0, r1, h, *[v * 7 for v in WARM]), s('ball', x, y + h * 0.55, z, 0.03, *[v * 260 for v in BULB])]
# quad: a corner, u, v, its colour; it shines toward u x v
# THE ROOM (304's own place): its lamp between the beds; its ceiling light; the town through the curtains' gap and the cloth; the corridor through the open door; the television's static
L = [s('grid', 1.13, 0.05, -6.28, 5.94, 2.50, -2.52, 25, 14, 20)] + paints('room')
L += ['group lamp'] + lamp(4.22, 0.78, -6.12, 0.15, 0.10, 0.20)
L += ['group main', s('disc', 3.535, 2.465, -4.40, 0, -1, 0, 0.18, 42, 35, 27)]
L += ['group win', s('quad', 5.62, 0.62, -5.55, 0, 0, 2.30, 0, 1.55, 0, 0.16, 0.19, 0.34, 0.80, 0.46, 0.20)]
L += ['group door', s('quad', 1.085, 0.02, -5.15, 0, 0, -0.90, 0, 2.06, 0, 0.92, 0.97, 1.0)]
L += ['group tv', s('quad', 4.24, 0.855, -2.62, -0.71, 0, 0, 0, 0.41, 0, 0.75, 0.85, 1.1)]
w('room', L)
# THE CORRIDOR: its eight tubes, each its own; the green sign over the far door; what comes out of the lift; 304's lamp through its door
# (its grid's step along it is a sixth of the way from tube to tube once it is laid coarser, so the five tubes in its middle are one tube, moved: quiet.mjs leaves four of them out and the game lays them again)
L = [s('grid', -0.89, 0.05, -16.90, 0.89, 2.50, 3.10, 10, 13, 101)]
for i in range(8):
    z = 1.8 - 2.4 * i; r = 0.017
    L += ['group t%d' % i, s('quad', -r, 2.474, z + 0.6, 0, 0, -1.2, 2 * r, 0, 0, *[v * 30 for v in TUBE]), s('quad', r + 0.002, 2.477, z + 0.6, 0, 0, -1.2, 0, 2 * r, 0, *[v * 30 for v in TUBE]), s('quad', -r - 0.002, 2.477, z - 0.6, 0, 0, 1.2, 0, 2 * r, 0, *[v * 30 for v in TUBE])]
L += ['group exit', s('quad', -0.22, 2.24, -16.975, 0.44, 0, 0, 0, 0.16, 0, 0.05, 0.9, 0.28)]
L += ['group lift', s('quad', 0.44, 0.02, 3.185, -0.88, 0, 0, 0, 2.05, 0, 1.0, 0.96, 0.88)]
L += ['group d2', s('quad', 0.942, 0.02, -6.05, 0, 0, 0.90, 0, 2.05, 0, 1.0, 0.62, 0.30)]
w('hall', L)
# THE LIFT'S CARS: the pane in the ceiling, the open doors
L = [s('grid', -0.76, 0.05, 3.36, 0.76, 2.28, 4.88, 6, 8, 6), 'group lamp', s('quad', -0.44, 2.322, 3.68, 0.88, 0, 0, 0, 0, 0.88, 5.2, 4.9, 4.3), 'group door', s('quad', -0.44, 0.02, 3.325, 0.88, 0, 0, 0, 2.05, 0, 0.92, 0.97, 1.0)]
w('car', L)
L = [s('grid', -0.76, 0.05, 49.32, 0.76, 2.28, 50.84, 6, 8, 6), 'group lamp', s('quad', -0.44, 2.322, 49.64, 0.88, 0, 0, 0, 0, 0.88, 5.2, 4.9, 4.3), 'group door', s('quad', 0.44, 0.02, 50.875, -0.88, 0, 0, 0, 2.05, 0, 1.0, 0.84, 0.62)]
w('carl', L)
# THE HALL: its thirteen round lamps by whose light they are (b_world.js HALLDOWN, about 0, 60), the desk's lamp, the shelf's two candles, the television, the street through the glass, the lift's open car
X, Z = 0.0, 60.0
# (`off`: those over the door and by the lift, put out after midnight; `on`: the sofas' corner and the counter's)
DOWN = {'off': [(0.5, -1.0), (-2.2, -2.0), (-0.9, 1.35), (3.7, 0.4), (-3.9, 0.7), (-0.5, -6.0), (-1.55, -7.9), (1.55, -7.9)], 'on': [(2.5, -6.8), (1.2, -4.0), (3.9, -2.4), (-3.62, -2.7), (-3.62, -5.3)]}
L = [s('grid', -4.92, 0.06, 51.08, 4.92, 3.12, 62.40, 33, 11, 38)] + paints('lobby')
for g, P in DOWN.items(): L += ['group ' + g] + [s('disc', X + dx, 3.188, Z + dz, 0, -1, 0, 0.05, 60, 43, 26) for dx, dz in P]
L += ['group lamp'] + lamp(-3.95, 1.41, 54.40, 0.128, 0.080, 0.165) + [s('ball', -4.80, 2.452, 56.0 + d, 0.016, *[v * 200 for v in BULB]) for d in (-0.31, 0.31)]
L += ['group tv', s('quad', 4.905, 1.77, 55.52, 0, 0, 0.96, 0, 0.54, 0, 0.75, 0.85, 1.1)]
L += ['group street', s('quad', 4.9, 0.14, 62.44, -9.8, 0, 0, 0, 2.45, 0, 0.12, 0.13, 0.20, 0.55, 0.34, 0.17)]
L += ['group car', s('quad', -0.44, 0.02, 51.015, 0.88, 0, 0, 0, 2.05, 0, 1.0, 0.96, 0.88)]
w('lobby', L)
