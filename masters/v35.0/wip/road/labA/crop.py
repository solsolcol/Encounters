# crop.py <out> x,y,w,h zoom gain a.png b.png : the same spot of pictures side by side, enlarged by whole points, brighter by gain
import sys,cv2,numpy as np
o,c,z,g=sys.argv[1],[int(v) for v in sys.argv[2].split(',')],int(sys.argv[3]),float(sys.argv[4]); I=[]
for f in sys.argv[5:]:
    m=cv2.imread(f)[c[1]:c[1]+c[3],c[0]:c[0]+c[2]]; m=np.clip(m.astype(np.float32)*g,0,255).astype(np.uint8); I+= [cv2.resize(m,None,fx=z,fy=z,interpolation=cv2.INTER_NEAREST),np.full((c[3]*z,8,3),255,np.uint8)]
m=np.hstack(I[:-1]); cv2.imwrite(o,m); print(o,m.shape)
