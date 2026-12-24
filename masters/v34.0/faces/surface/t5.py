import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof'); from wr import *
F=Face('her','light_her_D_himD0_5.json'); K=5.0; A=dict(yaw=26,pitch=0,K=K,cy=-22,cx=6,wmm=140,hmm=160)
a=F.draw({'worry':1.0,'lidUp':0.6},{},wr=False,blood=False,**A); b=F.draw({'worry':1.0,'lidUp':0.6},dict(g=1.0,f=(0.55,0.1,0.55,0.1),frown=1.0,n=(0.15,0.15)),**A); save(W+'t5_worry.png',(a,b))
a=F.draw({'browUp':1.0,'lidUp':1.0,'jaw':0.25},{},wr=False,blood=False,**A); b=F.draw({'browUp':1.0,'lidUp':1.0,'jaw':0.25},dict(f=(0.9,1.0,0.9,1.0),all=-0.6),**A); save(W+'t5_fear.png',(a,b))
