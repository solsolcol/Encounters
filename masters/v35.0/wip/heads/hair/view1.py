# front view of the fringe: paint, shape alone (light from upper left), and depth, 12 px a mm
import sys,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from load import Head
h=Head(); S=h.sheet; Hh,W=S.shape[:2]; K=12; x0,x1,y0,y1=-75,75,725,800
def raster(V,UV,T,K,x0,x1,y0,y1):
    w=int((x1-x0)*K); hh=int((y1-y0)*K); Z=np.full((hh,w),-1e9,np.float32); I=np.full((hh,w),-1,np.int32); B=np.zeros((hh,w,3),np.float32)
    P=np.stack([(V[:,0]-x0)*K,(y1-V[:,1])*K,V[:,2]],1); t=P[T]; mn=t[:,:,:2].min(1); mx=t[:,:,:2].max(1); ok=np.where((mx[:,0]>0)&(mn[:,0]<w)&(mx[:,1]>0)&(mn[:,1]<hh))[0]
    for i in ok:
        a,b,c=t[i]; xa,ya=np.floor(mn[i]).astype(int); xb,yb=np.ceil(mx[i]).astype(int); xa,ya=max(0,xa),max(0,ya); xb,yb=min(w,xb+1),min(hh,yb+1)
        if xb<=xa or yb<=ya: continue
        X,Y=np.meshgrid(np.arange(xa,xb)+.5,np.arange(ya,yb)+.5); d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-9: continue
        u=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/d; v=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/d; q=1-u-v; m=(u>=-1e-6)&(v>=-1e-6)&(q>=-1e-6)
        if not m.any(): continue
        z=u*a[2]+v*b[2]+q*c[2]; zz=Z[ya:yb,xa:xb]; m&=z>zz; zz[m]=z[m]; I[ya:yb,xa:xb][m]=i; B[ya:yb,xa:xb][m]=np.stack([u,v,q],2)[m]
    return Z,I,B
V=[];U=[];N=[];T=[];o=0
for p in ('body','face'): q=h.P[p]; V.append(q['pos']); U.append(q['uv']); N.append(q['nor']); T.append(q['ix'].astype(np.int64)+o); o+=len(q['pos'])
V=np.vstack(V);U=np.vstack(U);N=np.vstack(N);T=np.vstack(T); keep=(V[T][:,:,1].max(1)>700)&(V[T][:,:,2].max(1)>20); T=T[keep]; print(len(T))
Z,I,B=raster(V,U,T,K,x0,x1,y0,y1); m=I>=0; uv=(U[T[I]]*B[...,None]).sum(2)%1; n=(N[T[I]]*B[...,None]).sum(2); n/=np.linalg.norm(n,axis=2,keepdims=True)+1e-9
C=S[np.clip((uv[...,1]*Hh).astype(int),0,Hh-1),np.clip((uv[...,0]*W).astype(int),0,W-1)]; C[~m]=0
L=np.array([-0.5,0.6,0.62]); g=np.clip((n*L).sum(2),0,1); G=(40+200*g).astype(np.uint8); G[~m]=0; G=cv2.cvtColor(G,cv2.COLOR_GRAY2BGR)
zz=np.where(m,Z,np.nan); import warnings; warnings.simplefilter('ignore'); base=cv2.blur(np.where(m,Z,np.nanmin(zz)),(1,1)); d=(zz-np.nanpercentile(zz,2)); D=np.clip(d/ (np.nanpercentile(zz,99.5)-np.nanpercentile(zz,2)),0,1); D=cv2.applyColorMap((np.nan_to_num(D)*255).astype(np.uint8),cv2.COLORMAP_TURBO)
cv2.imwrite('pic/fr-paint.png',C); cv2.imwrite('pic/fr-shape.png',G); np.savez_compressed('hair/front.npz',Z=Z,I=I,B=B); print(C.shape)
