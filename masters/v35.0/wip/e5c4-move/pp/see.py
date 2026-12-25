# see.py <out.jpg> <px a cm> <view,...> <bin> [<bin> ...]: the posed skins drawn beside each other: views front, side (from their left: they face the right of the picture), back, three
import sys, json, numpy as np, cv2
out, px, views = sys.argv[1], float(sys.argv[2]), sys.argv[3].split(','); H, W = int(185 * px), int(92 * px); tiles = []
for b in sys.argv[4:]:
    raw = open(b, 'rb').read(); k = raw.index(b'\n'); h = json.loads(raw[:k]); o = k + 1; n = h['v']; P = np.frombuffer(raw, np.float32, n * 3, o).reshape(-1, 3); o += n * 12; U = np.frombuffer(raw, np.float32, n * 2, o).reshape(-1, 2); o += n * 8; I = np.frombuffer(raw, np.uint32, h['i'], o).reshape(-1, 3)
    T = cv2.imdecode(np.fromfile(b + '.img', np.uint8), cv2.IMREAD_COLOR); th, tw = T.shape[:2]; c = U[I].mean(1) % 1.0; C = T[(c[:, 1] * (th - 1)).astype(int), (c[:, 0] * (tw - 1)).astype(int)].astype(np.float32); q = P[I]; N = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    for v in views:
        a = dict(front=0, side=90, back=180, three=40, right=-90)[v] * np.pi / 180; ca, sa = np.cos(a), np.sin(a); R = np.array([[ca, 0, -sa], [0, 1, 0], [sa, 0, ca]])      # x to the picture's right, z to the eye
        R = np.array([[ca, 0, sa], [0, 1, 0], [-sa, 0, ca]]); p = q @ R.T; m = N @ R.T; im = np.full((H, W, 3), 214, np.uint8); base = H - int(6 * px); cv2.line(im, (0, base), (W, base), (150, 150, 150), 2); cv2.line(im, (W // 2, 0), (W // 2, H), (190, 190, 190), 1)
        keep = m[:, 2] > 0; L = 0.45 + 0.6 * np.clip(m @ np.array([0.35, 0.5, 0.79]), 0, 1); order = np.argsort(p[:, :, 2].mean(1)); order = order[keep[order]]; X = np.stack([W / 2 + p[:, :, 0] * px, base - p[:, :, 1] * px], 2); Xi = np.round(X * 16).astype(np.int32); col = np.clip(C * L[:, None], 0, 255)
        for t in order: cv2.fillConvexPoly(im, Xi[t], col[t].tolist(), cv2.LINE_AA, 4)
        tiles.append(im)
cv2.imwrite(out, np.hstack(tiles), [cv2.IMWRITE_JPEG_QUALITY, 92]); print(out, np.hstack(tiles).shape)
