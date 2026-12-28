#!/usr/bin/env python3
"""clothtab.py <points.bin (points.mjs)> · THE MADE BED'S OWN TOP, MEASURED, for the cloth that lies on it (masters/v31.0/parts/b_worldr_rooms.js bedTop53): its height every 4 mm between the turned-down sheet and the runner, laid into seventeen by twelve numbers (tenths of a millimetre over 38 cm), each raised until nothing of the bed stands more than 0.6 mm over what is laid between them. Prints the table."""
import sys, struct
import numpy as np
d=open(sys.argv[1],'rb').read(); N,C=struct.unpack('<II',d[:8]); P=np.frombuffer(d,'<f4',N*3,8).reshape(N,3).astype('f8'); I=np.frombuffer(d,'<u4',C,8+N*20).reshape(-1,3)
A,B,D=P[I[:,0]],P[I[:,1]],P[I[:,2]]
# raster of the top: 4 mm
x0,x1,z0,z1=-.44,.44,-.30,.58; s=.004; W=int((x1-x0)/s)+1; H=int((z1-z0)/s)+1; G=np.full((H,W),-1.)
for a,b,c in zip(A,B,D):
    lo=np.minimum(np.minimum(a,b),c); hi=np.maximum(np.maximum(a,b),c)
    if hi[0]<x0 or lo[0]>x1 or hi[2]<z0 or lo[2]>z1 or hi[1]<.35: continue
    i0=max(0,int(np.ceil((lo[0]-x0)/s))); i1=min(W-1,int((hi[0]-x0)/s)); j0=max(0,int(np.ceil((lo[2]-z0)/s))); j1=min(H-1,int((hi[2]-z0)/s))
    if i1<i0 or j1<j0: continue
    den=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2])
    if abs(den)<1e-14: continue
    X,Z=np.meshgrid(x0+np.arange(i0,i1+1)*s,z0+np.arange(j0,j1+1)*s)
    u=((b[2]-c[2])*(X-c[0])+(c[0]-b[0])*(Z-c[2]))/den; v=((c[2]-a[2])*(X-c[0])+(a[0]-c[0])*(Z-c[2]))/den; w=1-u-v
    k=(u>=-1e-6)&(v>=-1e-6)&(w>=-1e-6); y=u*a[1]+v*b[1]+w*c[1]; g=G[j0:j1+1,i0:i1+1]; g[k]=np.maximum(g[k],y[k])

x0,z0,s=-.44,-.30,.004; H,W=G.shape; xs=x0+np.arange(W)*s; zs=z0+np.arange(H)*s
X=[-.43,-.42,-.41,-.395,-.37,-.33,-.26,-.15,0,.15,.26,.33,.37,.395,.41,.42,.43]; Z=[-.262,-.21,-.13,-.04,.05,.13,.19,.25,.32,.42,.50,.535]
def at(x,z,r=.008):
    i=np.abs(xs-x)<=r; j=np.abs(zs-z)<=r; v=G[np.ix_(j,i)]; v=v[v>.3]; return np.median(v)
T=np.array([[at(x,z,.004 if abs(x)>.40 else .008) for x in X] for z in Z]); R=np.round((T-.38)*1e4).astype(int); print(R.tolist())
# how well the bilinear table follows the bed
from numpy import interp
def f(x,z):
    j=np.clip(np.searchsorted(Z,z)-1,0,len(Z)-2); t=np.clip((z-Z[j])/(Z[j+1]-Z[j]),0,1); a=interp(x,X,R[j]*1e-4+.38); b=interp(x,X,R[j+1]*1e-4+.38); return a+(b-a)*t
E=[];
for j in range(0,H,2):
    if not(-.262<zs[j]<.54): continue
    k=np.abs(xs)<.425; E.append(G[j][k]-f(xs[k],zs[j]))
E=np.array(E); print('after: max %.1f 99.5%% %.1f mean %.2f min %.1f mm'%(E.max()*1e3,np.percentile(E,99.5)*1e3,E.mean()*1e3,E.min()*1e3)); print(len(X)*len(Z))
# raised at each node by what still stands above it round about (seen through the cloth's own grid: 58 by 56)
def F(R,x,z):
    j=np.clip(np.searchsorted(Z,z)-1,0,len(Z)-2); t=np.clip((z-Z[j])/(Z[j+1]-Z[j]),0,1); a=interp(x,X,R[j]*1e-4+.38); b=interp(x,X,R[j+1]*1e-4+.38); return a+(b-a)*t
R=R.astype(float)
for it in range(6):
    Q=np.array([G[j]-F(R,xs,zs[j]) for j in range(H)]); ok=(np.abs(xs)<.418)[None]&((zs>-.258)&(zs<.538))[:,None]; Q=np.where(ok&(G>.3),Q,-1)
    for j,z in enumerate(Z):
        for i,x in enumerate(X):
            dx0=X[max(0,i-1)]; dx1=X[min(len(X)-1,i+1)]; dz0=Z[max(0,j-1)]; dz1=Z[min(len(Z)-1,j+1)]
            k=((xs>=(x+dx0)/2)&(xs<=(x+dx1)/2)); l=((zs>=(z+dz0)/2)&(zs<=(z+dz1)/2)); v=Q[np.ix_(l,k)]
            if v.size and v.max()>.0006: R[j,i]+=min(8,(v.max()-.0004)*1e4*.6)
Q=np.array([G[j]-F(R,xs,zs[j]) for j in range(H)]); Q=np.where(ok&(G>.3),Q,np.nan); print('raised: max %.1f 99.5%% %.1f mean %.2f min %.1f mm'%(np.nanmax(Q)*1e3,np.nanpercentile(Q,99.5)*1e3,np.nanmean(Q)*1e3,np.nanmin(Q)*1e3)); R=np.round(R).astype(int); print(','.join(str(v) for r in R for v in r))
