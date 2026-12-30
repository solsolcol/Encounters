"""filmpairs.py <before> <after> <out> [width 215] [a row 5] [chapters ...]: the same moments of two builds side by side, a sheet a chapter (THE GAME, BEFORE and as it is now), and in numbers, place by place: how bright (as the eye has it, 0 to 1), how much colour, how much of the picture is burnt white or sunk to black, before and now. The numbers go to <out>/told.json: calib.py-like corrections are read off them (filmpack.py `bright`)"""
import sys, os, glob, re, json, numpy as np, cv2
B, A, O = sys.argv[1:4]; W = int(sys.argv[4]) if len(sys.argv) > 4 else 215; ROW = int(sys.argv[5]) if len(sys.argv) > 5 else 5; CH = sys.argv[6:]; os.makedirs(O, exist_ok=True); T = {}
ORD = {'opening': 0, 'play': 1}
def LIN(g, m): k = m & (g.max(2) < .92); k = k if k.sum() > 50 else m; v = (((g[k] + .055) / 1.055) ** 2.4).mean(0); return [float(v[2]), float(v[1]), float(v[0])]      # (the picture's own colour, as light: red, green, blue; what glows left out)
def num(x, m): g = x.astype(np.float32) / 255; mx, mn = g.max(2), g.min(2); l = g @ np.float32([.0722, .7152, .2126]); s = (mx - mn) / np.maximum(mx, 1e-3); return [float(l[m].mean()), float((s * mx)[m].mean()), float((mn[m] > .965).mean()), float((mx[m] < .035).mean()), float(np.percentile(l[m], 10)), float(np.percentile(l[m], 90))] + LIN(g, m)
for c in CH or sorted({os.path.basename(f).split('-')[0] for f in glob.glob(A + '/*-1.jpg')}):
    place, hour = {}, {}
    for d in (A, B):
        for f in glob.glob(f'{d}/{c}.log') + glob.glob(f'{d}/{c}-?.log'): [(place.setdefault(m[1], int(m[2])), hour.setdefault(m[1], int(m[3] or 0))) for m in re.finditer(r'(\S+) place (-?\d+)(?: hour (\d+))?', open(f).read())]
    fs = sorted(glob.glob(f'{A}/{c}-*-1.jpg'), key=lambda f: (ORD.get(f.split('-')[-4], 2), f.split('-')[-4], float(f.split('-')[-2]))); rows, row = [], []
    for f in fs:
        g = f'{B}/{os.path.basename(f)[:-6]}-0.jpg'; k = os.path.basename(f)[:-6]
        if not os.path.exists(g): continue
        a, b = cv2.imread(g), cv2.imread(f)
        if a is None or b is None: continue
        if a.shape != b.shape: b = cv2.resize(b, (a.shape[1], a.shape[0]))
        s = cv2.resize(a, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA), cv2.resize(b, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA); m = np.abs(s[0].astype(int) - s[1]).max(2) > 2; q = float(m.mean()); m = m if q > .02 else np.ones_like(m); T.setdefault(c, {}).setdefault(str(place.get(k, -9)), []).append([k, round(q, 2)] + [round(v, 4) for v in num(s[0], m) + num(s[1], m)] + [hour.get(k, 0)])
        pair = []
        for x, t in ((a, 'BEFORE'), (b, 'now')):
            y = cv2.resize(x, (W, int(x.shape[0] * W / x.shape[1])), interpolation=cv2.INTER_AREA); y[:24] = 28; cv2.putText(y, ('GAME ' + '-'.join(k.split('-')[1:]).replace('phone-', '') + ' p%s.%s ' % (place.get(k, '?'), hour.get(k, 0)) + t)[:40], (3, 16), 0, .36, (0, 255, 255), 1, cv2.LINE_AA); pair.append(y)
        row.append(np.hstack([pair[0], pair[1], np.zeros((pair[0].shape[0], 6, 3), np.uint8)]))
        if len(row) == ROW: rows.append(row); row = []
    if row: rows.append(row)
    if rows:
        H = [np.hstack([np.pad(x, ((0, max(y.shape[0] for y in r) - x.shape[0]), (0, 0), (0, 0))) for x in r]) for r in rows]; w = max(h.shape[1] for h in H); cv2.imwrite(f'{O}/{c}.jpg', np.vstack([np.pad(h, ((0, 4), (0, w - h.shape[1]), (0, 0))) for h in H]), [1, 88])
json.dump(T, open(O + '/told.json', 'w'))
for c, P in T.items():
    for p, L in sorted(P.items()): v = np.mean([x[1:] for x in L], 0); print(f'{c} place {p}: {len(L)} pictures, {v[0]*100:.0f}% of them changed · bright {v[1]:.2f} -> {v[10]:.2f} · colour {v[2]:.2f} -> {v[11]:.2f} · burnt {v[3]*100:.0f}% -> {v[12]*100:.0f}% · black {v[4]*100:.0f}% -> {v[13]*100:.0f}% · dark end {v[5]:.2f} -> {v[14]:.2f} · light end {v[6]:.2f} -> {v[15]:.2f}')
