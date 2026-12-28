# never.py group=npz,.. : what never stands still: the share of the time each part moves (over 1 mm a second; the head over 2 degrees a second), speaking and not, and its longest rest
import numpy as np, sys, warnings; warnings.filterwarnings('ignore'); import stats as Z, table as TB; from scipy.signal import medfilt
for a in sys.argv[1:]:
    g,fs=a.split('='); A={}
    for x in fs.split(','):
        q=Z.load('npz/'+x+'.npz'); c=Z.chans(q); f=q['fps']; n=len(q['yaw']); nb=np.zeros(n,bool)
        for u in Z.blinks(c,f): i=int(u[0]*f); nb[max(0,i-int(u[1]*f)-2):i+int(u[3]*f)+3]=True
        h=lambda s:np.interp(np.arange(n),np.flatnonzero(~nb),s[~nb]) if nb.any() and (~nb).sum()>3 else s
        gp=Z.smooth(c['gap'],5); w=int(.5*f); act=np.array([gp[max(0,i-w):i+w+1].std() for i in range(n)]); talk=medfilt((act>0.9).astype(float),2*int(.35*f)+1)>.5
        S={'inner brows':(c['browInR']+c['browInL'])/2,'outer brows':(c['browOutR']+c['browOutL'])/2,'between brows':c['knit'],'lids':(c['lidR']+c['lidL'])/2,'cheeks':(c['cheekR']+c['cheekL'])/2,'nostrils':c['ala'],'lip corners':(c['cornR']+c['cornL'])/2,'lips width':c['width'],'jaw':c['chin']}
        S={k:np.abs(np.gradient(Z.smooth(h(TB.clean(v,q) if k not in ('jaw','lips width') else v),9))*f)>1.0 for k,v in S.items()}; y=[np.gradient(Z.smooth(q[k],9))*f for k in ('yaw','pit','rol')]; S['head']=np.sqrt(sum(v*v for v in y))>2.0
        S['ANY of them']=np.any(list(S.values()),0)
        for m,nm in ((talk,'speaking'),(~talk,'not speaking')):
            if m.sum()<30: continue
            for k,v in S.items():
                run=best=0
                for i in range(n): run=run+1 if (m[i] and not v[i]) else 0; best=max(best,run)
                A.setdefault((nm,k),[]).append((m.sum(),v[m].mean(),best/f))
    for nm in ('speaking','not speaking'):
        R={k:v for (z,k),v in A.items() if z==nm}
        if R: T=sum(a for a,_,_ in next(iter(R.values()))); print(g.ljust(7),nm.ljust(13),'%5.1f s'%(T/30),' | '.join('%s %d%% (%.1f)'%(k,round(100*sum(a*b for a,b,_ in v)/sum(a for a,_,_ in v)),max(z for *_,z in v)) for k,v in R.items()))
