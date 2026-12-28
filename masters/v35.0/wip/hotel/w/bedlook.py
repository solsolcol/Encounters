import numpy as np, struct
from PIL import Image
S='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/bed/'
b=open(S+'points.bin','rb').read(); N,C=struct.unpack('<II',b[:8]); P=np.frombuffer(b,'<f4',N*3,8).reshape(N,3); U=np.frombuffer(b,'<f4',N*2,8+N*12).reshape(N,2); I=np.frombuffer(b,'<u4',C,8+N*20).reshape(-1,3)
print('box',P.min(0),P.max(0)); print('uv',U.min(0),U.max(0))
im=np.asarray(Image.open(S+'1.jpeg').convert('RGB')).astype(int); H,W=im.shape[:2]
c=U[I].mean(1); x=np.clip((c[:,0]*W).astype(int),0,W-1); y=np.clip((c[:,1]*H).astype(int),0,H-1); col=im[y,x]; red=(col[:,0]>90)&(col[:,1]<60)&(col[:,2]<70); m=P[I].mean(1)
print(red.sum()); h,e=np.histogram(m[red][:,2],bins=20); print(list(zip(e.round(2),h)))
n=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); a=np.linalg.norm(n,axis=1)/2; ny=n[:,1]/np.maximum(2*a,1e-12)
for lo,hi in ((-1.1,-0.6),(-0.6,-0.2),(-0.2,0.2),(0.2,0.6),(0.6,1.1)):
    q=red&(m[:,2]>=lo)&(m[:,2]<hi); print(lo,hi,q.sum(),a[q].sum().round(4))
