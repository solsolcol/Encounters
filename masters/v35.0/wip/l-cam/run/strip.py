# strip.py <out.jpg> <height or 0> <picture> ...: pictures side by side, each at its own full pixels (or brought to one height), a grey line between
import cv2,sys,numpy as np
o,h=sys.argv[1],int(sys.argv[2]); I=[cv2.imread(p) for p in sys.argv[3:]]; I=[i for i in I if i is not None]
if h: I=[cv2.resize(i,(round(i.shape[1]*h/i.shape[0]),h),interpolation=cv2.INTER_AREA) for i in I]
g=np.full((I[0].shape[0],10,3),128,np.uint8); r=[]
for i in I: r+=[i,g]
m=np.hstack(r[:-1]); cv2.imwrite(o,m,[1,92]); print(o,m.shape,len(I))
