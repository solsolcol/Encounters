import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-surface/proof'); from wr import *
F=Face('her','light_her_D_himD0_5.json'); K=5.0; A=dict(yaw=26,pitch=0,K=K,cy=-22,cx=6,wmm=140,hmm=160); fear={'browUp':1.0,'lidUp':1.0,'jaw':0.25}; wo={'worry':1.0,'lidUp':0.6}
W1=dict(g=1.0,f=(0.55,0.1,0.55,0.1),frown=1.0,n=(0.15,0.15)); W2=dict(f=(0.9,1.0,0.9,1.0),all=-0.6)
b=F.draw(fear,W2,**A); save(W+'t6_fear.png',(b,))
for K,nm in ((1.62,'median'),(2.38,'close'),(4.3,'closest')):
    A=dict(yaw=26,pitch=0,K=K,cy=-18,cx=10,wmm=176,hmm=200); save(W+'t6_phone_%s.png'%nm,(F.draw(wo,{},wr=False,blood=False,**A),F.draw(wo,W1,**A),F.draw(fear,{},wr=False,blood=False,**A),F.draw(fear,W2,**A)),gap=4)
