# stack.py <out.jpg> <a.jpg> [b.jpg] ...: pictures one under another at their own pixels
import sys,cv2,numpy as np
o,*L=sys.argv[1:]; I=[cv2.imread(p) for p in L]; assert all(i is not None for i in I),[p for p,i in zip(L,I) if i is None]; w=max(i.shape[1] for i in I); I=[cv2.copyMakeBorder(i,0,8,0,w-i.shape[1],cv2.BORDER_CONSTANT,value=(40,40,40)) for i in I]; m=np.vstack(I); cv2.imwrite(o,m,[1,92]); print(o,m.shape)
