# v32.0 · THE LADY IN RED'S FACE (the tracker's M4b.3): her head seen from several sides, drawn from the game file's own
# points and paint, each view kept with the map that says which triangle and where on it every pixel shows.
#   python3 -I views.py <W> <m> [sheet.png]     (W/<m>-p0-P.f32, -U.f32, -I.u32, -tex.webp from facefix's exp.mjs)
# Writes W/<m>-v-<view>.png (the view as painted), W/<m>-g-<view>.png (the same with a grid every 50 px, numbered,
# to place regions by), W/<m>-views.npz (per view: triangle id, two barycentrics and depth per pixel).
# With a sheet given, the views are drawn from THAT sheet (the mended one) and written as W/<m>-a-<view>.png: after.
# A view is orthographic, 0.25 mm a pixel; yaw 0 is her front (she faces +z), +38 the lens toward her LEFT (+x).
import sys, json, numpy as np
from PIL import Image, ImageDraw

W, m = sys.argv[1], sys.argv[2]
SHEET = sys.argv[3] if len(sys.argv) > 3 else None
S = 0.00025
VIEWS = [('front', 0), ('qleft', -38), ('qright', 38), ('left', -80), ('right', 80)]
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64)
U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64)
I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
tex = np.asarray(Image.open(SHEET or f'{W}/{m}-p0-tex.webp').convert('RGB')).astype(np.float32)
TH, TW = tex.shape[:2]
top = P[:, 1].max(); Y0, Y1 = top - 0.30, top + 0.01                  # the head and neck: the top 30 cm
head = (P[I][:, :, 1] > Y0).all(axis=1); T = I[head]; TID = np.nonzero(head)[0]
hv = np.unique(T); C = np.array([np.median(P[hv, 0]), 0, np.median(P[hv, 2])])
HX = 0.15; VW, VH = int(2 * HX / S), int((Y1 - Y0) / S)

def project(a):
    a = np.radians(a); r = np.array([np.cos(a), 0, -np.sin(a)]); d = np.array([np.sin(a), 0, np.cos(a)])
    Q = P - C; return np.stack([(Q @ r + HX) / S, (Y1 - P[:, 1]) / S], 1), Q @ d

def raster(P2, D):
    zb = np.full((VH, VW), -1e9, np.float32); tid = np.full((VH, VW), -1, np.int32); b0 = np.zeros((VH, VW), np.float32); b1 = np.zeros((VH, VW), np.float32)
    for k in range(len(T)):
        i, j, l = T[k]; x0, y0 = P2[i]; x1, y1 = P2[j]; x2, y2 = P2[l]
        den = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2)
        if abs(den) < 1e-9: continue
        xa, xb = max(int(np.floor(min(x0, x1, x2))), 0), min(int(np.ceil(max(x0, x1, x2))), VW - 1)
        ya, yb = max(int(np.floor(min(y0, y1, y2))), 0), min(int(np.ceil(max(y0, y1, y2))), VH - 1)
        if xa > xb or ya > yb: continue
        X, Y = np.meshgrid(np.arange(xa, xb + 1) + 0.5, np.arange(ya, yb + 1) + 0.5)
        l0 = ((y1 - y2) * (X - x2) + (x2 - x1) * (Y - y2)) / den; l1 = ((y2 - y0) * (X - x2) + (x0 - x2) * (Y - y2)) / den; l2 = 1 - l0 - l1
        z = l0 * D[i] + l1 * D[j] + l2 * D[l]; sub = zb[ya:yb + 1, xa:xb + 1]
        up = (l0 >= -1e-4) & (l1 >= -1e-4) & (l2 >= -1e-4) & (z > sub)
        if not up.any(): continue
        sub[up] = z[up]; tid[ya:yb + 1, xa:xb + 1][up] = k; b0[ya:yb + 1, xa:xb + 1][up] = l0[up]; b1[ya:yb + 1, xa:xb + 1][up] = l1[up]
    return zb, tid, b0, b1

def paint(tid, b0, b1):
    ok = tid >= 0; t = T[tid[ok]]; a, b = b0[ok][:, None], b1[ok][:, None]
    uv = U[t[:, 0]] * a + U[t[:, 1]] * b + U[t[:, 2]] * (1 - a - b)
    x = np.clip(uv[:, 0] * TW - 0.5, 0, TW - 1.001); y = np.clip(uv[:, 1] * TH - 0.5, 0, TH - 1.001)
    xi, yi = x.astype(int), y.astype(int); fx, fy = (x - xi)[:, None], (y - yi)[:, None]
    c = tex[yi, xi] * (1 - fx) * (1 - fy) + tex[yi, xi + 1] * fx * (1 - fy) + tex[yi + 1, xi] * (1 - fx) * fy + tex[yi + 1, xi + 1] * fx * fy
    out = np.full((VH, VW, 3), (90, 93, 98), np.float32); out[ok] = c; return out.clip(0, 255).astype(np.uint8)

keep = {}
for name, a in VIEWS:
    P2, D = project(a); zb, tid, b0, b1 = raster(P2, D); img = paint(tid, b0, b1)
    if SHEET: Image.fromarray(img).save(f'{W}/{m}-a-{name}.png'); continue
    Image.fromarray(img).save(f'{W}/{m}-v-{name}.png')
    g = Image.fromarray(img).convert('RGB'); dr = ImageDraw.Draw(g)
    for x in range(0, VW, 50): dr.line([(x, 0), (x, VH)], fill=(0, 255, 255) if x % 100 == 0 else (0, 120, 120), width=1); (x % 100 == 0) and dr.text((x + 2, 2), str(x), fill=(255, 255, 0))
    for y in range(0, VH, 50): dr.line([(0, y), (VW, y)], fill=(0, 255, 255) if y % 100 == 0 else (0, 120, 120), width=1); (y % 100 == 0) and dr.text((2, y + 2), str(y), fill=(255, 255, 0))
    g.save(f'{W}/{m}-g-{name}.png')
    keep[name + '_zb'] = zb; keep[name + '_tid'] = tid; keep[name + '_b0'] = b0; keep[name + '_b1'] = b1
if not SHEET:
    np.savez_compressed(f'{W}/{m}-views.npz', T=T, TID=TID, C=C, Y0=Y0, Y1=Y1, HX=HX, S=S, **keep)
print('views', [v[0] for v in VIEWS], 'size', VW, 'x', VH, 'head triangles', len(T), 'after' if SHEET else 'before')
