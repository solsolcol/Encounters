# tools/face/delight.py · THE SHADE ROUND THE EYES TAKEN OUT OF A FACE'S PAINT (22 Dec 2026, Chad, R132 of docs/V33.0-E5C5-PLAN.md, of Master Zavier in a close
#   shot: "He looks like his entire eye area is punched by someone").
#   A generated body's paint has its photograph's LIGHT in it: his eyes stood in the shade of his brow when the picture was taken, so the skin over his eyes is painted at
#   half the light of his cheek and the skin under them at half to two thirds (measured straight on, in linear light). Lit again in the game from above and graded dark, that
#   came out a black band from temple to temple. What a texture artist does with a scanned or generated skin before anything else: the light is taken OUT of the paint
#   ("delighting"), so that only the game lights it.
#   How, here: the face's paint is laid out straight on (0.2 mm a pixel); every thin dark thing in it is closed over (lashes, a brow, the open eye: anything up to 9 mm wide
#   and as tall as this face's own eye and 2 mm more; with more closed over, the strip of skin between his eye and his brow went with them and the lift came out a third), and
#   what is left, smoothed, is how light the SKIN is from place to place; over the band of the eyes each place is then lifted by what that skin is short of the cheek's own
#   (0.90 of it: the skin round an eye is a little darker on anyone), all colours alike, so a brow, a lash, a pore and a line stay exactly as dark against the skin beside them
#   as they were: only the wide shade goes. Laid back on the sheet texel by texel, by where each texel is on the face, so a paint seam changes nothing.
#   Two ways refused first, in the game's shader, each by its own pictures (22 Dec 2026): each PIXEL lifted to the skin's tone (every pore and line lifted with it: a flat
#   ashen band with an edge, a mask); and a light of its own on the skin that faces down (a pale smear between the brows).
#   delight.py <mesh.npz> <lm3d.npy> <sheet in.png> <sheet out.png> <scale> <strength 0..1> [pictures' prefix]
import sys, numpy as np, cv2
D = np.load(sys.argv[1], allow_pickle=True); LM = np.load(sys.argv[2]); tex = cv2.imread(sys.argv[3]).astype(np.float32); SC = float(sys.argv[5]); K = float(sys.argv[6]); dbg = sys.argv[7] if len(sys.argv) > 7 else None
P = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); ix = D['ix']; uv = D['uv'].astype(float); H, W = tex.shape[:2]; PX = 0.0002; TARGET, GMAX = 0.90, 2.4
EY = [([33, 246, 161, 160, 159, 158, 157, 173, 133], [33, 7, 163, 144, 145, 153, 154, 155, 133]), ([362, 398, 384, 385, 386, 387, 388, 466, 263], [362, 382, 381, 380, 374, 373, 390, 249, 263])]
ce = np.array([[LM[up + lo][:, 0].min() / 2 + LM[up + lo][:, 0].max() / 2, LM[up + lo][:, 1].mean()] for up, lo in EY]); mx, cy = ce[:, 0].mean(), ce[:, 1].mean(); ex = abs(ce[0, 0] - ce[1, 0]) / 2
X0, X1, Y0, Y1 = mx - ex - 0.055, mx + ex + 0.055, cy - 0.055, cy + 0.045; nw, nh = int((X1 - X0) / PX), int((Y1 - Y0) / PX); zf = min(LM[up + lo][:, 2].min() for up, lo in EY) - 0.035
lin = lambda a: np.where(a > 0.04045, ((a + 0.055) / 1.055) ** 2.4, a / 12.92); srgb = lambda a: np.where(a > 0.0031308, 1.055 * np.maximum(a, 0) ** (1 / 2.4) - 0.055, a * 12.92)
c = P[ix]; m = (c[:, :, 0].max(1) > X0) & (c[:, :, 0].min(1) < X1) & (c[:, :, 1].max(1) > Y0) & (c[:, :, 1].min(1) < Y1) & (c[:, :, 2].min(1) > zf); T = np.where(m)[0]
def bary(q, lo_, hi, r=1e-3):                          # a triangle's own coordinates over a box of pixels' middles
    gx, gy = np.meshgrid(np.arange(lo_[0], hi[0]) + 0.5, np.arange(lo_[1], hi[1]) + 0.5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
    if abs(d) < 1e-9: return None
    u = ((gx - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (gy - q[0, 1])) / d; v = ((q[1, 0] - q[0, 0]) * (gy - q[0, 1]) - (gx - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; rr = r if r < 1 else r / max(abs(d) ** 0.5, 1)
    return u, v, (u >= -rr) & (v >= -rr) & (u + v <= 1 + rr)
# 1 · the face's paint straight on: each pixel the paint of the foremost skin
img = np.zeros((nh, nw, 3), np.float32); zb = np.full((nh, nw), -9.0)
for t in T:
    p = P[ix[t]]; q = np.stack([(p[:, 0] - X0) / PX, (Y1 - p[:, 1]) / PX], 1); lo_ = np.maximum(np.floor(q.min(0)).astype(int), 0); hi = np.minimum(np.ceil(q.max(0)).astype(int) + 1, [nw, nh])
    if (hi <= lo_).any(): continue
    b = bary(q, lo_, hi)
    if b is None: continue
    u, v, k = b
    if not k.any(): continue
    z = p[0, 2] + u * (p[1, 2] - p[0, 2]) + v * (p[2, 2] - p[0, 2]); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0])); k &= z > zb[sl]
    tu = uv[ix[t]]; su = tu[0] + u[..., None] * (tu[1] - tu[0]) + v[..., None] * (tu[2] - tu[0]); s = cv2.remap(tex, (su[..., 0] * W - 0.5).astype(np.float32), (su[..., 1] * H - 0.5).astype(np.float32), cv2.INTER_LINEAR)
    zb[sl] = np.where(k, z, zb[sl]); img[sl] = np.where(k[..., None], s, img[sl])
seen = zb > -8
if not seen.all(): img = cv2.inpaint(np.clip(img, 0, 255).astype(np.uint8), (~seen).astype(np.uint8) * 255, 5, cv2.INPAINT_TELEA).astype(np.float32)
L = lin(img[..., ::-1] / 255) @ np.array([0.2126, 0.7152, 0.0722]); px = lambda xm, ym: (int((mx + xm - X0) / PX), int((Y1 - (cy + ym)) / PX))
box = lambda xm, ym, r=0.005: L[px(xm, ym)[1] - int(r / PX):px(xm, ym)[1] + int(r / PX), px(xm, ym)[0] - int(r / PX):px(xm, ym)[0] + int(r / PX)]
ref = float(np.median(np.concatenate([box(s * ex, -0.028).ravel() for s in (-1, 1)] + [box(s * (ex + 0.006), -0.034).ravel() for s in (-1, 1)])))
# 2 · how light the skin is from place to place: thin dark things closed over, then smoothed
opn = max(float((np.interp(np.linspace(LM[up][:, 0].min(), LM[up][:, 0].max(), 40), *LM[up][np.argsort(LM[up][:, 0])][:, :2].T) - np.interp(np.linspace(LM[up][:, 0].min(), LM[up][:, 0].max(), 40), *LM[lo][np.argsort(LM[lo][:, 0])][:, :2].T)).max()) for up, lo in EY)
kh = max(0.009, opn + 0.002); env = cv2.morphologyEx(L.astype(np.float32), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(0.009 / PX) | 1, int(kh / PX) | 1))); env = cv2.GaussianBlur(env, (0, 0), 0.003 / PX) / ref
# 3 · the lift: over the band of the eyes only, never on a head of hair (skin so dark over 13 mm is no skin)
smo = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
gx = X0 + (np.arange(nw) + 0.5) * PX; gy = Y1 - (np.arange(nh) + 0.5) * PX; GX, GY = np.meshgrid(gx, gy)
w = smo(cy - 0.030, cy - 0.017, GY) * (1 - smo(cy + 0.016, cy + 0.024, GY)) * (1 - smo(ex + 0.016, ex + 0.034, np.abs(GX - mx))) * smo(0.30, 0.42, env)
G = 1 + K * w * (np.clip(TARGET / np.maximum(env, 0.05), 1, GMAX) - 1); G = cv2.GaussianBlur(G.astype(np.float32), (0, 0), 0.001 / PX)
rd = lambda xm, ym: float(np.median(box(xm, ym, 0.002))) / ref; after = L * G
print('delight: the cheeks\' paint, as light:', round(ref, 3), '; the eye open', round(opn * 1000, 1), 'mm, so things up to', round(kh * 1000, 1), 'mm tall closed over; strength', K, '; the lift at most', round(float(G.max()), 2))
for nm, pts in (('over the eyes (7 to 10 mm)', [(s * ex, y) for s in (-1, 1) for y in (0.007, 0.010)]), ('under the eyes (6 to 10 mm)', [(s * ex, y) for s in (-1, 1) for y in (-0.006, -0.010)]), ('between the brows', [(0, 0.006), (0, 0.012)]), ('the temples', [(s * (ex + 0.022), 0.004) for s in (-1, 1)])):
    b_ = np.mean([rd(*p_) for p_ in pts]); L, keep = after, L; a_ = np.mean([rd(*p_) for p_ in pts]); L = keep; print('   %-28s %.2f of the cheeks\' before, %.2f after' % (nm, b_, a_))
if dbg:
    cv2.imwrite(dbg + '-before.png', np.clip(img, 0, 255).astype(np.uint8)); cv2.imwrite(dbg + '-after.png', np.clip(srgb(lin(img / 255) * G[..., None]) * 255, 0, 255).astype(np.uint8)); cv2.imwrite(dbg + '-lift.png', np.clip((G - 1) / (GMAX - 1) * 255, 0, 255).astype(np.uint8))
# 4 · back onto the sheet: every texel of these triangles lifted by where it is on the face; and the fill between the charts beside them with them (a sheet drawn smaller mixes both)
Gt = np.ones((H, W), np.float32); done = np.zeros((H, W), bool)
for t in T:
    p = P[ix[t]]; q = uv[ix[t]] * [W, H]; lo_ = np.maximum(np.floor(q.min(0) - 1).astype(int), 0); hi = np.minimum(np.ceil(q.max(0) + 1).astype(int) + 1, [W, H])
    if (hi <= lo_).any() or (hi - lo_).max() > 400: continue
    b = bary(q, lo_, hi, 1.2)
    if b is None: continue
    u, v, k = b
    if not k.any(): continue
    X = p[0, 0] + u * (p[1, 0] - p[0, 0]) + v * (p[2, 0] - p[0, 0]); Y = p[0, 1] + u * (p[1, 1] - p[0, 1]) + v * (p[2, 1] - p[0, 1])
    g = cv2.remap(G, ((X - X0) / PX - 0.5).astype(np.float32), ((Y1 - Y) / PX - 0.5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=1.0); sl = (slice(lo_[1], hi[1]), slice(lo_[0], hi[0]))
    inside = (u >= 0) & (v >= 0) & (u + v <= 1); k2 = k & (inside | ~done[sl]); Gt[sl] = np.where(k2, g, Gt[sl]); done[sl] |= k
cover = np.zeros((H, W), np.uint8)
for q in (uv[ix] * [W, H]).round().astype(np.int32): cv2.fillConvexPoly(cover, q, 1)
free = (cover == 0) & ~done; g1 = np.where(done, Gt, 0).astype(np.float32); have = done.copy()
for _ in range(6): d_ = cv2.dilate(g1, np.ones((3, 3), np.uint8)); new = free & ~have & (d_ > 0); g1 = np.where(new, d_, g1); have |= new
Gt = np.where(have, np.maximum(g1, 1e-6), 1.0); out = srgb(lin(tex / 255) * Gt[..., None]) * 255
cv2.imwrite(sys.argv[4], np.clip(out + 0.5, 0, 255).astype(np.uint8)); print('   texels lifted:', int((np.abs(Gt - 1) > 0.004).sum()), 'of', W * H, '(', sys.argv[4], ')')
