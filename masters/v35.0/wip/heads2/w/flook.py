import sys; W='/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/w/'; T_='/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/t270/tools/face'; sys.path[:0]=[W,T_]; import numpy as np, cv2; from texels import view
d,sheet,out,pieces=sys.argv[1:5]; sys.argv=['x',d,T_+'/standard.json']; import facedraw as F, facecheck as K
h=F.Head(d); E=K.eyes(h); C=np.array([(E[0]['C'][0]+E[1]['C'][0])/2,(E[0]['C'][1]+E[1]['C'][1])/2,E[0]['C'][2]])*1000; T=h.T[...,::-1].astype(np.uint8) if sheet=='-' else cv2.imread(sheet); print(C)
P,N,U,I=[],[],[],[]; b=0
for p in pieces.split(','): o=h.P[p]; P.append(o['pos']*h.SC*1000); N.append(o['nor']); U.append(o['uv']%1); I.append(o['ix']+b); b+=len(o['pos'])
D=dict(pos=np.concatenate(P)/1000,nor=np.concatenate(N),uv=np.concatenate(U),ix=np.concatenate(I)); sel=np.flatnonzero(np.abs(D['pos'][D['ix']][:,:,1]*1000-C[1]).max(1)<80); print(len(sel))
for n,yaw,p in (('front',0,6),('left',48,6),('right',-48,6)): view(D,T,1.0,sel,C+[0,8,0],yaw,p,150,95,10,out+'-'+n+'.jpg',shade=False)
