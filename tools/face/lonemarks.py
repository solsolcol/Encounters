# tools/face/lonemarks.py <in.glb> <out.glb> [--mouth] [--dry]
# SMALL DARK MARKS ON THE SKIN OF A TEMPLE, MADE SKIN (Chad, 26 Dec 2026, "Zavier?", and the picture sent back: a small black hook under the tip of each of his sideburns, painted by the generator; a judge had named it the day before: "a thin black hook on the skin of his right temple").
# A mark is dark beside the clean skin round it, small (1.2 to 11 mm) and stands alone: never a sideburn (it hangs from the hair), a fold of the ear (only what lies on the front of the face, the cheekbone and before), an eye, a brow, a lash (all nearer the middle of the face), nor a mole's dot (under 1.2 mm; Zavier's own stay). It takes the clean skin round it, with that skin's own grain. Nothing else in the sheet is touched; it prints every mark it found
# --mouth: AND THE SMUDGES PAST THE CORNERS OF THE MOUTH ("a dark blot at the mouth's right corner and smudges past both corners of the upper lip", the same judge; plain in the pictures Chad was sent): a corner has a soft crease, not a centimetre of black. What is dark there and not lip goes four fifths of the way to the skin round it
import sys, json, struct, subprocess, os, tempfile, numpy as np, cv2
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
DRY = '--dry' in sys.argv; MOUTH = '--mouth' in sys.argv; IN, OUT = [a for a in sys.argv[1:] if not a.startswith('--')]; HERE = os.path.dirname(os.path.abspath(__file__))
tmp = tempfile.mkdtemp(dir=os.path.dirname(os.path.abspath(OUT))); subprocess.run(['node', os.path.join(HERE, '..', 'posedump.mjs'), IN, 'BIND', '0', tmp], check=True, stdout=subprocess.DEVNULL)
P = np.fromfile(tmp + '/pts.f32', np.float32).reshape(-1, 3).astype(float); U = np.fromfile(tmp + '/uv.f32', np.float32).reshape(-1, 2); T = np.fromfile(tmp + '/tri.u32', np.uint32).reshape(-1, 3); PR = json.load(open(tmp + '/prims.json')); HJ = json.load(open(tmp + '/joints.json'))['Head']; raw = [open(tmp + '/' + p['tex'], 'rb').read() if p['tex'] else None for p in PR]; subprocess.run(['rm', '-r', tmp])
use = [i for i, b in enumerate(raw) if b is not None and b == raw[0]]; S0 = cv2.imdecode(np.frombuffer(raw[0], np.uint8), 1).astype(np.float32); h, w = S0.shape[:2]; lum = lambda c: c @ np.array([.114, .587, .299], np.float32); ease = lambda x: (lambda v: v * v * (3 - 2 * v))(np.clip(x, 0, 1))
allt = np.concatenate([np.arange(PR[i]['from'], PR[i]['to']) for i in use]); hp = P[np.unique(T[allt])]; hp = hp[hp[:, 1] > HJ[1] - 1]; nose = hp[np.argmax(hp[:, 2])]; EY = nose[1] + 4.4; q_ = hp[(hp[:, 1] > EY - 4.5) & (hp[:, 1] < EY + 0.2)]; EAR = np.median(q_[np.argsort(-np.abs(q_[:, 0] - nose[0]))[:200], 2]) + 1.7
c = P[T[allt]].mean(1); sel = allt[((np.abs(c[:, 0] - nose[0]) > 4.0) & (c[:, 1] > EY - 4.0) & (c[:, 1] < EY + 2.2) & (c[:, 2] > EAR - 0.5)) | (MOUTH & (np.abs(c[:, 0] - nose[0]) < 4.4) & (np.abs(c[:, 1] - nose[1] + 3.7) < 1.7) & (c[:, 2] > nose[2] - 6))]; out = []
for i in sel:      # every texel there, its place in space
    q = U[T[i]] % 1 * [w, h]; x0, y0 = np.floor(q.min(0) - 1).astype(int); x1, y1 = np.ceil(q.max(0) + 1).astype(int)
    if x1 - x0 > 200 or y1 - y0 > 200: continue
    xs, ys = np.meshgrid(np.arange(max(x0, 0), min(x1, w - 1) + 1), np.arange(max(y0, 0), min(y1, h - 1) + 1)); xs, ys = xs.ravel(), ys.ravel(); d = (q[1][1] - q[2][1]) * (q[0][0] - q[2][0]) + (q[2][0] - q[1][0]) * (q[0][1] - q[2][1])
    if abs(d) < 1e-9: continue
    px, py = xs + 0.5, ys + 0.5; l0 = ((q[1][1] - q[2][1]) * (px - q[2][0]) + (q[2][0] - q[1][0]) * (py - q[2][1])) / d; l1 = ((q[2][1] - q[0][1]) * (px - q[2][0]) + (q[0][0] - q[2][0]) * (py - q[2][1])) / d; e_ = 0.9 / max(1.0, np.sqrt(abs(d))); ok = (l0 > -e_) & (l1 > -e_) & (1 - l0 - l1 > -e_)
    if ok.any(): out.append(np.stack([np.full(ok.sum(), i), xs[ok], ys[ok], l0[ok], l1[ok]], 1))
TX = np.concatenate(out); ti = TX[:, 0].astype(int); tx, ty = TX[:, 1].astype(int), TX[:, 2].astype(int); l0, l1 = TX[:, 3:4], TX[:, 4:5]; TP = P[T[ti, 0]] * l0 + P[T[ti, 1]] * l1 + P[T[ti, 2]] * (1 - l0 - l1); TC = S0[ty, tx]; TL = lum(TC); hy = TP[:, 1] - EY; ab = np.abs(TP[:, 0] - nose[0]); rng = np.random.default_rng(5)
face = (hy < 1.1) & (hy > -3.6) & (ab > 4.9) & (TP[:, 2] > EAR + 1.0); few = np.nonzero(face)[0]; few = few[rng.permutation(len(few))[:4000]]; d_, j_ = cKDTree(TP[few]).query(TP, k=120, distance_upper_bound=1.2, workers=-1); on = np.isfinite(d_); hi = np.nanpercentile(np.where(on, TL[few][np.where(on, j_, 0)], np.nan), 75, axis=1); hi = np.nan_to_num(hi, nan=0.0)
dk = np.nonzero((TL < 0.72 * hi) & (hi > 90) & (hy < 2.0))[0]; pr = cKDTree(TP[dk]).query_pairs(0.075, output_type='ndarray'); n, lb = connected_components(coo_matrix((np.ones(len(pr)), (pr[:, 0], pr[:, 1])), shape=(len(dk), len(dk))), directed=False); mk = np.zeros(len(TP), bool); found = 0      # (everything dark in one piece: a sideburn is one with the hair over it, however thin its tip)
for k in range(n):
    q = dk[lb == k]; ex = 10 * np.linalg.norm(np.ptp(TP[q], 0))
    if len(q) >= 5 and 1.2 < ex < 11 and face[q].mean() > 0.9 and TP[q, 2].mean() > EAR + 6.8: mk[q] = True; found += 1; print('a mark %5.1f cm aside, %4.1f from the eyes\' height, %4.1f cm before the ear, %4.1f mm long, %d texels, %.0f beside skin of %.0f' % ((TP[q, 0] - nose[0]).mean(), hy[q].mean(), TP[q, 2].mean() - EAR, ex, len(q), TL[q].mean(), hi[q].mean()))
print('marks: %d' % found); soft = np.zeros(len(TP))
if MOUTH:
    yn = TP[:, 1] - nose[1]; red = TC[:, 2] / np.maximum(TC[:, 1], 1); at = (ab > 1.55) & (ab < 3.5) & (yn > -4.35) & (yn < -3.05) & (TP[:, 2] > nose[2] - 6); fm = np.nonzero((ab > 1.5) & (ab < 4.4) & (np.abs(yn + 3.7) < 1.6) & (red < 1.7) & (TP[:, 2] > nose[2] - 6))[0]; fm = fm[rng.permutation(len(fm))[:3000]]; ix = np.nonzero(at)[0]; dq, jq = cKDTree(TP[fm]).query(TP[ix], k=150, distance_upper_bound=1.3, workers=-1); oq = np.isfinite(dq); hm = np.nan_to_num(np.nanpercentile(np.where(oq, TL[fm][np.where(oq, jq, 0)], np.nan), 70, axis=1), nan=0.0); hi[ix] = hm; soft[ix] = 0.80 * ease((0.88 * hm - TL[ix]) / (0.16 * np.maximum(hm, 1))) * np.maximum(ease((1.80 - red[ix]) / 0.18) * ease((ab[ix] - 1.60) / 0.25), ease((96 - TL[ix]) / 22) * ease((ab[ix] - 1.72) / 0.18)); print('past the corners of the mouth: %d texels, %.0f beside skin of %.0f, brought to %.0f' % ((soft > 0.3).sum(), TL[soft > 0.3].mean() if (soft > 0.3).any() else 0, hi[soft > 0.3].mean() if (soft > 0.3).any() else 0, (TL + (hi - TL) * soft)[soft > 0.3].mean() if (soft > 0.3).any() else 0))
if (found or MOUTH) and not DRY:
    dm = cKDTree(TP[mk]).query(TP, distance_upper_bound=0.2, workers=-1)[0] if found else np.full(len(TP), 9.0); wm = np.maximum(ease((0.13 - np.where(np.isfinite(dm), dm, 9.0)) / 0.07), soft); ro = np.nonzero(wm > 0)[0]; cl = np.nonzero((wm == 0) & (TL > 0.86 * hi) & (hi > 90))[0]; dc, jc = cKDTree(TP[cl]).query(TP[ro], k=80, workers=-1); wc = np.exp(-(dc / 0.30) ** 2) + 1e-9; mean = (TC[cl][jc] * wc[..., None]).sum(1) / wc.sum(1)[:, None]; grain = TC[cl][jc[np.arange(len(ro)), rng.integers(0, 40, len(ro))]] - (TC[cl][jc[:, :40]]).mean(1); wr = wm[ro][:, None]; new = TC[ro] * (1 - wr) + (mean + 0.6 * grain) * wr
    S1 = S0.copy(); ac = np.zeros((h, w, 3), np.float32); wt = np.zeros((h, w), np.float32); np.add.at(ac, (ty[ro], tx[ro]), new); np.add.at(wt, (ty[ro], tx[ro]), 1); m = wt > 0; S1[m] = ac[m] / wt[m][:, None]; enc = cv2.imencode('.webp', np.clip(S1 + 0.5, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 96])[1].tobytes(); print('texels changed: %d' % m.sum())
    f = open(IN, 'rb').read(); n0 = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + n0]); B = bytearray(f[20 + n0 + 8:]); done = 0
    for im in j['images']:
        bv = j['bufferViews'][im['bufferView']]; o = bv.get('byteOffset', 0)
        if bytes(B[o:o + bv['byteLength']]) == raw[0]:
            if not done:
                while len(B) % 4: B.append(0)
                at = len(B); B += enc
            old = (o, len(raw[0])); bv['byteOffset'] = at; bv['byteLength'] = len(enc); im['mimeType'] = 'image/webp'; done += 1
    assert done, 'the sheet was not found in the file'
    cutn = old[1] // 4 * 4; o0 = old[0]; B = B[:o0] + B[o0 + cutn:]
    for bv in j['bufferViews']:
        if bv.get('buffer', 0) == 0 and bv.get('byteOffset', 0) > o0: bv['byteOffset'] -= cutn
        e = (bv.get('extensions') or {}).get('EXT_meshopt_compression')
        if e and e.get('buffer', 0) == 0 and e.get('byteOffset', 0) > o0: e['byteOffset'] -= cutn
    while len(B) % 4: B.append(0)
    j['buffers'][0]['byteLength'] = len(B); js = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode(); js += b' ' * (-len(js) % 4); open(OUT, 'wb').write(struct.pack('<4sII', b'glTF', 2, 12 + 8 + len(js) + 8 + len(B)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(B), b'BIN\0') + bytes(B)); print(os.path.basename(IN), len(f), 'to', os.path.getsize(OUT), 'bytes')
