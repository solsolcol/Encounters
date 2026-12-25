import sys,json,numpy as np,cv2
d,out,ang,K,xl,xh,yl,yh=sys.argv[1],sys.argv[2],*[float(v) for v in sys.argv[3:9]]
P=np.fromfile(d+'/pts.f32',np.float32).reshape(-1,3); T=np.fromfile(d+'/tri.u32',np.uint32).reshape(-1,3); B=np.fromfile(d+'/bone.u16',np.uint16); N=json.load(open(d+'/bone.json'))
rng=np.random.default_rng(1); a,b,c=P[T[:,0]],P[T[:,1]],P[T[:,2]]; n=np.cross(b-a,c-a); ar=np.linalg.norm(n,axis=1)/2; n/=np.maximum(1e-9,2*ar)[:,None]
cnt=np.ceil(ar*K*K*2.2+1).astype(int); ti=np.repeat(np.arange(len(T)),cnt); r=rng.random((len(ti),2)); s=np.sqrt(r[:,0]); w=np.stack([1-s,s*(1-r[:,1]),s*r[:,1]],1); Q=(P[T[ti]]*w[:,:,None]).sum(1); near=T[ti,np.argmax(w,1)]; bn=B[near]
col={}; pal=[(60,60,230),(60,200,60),(230,120,40),(40,200,220),(200,60,200),(200,200,60),(120,120,255),(90,160,60),(180,90,180),(60,140,220),(220,220,220),(100,100,100)]
want=['Spine02','Spine01','Spine','Hips','RightUpLeg','RightArm','RightForeArm','RightHand','RightShoulder','LeftUpLeg','LeftArm','neck']; C=np.full((len(N),3),(150,150,150),np.float32)
for i,nm in enumerate(N):
    if nm in want: C[i]=pal[want.index(nm)]
t=np.radians(ang); X=Q[:,0]*np.cos(t)-Q[:,2]*np.sin(t); Z=Q[:,0]*np.sin(t)+Q[:,2]*np.cos(t); nn=n[ti]; nx=nn[:,0]*np.cos(t)-nn[:,2]*np.sin(t); nz=nn[:,0]*np.sin(t)+nn[:,2]*np.cos(t)
W=int((xh-xl)*K); Hh=int((yh-yl)*K); px=((X-xl)*K).astype(int); py=(Hh-(Q[:,1]-yl)*K).astype(int); ok=(px>=0)&(px<W-1)&(py>=0)&(py<Hh-1)&(nz>0); o=np.flatnonzero(ok); o=o[np.argsort(Z[o])]
l=0.45+0.6*np.maximum(0,nx*-0.4+nn[:,1]*0.5+nz*0.7); im=np.full((Hh,W,3),(96,92,88),np.float32)
for ox,oy in ((0,0),(1,0),(0,1),(1,1)): im[py[o]+oy,px[o]+ox]=C[bn[o]]*l[o,None]
im=np.clip(im,0,255).astype(np.uint8)
for i,nm in enumerate(want): cv2.putText(im,nm,(8,20+i*20),0,0.55,tuple(int(v) for v in pal[i]),2)
cv2.imwrite(out,im,[1,92]); print(im.shape)
