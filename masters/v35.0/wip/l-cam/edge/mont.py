# mont.py <out> <cols> <width> <file> ... : pictures side by side, each this wide, its name on it
import sys,cv2,numpy as np,os
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); R=[]
for f in sys.argv[4:]:
    im=cv2.imread(f); im=cv2.resize(im,(w,round(im.shape[0]*w/im.shape[1])),interpolation=cv2.INTER_AREA); cv2.putText(im,os.path.basename(f)[:-4],(6,18),0,0.5,(0,255,255),1); R.append(im)
while len(R)%c: R.append(np.zeros_like(R[0]))
cv2.imwrite(o,np.vstack([np.hstack(R[i:i+c]) for i in range(0,len(R),c)]),[1,90])
