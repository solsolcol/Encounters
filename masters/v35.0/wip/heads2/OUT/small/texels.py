import numpy as np, cv2
def texels(D, tex, SC, sel):
    """every texel of the triangles `sel`: column, row, place in millimetres, light's side, and which triangle"""
    H,W=tex.shape[:2]; ix=D['ix'][sel]; uv=D['uv']*[W,H]-0.5; P=D['pos']*SC*1000; N=D['nor']; X=[];Y=[];Q=[];M=[];K=[]
    for n,t in enumerate(ix):
        a,b,c=uv[t]; x0,y0=np.floor(np.minimum(np.minimum(a,b),c)).astype(int); x1,y1=np.ceil(np.maximum(np.maximum(a,b),c)).astype(int); d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if x1-x0>200 or y1-y0>200 or abs(d)<1e-9: continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); l0=((b[1]-c[1])*(gx-c[0])+(c[0]-b[0])*(gy-c[1]))/d; l1=((c[1]-a[1])*(gx-c[0])+(a[0]-c[0])*(gy-c[1]))/d; l2=1-l0-l1; m=(l0>-0.02)&(l1>-0.02)&(l2>-0.02)&(gx>=0)&(gy>=0)&(gx<W)&(gy<H)
        if m.any(): X.append(gx[m]);Y.append(gy[m]);Q.append(l0[m][:,None]*P[t[0]]+l1[m][:,None]*P[t[1]]+l2[m][:,None]*P[t[2]]);M.append(l0[m][:,None]*N[t[0]]+l1[m][:,None]*N[t[1]]+l2[m][:,None]*N[t[2]]);K.append(np.full(int(m.sum()),n))
    return np.concatenate(X),np.concatenate(Y),np.concatenate(Q),np.concatenate(M),np.concatenate(K)
def view(D, tex, SC, sel, C, yaw, pitch, wide, tall, px, path, shade=True):
    """the bare paint from one side, a point a pixel, every triangle filled and sampled"""
    a,c=np.radians(yaw),np.radians(pitch); R=np.array([[1,0,0],[0,np.cos(c),-np.sin(c)],[0,np.sin(c),np.cos(c)]])@np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); P=(D['pos']*SC*1000-C)@R.T; N=D['nor']@R.T; W,H=int(wide*px),int(tall*px); Z=np.full((H,W),-1e9); I=np.zeros((H,W,3),np.uint8)+60; TH,TW=tex.shape[:2]; uv=D['uv']*[TW,TH]-0.5
    for t in D['ix'][sel]:
        q=P[t]; x=q[:,0]*px+W/2; y=-q[:,1]*px+H/2
        if x.max()<0 or x.min()>W or y.max()<0 or y.min()>H: continue
        d=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
        if abs(d)<1e-9: continue
        x0,x1,y0,y1=max(0,int(x.min())),min(W-1,int(x.max())+1),max(0,int(y.min())),min(H-1,int(y.max())+1)
        if x1<x0 or y1<y0: continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); l0=((y[1]-y[2])*(gx-x[2])+(x[2]-x[1])*(gy-y[2]))/d; l1=((y[2]-y[0])*(gx-x[2])+(x[0]-x[2])*(gy-y[2]))/d; l2=1-l0-l1; z=l0*q[0,2]+l1*q[1,2]+l2*q[2,2]; m=(l0>=-1e-3)&(l1>=-1e-3)&(l2>=-1e-3)&(z>Z[y0:y1+1,x0:x1+1])
        if not m.any(): continue
        uf=l0*uv[t[0],0]+l1*uv[t[1],0]+l2*uv[t[2],0]; vf=l0*uv[t[0],1]+l1*uv[t[1],1]+l2*uv[t[2],1]; u=np.clip(np.floor(uf).astype(int),0,TW-2); v=np.clip(np.floor(vf).astype(int),0,TH-2); fu=np.clip(uf-u,0,1)[...,None]; fv=np.clip(vf-v,0,1)[...,None]; col=(tex[v,u]*(1-fu)+tex[v,u+1]*fu)*(1-fv)+(tex[v+1,u]*(1-fu)+tex[v+1,u+1]*fu)*fv; n=l0*N[t[0],2]+l1*N[t[1],2]+l2*N[t[2],2]; s=np.clip(0.45+0.55*n,0.25,1) if shade else np.ones_like(n)
        Z[y0:y1+1,x0:x1+1][m]=z[m]; I[y0:y1+1,x0:x1+1][m]=(col*s[...,None])[m].clip(0,255)
    cv2.imwrite(path,I,[1,93])
