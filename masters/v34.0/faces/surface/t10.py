from see import *
F=Face('her','light_her_D_himD0_5.json'); 
for K,nm in ((4.3,'t10_wrap'),):
    A=dict(yaw=26,pitch=0,K=K,cy=-25,cx=8,wmm=160,hmm=190); a=F.draw({},{},wr=False,blood=False,**A); F.soft=(0.34,0.20,0.14); b=F.draw({},{},wr=False,blood=False,**A); F.soft=None; save(W+nm+'.png',(a,b)); print('peak steps',jnd(a,b))
