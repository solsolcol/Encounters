# full.py <out> <cols> <y0> <y1> film:t ...   from s2/F at its full size (780 wide)
import cv2,sys,glob,numpy as np
O,N,y0,y1=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]); T=[]
for q in sys.argv[5:]:
    f,t=q.split(':'); t=float(t); g=[p for p in glob.glob('s2/F/'+f+'*.mp4')]
    if not g: print('none',q); continue
    p=g[0]; b=p.split('/')[-1][:-4].split('-'); a=float(b[1].replace('_','.')) if len(b)>1 else 0; c=cv2.VideoCapture(p); n=int(round((t-a)*c.get(5))); i=0; x=None
    while True:
        o,y=c.read()
        if not o: break
        x=y
        if i>=n: break
        i+=1
    H=x.shape[0]; x=x[int(H*y0):int(H*y1)].copy(); cv2.putText(x,q,(8,26),0,0.8,(255,255,255),2,cv2.LINE_AA); T.append(x)
while len(T)%N: T.append(np.zeros_like(T[0]))
cv2.imwrite(O,np.vstack([np.hstack(T[i:i+N]) for i in range(0,len(T),N)]),[1,85]); print(O,len(T))
