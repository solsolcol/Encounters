# tools/face/front.py <plain .glb> <front.png> · THE FACE STRAIGHT ON, AS rface.py DRAWS IT (flat paint, orthographic, 0.30 m over 1024 points), WITHOUT BLENDER (HEADS, 28 Dec 2026; FACES made it a tool of its own): needs full.npz beside the picture (readhead.py's). What it prints is rface's log: where the head and the middle of the picture are.
#   In headdata.sh's place of Blender: FACE_BPY=tools/face/front.sh
import sys, json, struct, os, io, ctypes, numpy as np, cv2; from PIL import Image; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rv')); from rv import L_, fp
B_, OUT = sys.argv[1:3]; W_ = os.path.dirname(os.path.abspath(OUT)); N = 1024; OS = 0.30; SS = 3
b = open(B_, 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + jl]); BB = b[20 + jl + 8:]; No = J['nodes']; par = {c: i for i, n in enumerate(No) for c in n.get('children', [])}
def loc(n):
    if 'matrix' in n: return np.array(n['matrix'], float).reshape(4, 4).T
    t = np.array(n.get('translation', [0, 0, 0]), float); x, y, z, w = np.array(n.get('rotation', [0, 0, 0, 1]), float); s = np.array(n.get('scale', [1, 1, 1]), float)
    R = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]); M = np.eye(4); M[:3, :3] = R * s; M[:3, 3] = t; return M
def glob(i):
    M = loc(No[i])
    while i in par: i = par[i]; M = loc(No[i]) @ M
    return M
D = np.load(W_ + '/full.npz', allow_pickle=True); names = list(D['names']); sk = J['skins'][0]['joints']; w = []; m = []
for nm in ('Hips', 'neck', 'Head', 'head_end', 'headfront'): k = names.index(nm); w.append(glob(sk[k])[:3, 3]); m.append(np.linalg.inv(D['ibm'][k])[:3, 3])
w, m = np.array(w), np.array(m); SC = np.linalg.norm(w[2] - w[0]) / np.linalg.norm(m[2] - m[0]); off = w - SC * m; c = (w[2] + w[3]) / 2
print('head', w[2]); print('centre (%r, %r, %r)' % (float(c[0]), float(-c[2]), float(c[1])))
P = SC * D['pos'] + off.mean(0); k = N * SS / OS; V = np.zeros((len(P), 3), np.float32); V[:, 0] = (P[:, 0] - c[0]) * k + N * SS / 2; V[:, 1] = (P[:, 1] - c[1]) * k + N * SS / 2; V[:, 2] = P[:, 2] * k; W = N * SS
zb = np.full((W, W), -1e9, np.float32); idm = np.full((W, W), -1, np.int32); bc = np.zeros((W, W, 2), np.float32); T = np.ascontiguousarray(D['ix'], np.int32); L_.ras(fp(V, ctypes.c_float), fp(T, ctypes.c_int), len(T), W, W, fp(zb, ctypes.c_float), fp(idm, ctypes.c_int), fp(bc, ctypes.c_float), 1, 0)
t_ = next((J['textures'][m['pbrMetallicRoughness']['baseColorTexture']['index']] for m in J.get('materials', []) if 'baseColorTexture' in m.get('pbrMetallicRoughness', {})), None); im = J['images'][t_.get('source', t_.get('extensions', {}).get('EXT_texture_webp', {}).get('source', 0)) if t_ else 0]; v = J['bufferViews'][im['bufferView']]; o = v.get('byteOffset', 0); tex = np.array(Image.open(io.BytesIO(BB[o:o + v['byteLength']])).convert('RGB'))
on = idm >= 0; t = T[idm[on]]; u = bc[on]; B3 = np.stack([u[:, 0], u[:, 1], 1 - u.sum(1)], 1); uv = (D['uv'][t] * B3[:, :, None]).sum(1); H, Wt = tex.shape[:2]; pic = np.zeros((W, W, 3), np.float32); pic[on] = (tex[(uv[:, 1] % 1 * H).astype(int) % H, (uv[:, 0] % 1 * Wt).astype(int) % Wt] / 255.) ** 2.2
pic = cv2.resize(pic, (N, N), interpolation=cv2.INTER_AREA); Image.fromarray((pic ** (1 / 2.2) * 255).round().astype(np.uint8)).save(OUT)
