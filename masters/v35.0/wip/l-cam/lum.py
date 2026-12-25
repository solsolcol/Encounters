# lum.py: the level of a patch in a picture of a film: lum.py <mp4> <seconds in the piece> <x0,y0,x1,y1 as shares of the picture> ...
import sys, cv2, numpy as np
f, t = sys.argv[1], float(sys.argv[2]); c = cv2.VideoCapture(f); c.set(1, int(round(t * (c.get(5) or 30)))); ok, im = c.read(); h, w = im.shape[:2]
for r in sys.argv[3:]:
    x0, y0, x1, y1 = [float(v) for v in r.split(',')]; p = im[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)].reshape(-1, 3).astype(float); m = np.median(p, 0)[::-1]; lin = ((m / 255 + .055) / 1.055) ** 2.4; print(r, 'rgb', m.astype(int), 'light %.3f' % (lin @ [.2126, .7152, .0722]), 'p90', np.percentile(p.mean(1), 90).astype(int))
