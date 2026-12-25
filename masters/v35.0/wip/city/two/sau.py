import numpy as np
O='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tex/'
P=np.fromfile(O+'w55saucer.p',np.float32).reshape(-1,3); N=np.fromfile(O+'w55saucer.n',np.float32).reshape(-1,3); I=np.fromfile(O+'w55saucer.i',np.uint32).reshape(-1,3)
lo,hi=P.min(0),P.max(0); print('raw box',lo.round(4),hi.round(4)); Q=P-[(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2]
# split by connected pieces
par=np.arange(len(Q)); key={}
def f(a):
    while par[a]!=a: par[a]=par[par[a]]; a=par[a]
    return a
for i,p in enumerate(np.round(Q*20000).astype(int)): 
    k=tuple(p); 
    if k in key: par[f(i)]=f(key[k])
    else: key[k]=i
for a,b,c in I: par[f(a)]=f(b); par[f(b)]=f(c)
r=np.array([f(i) for i in range(len(Q))])
for g in np.unique(r):
    q=Q[r==g]
    if len(q)<30: continue
    print('piece',len(q),'box',q.min(0).round(4),q.max(0).round(4))
    if len(q)>1000 or (q.max(0)-q.min(0))[1]<.03:
        d=np.hypot(q[:,0]+.0188,q[:,2]); up=N[r==g][:,1]>.9
        for a in (0,.01,.02,.03,.04,.05,.06): m=up&(d>=a)&(d<a+.01); print('   up-facing at reach',a,(q[m][:,1].min().round(4),q[m][:,1].max().round(4)) if m.any() else '-')
        i=np.argsort(-q[:,0])[:12]; print('   farthest +x',q[i].mean(0).round(4))
