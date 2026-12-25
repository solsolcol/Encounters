# scene.py <scene.bin> <out.jpg> <phone|desk> : draws what scene.js wrote: people in their own paint, the set in its own colours, no light of the game's; pictures left to right, top to bottom
import sys, json, struct, numpy as np, cv2, glob
from concurrent.futures import ProcessPoolExecutor
R = '/home/user/Encounters/assets/'; src, out, scr = sys.argv[1:4]; raw = np.memmap(src, np.uint8, 'r'); k = 0
b = bytes(raw[:4000000]); k = b.index(b'\n'); h = json.loads(b[:k]); base = k + 1; arr = lambda r, d: np.frombuffer(bytes(raw[base + r[0]:base + r[0] + r[1] * 4]), d)
W, H = (468, 1012) if scr == 'phone' else (960, 540); SS = 1
def sheet(who, n):
    for f in sorted(glob.glob(R + 'p5?%s*.glb' % who), key=len, reverse=True):
        d = open(f, 'rb').read(); L = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + L]); c = max(j['accessors'][p['attributes']['POSITION']]['count'] for m in j['meshes'] for p in m['primitives'])
        mt = j['materials'][next(p['material'] for m in j['meshes'] for p in m['primitives'])]; tx = j['textures'][mt['pbrMetallicRoughness']['baseColorTexture']['index']]; im = j['images'][tx.get('source', (tx.get('extensions') or {}).get('EXT_texture_webp', {}).get('source', 0))]; bv = j['bufferViews'][im['bufferView']]; o = 28 + L + bv.get('byteOffset', 0); T = cv2.imdecode(np.frombuffer(d[o:o + bv['byteLength']], np.uint8), 1)
        if c == n: return T
    return T
def draw(i):
    M = h['moments'][i]; VP = np.array(M['vp']).reshape(4, 4).T; im = np.full((H, W, 3), 60, np.uint8); TR, CO = [], []
    S = arr(M['set'], np.float32).reshape(-1, 3, 3); C = arr(M['col'], np.float32).reshape(-1, 3)
    if len(S): N = np.cross(S[:, 1] - S[:, 0], S[:, 2] - S[:, 0]); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; L = 0.55 + 0.35 * np.abs(N @ np.array([0.3, 0.85, 0.4])); TR.append(S); CO.append((np.sqrt(np.clip(C, 0, 1)) * 255 * L[:, None])[:, ::-1])
    for key, r in M['people']:
        q = h['meshes'][key]; X = arr(r, np.float32).reshape(-1, 3); U = arr(q['uv'], np.float32).reshape(-1, 2); I = arr(q['idx'], np.uint32).reshape(-1, 3); T = sheet(q['who'], q['n']); th, tw = T.shape[:2]; c = U[I].mean(1) % 1.0; A = T[(c[:, 1] * (th - 1)).astype(int), (c[:, 0] * (tw - 1)).astype(int)].astype(np.float32); t = X[I]; N = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
        e = np.array(M['eye']) - t[:, 0]; keep = (N * e).sum(1) > 0; e /= np.linalg.norm(e, axis=1, keepdims=True); L = 0.55 + 0.55 * np.clip((N * (e * 0.7 + np.array([0.1, 0.5, 0.1]))).sum(1), 0, 1); TR.append(t[keep]); CO.append(np.clip(A * L[:, None], 0, 255)[keep])
    t = np.concatenate(TR); c = np.concatenate(CO).astype(np.uint8); p = np.concatenate([t, np.ones((*t.shape[:2], 1))], 2) @ VP.T; w = p[:, :, 3]; ok = (w > 0.08).all(1); p, c, w = p[ok], c[ok], w[ok]; x = np.stack([(p[:, :, 0] / w * 0.5 + 0.5) * W, (0.5 - p[:, :, 1] / w * 0.5) * H], 2); inb = (x[:, :, 0].max(1) > 0) & (x[:, :, 0].min(1) < W) & (x[:, :, 1].max(1) > 0) & (x[:, :, 1].min(1) < H); x, c, w = x[inb], c[inb], w[inb]; o = np.argsort(-w.mean(1)); xi = np.round(np.clip(x, -4000, 4000) * 16).astype(np.int32)
    for j in o: cv2.fillConvexPoly(im, xi[j], c[j].tolist(), cv2.LINE_8, 4)
    cv2.putText(im, '%.2f' % M['t'], (8, 30), 0, 0.8, (0, 0, 0), 4, cv2.LINE_AA); cv2.putText(im, '%.2f' % M['t'], (8, 30), 0, 0.8, (255, 255, 255), 2, cv2.LINE_AA); return im
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as X: P = list(X.map(draw, range(len(h['moments']))))
    col = 4 if scr == 'phone' else 2
    while len(P) % col: P.append(np.zeros_like(P[0]))
    cv2.imwrite(out, np.vstack([np.hstack(P[i:i + col]) for i in range(0, len(P), col)]), [1, 90]); print(out, h['moments'][0]['t'])
