import cv2,sys,numpy as np
# two.py <out> <pic> <pic> ...: pairs stacked, each at full width of the page (no shrinking under 1800 px wide)
P=[cv2.imread(p) for p in sys.argv[2:]]; W=max(p.shape[1] for p in P)
P=[cv2.copyMakeBorder(p,0,8,0,W-p.shape[1],cv2.BORDER_CONSTANT,value=(90,90,90)) for p in P]
m=np.concatenate(P,0); cv2.imwrite(sys.argv[1],m,[1,90]); print(m.shape)
