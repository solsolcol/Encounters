# armread.py <before.json> <after.json>: arms inside their own body, before and after, film by film; the moments a layer put an arm into a body
import json,sys,numpy as np
def AR(r): return next((x for x in r[19:] if isinstance(x,list) and len(x)==2 and isinstance(x[0],list) and len(x[0])==3),None)
A=json.load(open(sys.argv[1]))['bodies'] if sys.argv[1]!='-' else {}; B=json.load(open(sys.argv[2]))['bodies']; T={}; new=[]
for f in B:
    for w,R in B[f]['who'].items():
        Q=(A.get(f) or {'who':{}})['who'].get(w)
        for i,b in enumerate(R):
            if AR(b) is None: continue
            b=list(b[:20])+[AR(b)]
            a=Q[i] if Q and len(Q)>i and abs(Q[i][0]-b[0])<1e-3 and AR(Q[i]) is not None else None
            if a is not None: a=list(a[:20])+[AR(a)]
            for s in (0,1):
                T.setdefault((w[3:],s),[]).append((b[20][s][0],b[20][s][1],b[20][s][2],a[20][s][0] if a else np.nan,a[20][s][1] if a else np.nan,a[20][s][2] if a else np.nan))
                if a and b[20][s][0]>a[20][s][0]+12 and b[20][s][1]>a[20][s][1]+.4: new.append((b[20][s][0]-a[20][s][0],f,w[3:],'LR'[s],round(b[0],1),b[2],a[20][s],b[20][s],[round(x) for x in b[6]]))
for k in sorted(T):
    v=np.array(T[k]); print('%-8s %s  points inside: before mean %.1f (most %d, %.1f cm) | after mean %.1f (most %d, %.1f cm) | nearest to the skin, median: before %.1f after %.1f cm; under 0.5 cm: %.0f %% -> %.0f %%'%(k[0],'LR'[k[1]],np.nanmean(v[:,3]),np.nanmax(v[:,3]) if not np.isnan(v[:,3]).all() else -1,np.nanmax(v[:,4]) if not np.isnan(v[:,4]).all() else -1,v[:,0].mean(),v[:,0].max(),v[:,1].max(),np.nanmedian(v[:,5]),np.median(v[:,2]),100*np.nanmean(v[:,5]<.5),100*(v[:,2]<.5).mean()))
new.sort(reverse=True,key=lambda x:x[0]); print(len(new),'moments where the arm went further in by 12 points and 4 mm'); 
for n in new[:22]: print('  ',n)
