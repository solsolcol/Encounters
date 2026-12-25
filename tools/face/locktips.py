# tools/face/locktips.py <in.glb> <out.glb> [--view 0,55,-55] [--low <cm over the eyes the locks may reach down to at the sides>] [--shade 0.3] [--see <picture.jpg>]
# EVERY LOCK OF HAIR PAINTED AS HAIR, TO ITS OWN TIP (R277, 25 Dec 2026, Chad: "Also why does the tip of zavier's hair look like skin colour?"; and R275, the same evening: "I dont get why zavier has this bangs shadow that look like a straight line").
# A generated head has its fringe's locks as shape, standing a few millimetres off the forehead, and its paint stops short of them: the last centimetre of every lock has the forehead's own colour, and glowed as orange points. And what a phone does not throw, the shade of the hair on the skin, had been laid by height, one level band across the forehead.
# So the head is looked at from in front and from both sides, as far as each point stands from the lens; a narrow thing that stands off what is round it, joined to the hair, is a lock; its paint is taken from the nearest hair of its own; and the skin right under and beside a lock is a little darker, by how near it is: a shade with the hair's own edge. All in the paint: nothing is worked out as the game runs. Nothing else of the sheet is touched, but for its being packed once more (webp, 96)
import sys, json, struct, subprocess, tempfile, os, numpy as np, cv2
A = sys.argv[1:]; opt = lambda k, d: (A.pop(A.index(k) + 1), A.remove(k))[0] if k in A else d
VIEW = [float(x) for x in opt('--view', '0,55,-55').split(',')]; SHADE = float(opt('--shade', '0.42')); SEE = opt('--see', ''); LOW = float(opt('--low', '-1.0')); IN, OUT = A; HERE = os.path.dirname(os.path.abspath(__file__)); K = 40
tmp = tempfile.mkdtemp(dir=os.path.dirname(os.path.abspath(OUT))); subprocess.run(['node', os.path.join(HERE, '..', 'posedump.mjs'), IN, 'BIND', '0', tmp], check=True, stdout=subprocess.DEVNULL)
P = np.fromfile(tmp + '/pts.f32', np.float32).reshape(-1, 3); U = np.fromfile(tmp + '/uv.f32', np.float32).reshape(-1, 2); T = np.fromfile(tmp + '/tri.u32', np.uint32).reshape(-1, 3); PR = json.load(open(tmp + '/prims.json')); HJ = json.load(open(tmp + '/joints.json'))['Head']
raw = [open(tmp + '/' + p['tex'], 'rb').read() if p['tex'] else None for p in PR]; use = [i for i, b in enumerate(raw) if b is not None and b == raw[0]]; sheet = cv2.imdecode(np.frombuffer(raw[0], np.uint8), 1); h, w = sheet.shape[:2]; S0 = sheet.astype(np.float32)      # (the body's piece and the face's share one sheet)
tri = np.concatenate([np.arange(PR[i]['from'], PR[i]['to']) for i in use]); top = P[:, 1].max(); y = P[T[tri]][:, :, 1]; tri = tri[(y.max(1) > HJ[1] - 1)]; t = T[tri]; lum = lambda c: c @ np.array([.114, .587, .299], np.float32)
# the eyes: where the face is darkest on either side of the nose is not asked; how high they are is the head's own: the nose's tip is the furthest point forward, the eyes 4.4 cm over it on these heads
nose = P[np.unique(t)][np.argmax(P[np.unique(t)][:, 2])]; EY = nose[1] + 4.4; a, b, c = P[t[:, 0]], P[t[:, 1]], P[t[:, 2]]; ar = np.linalg.norm(np.cross(b - a, c - a), axis=1) / 2; q_ = P[np.unique(t)]; q_ = q_[(q_[:, 1] > EY - 4.5) & (q_[:, 1] < EY + 0.2)]; EAR = np.median(q_[np.argsort(-np.abs(q_[:, 0]))[:200], 2]) + 1.7; ease = lambda x: (lambda v: v * v * (3 - 2 * v))(np.clip(x, 0, 1)); rng = np.random.default_rng(7)
LP, LC, LN = [], [], []; M = np.zeros((h, w), np.float32); C = np.zeros((h, w, 3), np.float32); SH = np.zeros((h, w), np.float32); pics = []
uvp = U[t] % 1 * [w, h]
def texels():      # every texel of these triangles, once: which triangle and where in it
    out = []
    for i in range(len(t)):
        q = uvp[i]; x0, y0 = np.floor(q.min(0) - 0.5).astype(int); x1, y1 = np.ceil(q.max(0) + 0.5).astype(int); xs, ys = np.meshgrid(np.arange(max(x0, 0), min(x1, w - 1) + 1), np.arange(max(y0, 0), min(y1, h - 1) + 1)); xs, ys = xs.ravel(), ys.ravel(); d = (q[1][1] - q[2][1]) * (q[0][0] - q[2][0]) + (q[2][0] - q[1][0]) * (q[0][1] - q[2][1])
        if abs(d) < 1e-9: continue
        px, py = xs + 0.5, ys + 0.5; l0 = ((q[1][1] - q[2][1]) * (px - q[2][0]) + (q[2][0] - q[1][0]) * (py - q[2][1])) / d; l1 = ((q[2][1] - q[0][1]) * (px - q[2][0]) + (q[0][0] - q[2][0]) * (py - q[2][1])) / d; l2 = 1 - l0 - l1; e = 0.9 / max(1.0, np.sqrt(abs(d))); ok = (l0 > -e) & (l1 > -e) & (l2 > -e)
        if ok.any(): out.append(np.stack([np.full(ok.sum(), i), xs[ok], ys[ok], l0[ok], l1[ok]], 1))
    return np.concatenate(out)
TX = texels(); ti = TX[:, 0].astype(int); tx, ty = TX[:, 1].astype(int), TX[:, 2].astype(int); l0, l1 = TX[:, 3:4], TX[:, 4:5]; TP = a[ti] * l0 + b[ti] * l1 + c[ti] * (1 - l0 - l1); fn = np.cross(b - a, c - a); fn /= np.maximum(np.linalg.norm(fn, axis=1), 1e-9)[:, None]
n = np.ceil(ar * K * K * 7 + 4).astype(int); si = np.repeat(np.arange(len(t)), n); r = rng.random((len(si), 2)); s = np.sqrt(r[:, 0]); q = np.stack([1 - s, s * (1 - r[:, 1]), s * r[:, 1]], 1); Q = (P[t[si]] * q[:, :, None]).sum(1); quv = (U[t[si]] * q[:, :, None]).sum(1) % 1; col = S0[np.clip((quv[:, 1] * h).astype(int), 0, h - 1), np.clip((quv[:, 0] * w).astype(int), 0, w - 1)]
def bil(im, fx, fy):
    H, W = im.shape[:2]; fx = np.clip(fx, 0, W - 1.001); fy = np.clip(fy, 0, H - 1.001); x = fx.astype(int); y = fy.astype(int); u, v = fx - x, fy - y
    if im.ndim == 3: u, v = u[:, None], v[:, None]
    return im[y, x] * (1 - u) * (1 - v) + im[y, x + 1] * u * (1 - v) + im[y + 1, x] * (1 - u) * v + im[y + 1, x + 1] * u * v
ax = np.array([HJ[0], 0, HJ[2] + 2.0])
for deg in VIEW:
    g = np.radians(deg); R = np.array([[np.cos(g), 0, -np.sin(g)], [0, 1, 0], [np.sin(g), 0, np.cos(g)]]); rot = lambda p: (p - ax) @ R.T; V = rot(Q); X0, X1, Y0, Y1 = -12.5, 12.5, HJ[1] - 1, top + 0.6; W, H = int((X1 - X0) * K), int((Y1 - Y0) * K); front = (fn @ R.T)[:, 2]
    x = ((V[:, 0] - X0) * K).astype(int); yy = ((Y1 - V[:, 1]) * K).astype(int); ok = (x >= 0) & (x < W) & (yy >= 0) & (yy < H); o = np.nonzero(ok)[0]; o = o[np.argsort(V[o, 2], kind='stable')]; Z = np.full((H, W), -50, np.float32); I = np.zeros((H, W, 3), np.float32); Z[yy[o], x[o]] = V[o, 2]; I[yy[o], x[o]] = col[o]
    Zm = cv2.dilate(Z, np.ones((3, 3), np.uint8)); Z = Zm; Z = cv2.medianBlur(Z, 5); Im = cv2.medianBlur(I.astype(np.uint8), 5).astype(np.float32); Y = lum(Im)
    row, cx = np.mgrid[0:H, 0:W]; hy = Y1 - (row + 0.5) / K; hx = X0 + (cx + 0.5) / K; brow = EY + 2.55; mid = np.abs(hx) < 6.4 if deg == 0 else np.zeros_like(Y, bool); fwd = (np.stack([hx, hy, Z], -1).reshape(-1, 3) @ R + ax)[:, 2].reshape(H, W); sd3 = (np.stack([hx, hy, Z], -1).reshape(-1, 3) @ R + ax)[:, 0].reshape(H, W); ab = np.abs(sd3 - nose[0]); far = cv2.GaussianBlur((np.where(mid | (fwd > nose[2] - 6.2), hy - np.where(ab < 2.6, brow + 0.15, np.where(ab < 5.3, EY + 1.5, EY + LOW)), hy - EY - LOW) > 0).astype(np.float32), (0, 0), 0.22 * K) * ease((fwd - EAR) / 0.5) * (Z > -40); OKR = far > 0.5
    dk = ((Y < 74) & (Z > -40) & OKR).astype(np.uint8); nh, lh, st, _ = cv2.connectedComponentsWithStats(dk, connectivity=8); keep = np.array([k > 0 and st[k, 4] > 900 and (Y1 - st[k, 1] / K) > EY + 6 for k in range(nh)]); hair = keep[lh]      # (the hair is the dark that reaches over the forehead: never a brow, never an ear)
    el = lambda d: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (d, d)); up = np.maximum(Z - cv2.morphologyEx(Z, cv2.MORPH_OPEN, el(int(0.95 * K) | 1)), Z - cv2.morphologyEx(Z, cv2.MORPH_OPEN, el(int(1.5 * K) | 1)) - 0.05)      # (what stands off its surroundings and is narrower than a lock's root)
    # a lock: raised, over the brows (at the sides, further down), and joined to the hair by raised ground; the brows, the lashes and the ear are not
    reg = OKR; lk = (up > 0.06) & reg; n2, lab = cv2.connectedComponents(((lk | hair) & reg).astype(np.uint8), connectivity=8); big = np.zeros(n2, bool); cnt = np.bincount(lab[hair & reg], minlength=n2); big[cnt > 600] = True; big[0] = False; lk &= big[lab]
    lk = cv2.morphologyEx(lk.astype(np.uint8), cv2.MORPH_OPEN, el(3)).astype(bool); lk = cv2.dilate(lk.astype(np.uint8), el(7)).astype(bool) & (up > 0.015) & reg; do = lk & (Y > 50); m = cv2.GaussianBlur((cv2.dilate(do.astype(np.uint8), el(5)) > 0).astype(np.float32), (0, 0), 1.1) * far
    LP.append((np.stack([hx, hy, Z], -1)[lk] @ R + ax)[::3]); LC.append(None)
    # its paint: the nearest hair, a little up the lock
    deep = hair & (Y < 46) & ~lk; dist, L2 = cv2.distanceTransformWithLabels((~deep).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); lut = np.zeros((L2.max() + 1, 3), np.float32); hr = np.nonzero(deep); lut[L2[hr]] = Im[hr]; near = cv2.GaussianBlur(lut[L2], (0, 0), 1.2); LN.append(near[lk][::3])
    # the shade: by how near the hair (locks and all) is, more under it than over it
    H2 = (hair | lk) & reg; d = cv2.distanceTransform((~H2).astype(np.uint8), cv2.DIST_L2, 5) / K; dn = cv2.warpAffine(d, np.float32([[1, 0, 0], [0, 1, 0.12 * K]]), (W, H), borderValue=9.0); sd = np.exp(-(np.minimum(d, dn) / 0.34) ** 2) * (1 - H2) * far
    v = rot(TP); fx = (v[:, 0] - X0) * K - 0.5; fy = (Y1 - v[:, 1]) * K - 0.5; ins = (fx > 0) & (fx < W - 1) & (fy > 0) & (fy < H - 1); smp = lambda im: bil(im.astype(np.float32), fx, fy); see = ins & (np.abs(smp(Z) - v[:, 2]) < 0.22) & (front[ti] > 0.05)
    mm = smp(m) * see; nc = smp(near); ss = smp(sd) * see * np.clip((front[ti] - 0.12) / 0.35, 0, 1); k = np.nonzero(mm > M[ty, tx])[0]; M[ty[k], tx[k]] = mm[k]; C[ty[k], tx[k]] = nc[k]; np.maximum.at(SH, (ty, tx), ss); pics.append(np.hstack([Im, np.where(lk[..., None], [60, 60, 220], Im).astype(np.float32), np.repeat((255 * (1 - SHADE * sd))[..., None], 3, 2)]))
    print('from %+.0f degrees: %d points of a lock had skin for paint' % (deg, int(do.sum())))
# the sides of a lock, which no lens faces: whatever is painted as skin within a millimetre and a half of a lock's own points, in space
from scipy.spatial import cKDTree
LP, LN = np.concatenate(LP), np.concatenate(LN); D, NI = cKDTree(LP).query(TP, distance_upper_bound=0.20, workers=-1); ok = np.isfinite(D); mm = np.where(ok, 1 - ease((np.where(ok, D, 1) - 0.09) / 0.10), 0) * (lum(S0[ty, tx]) > 50); k = np.nonzero(mm > M[ty, tx])[0]; M[ty[k], tx[k]] = mm[k]; C[ty[k], tx[k]] = LN[NI[k]]
C *= 0.78      # (the ends of black hair are no lighter than the rest of it)
new = S0 * (1 - SHADE * SH)[..., None]; new = new * (1 - M[..., None]) + C * M[..., None]; new = np.clip(new + 0.5, 0, 255).astype(np.uint8); print('texels painted as hair', int((M > 0.5).sum()), '· shaded', int((SH > 0.1).sum()))
if SEE: cv2.imwrite(SEE, np.vstack(pics), [1, 92])
ok, enc = cv2.imencode('.webp', new, [cv2.IMWRITE_WEBP_QUALITY, 96]); enc = enc.tobytes()
# the file, with that one sheet in its place
f = open(IN, 'rb').read(); n0 = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + n0]); B = bytearray(f[20 + n0 + 8:]); done = 0
for im in j['images']:
    bv = j['bufferViews'][im['bufferView']]; o = bv.get('byteOffset', 0)
    if bytes(B[o:o + bv['byteLength']]) == raw[0]:
        while len(B) % 4: B.append(0)
        if not done: at = len(B); B += enc
        bv['byteOffset'] = at; bv['byteLength'] = len(enc); im['mimeType'] = 'image/webp'; done += 1; old = (o, len(raw[0]))
assert done, 'the sheet was not found in the file'
# (the old sheet's bytes are taken out, every later piece moved down by as much)
cutn = old[1] // 4 * 4; o0 = old[0]; B = B[:o0] + B[o0 + cutn:]
for bv in j['bufferViews']:
    if bv.get('buffer', 0) == 0 and bv.get('byteOffset', 0) > o0: bv['byteOffset'] -= cutn
    e = (bv.get('extensions') or {}).get('EXT_meshopt_compression')
    if e and e.get('buffer', 0) == 0 and e.get('byteOffset', 0) > o0: e['byteOffset'] -= cutn
while len(B) % 4: B.append(0)
j['buffers'][0]['byteLength'] = len(B); js = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode(); js += b' ' * (-len(js) % 4); open(OUT, 'wb').write(struct.pack('<4sII', b'glTF', 2, 12 + 8 + len(js) + 8 + len(B)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(B), b'BIN\0') + bytes(B)); print(os.path.basename(IN), len(f), 'to', os.path.getsize(OUT), 'bytes')
subprocess.run(['rm', '-r', tmp])
