#!/usr/bin/env python3
"""mend.py (v35.0, 28 Dec 2026) · THE RED MARK OFF EVERY BED'S SHEET (assets/w53bed.glb): where the sheet is turned down, by the pillow, the generator had let the red of the runner into the white, a ragged line that reads as blood, near the lens and at its height in three films.
    node masters/v31.0/props/bedmend/points.mjs <the old w53bed.glb> <points.bin>; <python with cv2, numpy, pillow> masters/v31.0/props/bedmend/mend.py <the old .glb> <points.bin> <the new .glb>
Every point of the picture is asked where on the bed it lies; what is red and does not lie in the runner's own band is painted again out of the white beside it; so are the pink flecks the runner's lower edge had shed. Nothing else in the file is touched: its points, its other two pictures, its paint's numbers, byte for byte."""
import io, json, struct, sys
import numpy as np, cv2
from PIL import Image
OLD, PTS, NEW = sys.argv[1:4]; b = open(OLD, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); o = 20 + n; bl = struct.unpack('<I', b[o:o + 4])[0]; B = b[o + 8:o + 8 + bl]
tex = J['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']; iv = J['images'][J['textures'][tex]['source']]['bufferView']; V = J['bufferViews'][iv]; a0 = V.get('byteOffset', 0); src = Image.open(io.BytesIO(B[a0:a0 + V['byteLength']])); q = src.quantization; im = np.asarray(src.convert('RGB')).copy(); H, W = im.shape[:2]
d = open(PTS, 'rb').read(); N, C = struct.unpack('<II', d[:8]); P = np.frombuffer(d, '<f4', N * 3, 8).reshape(N, 3); U = np.frombuffer(d, '<f4', N * 2, 8 + N * 12).reshape(N, 2) * [W, H] - 0.5; I = np.frombuffer(d, '<u4', C, 8 + N * 20).reshape(-1, 3); Z = np.full((H, W), np.nan, 'f4'); X = Z.copy(); Y = Z.copy()
for t in I:      # (where along the bed each point of the picture lies)
    x, y = U[t, 0], U[t, 1]; x0, x1 = max(0, int(x.min()) - 1), min(W - 1, int(x.max()) + 2); y0, y1 = max(0, int(y.min()) - 1), min(H - 1, int(y.max()) + 2); k = (y[1] - y[2]) * (x[0] - x[2]) + (x[2] - x[1]) * (y[0] - y[2])
    if abs(k) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); a = ((y[1] - y[2]) * (gx - x[2]) + (x[2] - x[1]) * (gy - y[2])) / k; c = ((y[2] - y[0]) * (gx - x[2]) + (x[0] - x[2]) * (gy - y[2])) / k; e = 1 - a - c; m = (a > -0.6) & (c > -0.6) & (e > -0.6); 
    for Q, i in ((X, 0), (Y, 1), (Z, 2)): Q[y0:y1 + 1, x0:x1 + 1][m] = (a * P[t[0], i] + c * P[t[1], i] + e * P[t[2], i])[m]
A = im.astype(int); red = (A[..., 0] - A[..., 1] > 34) & (A[..., 0] - A[..., 2] > 26) & (A[..., 0] > 70) & (A[..., 1] < 215) & (A[..., 2] - A[..., 1] > -8)      # (crimson and its pink edge; the wood is brown: its blue lies under its green)
pink = (A[..., 0] - A[..., 1] > 6) & (A[..., 0] - A[..., 2] > 2) & (A.min(2) > 120) & (Z > 0.9215) & (Y > 0.36)      # (what the runner's lower edge had shed on the sheet beyond it)
out = (red & ~np.isnan(Z) & (((Z < 0.535) & (Z > -0.80)) | (Z > 0.929))) | pink;      # (never the headboard: its red wood read as the runner's here and there, and white stood on it)
mask = cv2.dilate(out.astype('u1'), np.ones((7, 7), 'u1')) & (~((Z > 0.552) & (Z < 0.922))).astype('u1'); print('red points off the runner:', int(out.sum()), 'painted again:', int(mask.sum()))
white = cv2.erode(((A.min(2) > 205)).astype('u1'), np.ones((3, 3), 'u1')); w = white.astype('f4'); g = np.zeros_like(im, 'f4'); s = np.zeros((H, W), 'f4')
for r in (9, 25, 61, 141):      # (the white beside it, from as near as there is some)
    ww = cv2.GaussianBlur(w, (0, 0), r / 2.5); gg = cv2.GaussianBlur(im.astype('f4') * w[..., None], (0, 0), r / 2.5); need = (s < 0.02) & (ww > 0.02); g[need] = gg[need] / ww[need][:, None]; s[need] = 1
g[s < 0.5] = (232, 235, 243); soft = cv2.GaussianBlur(mask.astype('f4'), (0, 0), 1.0)[..., None]; soft = np.maximum(soft, mask[..., None]); new = np.clip(im * (1 - soft) + (g + np.random.default_rng(53).normal(0, 0.9, g.shape)) * soft, 0, 255).astype('u1')
f = io.BytesIO(); Image.fromarray(new).save(f, 'JPEG', qtables=q, subsampling=0 if src.layer[0][1] == 1 else 2, optimize=True); j = f.getvalue()
gap = (4 - len(j) % 4) % 4; old = V['byteLength']; end = a0 + old + (4 - old % 4) % 4; B2 = B[:a0] + j + b'\0' * gap + B[end:]; shift = len(j) + gap - (end - a0); V['byteLength'] = len(j)
for i, v in enumerate(J['bufferViews']):
    if i != iv and v.get('buffer', 0) == V.get('buffer', 0) and v.get('byteOffset', 0) > a0: v['byteOffset'] += shift
    x = v.get('extensions', {}).get('EXT_meshopt_compression')
    if x and x.get('buffer', 0) == V.get('buffer', 0) and x.get('byteOffset', 0) > a0: x['byteOffset'] += shift
J['buffers'][V.get('buffer', 0)]['byteLength'] = len(B2); js = json.dumps(J, separators=(',', ':')).encode(); js += b' ' * ((4 - len(js) % 4) % 4); body = struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(B2), 0x004E4942) + B2; open(NEW, 'wb').write(struct.pack('<III', 0x46546C67, 2, 12 + len(body)) + body); print(NEW, len(b), '->', 12 + len(body), 'bytes; the picture', old, '->', len(j))
