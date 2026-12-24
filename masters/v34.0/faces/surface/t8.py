from wr import *
F=Face('zav','light_zav_K-f0.json')
C=[('frown',{'worry':1.0},dict(g=1.0,f=(0.35,0.05,0.35,0.05),frown=1.0)),('raise',{'browUp':1.0,'lidUp':0.5},dict(f=(0.9,1.0,0.85,0.95))),('smile',{'smile':0.8},dict(n=(0.9,0.8),e=(0.8,0.8),flush=0.4)),('press',{'press':1.0,'worry':0.3},dict(c=0.9,press=1.0,g=0.3,n=(0.2,0.2)))]
def sc(w,k): return {a:(tuple(v*k for v in b) if isinstance(b,tuple) else b*k) for a,b in w.items()}
for K,nm in ((1.62,'median'),(2.38,'close')):
    A=dict(yaw=0,pitch=0,K=K,cy=-30,wmm=150,hmm=190); r1=[];r2=[]
    for n_,sh,w in C: r1.append(F.draw(sh,{},wr=False,blood=False,**A)); r2.append(F.draw(sh,w,**A))
    save(W+'t8_%s.png'%nm,tuple(r1),tuple(r2),gap=4)
K=2.38; A=dict(yaw=0,pitch=0,K=K,cy=0,wmm=130,hmm=84); rows=[]
for n_,sh,w in C[:2]: rows.append(tuple(F.draw({a:b*k for a,b in sh.items()},sc(w,k),**A) for k in (0,0.25,0.5,0.75,1.0)))
save(W+'t8_strip.png',*rows,gap=4)
K=4.3; A=dict(yaw=35,pitch=0,K=K,cy=-20,cx=12,wmm=150,hmm=170); n_,sh,w=C[0]; n2,sh2,w2=C[2]
save(W+'t8_turned.png',(F.draw(sh,{},wr=False,blood=False,**A),F.draw(sh,w,**A)),(F.draw(sh2,{},wr=False,blood=False,**A),F.draw(sh2,w2,**A)),gap=4)
