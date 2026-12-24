from reader import *
P={'worry':({'worry':1.0,'lidUp':0.3},'sad','neutral'),'surprise':({'browUp':1.0,'lidUp':0.8,'jaw':0.4},'surprise','neutral'),'fear':({'browUp':0.8,'worry':0.6,'lidUp':1.0,'jaw':0.3},'fear','surprise'),'smile':({'smile':1.0},'happy','neutral')}
V={'worry':[('shape alone',{},0),('between the brows only',dict(g=1.0),1),('+ forehead middle',dict(g=1.0,f=(0.55,0.1,0.55,0.1)),1),('bent light only',dict(g=1.0,f=(0.55,0.1,0.55,0.1)),2),('painted shade only',dict(g=1.0,f=(0.55,0.1,0.55,0.1)),3),('half as deep',dict(g=0.5,f=(0.28,0.05,0.28,0.05)),1),('half again deeper',dict(g=1.5,f=(0.83,0.15,0.83,0.15)),1),('pallor only',dict(all=-0.8),1)],
   'surprise':[('shape alone',{},0),('forehead',dict(f=(0.9,1,0.9,1)),1),('half as deep',dict(f=(0.45,.5,.45,.5)),1),('half again deeper',dict(f=(1.35,1.5,1.35,1.5)),1)],
   'fear':[('shape alone',{},0),('lines',dict(f=(0.9,.8,.9,.8),g=.6),1),('pallor only',dict(all=-0.8),1),('both',dict(f=(0.9,.8,.9,.8),g=.6,all=-0.8),1)],
   'smile':[('shape alone',{},0),('folds only',dict(n=(1.0,.9)),1),('eyes only',dict(e=(.9,.9)),1),('flush only',dict(flush=0.8),1)]}
for who,li in (('her','light_her_D_himD0_5.json'),('zav','light_zav_K-f0.json')):
    F=Face(who,li); L=np.load(W+who+'_lm.npy'); o=np.array(F.M['o'])
    for nm,(sh,want,other) in P.items():
        out=[]
        for lab_,wt,md in V[nm]:
            acc=np.zeros(8); vv=np.zeros(2)
            for yaw in (-24,0,24):
                K=2.38; A=dict(yaw=yaw,pitch=0,K=K,cy=-20,cx=yaw/3.0,wmm=190,hmm=210); a=np.radians(yaw); p=((L[:468]-np.append(o,0.06))*1000); p=p[np.isfinite(p).all(1)]; x=p[:,0]*np.cos(a)+p[:,2]*np.sin(a); y=p[:,1]; bx=(x-A['cx'])*K+A['wmm']*K/2; by=-(y-A['cy'])*K+A['hmm']*K/2; w=bx.max()-bx.min(); h=by.max()-by.min(); box=(int(bx.min()-.06*w),int(by.min()-.10*h),int(bx.max()+.06*w),int(by.max()+.04*h))
                cv,bd=F.cav,F.bend; F.cav=0 if md==2 else cv; F.bend=0 if md==3 else bd; e,va=read(F.draw(sh,wt,wr=md>0,blood=md>0,**A),box); F.cav,F.bend=cv,bd; acc+=e/3; vv+=va/3
            out.append('%s: %s %.2f, %s %.2f, valence %+.2f'%(lab_,want,acc[NM.index(want)],other,acc[NM.index(other)],vv[0]))
        print('==',who,nm,'(mean of three turns)\n   '+'\n   '.join(out))
