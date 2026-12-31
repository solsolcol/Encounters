"""hangfree.py <folder of the written rooms> : DOES EVERY HUNG LAMP HANG FREE? (31 Dec 2026: seen from near, one can stood half in a beam and one in a curtain.) Each fitting of src/place/hang.json against its room as it was written down (the .gin files): a can's own body, a shade's own round, must touch nothing but the
   ceiling or the wall it hangs from; where it does, the nearest free place within a third of a metre under the same ceiling is written beside it (dx, dz: src/place/gaffer.mjs `fitting`), and where there is none it is told.
     /root/bpyenv/bin/python tools/place/hangfree.py /root/film3"""
import sys, os, json, glob, numpy as np, bpy
from mathutils.bvhtree import BVHTree; from mathutils import Vector
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); F = sys.argv[1]; OUT = R + '/src/place/hang.json'; J = json.load(open(OUT)); A = J['at']
GIN = {}
def tris(c, n):
    if (c, n) not in GIN: b = open(f'{F}/{c}/{n}.gin', 'rb').read(); u = np.frombuffer(b, np.uint32, 3, 28); GIN[c, n] = np.frombuffer(b, np.float32, int(u[0]) * 16, 28 + 12 + 12 + 12 + 4 + 24).reshape(-1, 16)[:, :9].reshape(-1, 3, 3)
    return GIN[c, n]
def tree(c, n, at, h):      # the room within a metre and a half of one lamp, without that lamp itself (the rooms were written down with the fittings already in them: its body, and the small lantern of eight sides that stands for its glow)
    V = tris(c, n); lo, hi = V.min(1), V.max(1); V = V[(lo < at + 1.5).all(1) & (hi > at - 1.5).all(1)]; d = np.hypot(V[..., 0] - at[0], V[..., 2] - at[2]).max(1); e = V.max(1) - V.min(1); m = V.mean(1)
    mine = (d < .053) & (V[..., 1].min(1) > at[1] + h[1] - .13) & (V[..., 1].max(1) < at[1] + h[1] + .02); mine |= (d < .2) & (np.hypot(m[:, 0] - at[0], m[:, 2] - at[2]) < .09) & (np.abs(m[:, 1] - at[1] - .055) < .13) & (e.max(1) < .17) & (e.min(1) > .02)
    V = V[~mine]; return BVHTree.FromPolygons([Vector(p) for p in V.reshape(-1, 3).tolist()], [(i * 3, i * 3 + 1, i * 3 + 2) for i in range(len(V))])
def near(t, p, r): h = t.find_nearest(Vector(p), r); return h[3] if h[0] is not None else 9
bad = 0
for f in sorted(glob.glob(R + '/tools/place/gaffer/*.json')):
    c = os.path.basename(f)[:-5]; G = json.load(open(f))
    for k, g in G.items():
        if not isinstance(g, dict) or 'lamps' not in g: continue
        n = k.split('.')[0].split('+')[0]
        for q in g['lamps']:
            key = ','.join('%.2f' % (v + 0.0) for v in q['at']); h = A.get(key)
            if not h or not q['g'].startswith('wash') or h[0] not in ('can', 'lin'): continue      # (a shade on its arm: looked at, hungsheet.py)
            at = np.array(q['at'], float); t = tree(c, n, at, h); w = np.array([h[3], 0, h[4]])
            def free(d):
                a = at + d
                if h[0] == 'lin': return all(near(t, a + np.array([w[2], 0, -w[0]]) * x + [0, h[1] - .085, 0], .06) > .034 for x in np.linspace(-.6, .6, 9))
                if h[0] == 'can': return all(near(t, a + [0, h[1] - .105 + y, 0], .1) > .05 for y in (0, .045)) and abs((lambda r: r[3] if r[0] is not None else 9)(t.ray_cast(Vector(a), Vector((0, 1, 0)), 2)) - h[1]) < .02
                return True
            d0 = np.array([h[5], 0, h[6]]) if len(h) > 6 else np.zeros(3)
            if free(d0): continue
            bad += 1; got = None
            for r in (.08, .14, .2, .27, .34):
                for a9 in np.linspace(0, 2 * np.pi, 16, endpoint=False):
                    d = np.array([np.cos(a9) * r, 0, np.sin(a9) * r])
                    if free(d): got = d; break
                if got is not None: break
            print(c, k, h[0], q['at'], 'touches something;', 'hung aside by %.2f, %.2f' % (got[0], got[2]) if got is not None else 'AND NOWHERE FREE WITHIN A THIRD OF A METRE')
            if got is not None: A[key] = h[:5] + [round(float(got[0]), 3), round(float(got[2]), 3)]
json.dump(J, open(OUT, 'w'), separators=(',', ':')); print(len(A), 'lamps,', bad, 'touched something', 'HANGFREE_DONE')
