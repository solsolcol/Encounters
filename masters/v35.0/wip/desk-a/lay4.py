import cv2,numpy as np,sys
out=sys.argv[1]; y0,y1=float(sys.argv[2]),float(sys.argv[3]); F=sys.argv[4:]
A=[cv2.imread(f) for f in F]; H,W=A[0].shape[:2]; c=[a[int(y0*H):int(y1*H)] for a in A]; n=2
cv2.imwrite(out,np.vstack([np.hstack(c[i:i+n]) for i in range(0,len(c),n)]),[1,92]); print(A[0].shape)
