# tools/face/facemeasure.py · A FACE MEASURED BEFORE ANYTHING IS DONE TO IT (R166 of docs/V33.0-E5C5-PLAN.md): every number the recipe's steps need, read off the face itself
#   facemeasure.py <mesh.npz> <lm3d.npy> <sheet.png> <scale> <out measure.json> [the sheet as its generator drew it]      (the first sheet with its painted lash lines already taken off: lidpaint.py;
#   the second only to read how high the eye was drawn with that line on: it took a millimetre and a half off the night clerk's)
# The painted eyes are read by eyetall.py's own rule (its measure(), run here as it stands), so what is measured is what that tool will change. The rest is read off one picture of the face straight on,
# its paint and its height together (lidatlas.py flat). Lengths in mm on the person's own scale; light as a share of the cheek's own, in linear light.
import sys, os, json, numpy as np; T_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T_)
from PIL import Image; import io, contextlib, lidatlas as LA
mesh, lmf, sheet, sc, out = sys.argv[1:6]; SC = float(sc); src = open(T_ + '/eyetall.py', encoding='utf-8').read(); head = src[:src.index('MS = [measure(e, E) for e, E in enumerate(EY)]')]
keep = sys.argv; sys.argv = ['eyetall.py', mesh, lmf, sheet, '-', '-', '-', sc, '0']; g = {'__name__': 'eyetall'}; exec(compile(head, 'eyetall.py', 'exec'), g); said = io.StringIO()
with contextlib.redirect_stdout(said): MS = [g['measure'](e, E) for e, E in enumerate(g['EY'])]
DRAWN = None
if len(keep) > 6:
    sys.argv = ['eyetall.py', mesh, lmf, keep[6], '-', '-', '-', sc, '0']; g2 = {'__name__': 'eyetall'}; exec(compile(head, 'eyetall.py', 'exec'), g2)
    try:
        with contextlib.redirect_stdout(io.StringIO()): DRAWN = [float(g2['measure'](e, E)['h']) for e, E in enumerate(g2['EY'])]
    except Exception as x_: print('the eye as it was drawn could not be read (%s): the plain cap holds' % x_)
sys.argv = keep; mm = lambda v: round(float(v) * 1000, 2); D = np.load(mesh, allow_pickle=True); LM = np.load(lmf); P = SC * (D['pos'].astype(float) + np.array([0, 1, 0])); nor = D['nor'].astype(float)
R = dict(scale=SC, height_m=round(2 * SC, 3), eyes=[])
# the whole of the face round the eyes, straight on: paint and height, a quarter of a millimetre
irs = LM[[468, 473]]; mx, cy = irs[:, 0].mean(), irs[:, 1].mean(); hx = abs(irs[1, 0] - irs[0, 0]) / 2; X0, X1, Y0, Y1 = mx - hx - 0.048, mx + hx + 0.048, cy - 0.052, cy + 0.040; K = 4000.0; W, H = int((X1 - X0) * K), int((Y1 - Y0) * K)
tex = np.asarray(Image.open(sheet).convert('RGB'), np.float32) / 255; front = (P[:, 2] > irs[:, 2].min() - 0.045) & (nor[:, 2] > -0.3)
with contextlib.redirect_stdout(io.StringIO()): img, Z = LA.flat(dict(pos=P, uv=D['uv'], ix=D['ix'], front=front, rect=np.array([X0, X1, Y0, Y1])), tex, W, H)
lin = np.where(img > 0.04045, ((img + 0.055) / 1.055) ** 2.4, img / 12.92); L = lin @ [0.2126, 0.7152, 0.0722]; gx = X0 + (np.arange(W) + 0.5) / K; gy = Y1 - (np.arange(H) + 0.5) / K; ok = Z > -8
def box(x, y, rx, ry=None):
    ry = ry or rx; i0, i1 = [int(np.clip((x + s * rx - X0) * K, 0, W - 1)) for s in (-1, 1)]; j0, j1 = [int(np.clip((Y1 - y - s * ry) * K, 0, H - 1)) for s in (1, -1)]; return slice(j0, j1 + 1), slice(i0, i1 + 1)
med = lambda A, x, y, rx, ry=None: float(np.median(A[box(x, y, rx, ry)][ok[box(x, y, rx, ry)]])) if ok[box(x, y, rx, ry)].any() else float('nan')
cheek = float(np.median([med(L, irs[k, 0] + s * d, cy - y, 0.004) for k, s in ((0, -1), (1, 1)) for d, y in ((0.0, 0.028), (0.006, 0.033), (-0.004, 0.034))])); R['cheek'] = round(cheek, 4)
zat = lambda x, y, r=0.0007: med(Z, x, y, r)
nose = max(zat(mx + dx, cy + dy, 0.0010) for dx in (-0.001, 0, 0.001) for dy in (0.0, 0.002, 0.004)); up_n = lambda x, h0, h1: float(np.degrees(np.arcsin(np.clip(nor[(np.abs(P[:, 0] - x) < 0.006) & (P[:, 1] > cy + h0) & (P[:, 1] < cy + h1) & front][:, 1].mean() if ((np.abs(P[:, 0] - x) < 0.006) & (P[:, 1] > cy + h0) & (P[:, 1] < cy + h1) & front).any() else 0, -1, 1))))
for e, M in enumerate(MS):
    sg = -1 if e == 0 else 1; gxs, Re, Be, xa, xb, cx, cyI, rI = (M[k] for k in 'gxs R B xa xb cx cy rI'.split()); at = lambda A, x: float(np.interp(x, gxs, A)); xo, xn = (xa, xb) if e == 0 else (xb, xa); top, bot = at(Re, cx), at(Be, cx); zb = M['zb']; PX = g['PX']; zz = lambda x, y: float(np.median(zb[max(int((M['Y1'] - y) / PX) - 6, 0):int((M['Y1'] - y) / PX) + 7, max(int((x - M['X0']) / PX) - 6, 0):int((x - M['X0']) / PX) + 7]))
    zp = zz(cx, cyI); yo = (at(Re, xo) + at(Be, xo)) / 2; yn = (at(Re, xn) + at(Be, xn)) / 2; col = lambda y0, y1, x=cx: [(y, zz(x, y)) for y in np.arange(y0, y1, 0.00025)]
    wall = col(top - 0.0005, top + 0.0095); dz = [((b[1] - a[1]) / 0.00025, a[0]) for a, b in zip(wall, wall[1:])]; steep = max(dz); low = [(zat(cx, y, 0.0006) - zp) * 1000 for y in np.arange(bot - 0.0130, bot - 0.0008, 0.0005)]
    ey = dict(high=mm(M['h']), wide=mm(xb - xa), iris=mm(2 * rI), from_inner=mm(M['din']), shown=round(M['h'] / (2 * rI), 2), corner_out=mm(zp - zz(xo + sg * 0.0002, yo)), corner_in=mm(zp - zz(xn, yn)), nose=mm(nose - zp), brow=mm(max(zz(cx + dx, top + h) for dx in (-0.004, 0, 0.004) for h in (0.010, 0.012)) - zp),
              fold=mm(steep[1] - top), fold_step=round(steep[0], 2), hangs=mm(max(z for y, z in wall if y > steep[1] - 0.0002 and y < steep[1] + 0.0035) - min(z for y, z in wall if y < steep[1] + 0.0003)), under_out=round(max(low), 2), under_roll=round(max(low) - float(np.median(low[:6])), 2),
              over_light=round(float(np.median([med(L, cx + dx, top + h, 0.0012) for dx in (-0.005, 0, 0.005) for h in (0.005, 0.007, 0.009)])) / cheek, 3), under_light=round(float(np.median([med(L, cx + dx, bot - h, 0.0012) for dx in (-0.005, 0, 0.005) for h in (0.004, 0.006, 0.008)])) / cheek, 3),
              under_light_low=round(float(np.median([med(L, cx + dx, bot - h, 0.0015) for dx in (-0.005, 0, 0.005) for h in (0.010, 0.013)])) / cheek, 3), edge_light=round(float(np.median([med(L, cx + dx, at(Re, cx + dx) + 0.0010, 0.0005) for dx in (-0.006, -0.003, 0, 0.003, 0.006)])) / cheek, 3), slope_over=round(up_n(cx, 0.008, 0.016), 0))
    if DRAWN: ey['drawn'] = mm(DRAWN[e])
    R['eyes'].append(ey)
# IS THE READING TO BE TRUSTED? A painted eye is 4 to 13 mm high and 13 to 30 wide, and a face's two are alike: one read otherwise was not read (hair over it, a lid's line taken for its edge)
for e, ey in enumerate(R['eyes']): ey['read'] = bool(4 <= ey['high'] <= 13 and 13 <= ey['wide'] <= 30 and 10 <= ey['iris'] <= 14)
if all(q['read'] for q in R['eyes']) and abs(R['eyes'][0]['high'] - R['eyes'][1]['high']) > 2.5: R['eyes'][int(np.argmin([q['high'] for q in R['eyes']]))]['read'] = False
json.dump(R, open(out, 'w'), indent=1); print('scale', SC, 'cheek', R['cheek'])
for nm, ey in zip(('his/her right', 'left'), R['eyes']): print(nm, json.dumps(ey))
