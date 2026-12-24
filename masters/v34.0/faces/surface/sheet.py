# sheet.py · A HEAD'S OWN WRINKLE SHEET, drawn from its landmarks (no scan, no second photograph): one 512 x 512 picture laid straight on over the face in its unposed frame (as the lids' sheets are), four numbers a place:
#   R  height, first set (mm, +-RA): the forehead's lines across, the nose-to-mouth folds, the crease under the lower lip      (their places never overlap, so one channel holds all three)
#   G  height, second set (mm, +-RB): the two upright lines between the brows with the bunched skin beside them, the line across the root of the nose, the lines beside the eyes, the crease under them
#   B  blood: how much of it a place gains (+) or loses (-) when its own muscle works at full (lips drain when pressed, cheeks and nose fill with a flush, the skin between the brows)
#   A  wet / shine: where sweat and tears stand (forehead, nose, upper lip, under the eyes)
# Every line is a curve through landmarks, in this face's own millimetres (IPD / 60 its scale), so the next head gets its own by the same command.
import sys, numpy as np; from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter1d, gaussian_filter
RA, RB, N = 1.8, 1.2, 512
def make(LM, depth=1.0, seed=3, N=N):
    rng = np.random.default_rng(seed); o = (LM[468, :2] + LM[473, :2]) / 2; ex = LM[473, :2] - LM[468, :2]; ipd = np.linalg.norm(ex) * 1000; ex = ex / np.linalg.norm(ex); ey = np.array([-ex[1], ex[0]]); k = ipd / 60.0
    L = {i: np.array([(LM[i, :2] - o) @ ex, (LM[i, :2] - o) @ ey]) * 1000 for i in range(478)}          # every landmark in the face's own level frame, mm from the middle of the eyes
    x0, x1 = -75 * k, 75 * k; y0, y1 = L[152][1] - 6 * k, L[10][1] + 12 * k; gx = x0 + (np.arange(N) + .5) / N * (x1 - x0); gy = y1 - (np.arange(N) + .5) / N * (y1 - y0); X, Y = np.meshgrid(gx, gy); Q = np.stack([X.ravel(), Y.ravel()], 1); A = np.zeros((N, N)); B = np.zeros((N, N))
    def curve(pts, n=240, wob=0.0):
        p = np.array(pts, float); s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]); from scipy.interpolate import PchipInterpolator as PI; u = np.linspace(0, s[-1], n); c = np.stack([PI(s, p[:, 0])(u), PI(s, p[:, 1])(u)], 1); c = gaussian_filter1d(c, n * 0.03, axis=0, mode='nearest')
        if wob: c[:, 1] += gaussian_filter1d(rng.normal(0, 1, n), n * 0.05) * wob * np.sqrt(n * 0.05) * 1.9; 
        return c, u / s[-1]
    def dist(c): d, j = cKDTree(c).query(Q, distance_upper_bound=26 * k); far = ~np.isfinite(d); j = np.where(far, 0, j); d = np.where(far, 99, d); return d.reshape(N, N), j.reshape(N, N)
    def soft(c, val, tau=1.6):                                                                          # a line's strength at a place: shared by the points of the curve near it, never the one nearest (that jumps at a bend or an end: a crack in the sheet)
        c = np.concatenate([c[0] + (c[0] - c[6]) * np.linspace(3, 0.2, 40)[:, None], c, c[-1] + (c[-1] - c[-7]) * np.linspace(0.2, 3, 40)[:, None]]); val = np.concatenate([np.zeros(40), val, np.zeros(40)]); d, j = cKDTree(c).query(Q, k=48); w = np.exp(-(d * d - d[:, :1] ** 2) / (2 * (tau * k) ** 2)); return ((w * val[j]).sum(1) / w.sum(1)).reshape(N, N), d[:, 0].reshape(N, N)
    def line(T, pts, D, sig, taper=(0.18, 0.18), wob=0.35, shoulder=0.42, vary=0.22):                   # a furrow: a narrow valley between two low rolls
        c, u = curve(pts, wob=wob * k); d, j = dist(c); a = np.clip(u / taper[0], 0, 1) * np.clip((1 - u) / taper[1], 0, 1); a = a * a * (3 - 2 * a); a = a * (1 + vary * gaussian_filter1d(rng.normal(0, 1, len(u)), 14) * 5.2); a, d = soft(c, np.clip(a, 0, 1.25)); s = sig * k
        T += depth * D * a * (-np.exp(-d * d / (2 * s * s)) + shoulder * np.exp(-((d - 2.7 * s) ** 2) / (2 * (1.35 * s) ** 2)))
    # ---- the forehead: three lines from the brows' tops to the hair, each following the brows, lower in the middle
    bl = [L[i] for i in (70, 63, 105, 66, 107)]; br = [L[i] for i in (336, 296, 334, 293, 300)]; bx = np.array([p[0] for p in bl + br]); by = np.array([p[1] for p in bl + br]); hx = np.array([L[i][0] for i in (54, 103, 67, 109, 10, 338, 297, 332, 284)]); hy = np.array([L[i][1] for i in (54, 103, 67, 109, 10, 338, 297, 332, 284)])
    top = lambda x: np.interp(x, bx, by); hair = lambda x: np.interp(x, hx, hy); xs = np.linspace(-40, 40, 17) * k
    for t, D, w in ((0.24, 0.50, 0.92), (0.52, 0.58, 1.0), (0.80, 0.46, 0.86)):
        sh = rng.normal(0, 1.2); pts = [(x + sh, top(x) * (1 - t) + hair(x) * t - (1.5 * np.exp(-(x / (9 * k)) ** 2)) * k) for x in xs * w]; line(A, pts, D, 1.05, wob=0.45)
    # ---- between the brows: the two upright lines, the bunched skin beside them, the line across the root of the nose
    for sg, bt, lo, m, ln, ofs in ((-1, L[107], L[55], 1.0, 1.0, 0.0), (1, L[336], L[285], 0.80, 0.80, 1.1)):          # (never two alike: one longer and deeper than the other, as in nearly everyone)
        xt = bt[0] - sg * (7.2 - ofs) * k; xb = xt * 0.70 + (lo[0] - sg * 6.0 * k) * 0.30; ym = (bt[1] + lo[1]) / 2 - 0.5 * k; hl = 10.5 * ln * k; line(B, [(xt + sg * 1.6 * k, ym + hl), (xt + sg * 0.3 * k, ym + hl * 0.45), (xt * 0.6 + xb * 0.4 - sg * 0.3 * k, ym - hl * 0.15), (xb, ym - hl * 0.62), (xb - sg * 0.9 * k, ym - hl)], 1.02 * m, 1.30, taper=(0.50, 0.42), wob=0.45, shoulder=0.42, vary=0.30)
        line(B, [(xt + sg * 4.6 * k, ym + hl * 0.55), (xt + sg * 3.3 * k, ym + hl * 0.05), (xt + sg * 3.0 * k, ym - hl * 0.45)], 0.26 * m, 0.95, taper=(0.5, 0.5), wob=0.3)          # (a fainter one beside it, nearer the brow)
        c0 = np.array([bt[0] + sg * 1.5 * k, (bt[1] + lo[1]) / 2 + 1.0 * k]); B += depth * 0.50 * m * np.exp(-(((X - c0[0]) / (5.6 * k)) ** 2 + ((Y - c0[1]) / (6.0 * k)) ** 2) / 2)
    c0 = (L[107] + L[336] + L[55] + L[285]) / 4; B += depth * 0.42 * np.exp(-(((X - c0[0]) / (3.4 * k)) ** 2 + ((Y - c0[1]) / (8.5 * k)) ** 2) / 2)          # (the roll of skin that stands up between them)
    n8 = L[168]; line(B, [(n8[0] - 8.5 * k, n8[1] + 3.2 * k), (n8[0], n8[1] + 1.8 * k), (n8[0] + 8.5 * k, n8[1] + 3.2 * k)], 0.34, 1.35, taper=(0.5, 0.5), wob=0.2)
    # ---- beside the eyes, and the crease under them
    for sg, c in ((-1, L[33]), (1, L[263])):
        for a, l, D in ((24, 13, 0.24), (4, 16, 0.32), (-17, 15, 0.28), (-36, 11, 0.20)): r = np.radians(a); u = np.array([sg * np.cos(r), np.sin(r)]); s0 = c + u * 6.0 * k; line(B, [s0, s0 + u * l * 0.5 * k + np.array([0, 0.5 * np.sign(a)]) * k, s0 + u * l * k], D, 0.62, taper=(0.25, 0.45), wob=0.12)
        lo_ = [L[i] for i in ((133, 145, 33) if sg < 0 else (362, 374, 263))]; line(B, [(lo_[0][0] + sg * 1.5 * k, lo_[0][1] - 6.0 * k), (lo_[1][0], lo_[1][1] - 9.0 * k), (lo_[2][0] - sg * 1.0 * k, lo_[2][1] - 6.5 * k)], 0.34, 1.05, taper=(0.3, 0.35), wob=0.15)
    # ---- the nose-to-mouth folds: the cheek stands over the lip: a step, steepest at the crease, dying out 13 mm into the cheek
    for sg, al, mc in ((-1, L[129], L[61]), (1, L[358], L[291])):
        c, u = curve([(al[0] + sg * 1.6 * k, al[1] + 7.0 * k), (al[0] + sg * 4.6 * k, al[1] - 0.5 * k), (al[0] * 0.35 + mc[0] * 0.65 + sg * 9.0 * k, al[1] * 0.55 + mc[1] * 0.45), (mc[0] + sg * 9.6 * k, mc[1] + 4.0 * k), (mc[0] + sg * 9.0 * k, mc[1] - 6.5 * k)]); d, j = dist(c); tg = np.gradient(c, axis=0); tg /= np.linalg.norm(tg, axis=1, keepdims=True); rel = np.stack([X - c[j, 0], Y - c[j, 1]], -1); side = (rel[..., 0] * tg[j, 1] - rel[..., 1] * tg[j, 0]) * (-sg); s = np.where(side > 0, d, -d)      # + on the cheek's side
        a = np.clip(u / 0.30, 0, 1) * np.clip((1 - u) / 0.50, 0, 1); a = soft(c, a * a * (3 - 2 * a), 3.5)[0]; st = 1.9 * k; A += depth * a * (1.45 * (0.5 + 0.5 * np.tanh((s - 0.4 * k) / st)) * np.exp(-np.maximum(s, 0) / (9.5 * k)) * np.clip(1 - (d / (25 * k)) ** 2, 0, 1) ** 2 - 0.80 * np.exp(-((s + 0.3 * k) ** 2) / (2 * (1.75 * k) ** 2)))
    # ---- the crease under the lower lip
    c18 = L[18]; line(A, [(c18[0] - 13 * k, c18[1] + 1.2 * k), (c18[0], c18[1] - 0.4 * k), (c18[0] + 13 * k, c18[1] + 1.2 * k)], 0.70, 2.5, taper=(0.5, 0.5), wob=0.1, vary=0.05)
    # ---- blood
    C = np.zeros((N, N)); from matplotlib.path import Path
    lips = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146]; m = Path([L[i] for i in lips]).contains_points(Q).reshape(N, N).astype(float); lipm = gaussian_filter(m, 1.0 * N / (x1 - x0) * k * 0.9); C -= lipm
    for (cx, cy), rx, ry, g in ((L[205] + [0, 6 * k], 15, 12, 0.8), (L[425] + [0, 6 * k], 15, 12, 0.8), (L[4] + [0, 2 * k], 9, 8, 0.6), (L[9], 11, 10, 0.16)): C += g * np.exp(-(((X - cx) / (rx * k)) ** 2 + ((Y - cy) / (ry * k)) ** 2) / 2) * (1 - lipm)
    D = np.zeros((N, N))
    for (cx, cy), rx, ry, g in ((L[151], 26, 13, 1.0), (L[4] + [0, 3 * k], 8, 12, 0.9), (L[0] + [0, 5 * k], 12, 4, 0.8), (L[205] + [0, 14 * k], 12, 9, 0.6), (L[425] + [0, 14 * k], 12, 9, 0.6)): D = np.maximum(D, g * np.exp(-(((X - cx) / (rx * k)) ** 2 + ((Y - cy) / (ry * k)) ** 2) / 2))
    img = np.stack([np.clip(A / RA, -1, 1) * 127 + 128, np.clip(B / RB, -1, 1) * 127 + 128, np.clip(C, -1, 1) * 127 + 128, np.clip(D, 0, 1) * 255], -1); img = np.clip(np.round(img), 0, 255).astype(np.uint8)
    meta = dict(o=o.tolist(), ex=ex.tolist(), ey=ey.tolist(), rect=[x0, x1, y0, y1], k=k, L={i: L[i].tolist() for i in (9, 13, 61, 291, 129, 358, 4, 107, 336, 18, 33, 263, 168)}); return img, meta, (A, B, C)
if __name__ == '__main__':
    from PIL import Image; import json, io
    who, depth = sys.argv[1], float(sys.argv[2]); W = '/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof/'
    img, meta, (A, B, C) = make(np.load(W + who + '_lm.npy'), depth); Image.fromarray(img, 'RGBA').save(W + who + '_sheet.png'); json.dump(meta, open(W + who + '_sheet.json', 'w'))
    mm = (meta['rect'][1] - meta['rect'][0]) / N; gy, gx = np.gradient(A, mm); s1 = np.hypot(gx, gy).max(); gy, gx = np.gradient(B, mm); s2 = np.hypot(gx, gy).max(); print('rect mm', np.round(meta['rect'], 1), 'k', round(meta['k'], 3), 'mm a texel', round(mm, 3), round((meta['rect'][3] - meta['rect'][2]) / N, 3), 'heights mm A', round(A.min(), 2), round(A.max(), 2), 'B', round(B.min(), 2), round(B.max(), 2), 'steepest slope', round(float(s1), 2), round(float(s2), 2))
    for fm, kw in (('PNG', dict(optimize=True)), ('WEBP', dict(lossless=True, quality=100)), ('WEBP', dict(quality=92, alpha_quality=80)), ('WEBP', dict(quality=80, alpha_quality=70))): b = io.BytesIO(); Image.fromarray(img, 'RGBA').save(b, fm, **kw); print(fm, kw, len(b.getvalue()), 'bytes')
    v = np.concatenate([np.repeat(img[..., i:i + 1], 3, 2) for i in range(3)], 1); Image.fromarray(v).save(W + who + '_sheet_view.png')
