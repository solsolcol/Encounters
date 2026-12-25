# cells.py <out> <sheet> <cell w> <cells a,b,c> <x0 y0 x1 y1 in the cell> [scale] : those moments of a sheet, old over new, cut to a part of each picture
import sys,cv2,numpy as np
out,f,w,c,x0,y0,x1,y1,*k=sys.argv[1:]; w,x0,y0,x1,y1=[int(v) for v in (w,x0,y0,x1,y1)]; k=float(k[0]) if k else 1; i=cv2.imread(f); h=i.shape[0]//2; R=[]
for r in (0,1):
    L=[]
    for q in c.split(','):
        q=int(q); p=i[r*h+y0:r*h+y1,q*w+x0:q*w+x1]; L+= [p if k==1 else cv2.resize(p,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC),np.full((int((y1-y0)*k),6,3),40,np.uint8)]
    m=min(p.shape[0] for p in L); R+=[np.hstack([p[:m] for p in L[:-1]]),np.full((10,1,3),40,np.uint8)]
R[1]=np.full((10,R[0].shape[1],3),40,np.uint8); im=np.vstack([R[0],R[1],R[2]]); cv2.imwrite(out,im,[1,92]); print(im.shape)
