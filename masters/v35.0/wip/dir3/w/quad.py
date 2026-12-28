import cv2,sys,numpy as np
# quad.py <out> <pic>...: four pairs in one picture, two by two, each at 0.62 of its size (an index, not a judgement)
P=[cv2.imread(p) for p in sys.argv[2:]]; k=0.62; P=[cv2.resize(p,None,fx=k,fy=k,interpolation=cv2.INTER_AREA) for p in P]
H=max(p.shape[0] for p in P); W=max(p.shape[1] for p in P); P=[cv2.copyMakeBorder(p,0,H-p.shape[0]+6,0,W-p.shape[1]+6,cv2.BORDER_CONSTANT,value=(90,90,90)) for p in P]
while len(P)%2: P.append(np.zeros_like(P[0]))
m=np.concatenate([np.concatenate(P[i:i+2],1) for i in range(0,len(P),2)],0); cv2.imwrite(sys.argv[1],m,[1,88]); print(m.shape)
