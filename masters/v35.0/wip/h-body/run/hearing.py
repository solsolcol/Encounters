# hearing.py <json> : what a listener's body and head do while the other speaks: nods seen (down and back), how big, how often; weight and chest
import json,sys,numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.signal import find_peaks
J=json.load(open(sys.argv[1]))['bodies']; skip=('knockH','knockBP','mirrorHeld','mirrorBx','endAx','endAp','endBx','endBp','endCx','endCp','endDx','endDp'); W={}
for f,F in J.items():
    if f in skip: continue
    who={w:{round(r[0]*30):r for r in R} for w,R in F['who'].items()}
    for w,R in who.items():
        keys=sorted(R); talk=set()
        for o,Q in who.items():
            if o==w: continue
            talk|={k for k in Q if Q[k][3] and (Q[k][3][:2]!=dict(p55cheryl='ch',p55zav='zv',p55clerk='ck').get(w))}
        run=[]
        for k in keys+[10**9]:
            ok=k in talk and not R[k][3] and (not run or (k-run[-1]==1 and R[k][1]==R[run[-1]][1])) if k<10**9 else False
            if ok: run.append(k); continue
            if len(run)>30:
                nd=gaussian_filter1d(np.array([R[q][8][1] for q in run]),1.5); yw=np.array([R[q][8][0] for q in run]); ch=np.array([R[q][6] for q in run]); hd=np.array([R[q][16] for q in run]); pk,pr=find_peaks(nd,prominence=1.2,width=(2,24)); W.setdefault(w[3:],[]).append((len(run)/30,[(round(float(p),1),f,round(run[i]/30,1)) for i,p in zip(pk,pr['prominences'])],np.ptp(ch,axis=0),np.ptp(hd,axis=0),(R[run[0]][2] or '')))
            run=[k] if (k in talk and k<10**9 and not R[k][3]) else []
for w,L in W.items():
    T=sum(x[0] for x in L); N=[n for x in L for n in x[1]]; big=[n for n in N if n[0]>=3]; print('%-8s listens %.0f s in %d stretches: nods of 1.2 deg or more %.1f a minute, of 3 or more %.1f a minute, biggest %s | chest goes (turn, bow, lean) %s deg, head goes %s cm, median a stretch'%(w,T,len(L),60*len(N)/T,60*len(big)/T,sorted(N,reverse=True)[:5],np.round(np.median([x[2] for x in L],0),1),np.round(np.median([x[3] for x in L],0),1)))
