# paint.py <dump> <out> : her face straight on and from aside, the sheet's own paint and no light; and the mouth open
import sys, os; sys.path.insert(0, '/home/user/Encounters/tools/face'); import numpy as np, cv2
D, O = sys.argv[1:3]; sys.argv = ['x', D, '/home/user/Encounters/tools/face/standard.json']; import facecheck as K, facedraw as F
h = F.Head(D); K.G['h'] = h; E = K.eyes(h); mx = (E[0]['C'][0] + E[1]['C'][0]) / 2; C = np.array([mx, E[0]['C'][1] - 0.030, E[0]['C'][2]])
sv = lambda n, im: cv2.imwrite(O + '/' + n + '.png', (np.clip(im, 0, 1)[..., ::-1] * 255 + .5).astype(np.uint8))
for yaw in (0, 45, -45):
    im, info = h.draw({}, yaw, C, 62, 13, asp=1.0, mode='paint', ss=1); sv('paint%d' % yaw, im); print(im.shape)
im, info = h.draw({'jaw': 0.5}, 0, np.array([mx, E[0]['C'][1] - 0.064, E[0]['C'][2]]), 34, 24, asp=0.7, mode='paint', ss=1); sv('mouth-open', im)
im, info = h.draw({}, 0, np.array([mx, E[0]['C'][1] - 0.064, E[0]['C'][2]]), 34, 24, asp=0.7, mode='paint', ss=1); sv('mouth-shut', im)
