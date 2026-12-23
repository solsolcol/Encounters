# mdraw.py <rig.npz> <sheet.png> <out.png> "<shape=val,..>|..." [yaw,yaw..] [mm half width] [px per mm] [mouth colour multiplier]
#   the face and its mouth straight on or turned, unlit: the skin by its sheet, the mouth by its vertex colours: a z-buffer in numpy, nothing of the game
import sys, numpy as np
from PIL import Image
rig, sheet, out, shapes = sys.argv[1:5]; yaws = [tuple(float(q) for q in (v.split('/') + ['0'])[:2]) for v in (sys.argv[5] if len(sys.argv) > 5 else '0').split(',')]; HWmm = float(sys.argv[6]) if len(sys.argv) > 6 else 32; K = float(sys.argv[7]) if len(sys.argv) > 7 else 12; MK = float(sys.argv[8]) if len(sys.argv) > 8 else 1.0
D = np.load(rig, allow_pickle=True); names = [str(m) for m in D['morphs']]; SC = float(D['sc']); T = np.asarray(Image.open(sheet).convert('RGB'), np.float32) / 255
lm = np.load(sys.argv[9]) if len(sys.argv) > 9 else None
C = None
def draw(k, yaw):
    global C
    w = np.array([k.get(n, 0.0) for n in names]); F = (D['f_pos'] + np.tensordot(D['f_m'], w, axes=([1], [0]))) * SC; M = (D['m_pos'] + np.tensordot(D['m_m'], w, axes=([1], [0]))) * SC
    if C is None:
        C = lm[13] - np.array([0, 0, 0]) - np.array([0, SC, 0]) if lm is not None else M.mean(0)
    a = np.radians(yaw[0]); b = np.radians(yaw[1]); R = np.array([[1, 0, 0], [0, np.cos(b), -np.sin(b)], [0, np.sin(b), np.cos(b)]]) @ np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]]); W = int(2 * HWmm * K); H = int(1.3 * HWmm * K); im = np.zeros((H, W, 3), np.float32) + 0.05; Z = np.full((H, W), -1e9, np.float32); ID = np.zeros((H, W), np.uint8)
    for P, tri, uv, col, pid in ((F, D['f_ix'], D['f_uv'], None, 1), (M, D['m_ix'], None, D['m_col'], 2)):
        Q = (P - C) @ R.T * 1000; x = Q[:, 0] * K + W / 2; y = -Q[:, 1] * K + H * 0.42; z = Q[:, 2]
        t = tri; near = (np.abs(x[t].mean(1) - W / 2) < W * 0.62) & (np.abs(y[t].mean(1) - H / 2) < H * 0.75) & (z[t].max(1) > -60); t = t[near]
        for a_, b_, c_ in t:
            x0, x1, x2 = x[a_], x[b_], x[c_]; y0, y1, y2 = y[a_], y[b_], y[c_]; den = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2)
            if abs(den) < 1e-9: continue
            if den > 0 and pid == 1: pass
            xa, xb = int(max(0, np.floor(min(x0, x1, x2)))), int(min(W - 1, np.ceil(max(x0, x1, x2)))); ya, yb = int(max(0, np.floor(min(y0, y1, y2)))), int(min(H - 1, np.ceil(max(y0, y1, y2))))
            if xb < xa or yb < ya: continue
            X, Y = np.meshgrid(np.arange(xa, xb + 1) + 0.5, np.arange(ya, yb + 1) + 0.5); l0 = ((y1 - y2) * (X - x2) + (x2 - x1) * (Y - y2)) / den; l1 = ((y2 - y0) * (X - x2) + (x0 - x2) * (Y - y2)) / den; l2 = 1 - l0 - l1
            ins = (l0 >= -1e-4) & (l1 >= -1e-4) & (l2 >= -1e-4); zz = l0 * z[a_] + l1 * z[b_] + l2 * z[c_]; sub = Z[ya:yb + 1, xa:xb + 1]; ok = ins & (zz > sub)
            if not ok.any(): continue
            sub[ok] = zz[ok]; ID[ya:yb + 1, xa:xb + 1][ok] = pid
            if col is None:
                u = l0 * uv[a_, 0] + l1 * uv[b_, 0] + l2 * uv[c_, 0]; v = l0 * uv[a_, 1] + l1 * uv[b_, 1] + l2 * uv[c_, 1]; h_, w_ = T.shape[:2]
                cc = T[np.clip((v % 1) * h_, 0, h_ - 1).astype(int), np.clip((u % 1) * w_, 0, w_ - 1).astype(int)]
            else:
                lin = l0[..., None] * col[a_] + l1[..., None] * col[b_] + l2[..., None] * col[c_]; cc = np.clip(lin * MK, 0, 1) ** (1 / 2.2)
            im[ya:yb + 1, xa:xb + 1][ok] = cc[ok]
    return im, ID
if __name__ == '__main__':
    rows = []
    for sh in shapes.split('|'):
        k = dict((a.split('=')[0], float(a.split('=')[1])) for a in sh.split(',') if a); rows.append(np.hstack([draw(k, y)[0] for y in yaws]))
    I = np.vstack(rows); Image.fromarray((np.clip(I, 0, 1) * 255).astype(np.uint8)).save(out); print(out, I.shape)
