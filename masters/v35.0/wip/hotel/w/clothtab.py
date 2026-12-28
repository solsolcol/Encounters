import numpy as np
G=np.load('bedtop.npy'); x0,z0,s=-.44,-.30,.004; H,W=G.shape; xs=x0+np.arange(W)*s; zs=z0+np.arange(H)*s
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
