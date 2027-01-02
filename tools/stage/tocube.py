"""tocube.py <round envx.webp> ... · the surroundings made before 2 Jan 2027 06:00 (laid out flat, every size beside the last) as the six sides of a cube, in place: kit.py sheet_rounds makes them so itself since. A file that is a cube already is left"""
import sys, os, re; import numpy as np; from PIL import Image
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kit.py'), encoding='utf-8').read(); import math; ns = {'np': np, 'math': math, 'os': os}; i = src.index('FACE = (('); j = src.index('def rounds(a, w=512'); exec(src[i:j], ns)
for p in sys.argv[1:]:
    e = np.asarray(Image.open(p).convert('RGB'), np.float32) / 255; h, w = e.shape[:2]
    if w != 512: print(os.path.basename(p), 'is a cube'); continue
    c = np.where(e > 0, 2 ** (e * 15 - 9), 0).astype(np.float32); n = round(h / (w * .75)); W = []
    for r in range(n):
        R = []; x = 0
        for k in range(8):
            v = w >> k; z = v // 2; y = (w // 2 * n if k else 0) + r * z; R.append(c[y:y + z, x:x + v]); x = x + v if k else 0
        W.append(R)
    ns['sheet_rounds'](p, W)
