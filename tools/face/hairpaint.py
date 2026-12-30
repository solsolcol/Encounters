# hairpaint.py <body.glb> <out.glb> [--up 2.4] [--lift 1.0] [--grey 0.6]: HAIR THAT IS A CAP OF BLACK PAINT COMBED INTO STRANDS (30 Dec 2026, Chad's R356: a new mother). A generated head's hair often comes near pure black, one flat shape: here every dot of it on her own sheet is
#   painted again by where it lies on the head: strands drawn back from the forehead over the head and round it to one place at the nape (where bun.py ties them), brown black, no two alike, a grey one here and there at the temples. Nothing shines (R288). Skin, brows and eyes are never
#   touched: only what was hair, as much as it was dark. Both her bodies are painted by the same rule from the same numbers, so near and far are one head of hair
import sys, json, struct, numpy as np, cv2
A = sys.argv[1:]; opt = lambda k, d: (lambda i: A.pop(i + 1) if A.pop(i) else d)(A.index(k)) if k in A else d
UP = float(opt('--up', 2.4)); LIFT = float(opt('--lift', 1.0)); GREY = float(opt('--grey', 0.6)); IN, OUT = A[:2]; rng = np.random.default_rng(20261230)
b = open(IN, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); BIN = bytearray(b[20 + n + 8:]); T = {5126: np.float32, 5123: np.uint16, 5125: np.uint32, 5121: np.uint8, 5120: np.int8, 5122: np.int16}; K = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
def acc(i):
    a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; t = T[a['componentType']]; k = K[a['type']]; s = v.get('byteOffset', 0) + a.get('byteOffset', 0); st = v.get('byteStride') or 0; w = np.dtype(t).itemsize * k
    if st and st != w: return np.lib.stride_tricks.as_strided(np.frombuffer(BIN, np.uint8, st * (a['count'] - 1) + w, s), (a['count'], w), (st, 1)).copy().view(t).reshape(-1, k)
    return np.frombuffer(BIN, t, a['count'] * k, s).reshape(-1, k).copy()
nd = next(q for q in J['nodes'] if 'mesh' in q and 'skin' in q); PR = J['meshes'][nd['mesh']]['primitives'][0]; AT = PR['attributes']; P = acc(AT['POSITION']).astype(np.float64); UV = acc(AT['TEXCOORD_0']).astype(np.float64); IX = acc(PR['indices']).reshape(-1, 3)
if UV.max() > 2: raise SystemExit('hairpaint: a packed sheet place: undo the packing first')
M = J['materials'][PR['material']]; img = lambda t: J['textures'][t['index']].get('source', (J['textures'][t['index']].get('extensions') or {}).get('EXT_texture_webp', {}).get('source')); ci = img(M['pbrMetallicRoughness']['baseColorTexture']); vw = J['bufferViews'][J['images'][ci]['bufferView']]
C = cv2.imdecode(np.frombuffer(BIN, np.uint8, vw['byteLength'], vw.get('byteOffset', 0)), cv2.IMREAD_UNCHANGED); H, W = C.shape[:2]; lumv = lambda c: c[..., :3].astype(np.float64) @ [0.114, 0.587, 0.299]; V = lumv(C[np.clip((UV[:, 1] * H).astype(int), 0, H - 1), np.clip((UV[:, 0] * W).astype(int), 0, W - 1)])
top = P[:, 1].max(); tall = top - P[:, 1].min(); cm = tall / 156.0; hair = (V < 62) & (P[:, 1] > top - 27 * cm); xc = np.median(P[hair, 0]); mid = hair & (np.abs(P[:, 0] - xc) < 1.2 * cm) & (P[:, 2] < np.median(P[hair, 2])); low = np.percentile(P[mid, 1], 1.5)
back = P[mid & (np.abs(P[:, 1] - low - UP * cm) < 1.5 * cm), 2].min(); bun = np.array([xc, low + UP * cm, back]); hd = P[P[:, 1] > top - 20 * cm]; c0 = np.array([xc, top - 10 * cm, (hd[:, 2].min() + hd[:, 2].max()) / 2]); ax = bun - c0; ax /= np.linalg.norm(ax); e1 = np.array([1.0, 0, 0]); e1 -= ax * e1.dot(ax); e1 /= np.linalg.norm(e1); e2 = np.cross(ax, e1)
# every dot of the sheet the head paints, and where on the head it lies
tri = np.nonzero((P[IX][:, :, 1] > top - 30 * cm).all(1))[0]; Q = UV[IX[tri]] * [W, H]; R = P[IX[tri]]; k = np.ceil(np.maximum.reduce([np.linalg.norm(Q[:, 0] - Q[:, 1], axis=1), np.linalg.norm(Q[:, 1] - Q[:, 2], axis=1), np.linalg.norm(Q[:, 2] - Q[:, 0], axis=1)]) * 1.7).astype(int) + 1; k = np.minimum(k, 260); XYZ = np.zeros((H, W, 3), np.float32); got = np.zeros((H, W), bool)
for q in np.unique(k):
    s = np.nonzero(k == q)[0]; i, j = np.meshgrid(np.arange(q + 1), np.arange(q + 1), indexing='ij'); g = i + j <= q; u, v = i[g] / q, j[g] / q; w = 1 - u - v
    for z in range(0, len(s), max(1, 400000 // len(u))):
        f = s[z:z + max(1, 400000 // len(u))]; uv = Q[f, 0, None] * w[:, None] + Q[f, 1, None] * u[:, None] + Q[f, 2, None] * v[:, None]; p = R[f, 0, None] * w[:, None] + R[f, 1, None] * u[:, None] + R[f, 2, None] * v[:, None]; x = np.clip(uv[..., 0].astype(int), 0, W - 1).ravel(); y = np.clip(uv[..., 1].astype(int), 0, H - 1).ravel(); XYZ[y, x] = p.reshape(-1, 3); got[y, x] = True
for _ in range(3):      # (two dots past every chart's edge)
    m = got.astype(np.uint8); s_ = cv2.blur(XYZ * m[..., None], (3, 3)) * 9; c_ = cv2.blur(m.astype(np.float32), (3, 3)) * 9; e = ~got & (c_ > 0.5); XYZ[e] = (s_[e] / c_[e][:, None]); got |= e
y, x = np.nonzero(got); p = XYZ[y, x].astype(np.float64); d = p - c0; r = np.linalg.norm(d, axis=1); d /= r[:, None]; ph = np.arctan2(d @ e2, d @ e1); th = np.arccos(np.clip(d @ ax, -1, 1))      # (ph: which strand; th: how far along it, 0 at the bun)
# what is hair: dark, on the head, and neither brow nor eye nor nostril (the face from under the hairline to the chin, in front)
o = C[y, x, :3].astype(np.float64); L0 = lumv(cv2.GaussianBlur(C[..., :3], (0, 0), 1.2))[y, x]; a = np.clip((92 - L0) / 44, 0, 1); a = a * a * (3 - 2 * a); front = (p[:, 2] > c0[2] + 3.4 * cm) & (np.abs(p[:, 0] - xc) < 6.3 * cm) & (p[:, 1] < top - 6.2 * cm) & (p[:, 1] > top - 25 * cm); a[front] = 0; a[p[:, 1] < low - 3 * cm] = 0; ear = (np.abs(p[:, 0] - xc) > 6.2 * cm) & (np.abs(p[:, 1] - (top - 13.5 * cm)) < 3.4 * cm) & (np.abs(p[:, 2] - c0[2]) < 2.6 * cm) & (np.abs(p[:, 0] - xc) > np.percentile(np.abs(P[hair, 0] - xc), 97)); a[ear] = 0
# the back of an ear that the generator painted as hair is an ear: skin, a little in the shade of the head
out_ = p[:, 0] - xc; wd = np.zeros(len(p))      # (how wide the head itself is at that height: read before the ear and behind it, so that what stands out past it is the ear)
for sd in (-1, 1):
    ys_ = np.arange(top - 20 * cm, top - 9 * cm, 0.5 * cm); F_ = []
    for z0, z1 in ((-7.2, -4.6), (2.6, 4.8)): sel = (P[:, 2] > c0[2] + z0 * cm) & (P[:, 2] < c0[2] + z1 * cm) & ((P[:, 0] - xc) * sd > 0); F_.append(np.array([np.percentile((P[sel & (np.abs(P[:, 1] - v_) < 0.8 * cm), 0] - xc) * sd, 85) if (sel & (np.abs(P[:, 1] - v_) < 0.8 * cm)).sum() > 6 else 7.0 * cm for v_ in ys_]))
    m_ = out_ * sd > 0; t_ = np.clip((p[m_, 2] - (c0[2] - 5.9 * cm)) / (9.6 * cm), 0, 1); wd[m_] = np.interp(p[m_, 1], ys_, F_[0]) * (1 - t_) + np.interp(p[m_, 1], ys_, F_[1]) * t_ + 0.55 * cm * np.sin(np.pi * t_)
er = np.clip((np.abs(out_) - wd - 0.15 * cm) / (0.35 * cm), 0, 1) * np.clip((3.5 * cm - np.abs(p[:, 1] - (top - 15.4 * cm))) / (0.3 * cm), 0, 1) * (p[:, 2] > c0[2] - 4.6 * cm) * (p[:, 2] < c0[2] + 3.0 * cm); lit = (er > 0.9) & (L0 > 95); ae = np.clip((112 - L0) / 42, 0, 1) * er; a = a * (1 - er)
per = lambda v, t: np.interp((t % (2 * np.pi)) / (2 * np.pi) * len(v), np.arange(len(v) + 1), np.append(v, v[0])); band = [rng.normal(0, 1, q) for q in (46, 190, 620, 1500)]; wob = rng.normal(0, 1, (7, 40)); w1 = sum(per(wob[i], ph) * np.sin(th * (1.5 + i) + i) for i in range(7)) * 0.016; w2 = per(rng.normal(0, 1, 260), ph) * np.sin(th * 5 + 2) * 0.006; f = ph + w1 + w2
fine = 0.30 * per(band[0], f) + 0.42 * per(band[1], f + 0.02 * np.sin(th * 3)) + 0.55 * per(band[2], f) + 0.45 * per(band[3], f + 0.004 * np.sin(th * 9)); lv = np.exp(0.33 * fine); keep = np.clip(L0 / max(6.0, np.median(L0[a > 0.9])), 0.75, 1.5) ** 0.35      # (what little shape its own paint had is kept)
base = np.array([25.0, 30.0, 37.5]) * LIFT; col = base * (np.clip(lv, 0.5, 2.1) * keep)[:, None]; col = col * np.array([1 / 1.03, 1, 1.03]) ** np.clip(fine, -2, 2)[:, None]
g1 = per(rng.random(1900), f); side = np.exp(-(((np.abs(p[:, 0] - xc) - 6.3 * cm) / (2.6 * cm)) ** 2)) * np.clip((p[:, 2] - c0[2] + 3 * cm) / (5 * cm), 0, 1); gr = np.clip((g1 - (0.985 - 0.05 * side)) / 0.012, 0, 1) * GREY * (0.35 + 0.65 * side); col = col * (1 - gr[:, None]) + np.array([112.0, 116, 120]) * gr[:, None]
sk = np.median(o[lit], 0) if lit.sum() > 50 else np.array([110.0, 140, 190]); o = o * (1 - ae[:, None]) + sk * 0.8 * (1 + 0.04 * np.clip(rng.normal(0, 1, (len(y), 1)), -2, 2)) * ae[:, None]
C[y, x, :3] = np.clip(o * (1 - a[:, None]) + col * a[:, None] + rng.random((len(y), 1)) - 0.5, 0, 255).astype(np.uint8); ok, e = cv2.imencode('.jpg', C[..., :3], [cv2.IMWRITE_JPEG_QUALITY, 97])
while len(BIN) % 4: BIN.append(0)
J['bufferViews'].append({'buffer': 0, 'byteOffset': len(BIN), 'byteLength': len(e)}); BIN.extend(e.tobytes()); J['images'][ci] = {**{q: v for q, v in J['images'][ci].items() if q not in ('uri',)}, 'bufferView': len(J['bufferViews']) - 1, 'mimeType': 'image/jpeg'}
# (only what is still used goes into the file)
used = sorted({q['bufferView'] for q in J['accessors'] + J['images'] if 'bufferView' in q}); nb = bytearray(); mp = {}
for i in used:
    v = J['bufferViews'][i]; o = v.get('byteOffset', 0); d_ = BIN[o:o + v['byteLength']]
    while len(nb) % 4: nb.append(0)
    v['byteOffset'] = len(nb); nb.extend(d_); mp[i] = len(mp)
J['bufferViews'] = [J['bufferViews'][i] for i in used]
for q in J['accessors'] + J['images']:
    if 'bufferView' in q: q['bufferView'] = mp[q['bufferView']]
BIN = nb
while len(BIN) % 4: BIN.append(0)
J['buffers'][0]['byteLength'] = len(BIN); js = json.dumps(J, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4); open(OUT, 'wb').write(struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(BIN)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(BIN), 0x004E4942) + bytes(BIN))
print('hairpaint: %d dots of %d x %d were hair, from %d to %d in brightness (median); lowest hair %.1f cm under the top; %d dots of the ears given back their skin' % ((a > 0.5).sum(), W, H, np.median(L0[a > 0.5]), np.median(lumv(C[y, x])[a > 0.5]), (top - low) / cm, (ae > 0.5).sum()))
