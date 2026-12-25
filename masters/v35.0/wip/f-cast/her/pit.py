# pit.py <dump> : which triangles poke through her skin beside the nose: dark paint, seen from the front, outside the nostrils
import sys, os; sys.path.insert(0, '/home/user/Encounters/tools/face'); import numpy as np
D = sys.argv[1]; sys.argv = ['x', D, '/home/user/Encounters/tools/face/standard.json']; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); mx = (E[0]['C'][0] + E[1]['C'][0]) / 2; ey = E[0]['C'][1]
print('scale', h.SC, 'eye', E[0]['C'], E[1]['C'], 'mid', mx)
for p in ('face', 'body'):
    q = h.P[p]; P = q['pos'] * h.SC; t = q['ix']; c = P[t].mean(1); L = K.lum(F.read(h.T, q['uv'][t].mean(1)[:, 0] % 1, q['uv'][t].mean(1)[:, 1] % 1)); x, y = (c[:, 0] - mx) * 1000, (c[:, 1] - ey) * 1000
    # paint0.png: 13 points a mm, 1612 square, its middle 30 mm under the eyes: the pit at (1057, 967)
    px, py = (1057 - 806) / 13, -30 + (806 - 967) / 13; k = np.flatnonzero((np.hypot(x - px, y - py) < 3.0)); k = k[np.argsort(-c[k, 2])]
    print(p, 'pit at x %.1f y %.1f under the eye' % (px, py), len(k)); 
    for i in k[:40]: print('  tri', i, 'pts', t[i], 'x %.1f y %.1f z %.1f' % (x[i], y[i], c[i, 2] * 1000), 'paint %.3f' % L[i], 'z of its points', np.round(P[t[i]][:, 2] * 1000, 1), 'x', np.round((P[t[i]][:, 0] - mx) * 1000, 1), 'y', np.round((P[t[i]][:, 1] - ey) * 1000, 1))
