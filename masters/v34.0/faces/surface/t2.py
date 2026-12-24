import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof'); from wr import *
F=Face('zav','light_zav_K-f0.json'); K=6.0; A=dict(yaw=0,pitch=0,K=K,cy=2,wmm=128,hmm=84)
n=F.draw({},{},wr=False,blood=False,**A); a=F.draw({'worry':1.0},{},wr=False,blood=False,**A); b=F.draw({'worry':1.0},dict(g=1.0,f=(0.35,0.05,0.35,0.05),frown=1.0),**A); c=F.draw({'browUp':1.0},{},wr=False,blood=False,**A); d=F.draw({'browUp':1.0},dict(f=(0.9,1.0,0.9,1.0)),**A)
save(W+'t2_brows.png',(a,b),(c,d))
