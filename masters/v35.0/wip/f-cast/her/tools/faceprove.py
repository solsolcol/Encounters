# tools/face/faceprove.py · THE FACE CHECK PROVED BY BREAKING WHAT IT GUARDS (tools/face/facecheck --prove): each fault planted, alone, in a copy of a face that passes; each has to be caught by its own limit.  <dump dir> <standard.json> [only these, by comma]
import sys, copy, numpy as np; D_, L_ = sys.argv[1:3]; ONLY = sys.argv[3].split(',') if len(sys.argv) > 3 else None
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import facedraw as F, facecheck as K
H0 = F.Head(D_); SC = H0.SC; E0 = K.eyes(H0); BL, JW, PR = (F.MORPHS.index(k) for k in ('blink', 'jaw', 'press')); rs = np.random.RandomState(3)
def fresh():
    h = copy.copy(H0); h.M = copy.deepcopy(H0.M); h.P = {k: {n: (a.copy() if hasattr(a, 'copy') else a) for n, a in q.items()} for k, q in H0.P.items()}; h.T = H0.T.copy(); h.P8 = H0.P8.copy(); h.D8 = H0.D8.copy(); return h
def rel(h, e, p='face'): q = h.P[p]['pos'] * SC * 1000; c = E0[e]['C'] * 1000; return (q[:, 0] - c[0]) * E0[e]['sg'], q[:, 1] - c[1]      # mm toward the nose from the pupil, and up
def num(h, p='face'): return h.num(*h.place(h.P[p]['pos']))
def paint(h, sel, fn, r=1):                              # the sheet under these points of the face (and the body's, who share it), 0..1
    H, W = h.T.shape[:2]; m = np.zeros((H, W), bool)
    for p in ('face', 'body'):
        k = sel(h, p); u = h.P[p]['uv'][h.P[p]['ix'][k[h.P[p]['ix']].any(1)]]
        for q in u:
            a, b = q.min(0), q.max(0); sl = (slice(max(int(a[1] % 1 * H) - r, 0), int(b[1] % 1 * H) + r + 1), slice(max(int(a[0] % 1 * W) - r, 0), int(b[0] % 1 * W) + r + 1))
            if sl[0].stop - sl[0].start < 60 and sl[1].stop - sl[1].start < 60: m[sl] = True
    h.T[m] = np.clip(fn(h.T[m] / 255.0) * 255, 0, 255).astype(np.uint8)
near = lambda x0, x1, y0, y1: (lambda h, p: np.any([(lambda x, y, z: (x > x0) & (x < x1) & (y > y0) & (y < y1) & z)(*rel(h, e, p), h.P[p]['pos'][:, 2] * SC > E0[e]['C'][2] - 0.02) for e in (0, 1)], 0))
def vband(v0, v1): return lambda h, p: (lambda v, t, u: (v > v0) & (v < v1) & (u > 0.12) & (u < 0.88) & (h.P[p]['pos'][:, 2] * SC > E0[0]['C'][2] - 0.012))(*num(h, p)) if p == 'face' else np.zeros(len(h.P[p]['pos']), bool)
def cracked(f):                                          # sixty places of the front skin where two points stand as one: one of each pair drawn half a millimetre into its own triangles
    P = f.pos; q = np.unique(np.round(P * 32767).astype(np.int64), axis=0, return_inverse=True)[1].reshape(-1); c = np.bincount(q)[q]; t = f.fix; m = P[t].mean(1); s = np.zeros_like(P); k = np.zeros(len(P))
    for j in range(3): np.add.at(s, t[:, j], m); np.add.at(k, t[:, j], 1)
    g = np.where((c == 2) & (k > 1) & (f.nor[:, 2] > 0.6))[0]; g = g[rs.permutation(len(g))[:60]]; v = s[g] / k[g][:, None] - P[g]; P = P.copy(); P[g] += (v / np.maximum(np.linalg.norm(v, axis=1), 1e-9)[:, None] * 0.5 / 1000 / f.SC).astype(np.float32); f.pos = P
def sewn(f):                                             # three triangles of skin from the upper lip to the lower
    X = f.L.sum(np.eye(len(f.names))[f.names.index('jawOpen')], f.n)[0][:, 1]; q = np.unique(np.round(f.pos * 32767).astype(np.int64), axis=0, return_inverse=True)[1].reshape(-1); o = np.argsort(q, kind='stable'); e = [(a, b) for a, b in zip(o[:-1], o[1:]) if q[a] == q[b] and abs(X[a] - X[b]) * f.SC > 0.012][:4]; f.fix = np.ascontiguousarray(np.vstack([f.fix, [(e[i][0], e[i][1], e[i + 1][0]) for i in range(3)]]).astype(np.int32))
CHIP = {'a face cracked where two points stand as one': cracked, 'the two lips sewn together': sewn}
def plant(name, h):
    f, l, m = h.P['face'], h.P['lid'], h.P['mouth']; v, t, u = num(h); s8 = h.P8.astype(np.float32); d8 = h.D8.astype(np.float32) / 255; rows = lambda a, b: slice(int(a), int(b)); T3 = lambda k: h.M['pieces'][k]['names']
    if name == 'two shapes changed places': T3('face')[7], T3('face')[8] = 'lookX', 'worry'
    elif name == 'a shape missing on the lashes': T3('lid').pop()
    elif name == 'lashes painted on the lid as well': h.ride = False
    elif name == 'eyes a fifth lower': d8[..., 0] = np.clip((0.5 + (d8[..., 0] * 4 - 1 - 0.5) / 0.78 + 1) / 4, 0, 1)
    elif name == 'one eye lower than the other': n = d8.shape[1] // 2; d8[:, :n, 0] = np.clip((0.5 + (d8[:, :n, 0] * 4 - 1 - 0.5) / 0.86 + 1) / 4, 0, 1)
    elif name == 'eyes narrower': d8[..., 2] = np.clip(0.5 + (d8[..., 2] - 0.5) / 0.75, 0, 1)      # (a quarter, not 0.15: the clerk's eyes are 25 mm wide, and 0.15 off them is 21.4, still a good eye by the limit of 20: her proof read MISSED)
    elif name == 'an eye flat on the face':
        o = (v > 0) & (v < 1) & (u > 0) & (u < 1); f['pos'][o, 2] -= ((np.clip(1 - ((v[o] - .5) / .5) ** 2, 0, 1) * np.clip(1 - ((u[o] - .5) / .5) ** 2, 0, 1)) ** .6 * 3.2 / 1000 / SC)
    elif name == 'an eye sunk behind its lids': o = (v > 0.02) & (v < 0.98) & (u > 0.02) & (u < 0.98); f['pos'][o, 2] -= 4.0 / 1000 / SC
    elif name == 'a fold that hangs like a peak': o = (-v * t * 1000 > 2.5) & (-v * t * 1000 < 7) & (v < 0) & (np.abs(u - .5) < .4); f['pos'][o, 2] += 4.0 / 1000 / SC
    elif name == 'a hole in the lid': c = f['pos'][f['ix']].mean(1); x, y = rel(h, 0); g = (np.hypot(x - 3, y - 6.5) < 1.6)[f['ix']].any(1); f['ix'] = np.ascontiguousarray(f['ix'][~g]); b = h.P['body']; x, y = rel(h, 0, 'body'); g = ((np.hypot(x - 3, y - 6.5) < 2.5) & (b['pos'][:, 2] * SC > E0[0]['C'][2] - 0.02))[b['ix']].any(1); b['ix'] = np.ascontiguousarray(b['ix'][~g])
    elif name == 'lashes two millimetres too high': l['pos'][:, 1] += 2.0 / 1000 / SC
    elif name == 'a lash line in waves as the eye shuts': l['m'][:, BL, 1] += 0.9 / 1000 / SC * np.sin(l['pos'][:, 0] * SC * 1000 * 2 * np.pi / 9)
    elif name == 'lashes standing off the skin': l['pos'][:, 2] += 3.0 / 1000 / SC
    elif name == 'lashes sunk in the skin': l['pos'][:, 2] -= 2.0 / 1000 / SC
    elif name == 'lashes gone half way through the blink': l['m'][:, PR, 2] -= 5.0 / 1000 / SC;
    elif name == 'hardly any lashes': s8[-32:, :, 3] *= 0.12
    elif name == 'lashes cut off short of the corner': vq, hq, uq = h.num(*h.place(l['pos'])); l['ix'] = np.ascontiguousarray(l['ix'][(uq[l['ix']] < 0.84).all(1)]); l['pos'][uq > 0.86, 0] = l['pos'][uq < 0.80, 0][0]
    elif name == 'blue lashes': s8[-32:, :, :3] = s8[-32:, :, 2::-1]
    elif name == 'pale lashes': s8[-32:, :, :3] = np.clip(s8[-32:, :, :3] * 2.6, 0, 255)
    elif name == 'a dotted line on the closing lid': s8[rows(150, 154), ::14, :3] = 255; s8[rows(150, 154), 1::14, :3] = 255; s8[rows(150, 154), 2::14, :3] = 255
    elif name == 'a black outline on the closing lid': s8[rows(120, 132), :, :3] *= 0.35
    elif name == 'a shut lid as dark as a bruise': s8[:320, :, :3] *= 0.70
    elif name == 'a shut lid like a pale patch': s8[:320, :, :3] = np.clip(s8[:320, :, :3] * 1.45, 0, 255)
    elif name == 'a shut lid pinker than the skin over it': k = (d8[((np.arange(320) + .5) / 320 * d8.shape[0]).astype(int)][:, ((np.arange(s8.shape[1]) + .5) / s8.shape[1] * d8.shape[1]).astype(int), 0] * 4 - 1) > 0; s8[:320, :, :3][k] *= np.array([1.02, 0.955, 0.93], np.float32)      # (the lid alone: the sheet paints the skin over it as well)
    elif name == 'a crumpled lid':
        from scipy.ndimage import gaussian_filter; g = gaussian_filter(rs.randn(400, 400), 3.0); g /= np.abs(g).max();
        for e in (0, 1): x, y = rel(h, e); i = np.clip((x * 5 + 200).astype(int), 0, 399); j = np.clip((y * 5 + 200).astype(int), 0, 399); near_ = (np.abs(x) < 14) & (np.abs(y) < 9); n = np.stack([g[j, np.clip(i + 2, 0, 399)] - g[j, np.clip(i - 2, 0, 399)], g[np.clip(j + 2, 0, 399), i] - g[np.clip(j - 2, 0, 399), i], 0 * x], 1); f['mn'] = f['mn'] + n * near_[:, None] * 0.5
    elif name == 'eyes that look punched': paint(h, near(-9, 9, 6, 16), lambda c: c * 0.66)
    elif name == 'dark under the eyes': paint(h, near(-9, 9, -14, -7.5), lambda c: c * 0.60)
    elif name == 'a brown crack on the white': paint(h, lambda h_, p: vband(0.40, 0.55)(h_, p) & (np.abs(rel(h_, 0, p)[0]) > 7) & (np.abs(rel(h_, 1, p)[0]) > 7), lambda c: c * [0.35, 0.22, 0.15], r=2)
    elif name == 'a nostril painted as skin': c = E0[0]['C'] * 0.5 + E0[1]['C'] * 0.5; paint(h, lambda h_, p: (lambda q: (q[:, 0] > c[0] - 0.013) & (q[:, 0] < c[0] - 0.002) & (q[:, 1] < c[1] - 0.034) & (q[:, 1] > c[1] - 0.056) & (q[:, 2] > c[2] - 0.004))(h_.P[p]['pos'] * SC), lambda c_: c_ * 0 + [0.72, 0.52, 0.42])
    elif name == 'brows that end far out': paint(h, near(2, 22, 8, 26), lambda c: c * 0 + np.median(H0.T[::4, ::4][H0.T[::4, ::4].sum(2) > 306], 0) / 255.0)
    elif name == 'two brows that read as one': paint(h, near(15, 33, 12, 17), lambda c: c * 0.45)
    elif name == 'one solid brow across the face': paint(h, near(-14, 33, 11, 17), lambda c: c * 0 + [0.12, 0.09, 0.08])
    elif name in CHIP: pass
    elif name == 'teeth showing with the mouth shut': m['pos'][:, 2] += 9.0 / 1000 / SC
    elif name == 'teeth like a white line': m['col'][:] = np.clip(m['col'] * 3.2, 0, 3)
    elif name == 'no lining behind the lips': k = m['pos'][m['ix']][:, :, 0].mean(1); m['ix'] = np.ascontiguousarray(m['ix'][k > np.median(k)])
    elif name == "the face's rim moving off the body": m_ = f['m']; k = np.abs(m_).sum((1, 2)) == 0; m_[k, JW, 1] -= 0.4 / 1000 / SC
    else: raise SystemExit('no such fault: ' + name)
    h.P8 = np.clip(s8, 0, 255).astype(np.uint8); h.D8 = np.clip(d8 * 255 + .5, 0, 255).astype(np.uint8); return h
FAULTS = [('two shapes changed places', 'shapes'), ('a shape missing on the lashes', 'shapes'), ('lashes painted on the lid as well', 'two_sets'), ('eyes a fifth lower', 'eye_high'), ('one eye lower than the other', 'eyes_alike'), ('eyes narrower', 'eye_wide'), ('an eye flat on the face', 'ball'), ('an eye sunk behind its lids', 'foremost'), ('a fold that hangs like a peak', 'hood'), ('a hole in the lid', 'inside hole'), ('lashes two millimetres too high', 'lash_root'), ('a lash line in waves as the eye shuts', 'lash_even'), ('lashes standing off the skin', 'lash_off'), ('lashes sunk in the skin', 'lash_sunk'), ('lashes gone half way through the blink', 'lash_kept lash_sunk'), ('hardly any lashes', 'lash_much'), ('lashes cut off short of the corner', 'lash_reach'), ('blue lashes', 'lash_brown'), ('pale lashes', 'lash_dark'),
          ('a dotted line on the closing lid', 'dots'), ('a black outline on the closing lid', 'outline'), ('a shut lid as dark as a bruise', 'lid_tone'), ('a shut lid like a pale patch', 'lid_tone_high'), ('a shut lid pinker than the skin over it', 'lid_red'), ('a crumpled lid', 'lid_rough'), ('eyes that look punched', 'over_eyes'), ('dark under the eyes', 'under_eyes'), ('a brown crack on the white', 'white'), ('a nostril painted as skin', 'nostril'), ('brows that end far out', 'brow_gap'), ('teeth showing with the mouth shut', 'mouth_shut'), ('teeth like a white line', 'teeth'), ('no lining behind the lips', 'mouth_hole'), ('two brows that read as one', 'between'), ('one solid brow across the face', 'between brow_gap'), ('a face cracked where two points stand as one', 'pinholes'), ('the two lips sewn together', 'threads'), ("the face's rim moving off the body", 'seam')]
sides = {'a hole in the lid'}; lips = {'no lining behind the lips', 'teeth showing with the mouth shut'}; caught = 0; n = 0; R0 = None
for name, want in FAULTS:
    if ONLY and not any(o in name for o in ONLY): continue
    n += 1; R, say, _ = K.measure(plant(name, fresh()), yaws=(0, 45, 70, 90) if name in sides else (0, 45) if 'half way' in name else (0,), lips=name in lips); K.light(H0.M, R, say); R.update(pinholes=0, threads=0); name in CHIP and K.more(R, say, D_, CHIP[name], ('rest',), (8,)); bad = K.judge(R, say, quiet=True); ok = any(w in bad for w in want.split()); caught += ok; k = want.split()[0]; print('%s %-42s %s' % ('caught' if ok else 'MISSED', name, 'by ' + ', '.join(bad) if bad else 'by nothing') + ('' if ok else ' (its own: %s read %s)' % (k, R.get(k))), flush=True)
print('%d of %d planted faults caught by their own limits' % (caught, n)); sys.exit(0 if caught == n else 1)
