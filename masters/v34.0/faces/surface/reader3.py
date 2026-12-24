from reader import *
V=[('shape alone',{}),('lines',dict(g=1.0,f=(0.55,0.1,0.55,0.1))),('wet half',dict(wet=0.5)),('wet full',dict(wet=1.0)),('red',dict(red=1.0)),('wet and red',dict(wet=0.8,red=1.0)),('lines, wet, red',dict(g=1.0,f=(0.55,0.1,0.55,0.1),wet=0.8,red=1.0))]
for who,li in (('her','light_her_D_himD0_5.json'),('zav','light_zav_K-f0.json')):
    F=Face(who,li); L=np.load(W+who+'_lm.npy'); o=np.array(F.M['o'])
    for nm,sh in (('at rest',{}),('worry',{'worry':1.0,'lidUp':0.3})):
        out=[]
        for lab_,wt in V:
            acc=np.zeros(8); vv=np.zeros(2)
            for yaw in (-24,0,24):
                K=2.38; A=dict(yaw=yaw,pitch=0,K=K,cy=-20,cx=yaw/3.0,wmm=190,hmm=210); a=np.radians(yaw); p=((L[:468]-np.append(o,0.06))*1000); p=p[np.isfinite(p).all(1)]; x=p[:,0]*np.cos(a)+p[:,2]*np.sin(a); y=p[:,1]; bx=(x-A['cx'])*K+A['wmm']*K/2; by=-(y-A['cy'])*K+A['hmm']*K/2; w=bx.max()-bx.min(); h=by.max()-by.min(); box=(int(bx.min()-.06*w),int(by.min()-.10*h),int(bx.max()+.06*w),int(by.max()+.04*h)); e,va=read(F.draw(sh,wt,wr=bool(wt),blood=bool(wt),**A),box); acc+=e/3; vv+=va/3
            out.append('%s: sad %.2f fear %.2f neutral %.2f happy %.2f valence %+.2f'%(lab_,acc[6],acc[3],acc[5],acc[4],vv[0]))
        print('==',who,nm,'\n   '+'\n   '.join(out))
