# trip.py <board> <film> <desk|phone> <nn> [nn ..]: the three moments of a shot one over another (desk) or side by side (phone), full size
import sys,glob,cv2,numpy as np
S='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/'; b,film,sc=sys.argv[1:4]
for n in sys.argv[4:]:
    C=[]
    for f in sorted(glob.glob(S+'%s/%s/%s/%s-*.jpg'%(b,film,sc,n))):
        m=cv2.imread(f); m=m[78:642] if sc=='desk' else m[184:1504]; cv2.putText(m,f.split('/')[-1][:-4],(12,m.shape[0]-14),0,0.7,(0,0,0),4,cv2.LINE_AA); cv2.putText(m,f.split('/')[-1][:-4],(12,m.shape[0]-14),0,0.7,(255,255,255),1,cv2.LINE_AA); C.append(m)
    o=S+'%s/look/t-%s-%s-%s.jpg'%(b,film,sc,n); cv2.imwrite(o,np.vstack(C) if sc=='desk' else np.hstack(C),[1,92]); print(o)
