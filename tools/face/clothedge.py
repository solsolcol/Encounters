# tools/face/clothedge.py <in.glb> <out.glb> [--near 1.6] [--reach 0.5] [--dry]
# WHERE TWO CLOTHS MEET, EACH KEEPS ITS OWN COLOUR (26 Dec 2026: the night clerk near, "the collar's tips torn", docs/V33.0-E5C5-BUILD.md section 13, 10). A generated body's paint runs over its own edges: the yellow of his collar lay as a ragged strip on the blue shirt under it, a brown fringe ran down the collar's edge, and red stood in the fold
# against his neck. No edge is drawn here and nothing is moved: every dot of the paint near the yellow is asked which of the three (yellow, blue, skin) MOST OF ITS OWN SHEET is within half a centimetre of it (the sheet by the way it faces and by how far it stands off: the collar lies two or three millimetres over the shirt), and one that is not of
# that colour takes the mean of those round it that are. Only dots plainly of one of the three have a say. A second go lets a strip wider than half the reach be eaten from its side.
import sys, json, struct, subprocess, os, tempfile, numpy as np, cv2
from scipy.spatial import cKDTree
opt = lambda k, d: type(d)(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
NEAR, REACH, DRY = opt('--near', 1.6), opt('--reach', 0.5), '--dry' in sys.argv; IN, OUT = sys.argv[1:3]; HERE = os.path.dirname(os.path.abspath(__file__))
tmp = tempfile.mkdtemp(dir=os.path.dirname(os.path.abspath(OUT))); subprocess.run(['node', os.path.join(HERE, '..', 'posedump.mjs'), IN, 'BIND', '0', tmp], check=True, stdout=subprocess.DEVNULL)
P = np.fromfile(tmp + '/pts.f32', np.float32).reshape(-1, 3).astype(float); U = np.fromfile(tmp + '/uv.f32', np.float32).reshape(-1, 2); T = np.fromfile(tmp + '/tri.u32', np.uint32).reshape(-1, 3); PR = json.load(open(tmp + '/prims.json'))
raw = [open(tmp + '/' + p['tex'], 'rb').read() if p['tex'] else None for p in PR]; use = [i for i, b in enumerate(raw) if b is not None and b == raw[0]]; S0 = cv2.imdecode(np.frombuffer(raw[0], np.uint8), 1).astype(np.float32); h, w = S0.shape[:2]
import shutil; shutil.rmtree(tmp); allt = np.concatenate([np.arange(PR[i]['from'], PR[i]['to']) for i in use]); V = P[T]; FN = np.cross(V[:, 1] - V[:, 0], V[:, 2] - V[:, 0]); VN = np.zeros_like(P); [np.add.at(VN, T[:, k], FN) for k in range(3)]; VN /= np.maximum(np.linalg.norm(VN, axis=1), 1e-9)[:, None]
kind = lambda c: np.where(c[:, 0] > c[:, 2] + 10, 1, np.where((c[:, 0] < 0.50 * c[:, 1]) & (c[:, 2] > 1.05 * c[:, 1]) & (c[:, 2] < 1.40 * c[:, 1]) & (c[:, 1] > 70), 2, np.where((c[:, 0] > 0.66 * c[:, 1]) & (c[:, 2] > 1.08 * c[:, 1]) & (c[:, 2] < 1.50 * c[:, 1]) & (c[:, 1] > 80), 3, 0)))      # 1 blue, 2 yellow, 3 skin, 0 none of them plainly
ct = V[allt].mean(1); uvm = U[T[allt]].mean(1) % 1; tc = S0[(uvm[:, 1] * h).astype(int) % h, (uvm[:, 0] * w).astype(int) % w]; yel = ct[kind(tc) == 2]; near = cKDTree(yel).query(ct, workers=-1)[0] < NEAR + 1.5; sel = allt[near]; out = []; print('triangles near the yellow: %d of %d' % (len(sel), len(allt)))
for i in sel:      # every dot of the paint there, its place in space
    q = U[T[i]] % 1 * [w, h]; x0, y0 = np.floor(q.min(0) - 1).astype(int); x1, y1 = np.ceil(q.max(0) + 1).astype(int)
    if x1 - x0 > 200 or y1 - y0 > 200: continue
    xs, ys = np.meshgrid(np.arange(max(x0, 0), min(x1, w - 1) + 1), np.arange(max(y0, 0), min(y1, h - 1) + 1)); xs, ys = xs.ravel(), ys.ravel(); d = (q[1][1] - q[2][1]) * (q[0][0] - q[2][0]) + (q[2][0] - q[1][0]) * (q[0][1] - q[2][1])
    if abs(d) < 1e-9: continue
    px, py = xs + 0.5, ys + 0.5; l0 = ((q[1][1] - q[2][1]) * (px - q[2][0]) + (q[2][0] - q[1][0]) * (py - q[2][1])) / d; l1 = ((q[2][1] - q[0][1]) * (px - q[2][0]) + (q[0][0] - q[2][0]) * (py - q[2][1])) / d; e_ = 0.9 / max(1.0, np.sqrt(abs(d))); ok = (l0 > -e_) & (l1 > -e_) & (l0 + l1 < 1 + e_)
    if ok.any(): out.append(np.stack([np.full(ok.sum(), i), xs[ok], ys[ok], l0[ok], l1[ok]], 1))
TX = np.concatenate(out); ti = TX[:, 0].astype(int); tx, ty = TX[:, 1].astype(int), TX[:, 2].astype(int); l0, l1 = TX[:, 3:4], TX[:, 4:5]; g = lambda X: X[T[ti, 0]] * l0 + X[T[ti, 1]] * l1 + X[T[ti, 2]] * (1 - l0 - l1); TP = g(P); TN = g(VN); TN /= np.maximum(np.linalg.norm(TN, axis=1), 1e-9)[:, None]
S = S0.copy(); near = cKDTree(yel).query(TP, workers=-1)[0] < NEAR; moved = np.zeros(len(TP), bool)
for go in range(3):
    TC = S[ty, tx]; K0 = kind(TC); K = K0.copy(); tree = cKDTree(TP); idx = np.nonzero(near)[0]; new = TC.copy(); n0 = 0
    def round_(I, reach):
        d_, j = tree.query(TP[I], k=110, distance_upper_bound=reach, workers=-1); on = np.isfinite(d_); j = np.where(on, j, 0); off = TP[j] - TP[I][:, None]; lay = np.abs((off * TN[I][:, None]).sum(2)) < 0.06 + 0.12 * d_.clip(0, 9); same = (TN[j] * TN[I][:, None]).sum(2) > 0.55
        return j, np.where(on & lay & same, np.exp(-(d_.clip(0, 9) / (0.55 * reach)) ** 2), 0)
    for a in range(0, len(TP), 4000):      # (who has a say: one that stands among its own. A ragged strip of yellow on the blue has none, nor the grey between the two, which passes for skin)
        I = np.arange(a, min(a + 4000, len(TP))); j, wt = round_(I, 1.4 * REACH); K[I[(wt * (K0[j] == K0[I][:, None])).sum(1) < 0.72 * wt.sum(1)]] = 0
    for a in range(0, len(idx), 4000):
        I = idx[a:a + 4000]; j, wt = round_(I, 1.4 * REACH); sh = np.stack([(wt * (K[j] == k)).sum(1) for k in (1, 2, 3)], 1); tot = sh.sum(1); best = sh.argmax(1) + 1; sure = (tot > 0.5) & (sh.max(1) > 0.55 * tot)
        mine = wt * (K[j] == best[:, None]); mean = (TC[j] * mine[:, :, None]).sum(1) / np.maximum(mine.sum(1), 1e-6)[:, None]; ch = sure & (K0[I] != best); new[I[ch]] = mean[ch]; moved[I[ch]] = True; n0 += int(ch.sum())
    acc, cnt = np.zeros((h, w, 3)), np.zeros((h, w)); np.add.at(acc, (ty, tx), new); np.add.at(cnt, (ty, tx), 1); on = cnt > 0; at = np.zeros((h, w), bool); at[ty[moved], tx[moved]] = True; m = on & at; S[m] = (acc[m] / cnt[m][:, None]); print('go %d: %d dots given their own sheet\'s colour' % (go + 1, n0))
print('dots changed in all: %d' % at.sum())
if DRY: sys.exit()
sys.path.insert(0, HERE); from sheetback import back
back(IN, OUT, raw[0], cv2.imencode('.webp', np.clip(S + 0.5, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 96])[1].tobytes())
