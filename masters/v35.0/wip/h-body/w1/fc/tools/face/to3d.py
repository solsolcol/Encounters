# tools/face/to3d.py · the 478 points found on a straight picture of a head (rface.py front, lm.py) laid on its skin, in metres:
#   to3d.py <mesh.npz> <plain body .glb> <lm.json> <rface's log> <picture px> <ortho scale> <out lm3d.npy>   (prints the body's scale: mesh units to metres)
import sys, re, json, struct, numpy as np
mz, glb, lj, lg, W, OS, out = sys.argv[1:8]; W = float(W); OS = float(OS); b = open(glb, 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + jl]); N = J['nodes']; par = {c: i for i, n in enumerate(N) for c in n.get('children', [])}
def loc(n):
    if 'matrix' in n: return np.array(n['matrix']).reshape(4, 4).T
    t = np.array(n.get('translation', [0, 0, 0]), float); x, y, z, w = np.array(n.get('rotation', [0, 0, 0, 1]), float); s = np.array(n.get('scale', [1, 1, 1]), float)
    R = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]); M = np.eye(4); M[:3, :3] = R * s; M[:3, 3] = t; return M
def glob(i):
    M = loc(N[i])
    while i in par: i = par[i]; M = loc(N[i]) @ M
    return M
D = np.load(mz, allow_pickle=True); names = list(D['names']); sk = J['skins'][0]['joints']; w = []; m = []
for nm in ('Hips', 'neck', 'Head', 'head_end', 'headfront'):
    k = names.index(nm); w.append(glob(sk[k])[:3, 3]); m.append(np.linalg.inv(D['ibm'][k])[:3, 3])
w, m = np.array(w), np.array(m); SC = np.linalg.norm(w[2] - w[0]) / np.linalg.norm(m[2] - m[0]); off = (w - SC * m); print('scale', round(SC, 5), 'offset (should be one place)', off.round(4).tolist())
c = re.search(r'centre \(([-\d.e]+), ([-\d.e]+), ([-\d.e]+)\)', open(lg).read()); cx, cz = float(c.group(1)), float(c.group(3)); L = np.array(json.load(open(lj)))
P = SC * (D['pos'] + np.array([0, 1, 0])); O = off.mean(0) - np.array([0, SC, 0]); print('the rig stands', O.round(4), 'off the scaled mesh'); px = OS / W; X = cx - O[0] + (L[:, 0] * W - W / 2) * px; Y = cz - O[1] - (L[:, 1] * W - W / 2) * px; ix = D['ix']
A, B, C = P[ix[:, 0]], P[ix[:, 1]], P[ix[:, 2]]; mn = np.minimum(np.minimum(A, B), C); mx = np.maximum(np.maximum(A, B), C)
def hit(x, y):
    k = np.where((mn[:, 0] <= x) & (mx[:, 0] >= x) & (mn[:, 1] <= y) & (mx[:, 1] >= y))[0]
    if not len(k): return np.nan
    a, b, c = A[k], B[k], C[k]; d = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (c[:, 0] - a[:, 0]) * (b[:, 1] - a[:, 1]); ok = np.abs(d) > 1e-14; a, b, c, d = a[ok], b[ok], c[ok], d[ok]
    u = ((x - a[:, 0]) * (c[:, 1] - a[:, 1]) - (c[:, 0] - a[:, 0]) * (y - a[:, 1])) / d; v = ((b[:, 0] - a[:, 0]) * (y - a[:, 1]) - (x - a[:, 0]) * (b[:, 1] - a[:, 1])) / d; i = (u >= -1e-6) & (v >= -1e-6) & (u + v <= 1 + 1e-6)
    return (a[:, 2] + u * (b[:, 2] - a[:, 2]) + v * (c[:, 2] - a[:, 2]))[i].max() if i.any() else np.nan
Z = np.array([hit(x, y) for x, y in zip(X, Y)]); LM = np.stack([X, Y, Z], 1); np.save(out, LM); mmw = lambda a, b: round(abs(X[a] - X[b]) * 1000, 1)
print('points off the skin', int(np.isnan(Z).sum()), '| mouth', mmw(308, 78), 'mm, eye', mmw(133, 33), 'open', round((Y[159] - Y[145]) * 1000, 1), '| face', mmw(454, 234), '| lips z', Z[[13, 14]].round(4), 'chin', LM[152].round(4))
