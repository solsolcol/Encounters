# lag.py: when the lips meet against when the sound is heard: the moment of the least gap at each p b m, and the moment of the widest after it, for the actor's skin and for our present track
import sys; sys.path.insert(0,'port'); from lib import *
PH=json.load(open('out/phones.json')); L=lip55(); HC,HZ=OurHead('p55cherylh'),OurHead('p55zavh'); R={'skin':[],'ours':[]}; D={'skin':[],'ours':[]}
for k in PH:
    f=f'out/v3n/{k}.npz'
    if not os.path.exists(f): continue
    Z=np.load(f); G=(Z['lip']-Z['lip0'])*10; t=np.arange(len(G))/60; h=HC if k.startswith('ch') else HZ; g=None
    if k in L: W=ours(L[k],t); g=h.gap(W)-h.gap(np.zeros((1,4)))[0]
    for p,tt,c in PH[k]['p']:
        if not bil(p): continue
        for n,q in (('skin',G),('ours',g)):
            if q is None: continue
            m=(np.abs(t-tt)<0.13); i=np.where(m)[0]; j=i[np.argmin(q[i])]; th=max(q[j]+0.6,1.0); a=j
            while a>0 and q[a-1]<th: a-=1
            b=j
            while b<len(q)-1 and q[b+1]<th: b+=1
            R[n].append(((a+b)/2/60-tt)*1000); D[n].append((b-a+1)/60*1000); print(f'{k} {p}@{tt:.2f} {n}: shut from {(a/60-tt)*1000:+.0f} to {(b/60-tt)*1000:+.0f} ms, least {q[j]:.1f} mm')
for n in R: a=np.array(R[n]); d=np.array(D[n]); print(f'{n}: middle of the closure {np.median(a):+.0f} ms from the model\'s mark (quarter to three quarters {np.percentile(a,25):+.0f} to {np.percentile(a,75):+.0f}); shut for {np.median(d):.0f} ms ({np.percentile(d,25):.0f} to {np.percentile(d,75):.0f}), n {len(a)}')
