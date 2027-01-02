#!/home/user/mpenv/bin/python
"""evenlight.py <place> [--say] [--do "<paints>:<lamps>:<soft>:<points>:<even>:<gain>[,<g>,<b>]" ..] [--out <folder>] · THE WORKED-OUT LIGHT OF A MODELLED PLACE MADE SOFTER, MORE EVEN OR STRONGER ON SOME OF ITS SURFACES, WITHOUT LIGHTING IT AGAIN (2 Jan 2027; Chad's R360, his rooms are evenly lit; R361, no streak of light on a wall that nothing one can see would throw; R334, shade soft and never black).
   A place keeps its light in sheets (assets/<place>a.webp, b, c) and, where it has several lamps, each lamp's part of it beside them (<place>am.webp ..: red the page's first lamp, green its second, blue its third; `pages` in the chapter). Here a surface's own part of a sheet is found by its triangles (uvdump.mjs) and, lamp by lamp, mixed with its own blur:
     paints  wall+ceil   (names of the place's paints; * all)          lamps  0 1 2 of that page as a:1+b:2, or * for all        soft  0..1 how much of the blurred light, blurred by <points> of the sheet (never over an edge of the surface)
     even    0..1 how much of the middle of all those surfaces' light (by that lamp)          gain  by how much it is multiplied at the end
   --night: the sheets of its night (<place>an.webp ..) instead.
   --say: how bright each paint stands by each lamp (darkest twentieth, middle, brightest twentieth), nothing is changed. The sheets are written back to assets/ as they were kept, and the book of what lies where keeps their run (laid.mjs)."""
import sys, os, json, subprocess, io
import numpy as np, cv2
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); A = sys.argv[1:]; key = A[0]; OUT = A[A.index('--out') + 1] if '--out' in A else R + '/assets'; DO = [A[i + 1] for i, a in enumerate(A) if a == '--do']; NT = 'n' if '--night' in A else ''; W = '/tmp/uv_' + key
subprocess.run(['node', R + '/tools/stage/uvdump.mjs', key, W], check=True, cwd=R, stdout=subprocess.DEVNULL); P = json.load(open(W + '.json')); UV = np.fromfile(W + '.uv', '<f4').reshape(-1, 3, 2); at = np.r_[0, np.cumsum([p[2] for p in P])].astype(int)
dec = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).astype(np.float32); enc = lambda v: np.where(v <= .0031308, v * 12.92, 1.055 * np.maximum(v, 0) ** (1 / 2.4) - .055)
LUM = np.array([.2126, .7152, .0722], np.float32); wrote = []
for pg in range(6):
    f = '%s/assets/%s%s%s.webp' % (R, key, 'abcdef'[pg], NT)
    if not os.path.exists(f): continue
    L = dec(np.asarray(Image.open(f).convert('RGB'), np.float32) / 255); H, Wd = L.shape[:2]; mf = f[:-5] + 'm.webp' if not NT else ''; MX = None
    if os.path.exists(mf): M0 = Image.open(mf).convert('RGB'); MX = (np.asarray(M0.resize((Wd, H), Image.BILINEAR), np.float32) / 255) ** 2
    n = 3 if MX is not None else 1; LL = [L * MX[:, :, i:i + 1] for i in range(3)] if MX is not None else [L]; OWN = {}
    for k, (q, nm, _) in enumerate(P):
        if q != pg: continue
        m = OWN.setdefault(nm, np.zeros((H, Wd), np.uint8)); T = UV[at[k]:at[k + 1]] * [Wd, H] - .5; cv2.fillPoly(m, list(np.round(T * 16).astype(np.int32)), 1, shift=4)
    if '--say' in A:
        for nm, m in sorted(OWN.items(), key=lambda v: -v[1].sum()):
            b = m > 0
            if b.sum() > 400: print('%s:%-9s %7d points  ' % ('abcdef'[pg], nm, b.sum()) + '  '.join('lamp %d %.3f %.3f %.3f' % (i, *np.percentile(LL[i][b] @ LUM, (5, 50, 95))) for i in range(n)))
        continue
    did = 0
    for d in DO:
        pn, lm, soft, pts, even, gain = d.split(':'); soft, pts, even = float(soft), float(pts), float(even); G = np.array([float(v) for v in gain.split(',')] * 3, np.float32)[:3] if ',' not in gain else np.array([float(v) for v in gain.split(',')], np.float32)
        lamps = range(n) if lm == '*' else [int(q[1]) for q in lm.split('+') if 'abcdef'.index(q[0]) == pg and int(q[1]) < n]; M = [m for nm, m in OWN.items() if pn == '*' or nm in pn.split('+')]
        if not M or not len(lamps): continue
        for i in lamps:
            own = np.maximum.reduce(M) > 0; mid = (LL[i][own].mean(0) if own.any() else 0); new = LL[i].copy()
            for m in M:
                c, lab, st, _ = cv2.connectedComponentsWithStats(m, connectivity=8)
                for j in range(1, c):
                    x, y, w, h, a = st[j]; e = int(min(3 * pts, 400)) + 4; x0, y0, x1, y1 = max(0, x - e), max(0, y - e), min(Wd, x + w + e), min(H, y + h + e); q = (lab[y0:y1, x0:x1] == j).astype(np.float32); z = LL[i][y0:y1, x0:x1]
                    near = cv2.dilate(q, np.ones((7, 7), np.uint8)); near *= ((m[y0:y1, x0:x1] == 0) | (q > 0))      # (the sheet's own margin round the surface goes with it, or its edge would show a line)
                    if pts > 0 and soft > 0: sc = max(1, int(pts // 8)); sm = lambda v: cv2.resize(v, (max(1, v.shape[1] // sc), max(1, v.shape[0] // sc)), interpolation=cv2.INTER_AREA); B = cv2.GaussianBlur(sm(z * q[:, :, None]), (0, 0), pts / sc, borderType=cv2.BORDER_CONSTANT); N = cv2.GaussianBlur(sm(q), (0, 0), pts / sc, borderType=cv2.BORDER_CONSTANT); B = B / np.maximum(N, 1e-4)[:, :, None]; B = cv2.resize(B, (q.shape[1], q.shape[0]), interpolation=cv2.INTER_LINEAR)
                    else: B = z
                    v = ((1 - soft - even) * z + soft * B + even * mid) * G; t = new[y0:y1, x0:x1]; new[y0:y1, x0:x1] = np.where(near[:, :, None] > 0, v, t)
            LL[i] = new; did += 1
    if not did: continue
    S = sum(LL) if MX is not None else LL[0]; top = float(np.percentile(S, 99.99)); o = '%s/%s%s%s.webp' % (OUT, key, 'abcdef'[pg], NT); q0 = io.BytesIO()
    print('%s: %d lamps of surfaces changed; %.2f in a hundred of its points reach the sheet\'s own top' % (key + 'abcdef'[pg], did, 100 * (S.max(2) > 1).mean())); Image.fromarray((np.clip(enc(np.clip(S, 0, 1)), 0, 1) * 255 + .5).astype(np.uint8)).save(o, quality=93, method=6); wrote.append(o)
    if MX is not None:
        s0 = np.maximum(S @ LUM, 1e-7); F = np.dstack([np.sqrt(np.clip((v @ LUM) / s0, 0, 1)) for v in LL]); dark = (S @ LUM) < 2e-5; F[dark] = np.sqrt(MX)[dark]; o = '%s/%s%sm.webp' % (OUT, key, 'abcdef'[pg]); Image.fromarray((np.clip(cv2.resize(F.astype(np.float32), M0.size, interpolation=cv2.INTER_AREA), 0, 1) * 255 + .5).astype(np.uint8)).save(o, quality=93, method=6); wrote.append(o)
if wrote and OUT == R + '/assets':
    book = json.load(open(R + '/tools/stage/laid.json'))
    for o in wrote: b = os.path.basename(o); subprocess.run(['node', 'tools/stage/laid.mjs', 'take', book[b][0], 'assets/' + b], check=True, cwd=R)
    print('written', ' '.join(os.path.basename(o) for o in wrote))
