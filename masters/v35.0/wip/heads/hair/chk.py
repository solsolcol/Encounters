import sys,numpy as np; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from shape import *; from draw import raster
S=Skin(); P,ML=lids(S,S.P)
for e in 'RL':
    x,y,z=P.T; lo,up=ip(LO[e],x),ip(UP[e],x); X0,X1=LO[e][0][0],LO[e][-1][0]; v=P[S.w]; T=S.T; kk=(v[T][:,:,2].max(1)>50)&(v[T][:,:,0].max(1)>X0)&(v[T][:,:,0].min(1)<X1)&(v[T][:,:,1].max(1)>715)&(v[T][:,:,1].min(1)<734); t=T[kk]; Z,I,B=raster(v,t,30,X0,X1,716,733); M=ML[e]
    m=I>=0; tri=S.w[t[np.where(m,I,0)]]; c=P[tri].mean(2); lk=np.where(m,S.lk[tri].min(2),1); loq,upq=ip(LO[e],c[...,0]),ip(UP[e],c[...,0]); bad=m&(lk<0.3)&(c[...,1]>loq+0.5)&(c[...,1]<upq+0.7)&(c[...,0]>X0+1.5)&(c[...,0]<X1-1.5); print(e,'bad dots',bad.sum(),'of',(m&(c[...,1]>loq+0.5)&(c[...,1]<upq+0.7)).sum())
    if bad.any(): u=np.unique(tri[bad]); u=u[S.lk[u]<0.3]; print('  points',len(u),'in M',M[u].sum(),'rim',S.rim[u].sum(),'dy from lo %s'%np.round(np.quantile(y[u]-lo[u],[0,.25,.5,.75,1]),2),'over up %s'%np.round(np.quantile(y[u]-up[u],[0,.5,1]),2),'z %s'%np.round(np.quantile(z[u],[0,.5,1]),1))
