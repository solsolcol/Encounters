"""uncut.py <sheet.webp> <how many times higher its top> [out] [--dim <the place's .glb before packing> x0,x1,y0,y1,z0,z1=k ..] · A LIGHT SHEET THAT WAS CUT AT ITS TOP, GIVEN ITS COLOUR BACK WITHOUT A NEW BAKE (1 Jan 2027, the temple's forecourt by night: TOP .05 stood too low, a fifth of its red was cut,
and a wall lit by warm lanterns came out pale green in the middle). A lamp's colour is known: where the red is cut it is read from the green beside it (or from the blue, where the green is cut too), by what green and blue are to red in the bright places that are not cut. The sheet is then written
against a higher top: the place's TOP in its recipe and `top` in the chapter go up by the same number. What was cut in all three colours stays level (the pools right under a lamp); a new bake with a higher TOP is the whole cure.
--dim: what stands in that box of the place is lit k times as much (a gate under its own two lamps, burnt white while the path before it was right)."""
import sys, json, struct, numpy as np, cv2; from PIL import Image
A = sys.argv[1:]; D = A[A.index('--dim') + 1:] if '--dim' in A else []; A = A[:A.index('--dim')] if '--dim' in A else A; f, k = A[0], float(A[1]); out = A[2] if len(A) > 2 else f
def faces(glb):
    """every triangle of a plain .glb: its corners in metres, and where they lie on the light's sheet"""
    b = open(glb, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); B = b[28 + n:]
    def acc(i): a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; t = {5126: '<f4', 5125: '<u4', 5123: '<u2', 5121: 'u1'}[a['componentType']]; c = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]; z = np.dtype(t).itemsize * c; st = v.get('byteStride', z); o = v.get('byteOffset', 0) + a.get('byteOffset', 0); return np.stack([np.frombuffer(B, t, c, o + st * q) for q in range(a['count'])]) if st != z else np.frombuffer(B, t, a['count'] * c, o).reshape(-1, c)
    for nd in J['nodes']:
        if 'mesh' not in nd: continue
        assert not any(q in nd for q in ('matrix', 'rotation', 'scale')), 'a piece of it is turned: not read'; off = np.array(nd.get('translation', [0, 0, 0]))
        for p in J['meshes'][nd['mesh']]['primitives']:
            if 'TEXCOORD_1' not in p['attributes']: continue
            X, U = acc(p['attributes']['POSITION']) + off, acc(p['attributes']['TEXCOORD_1']); I = acc(p['indices']).reshape(-1, 3).astype(int) if 'indices' in p else np.arange(len(X)).reshape(-1, 3); yield X[I], U[I]
lin = lambda v: np.where(v <= .04045, v / 12.92, ((v + .055) / 1.055) ** 2.4); enc = lambda v: np.where(v <= .0031308, v * 12.92, 1.055 * np.maximum(v, 1e-9) ** (1 / 2.4) - .055)
a = np.asarray(Image.open(f).convert('RGB')).astype(np.float64) / 255; E = lin(a); r, g, b = E[..., 0].copy(), E[..., 1].copy(), E[..., 2].copy(); cut = .985
W = (r > .45) & (r < .93) & (b > .02); gr, br = float(np.median(g[W] / r[W])), float(np.median(b[W] / r[W])); print('green to red %.3f, blue to red %.3f, where nothing is cut (%d points); cut: red %.1f, green %.1f, blue %.1f in 100' % (gr, br, W.sum(), *(100 * (c[E.max(2) > 0] >= cut).mean() for c in (r, g, b))))
step = lambda v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - .78) / .14, 0, 1))      # (a little before the cut: a picture pressed with loss stands a shade under it, and its little squares stayed green)
g2 = g + (np.maximum(g, b * gr / br) - g) * step(g); r2 = r + (np.maximum(r, g2 / gr) - r) * step(r); E2 = np.stack([r2, g2, b], -1) / k; print('its brightest now %.2f of the old top; still cut %.1f in 100' % (E2.max() * k, 100 * (E2.max(2) >= 1).mean()))
if D:
    H, W_ = E2.shape[:2]; F = list(faces(D[0]))
    for q in D[1:]:
        bx, m = q.split('='); x0, x1, y0, y1, z0, z1 = map(float, bx.split(',')); M = np.zeros((H, W_), np.uint8); c = 0
        for X, U in F:
            C = X.mean(1); w = (C[:, 0] > x0) & (C[:, 0] < x1) & (C[:, 1] > y0) & (C[:, 1] < y1) & (C[:, 2] > z0) & (C[:, 2] < z1); c += int(w.sum())
            for t in U[w]: cv2.fillConvexPoly(M, np.round(t * [W_, H] * 16).astype(np.int32), 1, lineType=8, shift=4)
        M = cv2.dilate(M, np.ones((3, 3), np.uint8)); E2 = E2 * np.where(M[..., None] > 0, float(m), 1.0); print('dimmed', q, c, 'faces,', '%.1f in 100 of the sheet' % (100 * M.mean()))
Image.fromarray((np.clip(enc(np.clip(E2, 0, 1)), 0, 1) * 255 + .5).astype(np.uint8)).save(out, quality=93, method=4); print('written', out)
