# slits.py <pieces dir> <out dir> <ch-screen> <film-from> ...: one column of the picture, two pixels wide, for every frame, before over after: a lens that stands gives level lines, a hand gentle waves, a jolt a step
import sys, os, cv2, numpy as np
pc, out, cs = sys.argv[1:4]; os.makedirs(out, exist_ok=True)
for q in sys.argv[4:]:
    rows = []
    for k in ('before', 'after'):
        c = cv2.VideoCapture('%s/%s/%s/%s.mp4' % (pc, k, cs, q)); L = []
        while True:
            ok, im = c.read()
            if not ok: break
            h, w = im.shape[:2]; L.append(im[int(h * .11):int(h * .89), w // 2 - 1:w // 2 + 1])
        rows.append(np.hstack(L))
    n = min(r.shape[1] for r in rows); a, b = [r[:, :n] for r in rows]; cv2.imwrite('%s/slit-%s-%s.jpg' % (out, cs, q), np.vstack([a, np.full((14, n, 3), 255, np.uint8), b]), [1, 90]); print(q, a.shape)
