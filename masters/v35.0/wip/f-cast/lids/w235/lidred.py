# lidred.py <tools/face folder> <dump> : the shut lid against the skin right over it: how light, how red
import sys, os; sys.path.insert(0, sys.argv[1]); import numpy as np; sys.argv = [sys.argv[0], sys.argv[2], os.path.join(sys.argv[1], 'standard.json')]
import facecheck as K, facedraw as F
h = F.Head(sys.argv[1]); K.G['h'] = h; K.G['E'] = K.eyes(h)
for e, E in enumerate(K.G['E']):
    im, info = h.draw({'blink': 1.0}, 0, E['C'], K.HW, K.KF, asp=K.ASP, mode='paint', ss=1, cover=True); B = h.bare.astype(np.float32); H, W = B.shape[:2]
    x_, y_ = np.meshgrid((np.arange(W) + 0.5 - W / 2) / K.KF, (H / 2 - np.arange(H) - 0.5) / K.KF); L = K.lin(B)
    f = lambda m: np.median(L[m], 0); w = np.array([0.2126, 0.7152, 0.0722]); lid = f((np.abs(x_) < 7) & (y_ > -3.0) & (y_ < 2.5))
    print(E['nm'], 'lid %s' % np.round(lid, 3), *['| over %g to %g: light %.2f red %.3f' % (a, b, lid @ w / (o @ w), (lid[0] / lid[1]) / (o[0] / o[1])) for a, b in ((6, 8), (7, 9.5), (8, 11)) for o in [f((np.abs(x_) < 6) & (y_ > a) & (y_ < b))]])
