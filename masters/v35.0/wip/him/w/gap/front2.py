import sys, os, numpy as np; T_='/tmp/claude-0/s/917798009212/scratchpad/ag/him/t6/tools/face'; sys.path.insert(0,T_); import cv2
D='/tmp/claude-0/s/917798009212/scratchpad/ag/him/w/gap/dump2'; sys.argv=['x',D,os.path.join(T_,'standard.json')]; import facecheck as K, facedraw as F
h=F.Head(D); E=K.eyes(h); mx,ey,ez=(E[0]['C'][0]+E[1]['C'][0])/2,(E[0]['C'][1]+E[1]['C'][1])/2,E[0]['C'][2]; PX=10; C=np.array([mx,ey-0.030,ez]); im,info=h.draw({},0,C,66,PX,asp=1.0,mode='paint',ss=1,lash=False); a=np.asarray(im)[...,:3]; print(a.shape,a.dtype)
b=np.clip(a if a.max()>2 else a*255,0,255).astype(np.uint8)[...,::-1].copy(); H,W=b.shape[:2]
for x in range(-60,61,10):
    u=int(W/2+x*PX); cv2.line(b,(u,0),(u,14 if x%20 else 26),(0,255,255),2); cv2.putText(b,str(x),(u-14,46),0,0.7,(0,255,255),2)
for y in range(-90,31,10):
    v=int(H/2-(y+30)*PX); cv2.line(b,(0,v),(14 if y%20 else 26,v),(0,255,255),2); cv2.putText(b,str(y),(30,v+8),0,0.7,(0,255,255),2)
cv2.imwrite('front2.jpg',b,[1,93])
