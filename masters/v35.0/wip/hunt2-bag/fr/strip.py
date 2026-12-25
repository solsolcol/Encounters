# strip.py <out.jpg> <film.mp4> <from s> <pictures> <every> [x0 y0 x1 y1 of the picture, shares] : pictures one beside the other, full size of the part
import cv2,sys,numpy as np
out,f,t0,n,ev=sys.argv[1],sys.argv[2],float(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]); b=[float(x) for x in sys.argv[6:10]] or [0,0,1,1]
c=cv2.VideoCapture(f); fps=c.get(5); i0=int(round(t0*fps)); c.set(1,i0); L=[]
for i in range(n*ev):
    ok,m=c.read()
    if not ok: break
    if i%ev==0:
        h,w=m.shape[:2]; m=m[int(b[1]*h):int(b[3]*h),int(b[0]*w):int(b[2]*w)].copy(); cv2.putText(m,'%.2f'%((i0+i)/fps),(8,30),0,0.9,(255,255,255),2); L.append(m)
cv2.imwrite(out,np.hstack(L),[1,92]); print(out,np.hstack(L).shape)
