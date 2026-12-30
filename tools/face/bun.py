# bun.py <body.glb> <out.glb> [--up 2.4] [--size 1.0] [--see <prefix>]: A LOW BUN AT THE NAPE, coiled of her own hair (30 Dec 2026, Chad's R356: a new mother. Her picture was taken from in front, and the generator, never shown the back of her head,
#   closed it as a smooth cap, cut blunt over the neck). Nothing of the head is taken away: a twist of hair is laid in a coil on the back of it, over the blunt edge: its place and slope read off the head itself (the lowest hair on the middle line),
#   its paint her own hair's colour and streaks in an empty corner of her own sheet, its weight all on the head's bone. The same tool does her light body (another surface, another sheet).
import sys, json, struct, numpy as np, cv2
A = sys.argv[1:]; opt = lambda k, d: (lambda i: A.pop(i + 1) if A.pop(i) else d)(A.index(k)) if k in A else d
UP = float(opt('--up', 2.4)); SIZE = float(opt('--size', 1.0)); SEE = opt('--see', ''); IN, OUT = A[:2]; rng = np.random.default_rng(20261230)
b = open(IN, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); BIN = bytearray(b[20 + n + 8:]); T = {5126: np.float32, 5123: np.uint16, 5125: np.uint32, 5121: np.uint8, 5120: np.int8, 5122: np.int16}; K = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
def acc(i):
    a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; t = T[a['componentType']]; k = K[a['type']]; s = v.get('byteOffset', 0) + a.get('byteOffset', 0); st = v.get('byteStride') or 0; w = np.dtype(t).itemsize * k
    if st and st != w: return np.stack([np.frombuffer(BIN, t, k, s + q * st) for q in range(a['count'])]) if a['count'] < 2000 else np.lib.stride_tricks.as_strided(np.frombuffer(BIN, np.uint8, st * (a['count'] - 1) + w, s), (a['count'], w), (st, 1)).copy().view(t).reshape(a['count'], k)
    return np.frombuffer(BIN, t, a['count'] * k, s).reshape(-1, k).copy()
nd = next(q for q in J['nodes'] if 'mesh' in q and 'skin' in q); PR = J['meshes'][nd['mesh']]['primitives'][0]; AT = PR['attributes']; P = acc(AT['POSITION']).astype(np.float64); N = acc(AT['NORMAL']).astype(np.float64); UV = acc(AT['TEXCOORD_0']).astype(np.float64); I = acc(PR['indices']).reshape(-1, 3).astype(np.int64)
if UV.max() > 2: raise SystemExit('bun: a packed sheet place: undo the packing first')
S = J['skins'][nd['skin']]; head = next(k for k, i in enumerate(S['joints']) if J['nodes'][i]['name'].split(':')[-1].lower().replace('mixamorig', '') == 'head')
M = J['materials'][PR['material']]; img = lambda t: J['textures'][t['index']].get('source', (J['textures'][t['index']].get('extensions') or {}).get('EXT_texture_webp', {}).get('source'))
ci = img(M['pbrMetallicRoughness']['baseColorTexture']); view = lambda i: J['bufferViews'][J['images'][i]['bufferView']]; pic = lambda i: cv2.imdecode(np.frombuffer(BIN, np.uint8, view(i)['byteLength'], view(i).get('byteOffset', 0)), cv2.IMREAD_UNCHANGED)
C = pic(ci); H, W = C.shape[:2]; at = lambda q: C[np.clip((q[:, 1] * H).astype(int), 0, H - 1), np.clip((q[:, 0] * W).astype(int), 0, W - 1), :3].astype(np.float64); V = at(UV); lum = V @ [0.114, 0.587, 0.299]
top = P[:, 1].max(); tall = top - P[:, 1].min(); cm = tall / 156.0 if tall > 10 else tall / 1.56 * 0.01; hair = (lum < 62) & (P[:, 1] > top - 27 * cm); xc = np.median(P[hair, 0]); zb = P[hair, 2]
mid = hair & (np.abs(P[:, 0] - xc) < 1.2 * cm) & (P[:, 2] < np.median(zb)); low = np.percentile(P[mid, 1], 1.5); yb = low + UP * cm; near = hair & (np.abs(P[:, 0] - xc) < 2.0 * cm) & (np.abs(P[:, 1] - yb) < 1.6 * cm) & (P[:, 2] < np.median(zb)); B0 = np.array([xc, yb, np.median(P[near, 2])]); nn = N[near].mean(0); nn[0] = 0; nn /= np.linalg.norm(nn)
print('bun: head top %.1f cm over the lowest hair at the back; the bun sits %.1f cm over it, facing (%.2f %.2f %.2f); hair colour %s' % ((top - low) / cm, UP, *nn, np.median(V[mid], 0).round().tolist()))
up = np.array([0, 1.0, 0]); up -= nn * up.dot(nn); up /= np.linalg.norm(up); rt = np.cross(up, nn)
# the coil: one rope of hair, from under its own start round to the middle
NU, NV = (188, 30) if len(P) > 60000 else (84, 14); TU = 1.72; t = np.linspace(0, 1, NU); ease = lambda x: x * x * (3 - 2 * x); s = SIZE * cm
ro = (2.02 - 1.72 * t ** 0.95) * s; an = np.radians(250) + 2 * np.pi * TU * t; ht = (-0.25 + 1.5 * ease(np.clip(t * 1.15, 0, 1))) * s; ra = 1.26 * s * (0.42 + 0.58 * ease(np.clip(t / 0.13, 0, 1))) * (1 - 0.18 * t) * (1 - 0.72 * ease(np.clip((t - 0.86) / 0.14, 0, 1))); ht -= 0.9 * s * ease(np.clip((t - 0.9) / 0.1, 0, 1)); ht -= 0.8 * s * (1 - ease(np.clip(t / 0.12, 0, 1)))
wob = np.cumsum(rng.normal(0, 1, (3, NU)), 1); wob = np.stack([np.convolve(np.pad(w - np.linspace(w[0], w[-1], NU), 12, 'edge'), np.ones(25) / 25, 'valid') for w in wob]); wob *= 0.09 * s / (np.abs(wob).max() + 1e-9)
path = B0 + np.outer((ro + wob[0]) * np.cos(an) * 1.06, rt) + np.outer((ro + wob[1]) * np.sin(an) * 0.93, up) + np.outer(ht + wob[2], nn); tg = np.gradient(path, axis=0); tg /= np.linalg.norm(tg, axis=1)[:, None]
e1 = nn - tg * (tg @ nn)[:, None]; e1 /= np.linalg.norm(e1, axis=1)[:, None]; e2 = np.cross(tg, e1); v = np.linspace(0, 2 * np.pi, NV + 1); ln = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))]) / s; TW = 0.42      # (turns of the twist a centimetre... of its own length, in radians)
locks = np.sort(rng.uniform(0, 2 * np.pi, 7)); deep = rng.uniform(0.5, 1, 7); fine = rng.normal(0, 1, 64); fi = lambda a: np.interp((a % (2 * np.pi)) / (2 * np.pi) * 64, np.arange(65), np.append(fine, fine[0]))
G = np.zeros((NU, NV + 1, 3)); aa = v[None, :] + TW * ln[:, None]; gro = sum(-d * np.exp(-((np.angle(np.exp(1j * (aa - q)))) / 0.10) ** 2) for q, d in zip(locks, deep)); rr = ra[:, None] * (1 + 0.055 * gro + 0.016 * fi(aa)); G = path[:, None] + rr[..., None] * (np.cos(v)[None, :, None] * e1[:, None] * 0.88 + np.sin(v)[None, :, None] * e2[:, None])
du = np.gradient(G, axis=0); dv = np.gradient(G, axis=1); dv[:, 0] = dv[:, -1] = (G[:, 1] - G[:, -2]) / 2; Nb = np.cross(dv, du); Nb /= np.linalg.norm(Nb, axis=2)[..., None] + 1e-12; 
if ((G - path[:, None]) * Nb).sum(2).mean() < 0: Nb = -Nb; FL = True
else: FL = False
# her sheet's empty corner
q = 1024; m = np.zeros((q, q), np.uint8); [cv2.fillConvexPoly(m, tt, 255) for tt in np.round(UV[I] * q).astype(np.int32)]; e = (cv2.dilate(m, np.ones((3, 3), np.uint8)) == 0).astype(np.uint8); e[0] = e[-1] = 0; e[:, 0] = e[:, -1] = 0; D = cv2.distanceTransform(e, cv2.DIST_C, 3); cy, cx = np.unravel_index(np.argmax(D), D.shape); hw = int(D[cy, cx]) - 1; x0, x1, y0, y1 = [int(z * W / q) for z in (cx - hw, cx + hw)] + [int(z * H / q) for z in (cy - hw, cy + hw)]; w, h = x1 - x0, y1 - y0
if hw < 8: raise SystemExit('bun: no empty corner on this sheet')
# its paint: streaks that run along the rope and turn with it, her hair's own colour, a grey one here and there as at her temples
hc = np.median(V[mid & (lum < 45)], 0); y, x = np.mgrid[0:h, 0:w]; vv = y / h * 2 * np.pi; k = rng.normal(0, 1, 420); k2 = rng.normal(0, 1, 90); st = lambda a, k: np.interp((a % (2 * np.pi)) / (2 * np.pi) * len(k), np.arange(len(k) + 1), np.append(k, k[0])); SEG = 6.5; aq = vv + TW * SEG * x / w; L = 1 + 0.30 * st(aq, k) + 0.22 * st(aq, k2) + 0.05 * rng.normal(0, 1, (h, w)); L *= 1 - 0.62 * np.clip(sum(d * np.exp(-((np.angle(np.exp(1j * (aq - z)))) / 0.12) ** 2) for z, d in zip(locks, deep)), 0, 1); g = st(aq, (rng.uniform(0, 1, 420) > 0.975).astype(float)) * 0.55
col = np.clip(hc[None, None] * np.clip(L, 0.35, 2.1)[..., None] * 1.15 + g[..., None] * np.array([70, 74, 78]), 0, 255).astype(np.uint8); C[y0:y1, x0:x1, :3] = col; bd = 6
u0 = (x0 + bd) / W; u1 = (x1 - bd) / W; v0 = y0 / H; v1 = y1 / H; seg = ln / SEG; nseg = int(np.ceil(seg[-1])); verts = []; norms = []; uvs = []; tris = []
for z in range(nseg):      # (the sheet's piece is used again every 6.5 cm of the rope: a place of its own for each, so the streaks meet)
    r = [i for i in range(NU) if z - 1e-6 <= seg[i] <= z + 1 + 1e-6]; 
    if r and r[-1] < NU - 1: r = r + [r[-1] + 1]
    base = sum(len(a) for a in verts); 
    for i in r:
        f = min(1, max(0, seg[i] - z)); verts.append(G[i]); norms.append(Nb[i]); vq = (v / (2 * np.pi)); uvs.append(np.stack([np.full(NV + 1, u0 + (u1 - u0) * f), v0 + (v1 - v0) * (0.02 + 0.96 * vq)], 1))
    for a in range(len(r) - 1):
        for c in range(NV): p0 = base + a * (NV + 1) + c; q0 = p0 + NV + 1; tris += [[p0, q0, p0 + 1], [p0 + 1, q0, q0 + 1]]
VB = np.concatenate(verts); NB = np.concatenate(norms); TB = np.concatenate(uvs); IB = np.array(tris); fn = np.cross(VB[IB[:, 1]] - VB[IB[:, 0]], VB[IB[:, 2]] - VB[IB[:, 0]]); 
if (fn * NB[IB[:, 0]]).sum(1).mean() < 0: IB = IB[:, ::-1]
print('  %d points, %d triangles; %.1f cm wide, %.1f out from the head; its paint %d x %d on a sheet of %d' % (len(VB), len(IB), np.ptp(VB @ rt) / cm, ((VB - B0) @ nn).max() / cm, w, h, W))
# laid into the file: every list longer by the bun's
def put(i, more):
    a = J['accessors'][i]; o = acc(i); t = T[a['componentType']]; nw = np.concatenate([o, more.astype(t)]) if len(more) else o; raw = nw.astype(t).tobytes(); 
    while len(BIN) % 4: BIN.append(0)
    J['bufferViews'].append({'buffer': 0, 'byteOffset': len(BIN), 'byteLength': len(raw)}); BIN.extend(raw); a['bufferView'] = len(J['bufferViews']) - 1; a['byteOffset'] = 0; a['count'] = len(nw)
    if 'min' in a: a['min'] = nw.min(0).tolist(); a['max'] = nw.max(0).tolist()
nv = len(P); jt = np.zeros((len(VB), 4)); jt[:, 0] = head; wa = J['accessors'][AT['WEIGHTS_0']]; full = {5126: 1, 5121: 255, 5123: 65535}[wa['componentType']]; wt = np.zeros((len(VB), 4)); wt[:, 0] = full; put(AT['POSITION'], VB); put(AT['NORMAL'], NB); put(AT['TEXCOORD_0'], TB); put(AT['JOINTS_0'], jt); put(AT['WEIGHTS_0'], wt)
if 'TANGENT' in AT: tn = np.cross(NB, np.array([0.3, 1, 0.2])); tn /= np.linalg.norm(tn, axis=1)[:, None]; put(AT['TANGENT'], np.concatenate([tn, np.ones((len(tn), 1))], 1))
ia = J['accessors'][PR['indices']]; 
if ia['componentType'] == 5123 and nv + len(VB) > 65535: o = acc(PR['indices']).astype(np.uint32); ia['componentType'] = 5125; raw = o.tobytes(); BIN.extend(b'\0' * (-len(BIN) % 4)); J['bufferViews'].append({'buffer': 0, 'byteOffset': len(BIN), 'byteLength': len(raw)}); BIN.extend(raw); ia['bufferView'] = len(J['bufferViews']) - 1; ia['byteOffset'] = 0
put(PR['indices'], (IB + nv).reshape(-1, 1))
def repic(i, a, ext): 
    raw = cv2.imencode(ext, a, [cv2.IMWRITE_JPEG_QUALITY, 97] if ext == '.jpg' else [])[1].tobytes(); BIN.extend(b'\0' * (-len(BIN) % 4)); J['bufferViews'].append({'buffer': 0, 'byteOffset': len(BIN), 'byteLength': len(raw)}); BIN.extend(raw); J['images'][i]['bufferView'] = len(J['bufferViews']) - 1; J['images'][i]['mimeType'] = 'image/jpeg' if ext == '.jpg' else 'image/png'
repic(ci, C, '.jpg')
for tx, val in ((M.get('normalTexture'), (255, 128, 128)), (M['pbrMetallicRoughness'].get('metallicRoughnessTexture'), (0, 222, 0))):      # (flat, dull, no metal: hair gives nothing back)
    if not tx: continue
    i = img(tx); a = pic(i); hh, ww = a.shape[:2]; a[int(y0 / H * hh):int(np.ceil(y1 / H * hh)), int(x0 / W * ww):int(np.ceil(x1 / W * ww)), :3] = val; repic(i, a, '.jpg' if J['images'][i].get('mimeType') == 'image/jpeg' else '.png')
# only what is used is written
used = sorted({a['bufferView'] for a in J['accessors'] if 'bufferView' in a} | {i['bufferView'] for i in J['images']}); nb = bytearray(); mp = {}; views = []
for i in used: v9 = dict(J['bufferViews'][i]); s9 = v9.get('byteOffset', 0); nb.extend(b'\0' * (-len(nb) % 4)); mp[i] = len(views); v9['byteOffset'] = len(nb); nb.extend(BIN[s9:s9 + v9['byteLength']]); views.append(v9)
for a in J['accessors']: 
    if 'bufferView' in a: a['bufferView'] = mp[a['bufferView']]
for i in J['images']: i['bufferView'] = mp[i['bufferView']]
nb.extend(b'\0' * (-len(nb) % 4)); J['bufferViews'] = views; J['buffers'] = [{'byteLength': len(nb)}]; js = json.dumps(J, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4); open(OUT, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(js) + len(nb)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(nb), 0x004E4942) + bytes(nb)); print('  ->', OUT, len(nb) // 1048576, 'MB')
