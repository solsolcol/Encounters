import sys, os, numpy as np; T_='/tmp/claude-0/s/917798009212/scratchpad/ag/him/t6/tools/face'; sys.path.insert(0,T_); import cv2
D=sys.argv[1]; O=sys.argv[2]; sheet=sys.argv[3] if len(sys.argv)>3 else None; sys.argv=['x',D,os.path.join(T_,'standard.json')]; import facecheck as K, facedraw as F
h=F.Head(D)
if sheet: h.T=np.ascontiguousarray(cv2.imread(sheet)[...,::-1]).astype(h.T.dtype)
E=K.eyes(h); mx,ey,ez=(E[0]['C'][0]+E[1]['C'][0])/2,(E[0]['C'][1]+E[1]['C'][1])/2,E[0]['C'][2]; A=[]
for mode in ('paint','light'):
    R=[]
    for p in (0,-20,-35):
        im,info=h.draw({},0,np.array([mx,ey-0.040,ez+0.012]),24,14,pitch=p,asp=0.9,mode=mode,ss=1); a=np.asarray(im)[...,:3]; b=np.clip(a if a.max()>2 else a*255,0,255).astype(np.uint8)[...,::-1].copy(); cv2.putText(b,'%s %d'%(mode,p),(8,24),0,0.7,(0,255,255),1); R.append(b)
    A.append(np.hstack(R))
cv2.imwrite(O,np.vstack(A),[1,92]); print(np.vstack(A).shape)
