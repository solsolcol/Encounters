import sys, os, numpy as np; T_='/tmp/claude-0/s/917798009212/scratchpad/ag/him/t6/tools/face'; sys.path.insert(0,T_); import cv2
D='/tmp/claude-0/s/917798009212/scratchpad/ag/him/w/gap/dump'; sys.argv=['x',D,os.path.join(T_,'standard.json')]; import facecheck as K, facedraw as F
h=F.Head(D); E=K.eyes(h); mx,ey,ez=(E[0]['C'][0]+E[1]['C'][0])/2,(E[0]['C'][1]+E[1]['C'][1])/2,E[0]['C'][2]; PX=10; C=np.array([mx,ey-0.030,ez]); im,info=h.draw({},0,C,66,PX,asp=1.0,mode='paint',ss=1,lash=False); I=info['ident']; print(list(info.keys()), np.unique(I)); a=np.asarray(im)[...,:3]
at=lambda x,y:(int(660-(y+30)*10),int(660+x*10))
for y in (28,25,22,18,14,10):
    print('y',y,' '.join('%d:%d(%d,%d,%d)'%(x,I[at(x,y)],*a[at(x,y)].astype(int)) for x in (44,47,49,50,51,52,53,55)))
print('left'); 
for y in (28,25,22,18,14,10):
    print('y',y,' '.join('%d:%d(%d,%d,%d)'%(x,I[at(x,y)],*a[at(x,y)].astype(int)) for x in (-42,-44,-45,-46,-47,-49,-52,-55)))
sed=open(T_+'/spots.py').read(); i=sed.index('G = np.zeros'); print(sed[i:i+2600])
