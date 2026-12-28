import numpy as np, struct, sys, json, io
from PIL import Image
# persp.py <glb> <points.bin> <out.jpg> ex ey ez ax ay az fov w h : a quick picture of one model by its paint alone, lit a little by its normal
G,PB,OUT=sys.argv[1:4]; e=np.array([float(v) for v in sys.argv[4:7]]); a=np.array([float(v) for v in sys.argv[7:10]]); fov=float(sys.argv[10]); w,h=int(sys.argv[11]),int(sys.argv[12])
b=open(G,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); o=20+n; B=b[o+8:]
ti=J['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']; t=J['textures'][ti]; si=t.get('source'); 
if si is None: si=t['extensions']['EXT_texture_webp']['source']
v=J['bufferViews'][J['images'][si]['bufferView']]; im=np.asarray(Image.open(io.BytesIO(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGB')); H,W=im.shape[:2]
d=open(PB,'rb').read(); N,C=struct.unpack('<II',d[:8]); P=np.frombuffer(d,'<f4',N*3,8).reshape(N,3).astype('f8'); U=np.frombuffer(d,'<f4',N*2,8+N*12).reshape(N,2); I=np.frombuffer(d,'<u4',C,8+N*20).reshape(-1,3)
f=a-e; f/=np.linalg.norm(f); r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f); q=P-e; X=q@r; Y=q@u; Z=q@f; k=h/2/np.tan(np.radians(fov/2)); zc=np.maximum(Z,1e-6); sx=w/2+X/zc*k; sy=h/2-Y/zc*k
ok=(Z[I]>0.05).all(1); I=I[ok]; x=sx[I]; y=sy[I]; m=(x.max(1)>0)&(x.min(1)<w)&(y.max(1)>0)&(y.min(1)<h); I=I[m]; x=x[m]; y=y[m]; nn=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-12); fc=((P[I].mean(1)-e)*nn).sum(1)<0; I=I[fc]; x=x[fc]; y=y[fc]; nn=nn[fc]; L=np.array([.4,.8,.45]); L/=np.linalg.norm(L); sh=0.55+0.45*np.abs(nn@L)
zb=np.full((h,w),1e9); out=np.zeros((h,w,3),'f4'); iz=1/Z
for t in range(len(I)):
    X3,Y3=x[t],y[t]; x0,x1=int(max(0,np.floor(X3.min()))),int(min(w-1,np.ceil(X3.max()))); y0,y1=int(max(0,np.floor(Y3.min()))),int(min(h-1,np.ceil(Y3.max())))
    if x1<x0 or y1<y0: continue
    D=(Y3[1]-Y3[2])*(X3[0]-X3[2])+(X3[2]-X3[1])*(Y3[0]-Y3[2])
    if abs(D)<1e-9: continue
    gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); A=((Y3[1]-Y3[2])*(gx-X3[2])+(X3[2]-X3[1])*(gy-Y3[2]))/D; Bb=((Y3[2]-Y3[0])*(gx-X3[2])+(X3[0]-X3[2])*(gy-Y3[2]))/D; Cc=1-A-Bb; mk=(A>=-1e-6)&(Bb>=-1e-6)&(Cc>=-1e-6)
    if not mk.any(): continue
    z3=iz[I[t]]; zz=1/(A*z3[0]+Bb*z3[1]+Cc*z3[2]); qz=zb[y0:y1+1,x0:x1+1]; mk&=(zz<qz)&(zz>0)
    if not mk.any(): continue
    uv=(A[...,None]*z3[0]*U[I[t,0]]+Bb[...,None]*z3[1]*U[I[t,1]]+Cc[...,None]*z3[2]*U[I[t,2]])*zz[...,None]; tx=np.clip((uv[...,0]*W).astype(int),0,W-1); ty=np.clip((uv[...,1]*H).astype(int),0,H-1); qz[mk]=zz[mk]; out[y0:y1+1,x0:x1+1][mk]=im[ty[mk],tx[mk]]*sh[t]
Image.fromarray(np.clip(out,0,255).astype('u1')).save(OUT,quality=90)
