# side.py <out.jpg> <a.jpg> <b.jpg> ... [x0,y0,x1,y1] : pictures side by side at their own pixels, each cut to the same share
import sys,cv2,numpy as np
out,*F=sys.argv[1:]; B=[0,0,1,1]
if ',' in F[-1]: B=[float(x) for x in F.pop().split(',')]
P=[]
for f in F:
    im=cv2.imread(f); h,w=im.shape[:2]; im=im[int(B[1]*h):int(B[3]*h),int(B[0]*w):int(B[2]*w)]; P.append(im); P.append(np.full((im.shape[0],8,3),30,np.uint8))
cv2.imwrite(out,np.hstack(P[:-1]),[1,93]); print(out.split('/')[-1],np.hstack(P[:-1]).shape)
