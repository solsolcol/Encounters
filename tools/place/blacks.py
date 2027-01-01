"""blacks.py · IS THE SHADE TOO BLACK, AND ITS EDGE TOO HARD? (1 Jan 2027, Chad's R395: "Have you improved the very dark and hard edge black shadows on the bmtc buildings? ... What about other areas that had the same hard shadows")
A measure of a whole picture's brightness passes a wall with black holes in it: the sunlit part makes up for them. Here each DAYLIT picture is asked how much of it is near black, and how suddenly the light falls where it does. Held against some 150 real photographs of our own camps, estates, parks and shops by day
(kept on the working machine, never here): 3 to 5 parts in a hundred stand under 10 of 100, nine in ten of them under 12; under 20: 9 to 13, nine in ten under 21.
   python3 tools/place/blacks.py <folders of pictures of tools/place/see.mjs> [--all]        worst first; a name with * is over what nine in ten real photographs have"""
import sys, os, re, glob
import numpy as np, cv2
OVER = (12.0, 21.0)
def read(p):
    a = cv2.imread(p)
    if a is None: return None
    g = a.max(2); rows = np.where(g.max(1) > 10)[0]; cols = np.where(g.max(0) > 10)[0]                # (the film's black bars are no part of the picture)
    if len(rows) < 40 or len(cols) < 40: return None
    a = a[rows[0]:rows[-1] + 1, cols[0]:cols[-1] + 1]; h, w = a.shape[:2]; k = 640 / max(h, w); return cv2.resize(a, (int(w * k), int(h * k)), interpolation=cv2.INTER_AREA)
def measure(a):
    L = cv2.cvtColor(a, cv2.COLOR_BGR2LAB)[..., 0].astype(np.float32) * 100 / 255; day = np.percentile(L, 90) > 66 and np.percentile(L, 60) > 34
    gx, gy = cv2.Sobel(L, cv2.CV_32F, 1, 0, ksize=3) / 4, cv2.Sobel(L, cv2.CV_32F, 0, 1, ksize=3) / 4; G = np.hypot(gx, gy); dark = cv2.erode(L, np.ones((5, 5))); light = cv2.dilate(L, np.ones((5, 5))); E = (G > 14) & (dark < 12) & (light > 55)      # (within two points, from near black to bright)
    return day, (L < 10).mean() * 100, (L < 20).mean() * 100, E.mean() * 100, np.percentile(L, 50)
if __name__ == '__main__':
    R = []
    for d in [x for x in sys.argv[1:] if not x.startswith('--')]:
        for p in sorted(glob.glob(d + '/**/*.jpg', recursive=True)) if os.path.isdir(d) else [d]:
            a = read(p)
            if a is None: continue
            day, b10, b20, e, m = measure(a)
            if day or '--all' in sys.argv: R.append((b10, b20, e, m, os.path.basename(p)))
    R.sort(reverse=True); print(len(R), 'daylit pictures;', sum(r[0] > OVER[0] or r[1] > OVER[1] for r in R), 'with more black than nine in ten real photographs')
    for b10, b20, e, m, n in R[:int(os.environ.get('N', 60))]: print('%s %-44s near black %4.1f of 100, dark %4.1f, hard black edges %4.2f, middle %2d' % ('*' if b10 > OVER[0] or b20 > OVER[1] else ' ', n[:44], b10, b20, e, m))
