# mgrid2.py <folder> <out> <who,..> <state,..> [cell height] : whole pictures of tools/gpu/mouths.mjs, the middle of each
import sys,cv2,numpy as np
D,O,W,S=sys.argv[1:5]; H=int(sys.argv[5]) if len(sys.argv)>5 else 330; R=[]
for w in W.split(','):
    L=[]
    for s in S.split(','):
        a=cv2.imread('%s/%s-new-%s.jpg'%(D,w,s)); a=np.zeros((1688,780,3),np.uint8) if a is None else a
        h,q=a.shape[:2]; c=a[int(h/2-q*0.40):int(h/2+q*0.40),:]; k=H/c.shape[0]; c=cv2.resize(c,(int(c.shape[1]*k),H),interpolation=cv2.INTER_AREA); cv2.putText(c,'%s %s'%(w,s),(6,18),cv2.FONT_HERSHEY_SIMPLEX,0.55,(0,255,255),1,cv2.LINE_AA); L.append(c)
    R.append(np.hstack(L))
cv2.imwrite(O,np.vstack(R)); print(O,np.vstack(R).shape)
