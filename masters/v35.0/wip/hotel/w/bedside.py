import sys, struct
import numpy as np
d=open(sys.argv[1],'rb').read(); N,C=struct.unpack('<II',d[:8]); P=np.frombuffer(d,'<f4',N*3,8).reshape(N,3).astype('f8'); I=np.frombuffer(d,'<u4',C,8+N*20).reshape(-1,3)
A,B,D=P[I[:,0]],P[I[:,1]],P[I[:,2]]
print('box',P.min(0),P.max(0))
z0,z1,y0,y1,s=-.30,.60,.16,.46,.004; W=int((z1-z0)/s)+1; H=int((y1-y0)/s)+1
G={}
for side in (-1,1):
    g=np.full((H,W),-1.)
    for a,b,c in zip(A,B,D):
        X=side*np.array([a[0],b[0],c[0]])
        if X.max()<.36: continue
        lo=np.minimum(np.minimum(a,b),c); hi=np.maximum(np.maximum(a,b),c)
        if hi[2]<z0 or lo[2]>z1 or hi[1]<y0 or lo[1]>y1: continue
        i0=max(0,int(np.ceil((lo[2]-z0)/s))); i1=min(W-1,int((hi[2]-z0)/s)); j0=max(0,int(np.ceil((lo[1]-y0)/s))); j1=min(H-1,int((hi[1]-y0)/s))
        if i1<i0 or j1<j0: continue
        den=(b[1]-c[1])*(a[2]-c[2])+(c[2]-b[2])*(a[1]-c[1])
        if abs(den)<1e-14: continue
        Z,Y=np.meshgrid(z0+np.arange(i0,i1+1)*s,y0+np.arange(j0,j1+1)*s)
        u=((b[1]-c[1])*(Z-c[2])+(c[2]-b[2])*(Y-c[1]))/den; v=((c[1]-a[1])*(Z-c[2])+(a[2]-c[2])*(Y-c[1]))/den; w=1-u-v
        k=(u>=-1e-6)&(v>=-1e-6)&(w>=-1e-6); x=u*X[0]+v*X[1]+w*X[2]; q=g[j0:j1+1,i0:i1+1]; q[k]=np.maximum(q[k],x[k])
    G[side]=g
np.save(sys.argv[2],np.array([G[-1],G[1]]))
ys=y0+np.arange(H)*s; zs=z0+np.arange(W)*s
for side,g in G.items():
    print('side',side)
    for y in (.44,.43,.42,.41,.40,.38,.36,.34,.32,.30,.28,.26,.24,.22,.20,.18):
        j=int(round((y-y0)/s)); print('%.2f'%y,' '.join('%5.3f'%np.median(g[j,max(0,int((z-z0)/s)-2):int((z-z0)/s)+3]) for z in (-.28,-.262,-.21,-.13,-.04,.05,.13,.19,.25,.32,.42,.50,.535,.56,.59)))
