import sys,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from paint import *; from seg import Brow
S=Skin(); P,ML=lids(S,S.P); P,MB=brows(S,P); n1=S.normals(P); nf=np.zeros((S.n,3)); np.add.at(nf,S.w,S.N); nf/=np.linalg.norm(nf,axis=1,keepdims=True)+1e-9      # (the file's own light)
mb=(MB['R']|MB['L']); d=np.zeros(S.n); d[mb]=1; 
for _ in range(3): d=np.maximum(d,0.7*(S.A@d)/np.maximum(S.deg,1))
N=nf*(1-d[:,None])+n1*d[:,None]; N=N*(1-S.lk[:,None])+S.ln*S.lk[:,None]; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
h=S.h; sh=h.sheet.astype(float); Hh,W=sh.shape[:2]; V=P[S.w]; NV=N[S.w]; LK=S.lk[S.w]
# ---- the skin's own sheet, in the lids' band
T=S.T; zoneT=np.zeros(len(T),bool)
for e in 'RL': c=V[T].mean(1); zoneT|=(c[:,0]>LO[e][0][0]-2)&(c[:,0]<LO[e][-1][0]+2)&(c[:,1]>ip(LO[e],c[:,0])-0.2)&(c[:,1]<ip(UP[e],c[:,0])+1.8)&(c[:,2]>50)
k=(LK[T].max(1)>0.02)|zoneT; tx=texels(S.U%1,T[k],Hh,W); t=T[k][tx[:,2].astype(int)]; b=tx[:,3:]; p=(V[t]*b[...,None]).sum(1); lk=(LK[t]*b).sum(1); rc=tx[:,:2].astype(int); print('lid texels',len(rc))
K=20; tt=T[(V[T][:,:,2].max(1)>45)&(V[T][:,:,1].max(1)>712)&(V[T][:,:,1].min(1)<740)]; new=sh.copy(); wt=np.zeros((Hh,W)); 
for e in 'RL':
    x0,x1=LO[e][0][0]-3,LO[e][-1][0]+3; V0=S.P[S.w]; Z,I,B=raster(V0,tt,K,x0,x1,714,738); m=I>=0; uv=(S.U[tt[I]]*B[...,None]).sum(2)%1; C=lin(sh[np.clip((uv[...,1]*Hh).astype(int),0,Hh-1),np.clip((uv[...,0]*W).astype(int),0,W-1)]); xs=x0+(np.arange(Z.shape[1])+.5)/K; ys=738-(np.arange(Z.shape[0])+.5)/K
    ab=[]; 
    for j,x in enumerate(xs): u=ip(UP[e],x); r=(ys>u+1.6)&(ys<u+3.4)&m[:,j]; ab.append(np.median(C[r,j],0) if r.any() else [np.nan]*3)
    ab=np.array(ab); g=np.isfinite(ab[:,0]); ab=np.stack([np.interp(xs,xs[g],ab[g,c]) for c in range(3)],1); ab=cv2.GaussianBlur(ab[:,None],(1,0) if False else (0,0),sigmaX=0.01,sigmaY=1.6*K)[:,0]
    q=(p[:,0]>x0)&(p[:,0]<x1)&(p[:,2]>50); x,y=p[q,0],p[q,1]; cu=np.polyfit(np.linspace(LO[e][0][0]+1,LO[e][-1][0]-1,60),ip(UP[e],np.linspace(LO[e][0][0]+1,LO[e][-1][0]-1,60)),4); us=np.polyval(cu,x)+0.15; lo=ip(LO[e],x); v=np.clip((y-lo)/np.maximum(us-lo,0.8),0,2.2)
    base=np.stack([np.interp(x,xs,ab[:,c]) for c in range(3)],1); low=base*np.array([0.62,0.68,0.78]); f=sst(-0.1,1.25,v)[:,None]; c=low*(1-f)+base*f      # (b g r: toward the lashes a little darker and warmer)
    X0,X1=LO[e][0][0],LO[e][-1][0]; inner=(x-X0) if e=='L' else (X1-x); outer=(X1-x) if e=='L' else (x-X0); fade=sst(1.0,6.0,inner)*sst(0.5,5.0,outer); ln=np.exp(-((y-us)/0.42)**2)*0.42*fade+np.exp(-np.maximum(us-y,0)/0.9)*(y<us)*0.10*fade; c=c*(1-ln[:,None]*np.array([1.05,1.0,0.88]))
    r=rc[q]; o=lin(sh[r[:,0]%Hh,r[:,1]%W]); lum=lambda c:c@np.array([0.07,0.72,0.21]); dk=(lum(o)<0.55*lum(base))&(y>lo+0.35)&(y<ip(UP[e],x)+1.6); a=np.maximum(np.clip(lk[q]*1.6,0,1),dk*1.0)[:,None]      # (what lay in the fold was painted dark: at the lid's two ends it came to the light)
    new[r[:,0]%Hh,r[:,1]%W]=srgb(o*(1-a)+c*a); wt[r[:,0]%Hh,r[:,1]%W]=np.maximum(wt[r[:,0]%Hh,r[:,1]%W],a[:,0])
np.savez('hair/make.npz',P=P,N=N,w=S.w,lk=S.lk,mb=mb); cv2.imwrite('hair/sheet1.png',np.clip(new,0,255).astype(np.uint8)); np.save('hair/wt1.npy',wt)
n0=nf; rows=[]
for (x0,x1,y0,y1) in ((-66,-8,708,752),(6,64,708,752)):
    r=[]
    for Q,n,s in ((S.P,n0,h.sheet),(P,N,np.clip(new,0,255).astype(np.uint8))):
        v=Q[S.w]; k=(v[T][:,:,2].max(1)>30)&(v[T][:,:,1].max(1)>y0-3)&(v[T][:,:,1].min(1)<y1+3); t=T[k]; Z,I,B=raster(v,t,16,x0,x1,y0,y1); r+=[shade(n[S.w],t,I,B),shade(n[S.w],t,I,B,S=s,U=S.U)]
    rows.append(np.hstack([r[0],r[2]])); rows.append(np.hstack([r[1],r[3]]))
cv2.imwrite('pic/make1.png',np.vstack(rows)); print(np.vstack(rows).shape)
