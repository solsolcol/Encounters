import sys, cv2
f, t, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]; c = cv2.VideoCapture(f); c.set(1, int(round(t * (c.get(5) or 30)))); ok, im = c.read(); print(im.shape); cv2.imwrite(out, im, [1, 93])
