import sys, numpy as np, cv2
for n in sys.argv[1:]:
    a=cv2.imread(n).astype(np.float32).mean(2)[600:1000,180:480]; m=cv2.medianBlur(a.astype(np.uint8),7).astype(np.float32); print(n.split('/')[-2:], 'points brighter than what stands round them, brow to cheek:', int(((a-m)>28).sum()))
