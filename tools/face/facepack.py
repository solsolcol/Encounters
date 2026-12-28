# tools/face/facepack.py · the face made by facerig.py laid out as plain numbers for facepack.mjs: <rig.npz> <out dir>
import sys, os, json, numpy as np
D = dict(np.load(sys.argv[1], allow_pickle=True)); o = sys.argv[2];
if os.environ.get('WORN'):                              # (what the person wears on the face, worn.py: back where it was, in the part of the head that never bends)
    Q = np.load(os.environ['WORN']); n0 = len(D['b_pos']); D['b_ix'] = np.vstack([D['b_ix'], Q['ix'] + n0]); D.update({'b_' + k: np.concatenate([D['b_' + k], Q[k].astype(D['b_' + k].dtype)]) for k in ('pos', 'nor', 'uv', 'jo', 'we')}); print('worn, given back:', len(Q['ix']), 'triangles')
os.makedirs(o, exist_ok=True); man = {'morphs': [str(m) for m in D['morphs']], 'names': [str(n) for n in D['names']], 'head': int(D['head']), 'pieces': {}}
def w(name, a, t): a = np.ascontiguousarray(a, dtype=t); a.tofile(f'{o}/{name}.bin'); return {'file': name + '.bin', 'type': np.dtype(t).name, 'n': int(a.size)}
for p in ('fbml' if 'l_pos' in D else 'fbm'):             # (l: the open eye's lashes)
    q = {'pos': w(p + '_pos', D[p + '_pos'], np.float32), 'ix': w(p + '_ix', D[p + '_ix'].ravel(), np.uint32)}; n = len(D[p + '_pos'])
    if p == 'm':
        f = D['m_ix']; v = D['m_pos']; nn = np.zeros((n, 3)); fn = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
        for k in range(3): np.add.at(nn, f[:, k], fn)
        nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-12); q['nor'] = w('m_nor', nn, np.float32); q['col'] = w('m_col', D['m_col'], np.float32)
        jo = np.zeros((n, 4), int); jo[:, 0] = int(D['head']); we = np.zeros((n, 4)); we[:, 0] = 1
    else: q['nor'] = w(p + '_nor', D[p + '_nor'], np.float32); q['uv'] = w(p + '_uv', D[p + '_uv'], np.float32); jo, we = D[p + '_jo'], D[p + '_we']; we = we / np.maximum(we.sum(1, keepdims=True), 1e-9)
    q['jo'] = w(p + '_jo', jo, np.uint16); q['we'] = w(p + '_we', we, np.float32)
    if p != 'b': q['m'] = w(p + '_m', np.transpose(D[p + '_m'], (1, 0, 2)), np.float32)
    if p == 'f' and 'f_uv1' in D: q['uv1'] = w('f_uv1', D['f_uv1'], np.float32)      # (where each point of the face lies in the lids' sheets: lidatlas.py)
    if p == 'f' and 'f_mn' in D: q['mn'] = w('f_mn', D['f_mn'], np.float32)         # (the blink shape's own normals, as what they add to the open skin's: facerig.py lidLift)
    man['pieces'][p] = {'verts': n, **q}
if 'lid_layout' in D: man['lid'] = [float(v) for v in D['lid_layout']]
json.dump(man, open(o + '/face.json', 'w')); print({p: v['verts'] for p, v in man['pieces'].items()})
