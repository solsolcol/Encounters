# tools/face/straight.py · TWO EYES THAT LOOK THE SAME WAY (25 Dec 2026: "one eye turned in towards her nose", said of Cheryl by two judges who did not know what was new, and "crossed eyes" before them): on her sheet the irises are painted toward the nose, 0.8 mm the one and 1.5 the other
#   out of the middle of eyes 21 mm wide, eleven degrees between them, and every look carries the two alike: whatever she looked at, one eye stood too far in. Each eye is given its own share of its own sideways look once and for all, in the points of the file: the paint, the lids, every movement stay what they are.
#   straight.py <dump dir (facedump.mjs, faceraw.mjs)> <out places.npy> [<how far toward the nose from the eye's middle an iris may stand, mm: 0.2, as eyes on something a step or two off>]      the points as they were and as they are to be, for glbspot.mjs (face=<places.npy>). Says where each iris stands, before and after
import sys, os, numpy as np; T_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T_); from scipy import ndimage as ndi
D, OUT = sys.argv[1:3]; IN = float(sys.argv[3]) if len(sys.argv) > 3 else 0.2; sys.argv = ['x', D, os.path.join(T_, 'standard.json')]; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); f = h.P['face']; LX = f['m'][:, F.MORPHS.index('lookX')]; P0 = f['pos'].copy(); mx = (E[0]['C'][0] + E[1]['C'][0]) / 2 / h.SC
def at(e, look=0.0):                                    # how far toward the nose from the middle of its eye the iris stands (mm), and how wide the eye is: the dark that hangs together, between the eye's own two corners at half its height
    h.draw({'lookX': look}, 0, e['C'], K.HW, K.KF, asp=K.ASP, mode='paint', ss=1, lash=False); b = K.lum(h.bare.astype(np.float32)); v, t, u, ok, X, Y = K.grids(h, e, b.shape); o = ok & (v > 0.05) & (v < 0.95) & (u > 0.02) & (u < 0.98)
    lab, n = ndi.label(ndi.binary_opening(o & (b < 0.42 * np.percentile(b[o], 80)), iterations=3)); assert n, 'no iris found'; k = lab == 1 + int(np.argmax(ndi.sum(lab > 0, lab, range(1, n + 1)))); x = X[np.nonzero(k)[1]] * 1000; m = ok & (np.abs(v - 0.5) < 0.03)
    c = [X[np.nonzero(m & (np.abs(u - q) < 0.02))[1]].mean() * 1000 for q in (0.02, 0.98)]; return ((np.percentile(x, 97) + np.percentile(x, 3)) / 2 - sum(c) / 2) * e['sg'], abs(c[1] - c[0])
was = [at(e) for e in E]; a = [0.0, 0.0]; go = [at(e, 0.3 if i else -0.3)[0] - was[i][0] for i, e in enumerate(E)]      # (which way, and how far, three tenths of the look carries each)
for turn in range(4):
    for i in (0, 1):
        f['pos'] = P0.copy(); k = (P0[:, 0] < mx) if i == 0 else (P0[:, 0] >= mx); f['pos'][k] += a[i] * LX[k]; a[i] += (IN - at(E[i])[0]) / (go[i] / 0.3) * (1 if i else -1)
N = P0.copy()
for i in (0, 1): k = (P0[:, 0] < mx) if i == 0 else (P0[:, 0] >= mx); N[k] += a[i] * LX[k]
f['pos'] = N.astype(np.float32); now = [at(e) for e in E]
for i, e in enumerate(E): print('%s eye, %.1f mm wide: the iris %.2f mm toward the nose from its middle, now %.2f (%.2f of its own look to the side)' % (e['nm'], was[i][1], was[i][0], now[i][0], a[i]))
d = np.linalg.norm(N - P0, axis=1) * h.SC * 1000; print('%d points moved, by up to %.2f mm' % ((d > 1e-4).sum(), d.max())); np.save(OUT, np.concatenate([P0, N]).astype('<f4')); sys.exit(0 if max(abs(q[0] - IN) for q in now) < 0.12 else 1)
