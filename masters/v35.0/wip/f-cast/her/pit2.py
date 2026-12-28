# pit2.py <dump> : what of the mouth's own piece comes out through her skin, at rest and as she speaks, from anywhere
import sys, os; sys.path.insert(0, '/home/user/Encounters/tools/face'); import numpy as np
D = sys.argv[1]; sys.argv = ['x', D, '/home/user/Encounters/tools/face/standard.json']; import facecheck as K, facedraw as F
from scipy import ndimage as ndi
h = F.Head(D); E = K.eyes(h); mx = (E[0]['C'][0] + E[1]['C'][0]) / 2; ey = E[0]['C'][1]; C = np.array([mx, ey - 0.050, E[0]['C'][2]]); q = h.P['mouth']; P = q['pos'] * h.SC; t = q['ix']
print('mouth piece: x %.1f to %.1f, y %.1f to %.1f under the eyes, z %.1f to %.1f' % ((P[:, 0].min() - mx) * 1e3, (P[:, 0].max() - mx) * 1e3, (P[:, 1].min() - ey) * 1e3, (P[:, 1].max() - ey) * 1e3, P[:, 2].min() * 1e3, P[:, 2].max() * 1e3))
# the lips' own opening: what of the mouth is seen within it is right; outside, it pokes through
for k in ({}, {'jaw': 0.3}, {'jaw': 0.3, 'wide': 0.6}, {'jaw': 0.15, 'round': 0.8}, {'press': 0.6}):
    for yaw in (-60, -30, 0, 30, 60):
        for pit in (-15, 10):
            im, info = h.draw(k, yaw, C, 45, 8, pitch=pit, asp=1.0, mode='paint', ss=1, lash=False); m = info['ident'] == 3; lab, n = ndi.label(m)
            H, W_ = m.shape
            for i in range(1, n + 1):
                a = (lab == i).sum() / 64; ys, xs = np.nonzero(lab == i); yy = (H / 2 - ys.mean()) / 8 - 50; xx = (xs.mean() - W_ / 2) / 8
                if yy > -56 or yy < -90: print(k, 'yaw', yaw, 'pitch', pit, 'a spot of %.2f sq mm at x %.1f y %.1f' % (a, xx, yy))
# the points of the piece high over the lips
hi = np.flatnonzero((P[:, 1] - ey) * 1e3 > -52); print(len(hi), 'points over -52'); o = hi[np.argsort(-P[hi, 2])][:14]
for i in o: print(i, 'x %.1f y %.1f z %.1f' % ((P[i, 0] - mx) * 1e3, (P[i, 1] - ey) * 1e3, P[i, 2] * 1e3), 'colour', np.round(q['col'][i], 3))
