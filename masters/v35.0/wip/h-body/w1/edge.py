# edge.py <out> <dump:angle:xl:xh:yl:yh:K> ... : a part of a posed body in its own paint, from an angle, close
import sys,json,numpy as np,cv2
ims=[]
for a in sys.argv[2:]:
    d,ang,xl,xh,yl,yh,K=a.split(':'); ang,xl,xh,yl,yh,K=[float(v) for v in (ang,xl,xh,yl,yh,K)]
    P=np.fromfile(d+'/pts.f32',np.float32).reshape(-1,3); U=np.fromfile(d+'/uv.f32',np.float32).reshape(-1,2); T=np.fromfile(d+'/tri.u32',np.uint32).reshape(-1,3); pr=json.load(open(d+'/prims.json'))
    A,B,C=P[T[:,0]],P[T[:,1]],P[T[:,2]]; n=np.cross(B-A,C-A); ar=np.linalg.norm(n,axis=1)/2; n/=np.maximum(1e-9,2*ar)[:,None]; vn=np.zeros_like(P); [np.add.at(vn,T[:,k],n*ar[:,None]) for k in range(3)]; vn/=np.maximum(1e-9,np.linalg.norm(vn,axis=1))[:,None]
    t=np.radians(ang); px=P[:,0]*np.cos(t)-P[:,2]*np.sin(t); keep=(px[T].max(1)>xl)&(px[T].min(1)<xh)&(P[T,1].max(1)>yl)&(P[T,1].min(1)<yh); T2=T[keep]; n2=n[keep]; ar2=ar[keep]; idx=np.flatnonzero(keep)
    rng=np.random.default_rng(1); cnt=np.ceil(ar2*K*K*2.4+1).astype(int); ti=np.repeat(np.arange(len(T2)),cnt); r=rng.random((len(ti),2)); s=np.sqrt(r[:,0]); w=np.stack([1-s,s*(1-r[:,1]),s*r[:,1]],1); g=lambda X:(X[T2[ti]]*w[:,:,None]).sum(1); Q,N,uv=g(P),g(vn),g(U); N/=np.maximum(1e-9,np.linalg.norm(N,axis=1))[:,None]; C=np.zeros((len(ti),3),np.float32); src=idx[ti]
    for p in pr:
        m=(src>=p['from'])&(src<p['to']); C[m]=np.array(p['color'][:3][::-1],np.float32)*255
        if p['tex']:
            im=cv2.imdecode(np.fromfile(d+'/'+p['tex'],np.uint8),1); h,wd=im.shape[:2]; C[m]=im[np.clip(((uv[m,1]%1)*h).astype(int),0,h-1),np.clip(((uv[m,0]%1)*wd).astype(int),0,wd-1)]
    X=Q[:,0]*np.cos(t)-Q[:,2]*np.sin(t); Z=Q[:,0]*np.sin(t)+Q[:,2]*np.cos(t); nx=N[:,0]*np.cos(t)-N[:,2]*np.sin(t); nz=N[:,0]*np.sin(t)+N[:,2]*np.cos(t); W=int((xh-xl)*K); Hh=int((yh-yl)*K); x=((X-xl)*K).astype(int); y=(Hh-(Q[:,1]-yl)*K).astype(int); ok=(x>=0)&(x<W-1)&(y>=0)&(y<Hh-1); o=np.flatnonzero(ok); o=o[np.argsort(Z[o])]; back=nz[o]<0
    l=0.42+0.62*np.maximum(0,(nx*-0.45+N[:,1]*0.55+np.abs(nz)*0.70)); im=np.full((Hh,W,3),(96,92,88),np.float32); col=C[o]*l[o,None]
    for ox,oy in ((0,0),(1,0),(0,1),(1,1)): im[y[o]+oy,x[o]+ox]=col
    ims.append(np.clip(im,0,255).astype(np.uint8))
h=max(i.shape[0] for i in ims); ims=[np.vstack([i,np.zeros((h-i.shape[0],i.shape[1],3),np.uint8)]) for i in ims]; cv2.imwrite(sys.argv[1],np.hstack(ims),[1,92]); print(np.hstack(ims).shape)
