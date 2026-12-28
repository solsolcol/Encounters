# duo.py <out.jpg> <old folder> <new folder> <film-second> <picture 0..8> [x0 y0 x1 y1 of the whole, 0..1] : the same picture of two builds side by side (a phone's) or one over the other (a desktop's), at their own pixels
import sys,cv2,numpy as np
out,a,b,m,k,*c=sys.argv[1:]; A,B=[cv2.imread('%s/%s-%s.jpg'%(d,m,k)) for d in (a,b)]
if c: x0,y0,x1,y1=[float(v) for v in c]; h,w=A.shape[:2]; A,B=[i[int(y0*h):int(y1*h),int(x0*w):int(x1*w)] for i in (A,B)]
v=A.shape[1]>A.shape[0]*1.2; g=np.full((10,A.shape[1],3) if v else (A.shape[0],10,3),40,np.uint8); im=(np.vstack if v else np.hstack)([A,g,B]); cv2.imwrite(out,im,[1,92]); print(im.shape)
