import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/w'); import numpy as np, cv2; from texels import view
who,sheet,out=sys.argv[1:4]; SC={'desmond':0.85,'lily':0.765}[who]; D=np.load('/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/w/dd/%s.npz'%who,allow_pickle=True); D={k:D[k] for k in ('pos','nor','uv','ix')}; T=cv2.imread(sheet); y=D['pos'][:,1]*SC*1000; cy={'desmond':500,'lily':490}[who]; sel=np.flatnonzero((np.abs(y[D['ix']]-cy).max(1)<130)); print(len(sel))
C=np.array([0,cy,0.]); 
for n,yaw,p in (('front',0,18),('left',50,18),('right',-50,18)): view(D,T,SC,sel,C,yaw,p,230,150,6,out+'-'+n+'.jpg')
