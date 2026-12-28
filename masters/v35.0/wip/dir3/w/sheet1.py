# sheet1.py <dir> <out>: every picture of a folder on one sheet, its name on it: phones 7 in a row, desktops 3
import cv2, glob, os, sys, numpy as np
d, o = sys.argv[1:3]
def lay(k, w, n):
    F = sorted(glob.glob(f'{d}/*-{k}.jpg'), key=os.path.getmtime); T = []
    for f in F:
        m = cv2.imread(f); h = int(m.shape[0] * w / m.shape[1]); m = cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA); b = os.path.basename(f)[:-6]
        cv2.rectangle(m, (0, 0), (len(b) * 13 + 8, 26), (0, 0, 0), -1); cv2.putText(m, b, (4, 19), 0, 0.6, (255, 255, 255), 1, cv2.LINE_AA); T.append(m)
    if not T: return None
    while len(T) % n: T.append(np.zeros_like(T[0]))
    return np.vstack([np.hstack(T[i:i+n]) for i in range(0, len(T), n)])
for k, w, n in (('p', int(sys.argv[3]) if len(sys.argv) > 3 else 330, 7), ('d', 800, 3)):
    S = lay(k, w, n)
    if S is not None: cv2.imwrite(f'{o}-{k}.jpg', S, [1, 88]); print(k, S.shape)
