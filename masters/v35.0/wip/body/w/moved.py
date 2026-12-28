"""moved.py [near key ...]: what the new ties change of the posed skin: for every body, every take in use: how far a point stands from where today's ties have it (mm), by region; and the skin turned inside out, before and after"""
import sys; sys.path.insert(0,'.'); import glb,inv,numpy as np
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; NEW='cloth2/'
FULL={'p54ryan':'p54ryanh','p54jason':'p54jasonh','p54lily':'p53lilyh','p54desmond':'p53desmondh','p54benny':'p54bennyh','p54rose':'p54roseh','p54meiling':'p54meilingh','p53desmond':'p53desmondh','p53lily':'p53lilyh','p53pim':'p53pimh'}
USE={'p54ryan':['Idle_4','Listening_Gesture','Stand_and_Chat','Walking','Running','Sit_and_Doze_Off'],'p54jason':['Long_Breathe_and_Look_Around','Talk_with_Hands_Open','Walking','Running','Kneel_Stand'],'p54lily':['Idle_3','Talk_with_Right_Hand_Open','Walking','Running'],'p54desmond':['Hands_Pockets','Talk_with_Hands_Open','Walking','Running'],'p54benny':['Hands_Pockets','Talk_with_Hands_Open','Walking','Running','Fall_Down'],'p54rose':['Idle_3','Talk_with_Right_Hand_Open','Walking','Running'],'p54meiling':['Hands_Pockets','Talk_with_Right_Hand_Open','Walking','Running'],'p53desmond':['Idle_3','Listening_Gesture','Stand_and_Chat','Talk_with_Hands_Open','Walking','Run_02','Run_03','Chair_Sit_Idle_M'],'p53lily':['Idle_3','Stand_and_Chat','Talk_with_Right_Hand_Open','Walking','Sitting_Answering_Questions','Chair_Sit_Idle_M'],'p53pim':['Idle_3','Stand_and_Chat','Talk_with_Right_Hand_Open','Walking']}
for k in (sys.argv[1:] or USE):
    N=glb.load(S+'arms2/'+k+'.glb')
    for f in (FULL[k],k):
        A=glb.load(S+'tree/assets/'+f+'.glb'); B=glb.load(S+NEW+f+'.glb'); inv.prep(A); J=A['joints']; X=A['X0']; ny=A['G0'][J.index('neck')][:3,3]; n=len(X)
        dm=lambda M,nm:sum(np.where(M['j'][:,c]==J.index(nm),M['w'][:,c],0) for c in range(4)); far=sum(dm(A,q) for q in ('LeftHand','RightHand')); head=sum(dm(A,q) for q in ('Head','headfront','head_end') if q in J)
        edge=(X[:,1]>ny[1]+.006)&(X[:,1]<ny[1]+.05)&(np.hypot(X[:,0]-ny[0],X[:,2]-ny[2])<.075)
        for t in USE[k]:
            d=glb.dur(N,t); R=[]; i0=i1=0
            for i in range(6):
                M4,_=glb.pose(N,t,d*(i+.5)/6); a=glb.skin(A,M4); b=glb.skin(B,M4); R.append(np.linalg.norm(a-b,axis=1)*1000)
                _,s,_2=inv.turned(A,M4); i0+=((s<-.05)*A['a0']).sum()*1e4/6; _,s,_2=inv.turned(A,M4,B['w'],B['j']); i1+=((s<-.05)*A['a0']).sum()*1e4/6
            r=np.max(R,0); q=lambda m:f'{np.quantile(r[m],.95):.1f}/{r[m].max():.1f}' if m.any() else '-'
            print(f'{f:12s} {t:28s} moved mm (95 of 100 / most): all {q(np.ones(n,bool)):9s} hands {q(far>.5):8s} head {q(head>.5):8s} neck over the collar {q(edge):9s} | inside out cm2 {i0:6.1f} > {i1:5.1f}',flush=True)
