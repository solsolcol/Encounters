# cmp2.py <folder A> <folder B> <out.jpg> : each pair of pictures held against each other: how many points differ by more than 24 of 255, the worst place cut out of both
import cv2,numpy as np,glob,os,sys
A,B,O=sys.argv[1:4]; R=[]
for f in sorted(glob.glob(A+'/*.png')):
    g=B+'/'+os.path.basename(f)
    if not os.path.exists(g): continue
    a,b=cv2.imread(f),cv2.imread(g); d=np.abs(a.astype(int)-b).max(2); k=cv2.boxFilter((d>24).astype(np.float32),-1,(41,41),normalize=False); y,x=np.unravel_index(k.argmax(),k.shape); y0,x0=max(0,min(a.shape[0]-160,y-80)),max(0,min(a.shape[1]-160,x-80)); n=(d>24).sum(); print('%-28s over 24: %6d (%.3f %%), over 60: %5d, most in one place %4d of 1681 at %d,%d, mean %.3f'%(os.path.basename(f),n,100*n/d.size,(d>60).sum(),k.max(),x,y,d.mean()))
    c=[cv2.resize(q[y0:y0+160,x0:x0+160],None,fx=2.5,fy=2.5,interpolation=cv2.INTER_NEAREST) for q in (a,b)]; r=np.hstack(c); cv2.putText(r,os.path.basename(f)[:-4]+' %d'%k.max(),(6,18),0,.55,(0,255,255),1); R.append(r)
W=3; H=[np.hstack(R[i:i+W]+[np.zeros_like(R[0])]*(W-len(R[i:i+W]))) for i in range(0,len(R),W)]; cv2.imwrite(O,np.vstack(H),[1,90])
