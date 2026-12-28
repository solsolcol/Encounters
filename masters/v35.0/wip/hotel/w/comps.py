import numpy as np, struct
d=open('bed/points.bin','rb').read(); N,C=struct.unpack('<II',d[:8]); P=np.frombuffer(d,'<f4',N*3,8).reshape(N,3).astype('f8'); U=np.frombuffer(d,'<f4',N*2,8+N*12).reshape(N,2); I=np.frombuffer(d,'<u4',C,8+N*20).reshape(-1,3)
key=np.round(P*2e4).astype(np.int64); _,w=np.unique(key,axis=0,return_inverse=True); w=w.ravel(); J=w[I]
par=np.arange(w.max()+1)
def f(a):
    while par[a]!=a: par[a]=par[par[a]]; a=par[a]
    return a
for a,b,c in J:
    a,b,c=f(a),f(b),f(c); par[b]=a; par[c]=a
R=np.array([f(a) for a in J[:,0]]); u,ct=np.unique(R,return_counts=True); o=np.argsort(-ct); print(len(u),'parts'); 
for k in o[:60]:
    t=I[R==u[k]]; q=P[t.ravel()]; print(ct[k], 'min',np.round(q.min(0),3),'max',np.round(q.max(0),3))
