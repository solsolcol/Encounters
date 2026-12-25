# grid.py <out> <cols> <zoom> <x0,y0,x1,y1> <name[:label]> ... : the same box of several pictures of the last trial beside each other
import cv2,sys,numpy as np
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-light5/'; o,cols,z=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]); x0,y0,x1,y1=map(int,sys.argv[4].split(',')); C=[]
for n in sys.argv[5:]:
    n,_,l=n.partition(':'); a=cv2.imread(W+n+'.jpg')[y0:y1,x0:x1]; a=cv2.resize(a,None,fx=z,fy=z,interpolation=cv2.INTER_CUBIC) if z!=1 else a.copy(); cv2.putText(a,l or n.split('-')[-1],(12,36),cv2.FONT_HERSHEY_SIMPLEX,1.0,(90,220,250),2,cv2.LINE_AA); C.append(a)
while len(C)%cols: C.append(np.zeros_like(C[0]))
g=np.vstack([np.hstack(C[i:i+cols]) for i in range(0,len(C),cols)]); cv2.imwrite(W+o,g,[1,92]); print(g.shape)
