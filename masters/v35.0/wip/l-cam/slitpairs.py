# slitpairs.py <seed> <out dir> <ch-screen>:<film-from> ... : a lens's movement as one picture, two builds one over the other in an order drawn by lot, the key beside
import sys, os, json, random, cv2, numpy as np
seed, out = int(sys.argv[1]), sys.argv[2]; os.makedirs(out, exist_ok=True); R = random.Random(seed); K = {}
for j, q in enumerate(sys.argv[3:], 1):
    cs, f = q.split(':'); rows = {}
    for k in ('before', 'after'):
        c = cv2.VideoCapture('pc/%s/%s/%s.mp4' % (k, cs, f)); L = []
        while True:
            ok, im = c.read()
            if not ok: break
            h, w = im.shape[:2]; L.append(im[int(h * .11):int(h * .89), w // 2 - 2:w // 2 + 2])
        rows[k] = np.hstack(L)
    n = min(r.shape[1] for r in rows.values()); o = ['after', 'before'] if R.random() < .5 else ['before', 'after']; T = []
    for x, k in zip('XY', o):
        b = np.full((44, n, 3), 30, np.uint8); cv2.putText(b, 'motion %d   %s   (left to right: %.0f seconds)' % (j, x, n / 4 / 30), (14, 31), 0, .9, (255, 255, 255), 2, cv2.LINE_AA); T += [b, rows[k][:, :n]]
    cv2.imwrite('%s/motion%02d.jpg' % (out, j), np.vstack(T), [1, 90]); K['motion%02d' % j] = {'moment': q, 'X': o[0], 'Y': o[1]}; print('motion%02d' % j, q, n)
json.dump(K, open(out + '.key.json', 'w'), indent=1)
