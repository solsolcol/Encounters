import numpy as np, struct, sys
from PIL import Image
S='/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/w/bed/'
IMG=sys.argv[1]; OUT=sys.argv[2]
b=open(S+'points.bin','rb').read(); N,C=struct.unpack('<II',b[:8]); P=np.frombuffer(b,'<f4',N*3,8).reshape(N,3); U=np.frombuffer(b,'<f4',N*2,8+N*12).reshape(N,2); I=np.frombuffer(b,'<u4',C,8+N*20).reshape(-1,3)
im=np.asarray(Image.open(IMG).convert('RGB')).astype(np.uint8); H,W=im.shape[:2]
def view(ax,ay,az,sg,k=420):
    # project: screen x = ax coord, y = ay coord, depth az*sg (bigger nearer)
    X=P[:,ax]*k+500; Y=-P[:,ay]*k*(1) + (500 if ay!=1 else 420); Z=P[:,az]*sg; w,h=1000,1000; zb=np.full((h,w),-1e9); o=np.zeros((h,w,3),np.uint8)
    for t in I:
        x=X[t]; y=Y[t]; z=Z[t]; x0,x1=int(max(0,np.floor(x.min()))),int(min(w-1,np.ceil(x.max()))); y0,y1=int(max(0,np.floor(y.min()))),int(min(h-1,np.ceil(y.max())))
        if x1<x0 or y1<y0: continue
        d=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
        if abs(d)<1e-9: continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); a=((y[1]-y[2])*(gx-x[2])+(x[2]-x[1])*(gy-y[2]))/d; bb=((y[2]-y[0])*(gx-x[2])+(x[0]-x[2])*(gy-y[2]))/d; c=1-a-bb; m=(a>=-1e-3)&(bb>=-1e-3)&(c>=-1e-3)
        if not m.any(): continue
        zz=a*z[0]+bb*z[1]+c*z[2]; q=zb[y0:y1+1,x0:x1+1]; m&=zz>q
        if not m.any(): continue
        u=a[...,None]*U[t[0]]+bb[...,None]*U[t[1]]+c[...,None]*U[t[2]]; tx=np.clip((u[...,0]*W).astype(int),0,W-1); ty=np.clip((u[...,1]*H).astype(int),0,H-1); q[m]=zz[m]; o[y0:y1+1,x0:x1+1][m]=im[ty[m],tx[m]]
    return o
A=view(0,2,1,1); B=view(2,1,0,1); C2=view(2,1,0,-1); D=view(0,1,2,1)
Image.fromarray(np.concatenate([np.concatenate([A,B],1),np.concatenate([D,C2],1)],0)).save(OUT,quality=90)
