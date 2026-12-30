# ginplan.py <folder> <place> <out.jpg> <height> [<height> ..] [box=x0,x1,z0,z1]: A PLACE'S PLAN, cut at each height (its own metres): walls as lines, the floor under each cut in its colour, his lamps, what is drawn giving light, where his lens stood. For setting lamps where a real one would hang (gaffer.py)
import sys, runpy, numpy as np, cv2; D, N, OUT = sys.argv[1:4]; HS = [float(v) for v in sys.argv[4:] if '=' not in v]; BX = next((v[4:] for v in sys.argv if v.startswith('box=')), ''); keep = sys.argv; sys.argv = ['x', D, N]; import os; G = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(keep[0])), 'filmroom.py'), run_name='x'); T, LV, eyes, lo, dims, cell = (G[k] for k in ('T', 'LV', 'eyes', 'lo', 'dims', 'cell')); P = T[:, :9].reshape(-1, 3, 3); hi = lo + dims * cell; x0, x1, z0, z1 = [float(v) for v in BX.split(',')] if BX else (lo[0], hi[0], lo[2], hi[2]); K = min(1250 / (x1 - x0), 900 / (z1 - z0)); W, H = int((x1 - x0) * K), int((z1 - z0) * K); S = []
px = lambda q: np.stack([(q[..., 0] - x0) * K, (q[..., -1] - z0) * K], -1)
for h in HS:
    im = np.full((H, W, 3), 30, np.uint8); n = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); up = np.abs(n[:, 1]) > .8 * np.linalg.norm(n, axis=1); y = P[:, :, 1].mean(1); k = up & (y < h) & (y > h - 3.2); o = np.argsort(y[k])
    for t, c in zip(px(P[k][o]), T[k][o][:, 10:13]): cv2.fillConvexPoly(im, np.round(t).astype(np.int32), [int(v) for v in (np.clip(c[::-1], 0, 1) ** .45 * 170 + 20)])
    a, b = P[:, :, 1].min(1), P[:, :, 1].max(1); lit = T[:, 13:16].sum(1) > 0
    for t, l in zip(P[(a < h) & (b > h)], lit[(a < h) & (b > h)]):
        q = []
        for i in range(3):
            u, v = t[i], t[(i + 1) % 3]
            if (u[1] - h) * (v[1] - h) < 0: q.append(u + (v - u) * (h - u[1]) / (v[1] - u[1]))
        if len(q) == 2: p = np.round(px(np.array(q))).astype(int); cv2.line(im, tuple(map(int, p[0])), tuple(map(int, p[1])), (0, 255, 255) if l else (255, 255, 255), 2)
    for i, l in enumerate(LV):
        if l[0] != 0: p = tuple(int(v) for v in px(l[1:4])); cv2.circle(im, p, 7, (0, 140, 255), -1); cv2.putText(im, 'L%d y%.1f' % (i, l[2]), (p[0] + 8, p[1]), 0, .45, (0, 140, 255), 1)
    for e in eyes[np.abs(eyes[:, 1] - h) < 1.6]: cv2.circle(im, tuple(int(v) for v in px(e)), 3, (255, 90, 90), -1)
    for m in range(int(np.ceil(x0)), int(x1) + 1): cv2.line(im, (int((m - x0) * K), 0), (int((m - x0) * K), 8 if m % 5 else 18), (0, 255, 0), 1); cv2.putText(im, str(m), (int((m - x0) * K) + 2, 26), 0, .4, (0, 255, 0), 1) if m % 2 == 0 or K > 40 else None
    for m in range(int(np.ceil(z0)), int(z1) + 1): cv2.line(im, (0, int((m - z0) * K)), (8 if m % 5 else 18, int((m - z0) * K)), (0, 255, 0), 1); cv2.putText(im, str(m), (20, int((m - z0) * K) + 4), 0, .4, (0, 255, 0), 1) if m % 2 == 0 or K > 40 else None
    cv2.putText(im, 'PLAN %s place %s, cut at y %.1f (x across, z down)' % (os.path.basename(D), N, h), (60, H - 12), 0, .6, (255, 255, 255), 1); S.append(im)
print('box', lo.round(2), hi.round(2), len(T), 'triangles; lamps', [(int(l[0]), l[1:4].round(1).tolist(), l[7:10].round(2).tolist()) for l in LV][:12]); cv2.imwrite(OUT, np.vstack(S), [1, 88])
