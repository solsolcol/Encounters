# cz.py <out> <k> <moment:shell:x:y:w:h> ... : today's | mine enlarged, one row each
import sys,cv2,numpy as np
D='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/in3/f1/'; o,k=sys.argv[1],float(sys.argv[2]); R=[]
for a in sys.argv[3:]:
    n,s,x,y,w,h=a.split(':'); x,y,w,h=map(int,(x,y,w,h)); r=[]
    for b in 'pq':
        I=cv2.imread(D+'%s-%s/%s.jpg'%(b,s,n)); 
        if I is None: I=np.zeros((h,w,3),np.uint8); c=I
        else: c=I[y:y+h,x:x+w]
        r.append(cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC))
    R.append(np.hstack([r[0],np.full((r[0].shape[0],8,3),255,np.uint8),r[1]]))
W=max(r.shape[1] for r in R); R=[np.hstack([r,np.zeros((r.shape[0],W-r.shape[1],3),np.uint8)]) for r in R]; I=np.vstack(R); cv2.imwrite(o,I); print(o,I.shape)
