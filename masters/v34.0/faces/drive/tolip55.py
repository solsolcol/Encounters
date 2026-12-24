# tolip55.py <opening share> <keys>: the finished faces' lips written in TODAY'S format (four letters, 25 times a second), so the three heads the game has can speak them through the reader it has: no new head, no new code
#   the curve is FITTED to the movement (its letters are the curve's own points), which today's writer does not do
import sys; sys.path.insert(0,'port'); from lib import *; from scipy.optimize import lsq_linear
K=float(sys.argv[1]); HC,HZ=OurHead('p55cherylh'),OurHead('p55zavh'); PH=json.load(open('out/align.json')); L5=lip55(); O={}; tot={}
def basis(t,n):
    f=t*25; i=np.floor(f).astype(int); k=f-i; B=np.zeros((len(t),n)); w=[(1-k)**3/6,(4-6*k**2+3*k**3)/6,(1+3*k+3*k**2-3*k**3)/6,k**3/6]
    for d,q in zip((-1,0,1,2),w): j=i+d; m=(j>=0)&(j<n); B[np.where(m)[0],j[m]]+=q[m]
    return B
def fit(y,B,lam=0.02):
    n=B.shape[1]; D=np.diff(np.eye(n),2,axis=0)*lam; x=lsq_linear(np.vstack([B/15,D/15]),np.concatenate([y,np.zeros(n-2)]),(0,15)).x; a=np.round(x)
    for _ in range(3):                                       # round, then settle each letter against its neighbours
        for j in range(n):
            s=np.where(B[:,j]>0)[0]
            if not len(s): continue
            e=[(((B[s]@np.where(np.arange(n)==j,v,a))/15-y[s])**2).sum() for v in (max(a[j]-1,0),a[j],min(a[j]+1,15))]; a[j]=np.clip(a[j]+np.argmin(e)-1,0,15)
    return a.astype(int)
for k in sys.argv[2:]:
    h=HC if k.startswith('ch') else HZ; z0=h.gap(np.zeros((1,4)))[0]; mm=h.gap(np.array([[1,0,0,0]]))[0]-z0; Z=np.load(f'out/ship/{k}.npz'); N=[str(q) for q in Z['names']]; W=Z['w']; g=(Z['lip']-Z['lip0'])*10; t=np.arange(len(g))/60; c=lambda *q: sum(W[:,N.index(x)] for x in q)
    want=np.clip(g*K,0,mm*0.74); sh=np.clip((1.0-g)/1.4,0,1); press=0.55*sh; wide=np.clip(0.55*c('mouthStretchLeft','mouthStretchRight','mouthSmileLeft','mouthSmileRight')/2*2,0,0.9)*(1-0.6*sh); rnd=np.clip(1.05*c('mouthPucker')+0.55*c('mouthFunnel'),0,0.95); jaw=np.clip(want/mm/0.80/(1-0.85*press),0,1)*(1-sh)
    n=int(np.ceil(t[-1]*25))+1; B=basis(t,n); A=[fit(y,B) for y in (jaw,wide,rnd,press)]; s=''.join(f'{A[0][i]:x}{A[1][i]:x}{A[2][i]:x}{A[3][i]:x}' for i in range(n)); O[k]=s
    for nm,S in (('today',L5.get(k)),('new',s)):
        if not S: continue
        G=h.gap(ours(S,t))-z0; r=[float(G[(t>q[1]-0.15)&(t<q[1]+0.03)].min()) for q in PH.get(k,{'p':[]})['p'] if q[0] in 'pbm']; a=tot.setdefault(nm,[0,0,[],[],[]]); a[0]+=sum(x<1 for x in r); a[1]+=len(r); a[2].append(np.percentile(G,95)); a[3].append(np.percentile(np.abs(np.diff(G))*60,95)); a[4].append(np.corrcoef(G,g)[0,1]); print(f'{k} {nm:5s} shut {sum(x<1 for x in r)}/{len(r)} opens {np.percentile(G,95):.1f} mm, most {G.max():.1f}; follows the actor {np.corrcoef(G,g)[0,1]:.2f}; {len(S)} letters')
for nm,a in tot.items(): print(f'{nm}: shut {a[0]}/{a[1]}, opens {np.mean(a[2]):.1f} mm, speed {np.mean(a[3]):.0f} mm a second, follows the actor {np.mean(a[4]):.2f}')
json.dump(O,open('out/lip55-new.json','w'))
