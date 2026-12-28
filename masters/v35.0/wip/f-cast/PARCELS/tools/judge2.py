# judge2.py <old: folders o-0 (phone) and o-1 (desktop)> <new: w-0, w-1 in the same folder> <out> <seed> : pairs of whole pictures, X and Y by lot, side by side for a phone and one over the other for a desktop; one pair of the same picture twice. The key beside the folder, not in it
import cv2, numpy as np, json, os, random, sys
P, OUT, SEED = sys.argv[1:4]; R = random.Random(int(SEED)); os.makedirs(OUT + '/for-judge', exist_ok=True); M = [(0, 'ending_C-117.97'), (0, 'ending_C-147.50'), (0, 'ending_D-145.20'), (0, 'ending_D-146.00'), (0, 'knock-017.80'), (1, 'ending_C-117.97'), (1, 'ending_C-147.50'), (1, 'ending_D-146.00'), (0, 'CONTROL')]
R.shuffle(M); key = {}
for i, (d, m) in enumerate(M, 1):
    same = m == 'CONTROL'; q = 'ending_C-148.20' if same else m; a, b = (cv2.imread('%s/%s-%d/%s.png' % (P, k, d, q)) for k in ('w' if same else 'o', 'w')); assert a is not None and b is not None, (d, q); new = R.random() < 0.5; x, y = (b, a) if new else (a, b); gap = np.full((a.shape[0], 24, 3), 128, np.uint8) if d == 0 else np.full((24, a.shape[1], 3), 128, np.uint8); s = (np.hstack if d == 0 else np.vstack)([x, gap, y])
    cv2.imwrite('%s/for-judge/%02d.jpg' % (OUT, i), s, [1, 96]); key['%02d' % i] = dict(moment=q, screen='desktop' if d else 'phone', new='neither: the same picture twice (control)' if same else 'X' if new else 'Y')
json.dump(key, open(OUT + '/KEY.json', 'w'), indent=1); print(len(M), 'pairs')
