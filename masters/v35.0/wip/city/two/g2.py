import cv2,numpy as np
O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tex/'
def grid(k,v,S,x0,y1,xa,xb,ya,yb,s,gain,dx=.1,dy=.1):
    m=cv2.imread(O+f'{k}-{v}.jpg').astype(np.float32); X0=int((xa-x0)*S); X1=int((xb-x0)*S); Y0=int((y1-yb)*S); Y1=int((y1-ya)*S); q=np.clip(m[max(0,Y0):Y1,max(0,X0):X1]*gain,0,255).astype(np.uint8); q=cv2.resize(q,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
    for i in range(int(np.ceil(xa/dx)),int(xb/dx)+1):
        X_=int((i*dx-xa)*S*s); cv2.line(q,(X_,0),(X_,q.shape[0]),(0,200,255) if i%5==0 else (90,90,0),1); cv2.putText(q,'%.1f'%(i*dx),(X_+2,12),0,0.42,(0,255,255),1,cv2.LINE_AA)
    for j in range(int(np.ceil(ya/dy)),int(yb/dy)+1):
        Y_=int((yb-j*dy)*S*s); cv2.line(q,(0,Y_),(q.shape[1],Y_),(0,200,255) if j%5==0 else (90,90,0),1); cv2.putText(q,'%.1f'%(j*dy),(2,Y_-2),0,0.42,(0,255,255),1,cv2.LINE_AA)
    return q
pad=lambda z,w: np.pad(z,((0,8),(0,w-z.shape[1]),(0,0)))
import sys
if sys.argv[1]=='bus':
    a=grid('w55bus','side2',200,float(sys.argv[2]),float(sys.argv[3]),-5.6,-1.0,0.2,3.0,2.0,1.5,.2,.2); b=grid('w55bus','front',200,float(sys.argv[4]),float(sys.argv[3]),-1.3,1.3,0.2,3.0,1.6,1.5,.2,.2)
    w=max(a.shape[1],b.shape[1]); M=np.vstack([pad(a,w),pad(b,w)])
else:
    a=grid('w55tuk','side2',300,float(sys.argv[2]),float(sys.argv[3]),-1.45,0.9,0.1,1.9,1.7,1.2); b=grid('w55tuk','front',300,float(sys.argv[4]),float(sys.argv[3]),-0.7,0.7,0.1,1.9,1.7,1.2); h=max(a.shape[0],b.shape[0]); M=np.hstack([a[:h],b[:h]])
cv2.imwrite(O+sys.argv[1]+'grid.jpg',M,[1,90]); print(M.shape)
