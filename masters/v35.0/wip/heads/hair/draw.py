import numpy as np,cv2
def raster(V,T,K,x0,x1,y0,y1,yaw=0.0,pitch=0.0,C=None):
    if yaw or pitch:
        c=C; a,b=np.radians(yaw),np.radians(pitch); Ry=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); Rx=np.array([[1,0,0],[0,np.cos(b),-np.sin(b)],[0,np.sin(b),np.cos(b)]]); V=(V-c)@(Rx@Ry).T+c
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
def shade(N,T,I,B,L=(-0.35,0.75,0.55),S=None,U=None,Rm=None):
    m=I>=0; n=(N[T[I]]*B[...,None]).sum(2); n/=np.linalg.norm(n,axis=2,keepdims=True)+1e-9; L=np.array(L); L=L/np.linalg.norm(L); g=0.25+0.85*np.clip((n*L).sum(2),0,1)
    if S is not None: uv=(U[T[I]]*B[...,None]).sum(2)%1; h,w=S.shape[:2]; c=S[np.clip((uv[...,1]*h).astype(int),0,h-1),np.clip((uv[...,0]*w).astype(int),0,w-1)].astype(float); c=(c/255)**2.2*g[...,None]*1.6; c=np.clip(c,0,1)**(1/2.2)*255
    else: c=np.repeat((np.clip(g,0,1.1)/1.1*235)[...,None],3,2)
    c[~m]=(40,30,25); return c.astype(np.uint8)
