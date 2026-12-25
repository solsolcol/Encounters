# numbers.py <with.json> <without.json> [film ...]: THE BODY AND THE LOOKS IN THE FILMS THEMSELVES, before and now
import json,sys,numpy as np
A=json.load(open(sys.argv[1]))['bodies']; B=json.load(open(sys.argv[2]))['bodies']; N=['hips','top','shL','shR','elL','elR','haL','haR','ftL','ftR','head']; films=sys.argv[3:] or [f for f in A if f in B]
def shifts(a):                                                   # every time the line of sight goes four degrees or more and stays at least half a second: a look; and those that come back within three seconds: a look away
    t=np.array([r[0] for r in a]); seg=np.array([r[1] for r in a]); e=np.array([r[-1] for r in a]); n=back=0; H=[]; T=0; ids=np.cumsum(np.r_[True,(seg[1:]!=seg[:-1])|(np.diff(t)>.2)|(np.diff(t)<-.01)])
    for s in np.unique(ids):
        q=np.flatnonzero(ids==s)
        if len(q)<45: continue
        x,y=e[q,0],e[q,1]; T+=len(q)/30; v=np.hypot(np.gradient(x),np.gradient(y))*30; d=np.diff(np.r_[0,(v>16).astype(int),0]); mv=[(p,r) for p,r in zip(np.flatnonzero(d==1),np.flatnonzero(d==-1)) if np.hypot(x[min(r,len(q)-1)]-x[max(p-1,0)],y[min(r,len(q)-1)]-y[max(p-1,0)])>3.5]; n+=len(mv)
        for (a0,a1),(b0,b1) in zip(mv[:-1],mv[1:]):
            g=np.hypot(x[min(b1,len(q)-1)]-x[max(a0-1,0)],y[min(b1,len(q)-1)]-y[max(a0-1,0)]); f=np.hypot(x[min(a1,len(q)-1)]-x[max(a0-1,0)],y[min(a1,len(q)-1)]-y[max(a0-1,0)])
            if g<.5*f+1 and (b0-a1)/30<3: back+=1; H.append((b0-a1)/30)
    return n,back,T,H
for w,nm in (('p55cheryl','Cheryl'),('p55zav','Zavier'),('p55clerk','the clerk')):
    P={k:[] for k in ('stand','sit','walk')}; tot=0; n=[0,0]; bk=[0,0]; TT=[0,0]; HH=[]
    for f in films:
        a,b=A[f].get(w,[]),B[f].get(w,[])
        if not a or len(a)!=len(b): continue
        tot+=len(a)
        for i,(r,s) in enumerate(zip(a,b)):
            if not r[3]: continue
            k='sit' if r[5]>.99 else 'walk' if 'Walk' in r[2] else 'stand'; P[k].append([np.linalg.norm(np.subtract(r[7+j],s[7+j]))*1000 if r[7+j] else 0 for j in range(11)])
        for j,x in enumerate((b,a)): q=shifts(x); n[j]+=q[0]; bk[j]+=q[1]; TT[j]+=q[2]; HH+=q[3] if j else []
    print('%s: %.0f s of films, the body laid on %d %% of them'%(nm,tot/30,100*sum(len(v) for v in P.values())/max(1,tot)))
    for k,v in P.items():
        if len(v)>30: v=np.array(v); print('   %-5s mm from where the take alone has it, middle/95th: %s'%(k,', '.join('%s %.0f/%.0f'%(N[j],*np.percentile(v[:,j],(50,95))) for j in (0,1,2,3,6,7,8,9,10))))
    if TT[0]: print('   looks: %.1f a minute (they were %.1f); away and back again %.1f a minute (they were %.1f), held %.1f s'%(n[1]/TT[1]*60,n[0]/TT[0]*60,bk[1]/TT[1]*60,bk[0]/TT[0]*60,np.mean(HH) if HH else 0))
