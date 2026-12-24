from see import *
for who,li,yaw in (('her','light_her_D_himD0_5.json',12),('zav','light_zav_K-f0.json',0)):
    F=Face(who,li)
    for K in (1.62,2.38,4.3):
        A=dict(yaw=yaw,pitch=0,K=K,cy=-2,wmm=140,hmm=60); r=F.draw({},{},wr=False,blood=False,**A)
        def j(w): return jnd(r,F.draw({},w,wr=False,blood=False,**A))[0]
        print(who,K,'px a mm: pupil 3.5 to 5 mm wide %.1f, to 7 mm %.1f | wet line half %.0f, full %.0f | red rims and whites %.0f'%(jnd(F.draw({},dict(pupil=1.75),wr=False,blood=False,**A),F.draw({},dict(pupil=2.5),wr=False,blood=False,**A))[0],jnd(F.draw({},dict(pupil=1.75),wr=False,blood=False,**A),F.draw({},dict(pupil=3.5),wr=False,blood=False,**A))[0],j(dict(wet=0.5)),j(dict(wet=1.0)),j(dict(red=1.0))))
    K=9.0; A=dict(yaw=yaw,pitch=0,K=K,cy=-1,cx=-28 if who=='zav' else 27,wmm=64,hmm=44); B=dict(A,K=2.38*3)
    save(W+'t7_%s.png'%who,(F.draw({'worry':0.8},{},wr=False,blood=False,**A),F.draw({'worry':0.8},dict(wet=0.6),wr=False,blood=False,**A),F.draw({'worry':0.8},dict(wet=1.0,red=1.0),wr=False,blood=False,**A)))
