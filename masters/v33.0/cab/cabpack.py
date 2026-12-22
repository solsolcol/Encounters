# v33.0 (R69) · THE TAXI'S CABIN, step 4: its shape, its paint and its eight baked lamps laid out as plain numbers for cabpack.mjs:
#   cabpack.py <dir of cab2/cab3> <cab1.blend.glass.json> <out dir>      (Blender's Python; the game's axes: x right, y up, z back)
import bpy, sys, os, json, numpy as np
d, gj, o = sys.argv[1:4]; os.makedirs(o, exist_ok=True); LAMPS = ['left', 'right', 'front', 'back', 'top', 'dash', 'meter', 'phone']
bpy.ops.wm.open_mainfile(filepath=d + '/cab2.blend'); L = {k: dict(np.load(f'{d}/L-{k}.npz', allow_pickle=True)) for k in LAMPS}; man = {'pieces': {}, 'lamps': LAMPS}; ax = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1)
def w(name, a, t): a = np.ascontiguousarray(a, dtype=t); a.tofile(f'{o}/{name}.bin'); return {'file': name + '.bin', 'type': np.dtype(t).name, 'n': int(a.size)}
# (one white for each lamp over the whole cabin: its brightest twentieth of a hundredth, so a point by the lamp itself does not take the room)
S = {k: float(np.percentile(L[k]['cab'], 99.7)) for k in LAMPS}; man['scale'] = [S[k] for k in LAMPS]
for name in ('cab', 'garland'):
    me = bpy.data.objects[name].data; n = len(me.vertices); co = np.empty(n * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); nl = len(me.loops); vi = np.empty(nl, np.int32); me.loops.foreach_get('vertex_index', vi); no = np.empty(nl * 3, np.float32); me.corner_normals.foreach_get('vector', no); no = no.reshape(-1, 3); uv = np.empty(nl * 2, np.float32); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
    key = np.concatenate([vi[:, None].astype(np.float64), np.round(no * 60), np.round(uv * 16384)], 1); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); v = vi[first]
    lm = np.stack([np.sqrt(np.clip(L[k][name][v] / S[k], 0, 1)) for k in LAMPS], 1); pos = co[v]
    if name == 'garland': g0 = np.array(json.load(open(d + '/cab.json'))['garland']); pos = pos - g0; man['garland'] = ax(g0[None])[0].tolist()
    ix = inv.reshape(-1, 3)
    if name == 'cab': gp = ax(pos); sp = (np.abs(gp[:, 0]) < 0.024) & (gp[:, 1] > 1.40) & (gp[:, 1] < 1.468) & (gp[:, 2] > 0.95) & (gp[:, 2] < 1.10); uv = uv.copy(); uv[first[sp]] = (2256.0 / 4096, 1 - 459.0 / 2048); print('the lining\'s speck painted over:', int(sp.sum()), 'points')
    man['pieces'][name] = {'verts': len(v), 'pos': w(name + '_pos', ax(pos), np.float32), 'nor': w(name + '_nor', ax(no[first]), np.float32), 'uv': w(name + '_uv', np.stack([uv[first][:, 0], 1 - uv[first][:, 1]], 1), np.float32), 'l0': w(name + '_l0', lm[:, :4], np.float32), 'l1': w(name + '_l1', lm[:, 4:], np.float32), 'ix': w(name + '_ix', ix, np.uint32)}; print(name, len(v), 'points', len(ix), 'triangles')
# the panes (each with metres for its uv: along the car, up the pane), and the windows' mask: side, windscreen, rear, a pixel about 9 mm, softened
G = json.load(open(gj)); P, N, U, I = [], [], [], []; W, H = 256, 64; M = np.zeros((H, W, 3), np.float32)
def fill(tri, c):
    lo = np.maximum(np.floor(tri.min(0)).astype(int), 0); hi = np.minimum(np.ceil(tri.max(0)).astype(int) + 1, [W, H])
    if (hi <= lo).any(): return
    gx, gy = np.meshgrid(np.arange(lo[0], hi[0]) + 0.5, np.arange(lo[1], hi[1]) + 0.5); a, b, c_ = tri; dt = (b[0] - a[0]) * (c_[1] - a[1]) - (c_[0] - a[0]) * (b[1] - a[1])
    if abs(dt) < 1e-9: return
    u = ((gx - a[0]) * (c_[1] - a[1]) - (c_[0] - a[0]) * (gy - a[1])) / dt; v = ((b[0] - a[0]) * (gy - a[1]) - (gx - a[0]) * (b[1] - a[1])) / dt; k = (u >= -0.01) & (v >= -0.01) & (u + v <= 1.01); M[lo[1]:hi[1], lo[0]:hi[0], c][k] = 1
FA, FB, BA, BB = np.array([1.068, -1.244]), np.array([1.462, -0.347]), np.array([1.168, 2.064]), np.array([1.451, 1.242])
for n, V, F in G:
    side = any(k in n for k in ('DoorGlass', 'Quarterpanel')); front = n.startswith('Windsheild _'); rear = n.startswith('Windsheild Rear')
    if not (side or front or rear): continue
    v = ax(np.array(V)); tris = [[f[0], f[i], f[i + 1]] for f in F for i in range(1, len(f) - 1)]; t = np.array(tris)
    if side: q = np.stack([(v[:, 2] + 0.80) / 2.30 * W, (v[:, 1] - 1.05) / 0.45 * H], 1); ch = 0; uv = np.stack([v[:, 2], v[:, 1]], 1); t = t[(v[t][:, :, 0].mean(1) < 0) | (v[t][:, :, 0].mean(1) > 0)]
    else: A, B = (FA, FB) if front else (BA, BB); D = B - A; l = np.linalg.norm(D); s = ((v[:, 1:] - A) @ (D / l)) / l; hw = 0.76 if front else 0.68; q = np.stack([(v[:, 0] / hw * 0.5 + 0.5) * W, s * H], 1); ch = 1 if front else 2; uv = np.stack([v[:, 0], s * l], 1)
    for f in t: fill(q[f], ch)
    # one skin of each pane (the generator's glass has two faces): the inner, by its place
    c = v[t].mean(1); nn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9); inn = (nn * (np.array([0, 1.1, 0.2]) - c)).sum(1) > 0.0; t = t[inn]; b = sum(len(p) for p in P); used = np.unique(t); r = np.full(len(v), -1); r[used] = np.arange(len(used)); P.append(v[used]); U.append(uv[used]); I.append(r[t] + b)
    vn = np.zeros((len(v), 3)); [np.add.at(vn, t[:, k], nn[inn]) for k in range(3)]; vn /= np.maximum(np.linalg.norm(vn, axis=1, keepdims=True), 1e-9); N.append(vn[used]); print(n, 'pane', len(t))
P, N, U, I = map(np.concatenate, (P, N, U, I)); man['pieces']['glass'] = {'verts': len(P), 'pos': w('glass_pos', P, np.float32), 'nor': w('glass_nor', N, np.float32), 'uv': w('glass_uv', U, np.float32), 'ix': w('glass_ix', I, np.uint32)}
k = np.array([1, 4, 6, 4, 1], np.float32) / 16
for _ in range(2): M = np.apply_along_axis(lambda a: np.convolve(np.pad(a, 2, mode='edge'), k, 'valid'), 0, M); M = np.apply_along_axis(lambda a: np.convolve(np.pad(a, 2, mode='edge'), k, 'valid'), 1, M)
from PIL import Image; Image.fromarray((np.clip(M, 0, 1) * 255 + 0.5).astype(np.uint8)).save(o + '/win.png'); print('windows cover', M.mean((0, 1)).round(3))
K = np.load(d + '/skin.npz'); man['pieces']['skin'] = {'verts': len(K['pos']), 'pos': w('skin_pos', K['pos'], np.float32), 'nor': w('skin_nor', K['nor'], np.float32), 'uv': w('skin_uv', np.stack([K['dark'], K['dark'] * 0], 1), np.float32), 'ix': w('skin_ix', K['ix'], np.uint32)}
# what lights a person where they sit: each lamp's light six ways (-x +x -y +y -z +z), a head and a lap
cube = {}
for who in ('her', 'him', 'drv'):
    cube[who] = []
    for i in (0, 1):
        n = ax(L['left'][f'P{who}{i}_n']); A = np.stack([np.where(n[:, 0] < 0, n[:, 0] ** 2, 0), np.where(n[:, 0] >= 0, n[:, 0] ** 2, 0), np.where(n[:, 1] < 0, n[:, 1] ** 2, 0), np.where(n[:, 1] >= 0, n[:, 1] ** 2, 0), np.where(n[:, 2] < 0, n[:, 2] ** 2, 0), np.where(n[:, 2] >= 0, n[:, 2] ** 2, 0)], 1); r = []
        for k in LAMPS: x, *_ = np.linalg.lstsq(A, L[k][f'P{who}{i}'], rcond=None); r.append([round(float(max(q, 0)), 4) for q in x])
        cube[who].append(r)
man['cube'] = cube; json.dump(man, open(o + '/cab.json', 'w')); print('whites', [round(S[k], 3) for k in LAMPS]); print('her head by lamp', {k: cube['her'][0][i] for i, k in enumerate(LAMPS)})
