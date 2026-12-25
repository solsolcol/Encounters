# headref.py <who> <folder of engine/headtest.mjs> · THE SAME MOMENTS WORKED OUT BY THE RIG ITSELF (R170), and how far the phone's head is from it, in millimetres. FACERIG: the folder of shapes.py
import os, sys, json, numpy as np
F = os.environ.get('FACERIG') or os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, F)
from shapes import *
who, D = sys.argv[1], sys.argv[2]; J = json.load(open(D + '/rec.json')); n, nm = J['n'], J['nm']; S = np.fromfile(D + '/skin.f32', np.float32).reshape(-1, n, 3); Mo = np.fromfile(D + '/mouth.f32', np.float32).reshape(-1, nm, 3); r = Full(who); SC = r.SC; I = {k: i for i, k in enumerate(J['names'])}; allw = []
from headref_map import tokit
for q, P, W in zip(J['rec'], S, Mo):
    k = tokit(q['o'], I)
    bad = [a for a in k if a not in r.old and a not in r.new]; assert not bad, bad
    V, _ = r.skin(k); L, _ = r.posed(k, 'mouth'); e = np.linalg.norm(P * SC - V, axis=1) * 1000; f = np.linalg.norm(W * SC - L, axis=1) * 1000; lip = np.where((np.abs(r.f.hv) < 0.010))[0]; d = r.lipgap if hasattr(r, 'lipgap') else np.zeros(1); allw.append((e.max(), f.max())); i = int(e.argmax())
    print('%-14s skin: half the points under %.3f, 99 of 100 under %.3f, worst %.2f mm (at %.0f %.0f %.0f mm) | lips worst %.2f | mouth worst %.2f' % (q['tag'], np.median(e), np.percentile(e, 99), e.max(), *(V[i] * 1000), e[lip].max(), f.max()))
print('WORST skin %.2f mm, mouth %.2f mm over %d moments' % (max(a for a, _ in allw), max(b for _, b in allw), len(allw)))
