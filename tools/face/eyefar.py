# tools/face/eyefar.py · THE EYE'S SHAPE ON THE BODY DRAWN FROM FURTHER OFF (23 Dec 2026, R162). Master Zavier's lighter body is the same face at a seventh of the points (its eye is
#   five millimetres from point to point, two dozen triangles in the opening), drawn from two metres and more. It had the same hollow (its pupil 4 mm before the outer corner, 11
#   behind the brow). Its points are moved straight forward or back onto the surface eyeform.py gives the near body, by the near body's own eyes (EYEOUT of facerig.py); nothing is
#   cut and no point is added: a lid's edge is under two pixels there.
#   eyefar.py <far mesh.npz of readhead.py> <eyes.npz> <scale> <out mesh.npz> <out places.npy, for glbset.mjs> [name=value,.. of eyeform.OPT]
import sys, os, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import eyeform as EF
D = dict(np.load(sys.argv[1], allow_pickle=True)); EY = list(np.load(sys.argv[2], allow_pickle=True)['eyes']); SC = float(sys.argv[3]); opt = dict((k, float(v)) for k, v in (q.split('=') for q in (sys.argv[6] if len(sys.argv) > 6 else '').split(',') if q)); P = SC * (D['pos'].astype(float) + np.array([0, 1, 0]))
zt = np.array([np.median(P[(np.hypot(P[:, 0] - E['xi'], P[:, 1] - E['yi']) < 0.006) & (P[:, 2] > np.percentile(P[np.hypot(P[:, 0] - E['xi'], P[:, 1] - E['yi']) < 0.006, 2], 60)), 2]) for E in EY]); front = lambda Q: (Q[:, 2] > zt.min() - 0.022) & (D['nor'][:, 2] > -0.05)
A, _, r = EF.form(dict(pos=P), D['ix'], EY, front, None, dict(dict(soft=0.0016), **opt)); Pn = A['pos']; new = Pn / SC - np.array([0, 1, 0]); moved = np.abs(Pn - P).max(1) > 1e-7
print('eyes of the far body:', r['moved'], 'points moved, forward by', round(r['most'] * 1000, 2), 'mm at the most, back by', round(-r['least'] * 1000, 2)); pos = D['pos'].astype(np.float64).copy(); pos[moved] = new[moved]; D['pos'] = pos.astype(D['pos'].dtype); np.savez(sys.argv[4], **D)
np.save(sys.argv[5], np.vstack([np.load(sys.argv[1], allow_pickle=True)['pos'], pos]).astype(np.float32))
