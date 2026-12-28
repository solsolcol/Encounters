# bedview.py <glb> <out.jpg>: the bed from straight above and from its door side, 1.2 mm a point, with the file's own colour
import numpy as np, struct, json, io, sys, cv2
from PIL import Image
b=open(sys.argv[1],'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); o=20+n; B=b[o+8:]
t=J['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']; V=J['bufferViews'][J['images'][J['textures'][t]['source']]['bufferView']]; im=np.asarray(Image.open(io.BytesIO(B[V.get('byteOffset',0):V.get('byteOffset',0)+V['byteLength']])).convert('RGB')); H,W=im.shape[:2]
d=open('bed/points.bin','rb').read(); N,C=struct.unpack('<II',d[:8]); P=np.frombuffer(d,'<f4',N*3,8).reshape(N,3).astype('f8'); U=np.frombuffer(d,'<f4',N*2,8+N*12).reshape(N,2)*[W,H]-.5; I=np.frombuffer(d,'<u4',C,8+N*20).reshape(-1,3)
def ras(a,b_,dep,lo,hi,s):   # a,b_ axes; dep: depth (bigger = nearer)
    w=int((hi[0]-lo[0])/s)+1; h=int((hi[1]-lo[1])/s)+1; Z=np.full((h,w),-9.); O=np.zeros((h,w,3),'u1')+40
    A=(P[:,a]-lo[0])/s; Bb=(P[:,b_]-lo[1])/s; D=dep
    for q in I:
        x=A[q]; y=Bb[q]
        x0=max(0,int(np.ceil(x.min()))); x1=min(w-1,int(x.max())); y0=max(0,int(np.ceil(y.min()))); y1=min(h-1,int(y.max()))
        if x1<x0 or y1<y0: continue
        k=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
        if abs(k)<1e-9: continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); u=((y[1]-y[2])*(gx-x[2])+(x[2]-x[1])*(gy-y[2]))/k; v=((y[2]-y[0])*(gx-x[2])+(x[0]-x[2])*(gy-y[2]))/k; e=1-u-v; m=(u>=-1e-6)&(v>=-1e-6)&(e>=-1e-6)
        if not m.any(): continue
        z=u*D[q[0]]+v*D[q[1]]+e*D[q[2]]; zz=Z[y0:y1+1,x0:x1+1]; m&=z>zz
        if not m.any(): continue
        tx=np.clip(np.round(u*U[q[0],0]+v*U[q[1],0]+e*U[q[2],0]).astype(int),0,W-1); ty=np.clip(np.round(u*U[q[0],1]+v*U[q[1],1]+e*U[q[2],1]).astype(int),0,H-1); zz[m]=z[m]; O[y0:y1+1,x0:x1+1][m]=im[ty,tx][m]
    return O
top=ras(0,2,P[:,1],(-.46,.40),(.46,1.02),.0012); side=ras(2,1,P[:,0],(.40,0),(1.02,.80),.0012)[::-1]; head=ras(0,1,P[:,2],(-.46,.35),(.46,.80),.0012)[::-1]
h=max(top.shape[0],side.shape[0]); w=top.shape[1]+side.shape[1]+8; O=np.zeros((h+head.shape[0]+8,max(w,head.shape[1]),3),'u1'); O[:top.shape[0],:top.shape[1]]=top; O[:side.shape[0],top.shape[1]+8:top.shape[1]+8+side.shape[1]]=side; O[h+8:h+8+head.shape[0],:head.shape[1]]=head; Image.fromarray(O).save(sys.argv[2],quality=92); print(O.shape)
