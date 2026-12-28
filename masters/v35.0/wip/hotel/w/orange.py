import numpy as np, struct, json, io
from PIL import Image
from scipy import ndimage
G='../tree/assets/w53spirit.glb'; b=open(G,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); o=20+n; B=b[o+8:]
print(json.dumps(J)[:1800])
v=J['bufferViews'][J['images'][J['textures'][J['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]['bufferView']]; im=np.asarray(Image.open(io.BytesIO(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGB')).astype(int); H,W=im.shape[:2]
d=open('spirit/points.bin','rb').read(); N,C=struct.unpack('<II',d[:8]); P=np.frombuffer(d,'<f4',N*3,8).reshape(N,3); U=np.frombuffer(d,'<f4',N*2,8+N*12).reshape(N,2); I=np.frombuffer(d,'<u4',C,8+N*20).reshape(-1,3)
c=U[I].mean(1); col=im[np.clip((c[:,1]*H).astype(int),0,H-1),np.clip((c[:,0]*W).astype(int),0,W-1)]; m=P[I].mean(1); a=np.linalg.norm(np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]),axis=1)/2
R,Gc,Bc=col.T; org=(R>195)&(Gc<165)&(Bc<60)&(R-Gc>55); print('orange',org.sum(),a[org].sum(), 'box',P.min(0),P.max(0))
h=0.03; lo=P.min(0)-h; g=((m-lo)/h).astype(int); V=np.zeros(((P.max(0)-lo)/h+3).astype(int),bool); V[tuple(g[org].T)]=True; L,k=ndimage.label(V,np.ones((3,3,3))); l=L[tuple(g.T)]
for i in range(1,k+1):
    q=org&(l==i)
    if a[q].sum()<2e-4: continue
    print(i,q.sum(),a[q].sum().round(5),m[q].min(0).round(3),m[q].max(0).round(3),col[q].mean(0).round())
