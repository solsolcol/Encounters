import cv2,sys,numpy as np
F,O,W,N,ST=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),float(sys.argv[5])
for g in sys.argv[6:]:
    T=[]
    for f in g.split('+'):
        c=cv2.VideoCapture(F+'/'+f+'.mp4'); fps=c.get(5); n=int(c.get(7)); want=set(); t=0.6
        while t<n/fps: want.add(int(round(t*fps))); t+=ST
        for i in range(n):
            o,x=c.read()
            if not o: break
            if i not in want: continue
            H=x.shape[0]; x=x[int(H*.10):int(H*.90)]; x=cv2.resize(x,(W,int(W*x.shape[0]/x.shape[1])),interpolation=cv2.INTER_AREA); cv2.putText(x,'%s %.1f'%(f,i/fps),(5,16),0,0.45,(255,255,255),1,cv2.LINE_AA); T.append(x)
    h=T[0].shape[0]
    while len(T)%N: T.append(np.zeros((h,W,3),np.uint8))
    im=np.vstack([np.hstack(T[i:i+N]) for i in range(0,len(T),N)]); cv2.imwrite(O+g.split('+')[0]+'.jpg',im,[1,86]); print(O+g.split('+')[0],im.shape,len(T),flush=True)
