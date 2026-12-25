# beats.py <npz ...>: the widest-open syllables of each face (its own jaw peaks, the top third) as the stresses: do the head, the brows, the lids move on them? against 300 random shifts
import numpy as np, sys, warnings; warnings.filterwarnings('ignore'); import stats as Z, table as TB; from scipy.signal import find_peaks
rng=np.random.default_rng(2); LG=np.arange(-15,16); ACC={}; tot=0; secs=0
for p in sys.argv[1:]:
    q=Z.load(p); c=Z.chans(q); f=q['fps']; n=len(q['yaw']); g=Z.smooth(c['gap'],5); pk,pr=find_peaks(g,prominence=2.0,distance=5)
    if len(pk)<6: continue
    pk=pk[pr['prominences']>=np.percentile(pr['prominences'],66)]; tot+=len(pk); secs+=n/f; bl=Z.blinks(c,f); nb=np.zeros(n,bool)
    for u in bl: i=int(u[0]*f); nb[max(0,i-int(u[1]*f)-2):i+int(u[3]*f)+3]=True
    h=lambda s:np.interp(np.arange(n),np.flatnonzero(~nb),s[~nb]) if nb.any() else s
    bi=Z.smooth(h(TB.clean((c['browInR']+c['browInL'])/2,q)),5); bo=Z.smooth(h(TB.clean((c['browOutR']+c['browOutL'])/2,q)),5); y,pt,r=[Z.smooth(q[k],5) for k in ('yaw','pit','rol')]
    sig={'head speed':np.sqrt(sum((np.gradient(k)*f)**2 for k in (y,pt,r))),'nod down (tilt)':pt-Z.smooth(pt,min(n-(1-n%2),31)),'brow speed':np.abs(np.gradient(bi))+np.abs(np.gradient(bo)),'brow height':(bi+bo)/2-Z.smooth((bi+bo)/2,min(n-(1-n%2),45)),'cheek+corner speed':np.abs(np.gradient(Z.smooth(h(TB.clean((c['cheekR']+c['cheekL'])/2,q)),5))),'lids':h(Z.smooth((c['lidR']+c['lidL'])/2,5))}
    for k,s in sig.items():
        s=(s-s.mean())/(s.std()+1e-9)
        def curve(sh):
            idx=(pk+sh)%n; o=[]
            for l in LG: w=idx+l; w=w[(w>=0)&(w<n)]; o.append(s[w].mean() if len(w) else 0)
            return np.array(o)
        A=ACC.setdefault(k,[[],[]]); A[0].append((len(pk),curve(0))); A[1].append([curve(int(rng.integers(12,n-12))) for _ in range(300)])
print('strong syllables',tot,'in',round(secs,1),'s')
for k,(R,B) in ACC.items():
    w=np.array([a for a,_ in R],float); M=sum(a*c for a,c in R)/w.sum(); N=np.array([sum(w[i]*np.array(B[i][j]) for i in range(len(w)))/w.sum() for j in range(300)]); sd=N.std(0)+1e-9; z=(M-N.mean(0))/sd; hi=int(np.argmax(z)); lo=int(np.argmin(z)); top=np.percentile(np.abs((N-N.mean(0))/sd).max(1),95)
    print(k.ljust(20),'highest z %.1f at %+d ms, lowest z %.1f at %+d ms; chance reaches %.1f'%(z[hi],LG[hi]*1000/30,z[lo],LG[lo]*1000/30,top),'| size %.2f sd'%M[hi])
