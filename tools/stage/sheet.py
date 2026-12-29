"""sheet.py <out.jpg> <width of one> <how many in a row> <picture> ... : PICTURES LAID TOGETHER, EACH SAYING WHICH IT IS (Chad's R338, 29 Dec 2026: "Im confused why some of your screenshots look really good and some really weird. Are those good ones from blender?"):
THE GAME in yellow, BLENDER, NOT THE GAME in red. No picture is opened without it. A phone's black film bars are cut off; every picture is whole."""
import sys, re, cv2, numpy as np
out, W, per, F = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]; T = []
for f in F:
    a = cv2.imread(f); g = a.mean((1, 2)); r = np.where(g > 4)[0]; a = a[r[0]:r[-1] + 1] if len(r) > 40 else a; a = cv2.resize(a, (W, max(1, round(W * a.shape[0] / a.shape[1]))), interpolation=cv2.INTER_AREA if a.shape[1] > W else cv2.INTER_CUBIC); ph = bool(re.search(r'/ref/|photo', f)); n = re.findall(r'([a-z0-9]+)-([A-Za-z0-9]+)-(?:desk|phone)-([\d.]+)-(\d)', f.split('/')[-1]); n = f'{n[0][0]} {n[0][1]} {n[0][2]}s' + {'0': ' BEFORE', '1': ''}.get(n[0][3], ' light ' + n[0][3]) if n else f.split('/')[-1][:-4]; game = bool(re.search(r'[a-z0-9]+-[A-Za-z0-9]+-(?:desk|phone)-[\d.]+-\d\.\w+$', f)); b = not game and not ph      # (only a picture the game itself named counts as the game's: whatever cannot say so is Blender's)
    B = np.full((30, W, 3), (40, 40, 200) if b else (60, 120, 60) if ph else (30, 30, 30), np.uint8); s = ('BLENDER, NOT THE GAME  ' if b else 'REAL PHOTOGRAPH  ' if ph else 'THE GAME  ') + n; k = min(.62, .62 * (W - 12) / cv2.getTextSize(s, 0, .62, 2)[0][0]); cv2.putText(B, s, (6, 21), 0, k, (0, 255, 255) if not b and not ph else (255, 255, 255), 2); T.append(np.vstack([B, a]))
while len(T) % per: T.append(np.zeros_like(T[-1]))
R = []
for i in range(0, len(T), per): h = max(t.shape[0] for t in T[i:i + per]); R.append(np.hstack([np.pad(t, ((0, h - t.shape[0] + 6), (0, 6), (0, 0))) for t in T[i:i + per]]))
w = max(r.shape[1] for r in R); im = np.vstack([np.pad(r, ((0, 0), (0, w - r.shape[1]), (0, 0))) for r in R]); cv2.imwrite(out, im, [1, 90]); print(len(F), im.shape)
