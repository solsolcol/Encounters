import json, numpy as np; from scipy.signal import find_peaks
J=json.load(open('ours.json')); N=J['names']; f=J['fps']; I={n:i for i,n in enumerate(N)}
def ev(a,p):
    out=0
    for s in (1,-1): out+=len(find_peaks(s*a,prominence=p)[0])
    return out
for who in ('cheryl','zavier','clerk'):
    tot=dict(talk=[0,0,0,0,0],quiet=[0,0,0,0,0]); bl=0; T=0; R={k:[] for k in N}; Rt={k:[] for k in N}; still=[]
    for fn,q in J['films'].items():
        if who not in q['who']: continue
        z=q['who'][who]; V=np.array(z['V']); t=np.array(z['TALK'])>0; T+=len(V)/f; b=V[:,I['blink']]; bl+=len(find_peaks(b,height=0.9,distance=6)[0])
        for k in N: R[k].append(V[~t,I[k]]); Rt[k].append(V[t,I[k]])
        for k in ('browUp','worry','smile','lidUp'):
            a=V[:,I[k]]; d=np.abs(np.diff(a))*f; run=0; best=0
            for x in d: run=run+1 if x<0.02 else 0; best=max(best,run)
            still.append((fn,k,round(best/f,1)))
        for nm,m in (('talk',t),('quiet',~t)):
            tot[nm][0]+=m.sum()/f
        for k,j in (('browUp',1),('worry',2),('smile',3),('lidUp',4)):
            a=V[:,I[k]]
            for s in (1,-1):
                pk=find_peaks(s*a,prominence=0.06)[0]
                for p in pk: tot['talk' if t[p] else 'quiet'][j]+=1
    print('==',who,round(T),'s of film; blinks a minute',round(bl/T*60,1))
    for nm in ('talk','quiet'):
        a=tot[nm]; print('  ',nm,round(a[0]),'s: events of 0.06 or more per 10 s: browUp %.1f worry %.1f smile %.1f lidUp %.1f'%tuple(x/max(a[0],1e-6)*10 for x in a[1:]))
    for nm,Q in (('talk',Rt),('quiet',R)): print('  ',nm,'5-50-95 %: '+' '.join('%s %.2f/%.2f/%.2f'%((k,)+tuple(np.percentile(np.concatenate(Q[k]),(5,50,95)))) for k in N if k not in ('lookX','lookY')))
    print('   longest stretch a channel stands still (under 0.02 a second):', sorted(still,key=lambda q:-q[2])[:6])
