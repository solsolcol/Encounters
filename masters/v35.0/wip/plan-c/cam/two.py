# two.py <out.jpg> <key>:<film>-<screen>:<sec> ...  today | new, side by side, each 640 px wide (a phone's page from under the upper bar to over the lower), two pairs a row
import cv2,sys,numpy as np
C='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam/st/'
P=[]
for q in sys.argv[2:]:
    k,f,t=q.split(':'); R=[]
    for w in ('old','new'):
        m=cv2.imread('%s%s/%s/page/%s-%05.1f.jpg'%(C,k,w,f,float(t)))
        if m is None: print('none',q,w); m=np.zeros((1688,780,3),np.uint8)
        h,W=m.shape[:2]; m=m[int(h*.16):int(h*.84)] if h>W else m[int(h*.1):int(h*.9),int(W*.12):int(W*.88)]
        R.append(cv2.resize(m,(640,int(640*m.shape[0]/m.shape[1])),interpolation=cv2.INTER_AREA))
    p=np.hstack(R); cv2.putText(p,q+'  today | new',(12,30),0,.8,(0,0,0),4,cv2.LINE_AA); cv2.putText(p,q+'  today | new',(12,30),0,.8,(255,255,255),2,cv2.LINE_AA); P.append(p)
h=max(p.shape[0] for p in P); P=[np.vstack([p,np.zeros((h-p.shape[0],p.shape[1],3),np.uint8)]) for p in P]
if len(P)%2: P.append(np.zeros_like(P[0]))
m=np.vstack([np.hstack(P[i:i+2]) for i in range(0,len(P),2)]); cv2.imwrite(sys.argv[1],m,[1,88]); print(m.shape)
