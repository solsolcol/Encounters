# two.py <out> <D|P> <old name> <new name> [y0 y1 x0 x1 in percent] : two pictures of pic/, one over the other (desktop) or side by side (phone), at their own pixels
import sys,cv2,numpy as np
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/pic/'
o,s,a,b=sys.argv[1:5]; q=[float(v) for v in sys.argv[5:9]] or ([10.7,89.3,0,100] if s=='D' else [11.5,88.5,0,100]); P=[]
for n in (a,b):
    m=cv2.imread(H+n+'.jpg'); h,w=m.shape[:2]; P.append(m[int(h*q[0]/100):int(h*q[1]/100),int(w*q[2]/100):int(w*q[3]/100)])
M=np.vstack([P[0],np.zeros((8,P[0].shape[1],3),np.uint8),P[1]]) if s=='D' else np.hstack([P[0],np.zeros((P[0].shape[0],8,3),np.uint8),P[1]]); cv2.imwrite(H+'../'+o,M,[1,93]); print(M.shape)
