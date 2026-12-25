# tools/face/tuck.py · THE MOUTH'S LINING KEPT BEHIND THE SKIN (25 Dec 2026: "a small dark pit beside the far corner of her nose", on every close picture of Cheryl from one side: the upper edge of the dark lining that stands behind her lips came out through the cheek beside the nostril, a square millimetre of it).
#   tuck.py <dump dir (facedump.mjs)> <out places.npy> [<how far behind, mm: 2.0>]      the lining's points, as they were and as they are to be, for glbset.mjs (PIECE=mouth). Says what of the mouth can be seen outside the lips, from ten sides in five shapes, before and after: 0 is asked
import sys, os, numpy as np; T_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T_); from scipy import ndimage as ndi
D, OUT = sys.argv[1:3]; BACK = float(sys.argv[3]) if len(sys.argv) > 3 else 2.0; sys.argv = ['x', D, os.path.join(T_, 'standard.json')]; import facecheck as K, facedraw as F
h = F.Head(D); E = K.eyes(h); mx, ey = (E[0]['C'][0] + E[1]['C'][0]) / 2, E[0]['C'][1]; q = h.P['mouth']; P0 = q['pos'].copy(); SC = h.SC; f = h.P['face']; jd = f['m'][:, F.MORPHS.index('jaw'), 1]; up = f['pos'][np.abs(jd) < 0.02 * np.abs(jd).max()]
ST = ({}, {'jaw': 0.3}, {'jaw': 0.6}, {'jaw': 0.3, 'wide': 0.6}, {'jaw': 0.15, 'round': 0.8}); C = np.array([mx, ey - 0.050, E[0]['C'][2]]); lipy = (q['pos'][:, 1] * SC)[np.argsort(-q['pos'][:, 2])[:40]].mean()      # (the teeth's own height: the line between the lips)
def out():
    a, w = 0.0, ''
    for k in ST:
        for yaw in (-60, -30, 0, 30, 60):
            for pit in (-18, 12):
                _, i = h.draw(k, yaw, C, 45, 8, pitch=pit, asp=1.0, mode='shape', ss=1, lash=False); lab, n = ndi.label(i['ident'] == 3); H, W = lab.shape
                for j in range(1, n + 1):
                    ys, xs = np.nonzero(lab == j); y = (H / 2 - ys.mean()) / 8 - 50
                    if y > (lipy - ey) * 1000 + 14 and len(ys) / 64 > a: a, w = len(ys) / 64, 'jaw %.1f, from %d and %d degrees, %.0f mm over the lips' % (k.get('jaw', 0), yaw, pit, y - (lipy - ey) * 1000)
    return a, w
b = out(); print('seen outside the lips before: %.2f sq mm %s' % b)
PX = 8; _, inf = h.draw({}, 0, C, 45, PX, asp=1.0, mode='shape', ss=1, lash=False, pieces=('face', 'body')); Z = inf['Z']; H, W = Z.shape
P = P0 * SC; x, y = (P[:, 0] - C[0]) * 1000, (P[:, 1] - C[1]) * 1000; i, j = (x * PX + W / 2).astype(int).clip(0, W - 1), (H / 2 - y * PX).astype(int).clip(0, H - 1); skin = ndi.minimum_filter(np.where(Z > -1e8, Z, 1e3), 2 * PX)[j, i] / 1000 + C[2]      # (the skin's least depth within two millimetres round it)
hi = (P[:, 1] > lipy + 0.009); lim = skin - BACK / 1000; k = hi & (P[:, 2] > lim); N = P0.copy(); N[k, 2] = lim[k] / SC; q['pos'] = N.astype(np.float32); a = out(); print('%d of %d points drawn back, by up to %.1f mm; seen outside the lips after: %.2f sq mm %s' % (k.sum(), len(P), float(((P0 - N)[:, 2] * SC * 1000).max()), *a))
np.save(OUT, np.concatenate([P0, N]).astype('<f4')); sys.exit(0 if a[0] < 0.1 else 1)
