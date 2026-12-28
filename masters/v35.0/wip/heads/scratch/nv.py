# nv.py <run> <out> <moment> <moment> [...]: today's | mine, the middle of the near picture at its full pixels (780 x 760), two moments a sheet
import sys,cv2,numpy as np
D='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/nn/'+sys.argv[1]+'/'; R=[]
for n in sys.argv[3:]:
    r=[]
    for b in 'pq':
        I=cv2.imread(D+'%s-phone/%s.jpg'%(b,n)); I=np.zeros((1688,780,3),np.uint8) if I is None else I; I=I[420:1220]; I=I.copy(); cv2.putText(I,b+' '+n,(8,28),0,0.8,(0,255,255),2); r.append(I)
    R.append(np.hstack([r[0],np.full((r[0].shape[0],6,3),255,np.uint8),r[1]]))
cv2.imwrite(sys.argv[2],np.vstack(R)); print(sys.argv[2],np.vstack(R).shape)
