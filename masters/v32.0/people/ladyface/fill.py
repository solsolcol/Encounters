# v32.0 · THE LADY IN RED'S FACE (the tracker's M4b.3): regions of her head's views repainted on her own sheet.
#   python3 -I fill.py <W> <m> <regions.json> <out.png>
# regions.json: { "order": [view, ...], "<view>": [ { "kind": "hair" | "skin", "poly": [[x, y], ...] }, ... ] } in the
# pixels of views.py's pictures (0.25 mm a pixel). In each view IN TURN, every texel of the sheet that the view SEES (the
# nearest surface there within 1.5 mm, facing the lens) and that lies inside a region is repainted:
#   hair   near black with fine strand streaks running down (a little lighter strand now and then), as her hair is;
#          only texels that are not hair already (her own black hair inside a region is left exactly as it is)
#   skin   the median of the clean skin just outside the region, with its own grain
# A region with "deep": d (metres) takes everything under it down to d behind the nearest surface, seen or not.
# a region's edge is feathered over about 0.4 mm. A view continues from what the views before it painted. The gutter
# round every repainted island follows it (3 texels), so no pale line creeps in when the sheet is drawn small.
# Nothing but the sheet changes; her eyes, brows, nose and lips are simply never inside a region.
import sys, json, numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, m, RJ, OUT = sys.argv[1:5]
R = json.load(open(RJ)); V = np.load(f'{W}/{m}-views.npz')
P = np.fromfile(f'{W}/{m}-p0-P.f32', np.float32).reshape(-1, 3).astype(np.float64)
U = np.fromfile(f'{W}/{m}-p0-U.f32', np.float32).reshape(-1, 2).astype(np.float64)
I = np.fromfile(f'{W}/{m}-p0-I.u32', np.uint32).reshape(-1, 3).astype(np.int64)
tex = np.asarray(Image.open(f'{W}/{m}-p0-tex.webp').convert('RGB')).astype(np.float32).copy()
TH, TW = tex.shape[:2]; T = V['T']; C = V['C']; Y1 = float(V['Y1']); HX = float(V['HX']); S = float(V['S'])
YAW = {'front': 0, 'qleft': -38, 'qright': 38, 'left': -80, 'right': 80}
rng = np.random.default_rng(54)
streak = rng.normal(0, 3.2, 4096); streak[rng.random(4096) < 0.05] += 13       # by the view's column: strands run down

def texels(tri):
    """a triangle's texel centres and their barycentrics"""
    uv = U[tri] * [TW, TH]; (x0, y0), (x1, y1), (x2, y2) = uv
    den = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2)
    if abs(den) < 1e-12: return None
    xa, xb = max(int(np.floor(uv[:, 0].min() - 0.5)), 0), min(int(np.ceil(uv[:, 0].max() - 0.5)), TW - 1)
    ya, yb = max(int(np.floor(uv[:, 1].min() - 0.5)), 0), min(int(np.ceil(uv[:, 1].max() - 0.5)), TH - 1)
    if xa > xb or ya > yb: return None
    X, Y = np.meshgrid(np.arange(xa, xb + 1), np.arange(ya, yb + 1)); cx, cy = X + 0.5, Y + 0.5
    l0 = ((y1 - y2) * (cx - x2) + (x2 - x1) * (cy - y2)) / den; l1 = ((y2 - y0) * (cx - x2) + (x0 - x2) * (cy - y2)) / den; l2 = 1 - l0 - l1
    ok = (l0 >= -0.02) & (l1 >= -0.02) & (l2 >= -0.02)                       # a hair past the edge: the island's own rim
    return X[ok], Y[ok], l0[ok], l1[ok], l2[ok]

cover = np.zeros((TH, TW), bool)
for tri in I:
    r = texels(tri)
    if r is not None: cover[r[1], r[0]] = True
painted = np.zeros((TH, TW), bool); total = {}
for view in R['order']:
    a = np.radians(YAW[view]); rv = np.array([np.cos(a), 0, -np.sin(a)]); dv = np.array([np.sin(a), 0, np.cos(a)])
    zb = V[view + '_zb']; VH, VW = zb.shape
    before = np.asarray(Image.open(f'{W}/{m}-v-{view}.png').convert('RGB')).astype(np.float32)
    masks = []
    for reg in R.get(view, []):
        im = Image.new('L', (VW, VH), 0); ImageDraw.Draw(im).polygon([tuple(p) for p in reg['poly']], fill=255)
        hard = np.asarray(im) > 0; soft = np.asarray(im.filter(ImageFilter.GaussianBlur(1.6))).astype(np.float32) / 255
        col = None
        if reg['kind'] == 'skin':
            ring = np.asarray(im.filter(ImageFilter.MaxFilter(25))) > 0; ring &= ~hard
            px = before[ring]; lum = px @ [0.2126, 0.7152, 0.0722]; px = px[lum > np.percentile(lum, 40)]
            col = np.median(px, axis=0)
        masks.append((reg['kind'], soft, col, float(reg.get('deep', 0))))
    n = 0
    for tri in T:
        r = texels(tri)
        if r is None: continue
        X, Y, l0, l1, l2 = r; Q = P[tri[0]] * l0[:, None] + P[tri[1]] * l1[:, None] + P[tri[2]] * l2[:, None]
        nrm = np.cross(P[tri[1]] - P[tri[0]], P[tri[2]] - P[tri[0]]); nl = np.linalg.norm(nrm)
        if nl == 0: continue
        facing = nrm @ dv / nl >= 0.05                                           # facing this lens
        q = Q - C; px = (q @ rv + HX) / S; py = (Y1 - Q[:, 1]) / S; d = q @ dv
        xi, yi = np.clip(px.astype(int), 0, VW - 1), np.clip(py.astype(int), 0, VH - 1)
        inview = (px >= 0) & (px < VW) & (py >= 0) & (py < VH); behind = zb[yi, xi] - d
        for kind, soft, col, deep in masks:
            # a region is what the lens SEES of it; a "deep" one (metres) is everything under it down to that depth
            # behind the nearest surface, facing the lens or not: the side of a cheek the front lens sees edge-on, the
            # slivers between strands, the ear's own sides (seen from the front alone, a cheek made hair came out as
            # black blots on bare skin from the side: second try)
            vis = inview & ((behind < deep) if deep else ((behind < 0.0015) & facing))
            if not vis.any(): continue
            k = soft[yi, xi] * vis
            sel = k > 0.02
            if not sel.any(): continue
            if kind == 'hair':
                # only what is NOT already hair is repainted (a texel darker than 18 stays as it is, one brighter than 48
                # is repainted whole): painted over her own black hair the new hair showed as a greyer window (first try)
                old = tex[Y, X] @ np.array([0.2126, 0.7152, 0.0722], np.float32)
                k = k * np.clip((old - 18) / 30, 0, 1); sel = k > 0.02
                if not sel.any(): continue
                s = streak[(xi[sel] * 3 + (yi[sel] // 37)) % 4096] * 0.5
                new = np.stack([5 + s, 5 + s, 6 + s * 1.05], 1).clip(1, 40)
            else:
                g = rng.normal(0, 2.0, sel.sum())[:, None]; new = (col[None, :] + g).clip(0, 255)
            kk = k[sel][:, None]; tex[Y[sel], X[sel]] = tex[Y[sel], X[sel]] * (1 - kk) + new * kk
            painted[Y[sel], X[sel]] |= k[sel] > 0.5; n += int(sel.sum())
    total[view] = n
# the gutters round the repainted islands follow them: three passes, each uncovered texel taking a painted neighbour's colour
for _ in range(3):
    grow = np.zeros_like(painted); acc = np.zeros_like(tex); cnt = np.zeros((TH, TW), np.float32)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        sh = np.roll(np.roll(painted, dy, 0), dx, 1); st = np.roll(np.roll(tex, dy, 0), dx, 1)
        take = sh & ~cover & ~painted; acc[take] += st[take]; cnt[take] += 1; grow |= take
    ok = cnt > 0; tex[ok] = acc[ok] / cnt[ok][:, None]; painted |= grow
Image.fromarray(tex.clip(0, 255).astype(np.uint8)).save(OUT)
print('texels repainted by view:', total, '| written', OUT)
