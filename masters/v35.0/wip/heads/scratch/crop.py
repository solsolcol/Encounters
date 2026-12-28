# crop.py out.png scale x0 y0 w h img [img ...] : the same piece of several pictures, one under another, enlarged by whole points
import cv2,sys,numpy as np
o,s,x,y,w,h=sys.argv[1],int(sys.argv[2]),*map(int,sys.argv[3:7]); R=[]
for f in sys.argv[7:]:
    im=cv2.imread(f); c=im[max(0,y):y+h,max(0,x):x+w]; R.append(cv2.resize(c,None,fx=s,fy=s,interpolation=cv2.INTER_NEAREST if s<3 else cv2.INTER_CUBIC)); R.append(np.full((8,R[-1].shape[1],3),255,np.uint8))
cv2.imwrite(o,np.vstack(R[:-1])); print(R[0].shape)
