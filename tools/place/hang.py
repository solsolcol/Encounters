"""hang.py <folder of the written rooms> <chapter> ... : EVERY POOL OF LIGHT ON A WALL GETS ITS LAMP (Chad's R361, R364: "the curve of the light appeared on the wall with no real source of light, that is the fucking problem. I didnt ask for lights to be removed"). Where each pool of the design hangs (tools/place/gaffer/<chapter>.json, `wash`), the room as it is written down (write.sh) is asked
   how far the ceiling is over it and how far its wall is behind it, and the fitting such a place has goes there: src/place/hang.json, drawn by src/place/gaffer.mjs. A pool of moonlight has no lamp: it is the moon's.
     /home/user/bpyenv/bin/python tools/place/hang.py /tmp/film ch1 ch2 ..."""
import sys, os, json, numpy as np, bpy
from mathutils.bvhtree import BVHTree; from mathutils import Vector
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); F, *CHS = sys.argv[1:]; OUT = R + '/src/place/hang.json'; J = {'white': 1, 'at': {}} if os.environ.get('NEW') else json.load(open(OUT))
CAMP, HOME, OLD = {'e2c1', 'e2c2', 'e2c3', 'e2c4', 'e2c5'}, {'ch2', 'ch4', 'ch5', 'e4c4', 'e4c5', 'e5c1', 'e5c4'}, {'ch1', 'ch3', 'e3c1', 'e3c2', 'e4c1', 'e4c3'}; DARK = {'moon', 'screen', 'morning'}      # (moods whose pools are the sky's own)
def tree(c, n):
    b = open(f'{F}/{c}/{n}.gin', 'rb').read(); u = np.frombuffer(b, np.uint32, 3, 28); T = np.frombuffer(b, np.float32, int(u[0]) * 16, 28 + 12 + 12 + 12 + 4 + 24).reshape(-1, 16); P = T[:, :9].reshape(-1, 3); return BVHTree.FromPolygons([Vector(p) for p in P.tolist()], [(i * 3, i * 3 + 1, i * 3 + 2) for i in range(len(T))])
for c in CHS:
    G = json.load(open(f'{R}/tools/place/gaffer/{c}.json')); made = {}; TR = {}
    for k, g in G.items():
        if not isinstance(g, dict) or 'lamps' not in g: continue
        n = k.split('.')[0].split('+')[0]
        for q in g['lamps']:
            if not q['g'].startswith('wash'): continue
            col = [int(q['c'][i:i + 2], 16) for i in (1, 3, 5)]; cold = col[2] > col[0]
            if g.get('mood') in DARK and not (g.get('mood') == 'morning' and c == 'e5c3') or (cold and g.get('mood') not in ('fluo',)): made['none'] = made.get('none', 0) + 1; continue
            if n not in TR: TR[n] = tree(c, n)
            a, t = np.array(q['at']), np.array(q['to']); w = t - a; w[1] = 0; w /= max(1e-6, np.linalg.norm(w)); up = TR[n].ray_cast(Vector(a), Vector((0, 1, 0)), 1.6); wl = TR[n].ray_cast(Vector(a), Vector(w), 1.2); drop = up[3] if up[0] else None; off = wl[3] if wl[0] else None
            # (only on what is whole behind it: a wall or a ceiling that lies flat a hand's breadth every way; never a window, a grille, a shelf's edge: the first one hung stood before a window)
            sd = np.array([w[2], 0, -w[0]]); flat = lambda o9, d9, far, want: all((lambda h: h[0] is not None and abs(h[3] - want) < .02)(TR[n].ray_cast(Vector(np.array(a) + o9), Vector(d9), far)) for _ in (0,))
            if off is not None and not all(flat(q9, w, 1.2, off) for q9 in (sd * .11, sd * -.11, np.array([0, .16, 0]), np.array([0, -.1, 0]), sd * .06 + [0, .1, 0])): off = None
            if drop is not None and not all(flat(q9, (0, 1, 0), 1.6, drop) for q9 in (sd * .08, sd * -.08, w * .07, w * -.07)): drop = None
            kind = None
            if drop is not None and drop < .75 and c not in CAMP: kind = 'can'
            elif off is not None and c in CAMP: kind = 'bat' if drop is None or drop < 1.2 else 'bulk'
            elif off is not None: kind = 'neck' if c in OLD or c not in HOME else 'cup'
            elif drop is not None: kind = 'can'
            if kind is None: made['nowhere'] = made.get('nowhere', 0) + 1; print(c, k, q['at'], 'NOWHERE TO HANG'); continue
            made[kind] = made.get(kind, 0) + 1; J['at'][','.join('%.2f' % (v + 0.0) for v in q['at'])] = [kind, round(float(drop or 0), 3), round(float(off or .44), 3), round(float(w[0]), 3), round(float(w[2]), 3)]
    print(c, made)
json.dump(J, open(OUT, 'w'), separators=(',', ':')); print(len(J['at']), 'lamps hung')
