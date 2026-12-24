import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof'); from wr import *
F=Face('zav','light_zav_K-f0.json'); K=6.0; A=dict(yaw=0,pitch=0,K=K,cy=2,wmm=128,hmm=84); B=dict(yaw=0,pitch=0,K=K,cy=-62,wmm=128,hmm=96)
a=F.draw({'worry':1.0},{},wr=False,blood=False,**A); b=F.draw({'worry':1.0},dict(g=1.0,f=(0.35,0.05,0.35,0.05),frown=1.0),**A)
c=F.draw({'smile':0.8},{},wr=False,blood=False,**B); d=F.draw({'smile':0.8},dict(n=(0.9,0.8),e=(0.8,0.8),flush=0.25),**B); e=F.draw({'press':1.0},{},wr=False,blood=False,**B); f=F.draw({'press':1.0},dict(c=0.9,press=0.8,n=(0.15,0.15)),**B)
save(W+'t3a.png',(a,b)); save(W+'t3b.png',(c,d),(e,f))
