from reader import *
# THE STRENGTHS I RECOMMEND: forehead 0.65, between the brows 0.75, folds 0.6, eye corners 0.2, under the lip 0.6, lips drained 0.45; pallor 0.4 of the whole face, flush 0.4
RC=dict(f=0.65,g=0.75,n=0.6,e=0.2,c=0.6,press=0.45)
C=[('worry',{'worry':1.0,'lidUp':0.3},dict(g=RC['g'],f=(0.4,0.05,0.4,0.05),frown=0.7,n=(0.1,0.1))),('raise',{'browUp':1.0,'lidUp':0.6,'jaw':0.25},dict(f=(0.6,0.65,0.55,0.62))),('smile',{'smile':0.9},dict(n=(0.6,0.52),e=(0.2,0.2),flush=0.4)),('press',{'press':1.0,'worry':0.3},dict(c=0.6,press=0.45,g=0.22,n=(0.12,0.12)))]
if __name__=='__main__':
    for who,li,yaw,cx in (('zav','light_zav_K-f0.json',0,0),('her','light_her_D_himD0_5.json',20,6)):
        F=Face(who,li); K=2.38; A=dict(yaw=yaw,pitch=0,K=K,cy=-30,cx=cx,wmm=150,hmm=190)
        save(W+'t9_%s.png'%who,tuple(F.draw(sh,{},wr=False,blood=False,**A) for _,sh,_ in C),tuple(F.draw(sh,w,**A) for _,sh,w in C),gap=4)
        L=np.load(W+who+'_lm.npy'); o=np.array(F.M['o'])
        for nm,sh,wt in C[:2]:
            out=[]
            for lab_,w_ in (('alone',{}),('recommended',wt)):
                acc=np.zeros(8)
                for y_ in (-24,0,24):
                    B=dict(yaw=y_,pitch=0,K=K,cy=-20,cx=y_/3.0,wmm=190,hmm=210); a=np.radians(y_); p=((L[:468]-np.append(o,0.06))*1000); p=p[np.isfinite(p).all(1)]; x=p[:,0]*np.cos(a)+p[:,2]*np.sin(a); y=p[:,1]; bx=(x-B['cx'])*K+B['wmm']*K/2; by=-(y-B['cy'])*K+B['hmm']*K/2; w=bx.max()-bx.min(); h=by.max()-by.min(); box=(int(bx.min()-.06*w),int(by.min()-.10*h),int(bx.max()+.06*w),int(by.max()+.04*h)); e,_=read(F.draw(sh,w_,wr=bool(w_),blood=bool(w_),**B),box); acc+=e/3
                out.append('%s: sad %.2f surprise %.2f fear %.2f neutral %.2f'%(lab_,acc[6],acc[7],acc[3],acc[5]))
            print(who,nm,' | '.join(out))
