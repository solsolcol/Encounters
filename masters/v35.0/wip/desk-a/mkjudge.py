# mkjudge.py : twelve pairs in the shape of h-lens-bc/judge9: for-judge/pairs/NN-<screen>.jpg (X above, Y below, no number, no name), KEY.json beside
import cv2, json, os, random, sys, numpy as np
V, O = '/root/da/v1', '/root/da/judge-last'; R = random.Random(int(sys.argv[1])); os.system(f'rm -rf {O}; mkdir -p {O}/for-judge/pairs')
def film(k, v, f, t):
    for n in sorted(os.listdir(f'{V}/{k}{v}')):
        if n.endswith('.mp4') and n.startswith(f + '-'):
            a, b = [float(x.replace('_', '.')) for x in n[:-4].split('-')[1:3]]
            if a <= t <= b: return cv2.VideoCapture(f'{V}/{k}{v}/{n}'), a
def row(k, v, f, t0, st, n, w):
    c, a = film(k, v, f, t0); fps = c.get(5); X = []
    while True:
        o, x = c.read()
        if not o: break
        X.append(x)
    P = []
    for i in range(n):
        x = X[max(0, min(len(X) - 1, int(round((t0 + i * st - a) * fps))))]; h = x.shape[0]; y0, y1 = (0.062, 0.938) if v == 'p' else (0.095, 0.905); y = x[int(y0 * h):int(y1 * h)]; y = cv2.resize(y, (w, int(y.shape[0] * w / y.shape[1])), interpolation=cv2.INTER_AREA); P += [y, np.zeros((y.shape[0], 6, 3), np.uint8)]
    return np.hstack(P[:-1])
L = json.load(open('/root/da/judge.json')); order = list(range(len(L))); R.shuffle(order); K = {}
for q, i in enumerate(order, 1):
    f, v, t0, st, n, what = L[i]; w = 400 if v == 'p' else 760; A, B = row('old', v, f, t0, st, n, w), row('new', v, f, t0, st, n, w); x = R.random() < 0.5; X, Y = (B, A) if x else (A, B)
    name = f"{q:02d}-{'phone' if v == 'p' else 'desktop'}.jpg"; cv2.imwrite(f'{O}/for-judge/pairs/{name}', np.vstack([X, np.full((14, X.shape[1], 3), 255, np.uint8), Y]), [1, 90]); K[name] = {'moment': f'{f}:{t0}:{st}:{n}', 'new': 'X' if x else 'Y', 'what': what, 'screen': 'phone' if v == 'p' else 'desktop'}
json.dump(K, open(f'{O}/KEY.json', 'w'), indent=1); print(len(K), 'pairs')
