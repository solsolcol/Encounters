# posedraw.py <out.jpg> <dump folder>[:<degrees,degrees>] ... [--k px a cm] [--y low,high] [--w wide cm] [--label a,b] : posed bodies side by side, each from the angles named (0 from in front, 90 from their left), in their own paint under one plain light. Not the game's picture: for a pose's shape only
import sys,json,numpy as np,cv2
A=sys.argv[1:]; opt=lambda k,d: (A.pop(A.index(k)+1),A.remove(k))[0] if k in A else d
K=float(opt('--k','6')); YL,YH=[float(x) for x in opt('--y','-3,166').split(',')]; WD=float(opt('--w','62')); LB=opt('--label',''); out,*F=A; LB=LB.split(',') if LB else []
rng=np.random.default_rng(1); ims=[]
for fi,f in enumerate(F):
    d,_,v=f.partition(':'); vs=[float(x) for x in (v or '0').split(',')]; P=np.fromfile(d+'/pts.f32',np.float32).reshape(-1,3); U=np.fromfile(d+'/uv.f32',np.float32).reshape(-1,2); T=np.fromfile(d+'/tri.u32',np.uint32).reshape(-1,3); pr=json.load(open(d+'/prims.json'))
    a,b,c=P[T[:,0]],P[T[:,1]],P[T[:,2]]; n=np.cross(b-a,c-a); ar=np.linalg.norm(n,axis=1)/2; n/=np.maximum(1e-9,2*ar)[:,None]; vn=np.zeros_like(P); [np.add.at(vn,T[:,k],n*ar[:,None]) for k in range(3)]; vn/=np.maximum(1e-9,np.linalg.norm(vn,axis=1))[:,None]
    lo,hi=np.minimum(np.minimum(a[:,1],b[:,1]),c[:,1]),np.maximum(np.maximum(a[:,1],b[:,1]),c[:,1]); ar=np.where((hi>YL-1)&(lo<YH+1)&(np.abs(a[:,0])<WD),ar,0)      # (only what the picture holds: a whole body of 400,000 pieces at a face's size filled the machine)
    cnt=np.where(ar>0,np.ceil(ar*K*K*2.2+1),0).astype(int); ti=np.repeat(np.arange(len(T)),cnt); r=rng.random((len(ti),2)); s=np.sqrt(r[:,0]); w=np.stack([1-s,s*(1-r[:,1]),s*r[:,1]],1); g=lambda X: (X[T[ti]]*w[:,:,None]).sum(1); Q,N,uv=g(P),g(vn),g(U); N/=np.maximum(1e-9,np.linalg.norm(N,axis=1))[:,None]; C=np.zeros((len(ti),3),np.float32)
    for p in pr:
        m=(ti>=p['from'])&(ti<p['to']); col=np.array(p['color'][:3][::-1],np.float32)*255
        if p['tex']:
            im=cv2.imdecode(np.fromfile(d+'/'+p['tex'],np.uint8),1); h,wd=im.shape[:2]; x=np.clip(((uv[m,0]%1)*wd).astype(int),0,wd-1); y=np.clip(((uv[m,1]%1)*h).astype(int),0,h-1); C[m]=im[y,x]
        else: C[m]=col
    for ang in vs:
        t=np.radians(ang); X=Q[:,0]*np.cos(t)-Q[:,2]*np.sin(t); Z=Q[:,0]*np.sin(t)+Q[:,2]*np.cos(t); nx=N[:,0]*np.cos(t)-N[:,2]*np.sin(t); nz=N[:,0]*np.sin(t)+N[:,2]*np.cos(t); W=int(WD*K); Hh=int((YH-YL)*K); px=(W/2+X*K).astype(int); py=(Hh-(Q[:,1]-YL)*K).astype(int); ok=(px>=0)&(px<W-1)&(py>=0)&(py<Hh-1)&(nz>-0.15); o=np.flatnonzero(ok); o=o[np.argsort(Z[o])]
        l=0.42+0.62*np.maximum(0,(nx*-0.45+N[:,1]*0.55+nz*0.70)); im=np.full((Hh,W,3),(96,92,88),np.float32); zb=np.full((Hh,W),-1e9,np.float32)
        for ox,oy in ((0,0),(1,0),(0,1),(1,1)): im[py[o]+oy,px[o]+ox]=(C[o]*l[o,None]); 
        im=np.clip(im,0,255).astype(np.uint8)
        if fi<len(LB): cv2.putText(im,LB[fi]+(' %g'%ang if len(vs)>1 else ''),(8,24),cv2.FONT_HERSHEY_SIMPLEX,0.6,(255,255,255),1,cv2.LINE_AA)
        ims.append(im); ims.append(np.full((Hh,4,3),20,np.uint8))
cv2.imwrite(out,np.hstack(ims[:-1]),[cv2.IMWRITE_JPEG_QUALITY,92]); print(out,np.hstack(ims[:-1]).shape)
