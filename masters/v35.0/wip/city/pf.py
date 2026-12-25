# pf.py <out> <screen> <name> : the final run's old and new of one moment, at their own pixels
import sys,cv2,numpy as np
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/fin/'
o,s,n=sys.argv[1:4]; P=[]
for t in ('old','new'):
    m=cv2.imread(H+f'{s}-{t}-{n}.jpg'); h,w=m.shape[:2]; m=m[int(h*.107):int(h*.893)] if s=='D' else m[int(h*.115):int(h*.885)]; m=m.copy(); cv2.putText(m,t,(8,26),0,.8,(255,255,255),2,cv2.LINE_AA); P.append(m)
M=np.vstack([P[0],np.zeros((8,P[0].shape[1],3),np.uint8),P[1]]) if s=='D' else np.hstack([P[0],np.zeros((P[0].shape[0],8,3),np.uint8),P[1]])
cv2.imwrite(o,M,[1,93])
