import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof'); from wr import *
F=Face('zav','light_zav_K-f0.json'); K=6.0; A=dict(yaw=0,pitch=0,K=K,cy=-28,wmm=128,hmm=150)
sh={'worry':1.0}; w=dict(g=1.0,f=(0.35,0,0.35,0),frown=1.0)
a=F.draw(sh,{},wr=False,blood=False,**A); b=F.draw(sh,w,**A); save(W+'t1_frown.png',(a,b)); print('pixels of face',F.npx)
