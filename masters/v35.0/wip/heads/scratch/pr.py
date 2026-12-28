# pr.py <film-time> <phone|desk> <out> : today's beside mine, whole, for looking
import sys,cv2,numpy as np
D='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/in3/f1/'; n,s,o=sys.argv[1:4]; a=cv2.imread(D+'p-%s/%s.jpg'%(s,n)); b=cv2.imread(D+'q-%s/%s.jpg'%(s,n)); 
if s=='phone':
    t=np.where((b.max(2)>12).any(1))[0]; a,b=a[t[0]:t[-1]+1],b[t[0]:t[-1]+1]; I=np.hstack([a,np.full((a.shape[0],8,3),255,np.uint8),b])
else:
    t=np.where((b.max(2)>12).any(1))[0]; a,b=a[t[0]:t[-1]+1],b[t[0]:t[-1]+1]; I=np.vstack([a,np.full((8,a.shape[1],3),255,np.uint8),b])
cv2.imwrite(o,I); print(o,I.shape)
