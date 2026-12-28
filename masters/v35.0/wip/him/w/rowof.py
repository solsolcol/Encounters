# rowof.py <folder of a board's pictures> <out.jpg> <height> <name> ... : pictures side by side at their own shape, bars cut off
import cv2,sys,numpy as np,os
D,o,h=sys.argv[1],sys.argv[2],int(sys.argv[3]); I=[]
for f in sys.argv[4:]:
    a=cv2.imread(os.path.join(D,f+'.jpg'))
    if a is None: print('no',f); continue
    g=a.max(axis=2).max(axis=1); r=np.where(g>14)[0]; a=a[r[0]:r[-1]+1] if len(r) else a
    a=cv2.resize(a,None,fx=h/a.shape[0],fy=h/a.shape[0],interpolation=cv2.INTER_AREA); cv2.putText(a,f,(10,34),0,0.8,(0,255,255),2); I.append(a)
m=np.hstack(I); cv2.imwrite(o,m,[1,90]); print(o,m.shape)
