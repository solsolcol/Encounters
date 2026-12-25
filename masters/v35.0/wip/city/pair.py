# pair.py <out> <tag a> <tag b> <screen P|D> <name> [x0 y0 x1 y1 as shares] [scale] : the same picture in two cuts, one over the other (desktop) or side by side (phone), cut out at its own pixels
import sys,cv2,numpy as np
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/pic/'
o,a,b,s,n=sys.argv[1:6]; r=[float(v) for v in sys.argv[6:10]] if len(sys.argv)>9 else ([0,.107,1,.893] if s=='D' else [0,.115,1,.885]); k=float(sys.argv[10]) if len(sys.argv)>10 else 1
P=[]
for t in (a,b):
    m=cv2.imread(H+f'{s}-{t}-{n}.jpg'); h,w=m.shape[:2]; m=m[int(h*r[1]):int(h*r[3]),int(w*r[0]):int(w*r[2])]
    if k!=1: m=cv2.resize(m,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC if k>1 else cv2.INTER_AREA)
    m=m.copy(); cv2.putText(m,t,(8,26),0,.8,(255,255,255),2,cv2.LINE_AA); P.append(m)
M=np.vstack([P[0],np.zeros((8,P[0].shape[1],3),np.uint8),P[1]]) if s=='D' else np.hstack([P[0],np.zeros((P[0].shape[0],8,3),np.uint8),P[1]])
cv2.imwrite(o,M,[1,93]); print(M.shape)
