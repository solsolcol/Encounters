# draw.py <out.png> <height px> <name:yaw,...>: each posed body drawn flat (its own paint, one soft light), side by side, from the yaw given (0 her front, 90 her left side, 180 behind)
import sys,json,io,numpy as np
from PIL import Image
out,H=sys.argv[1],int(sys.argv[2]); tiles=[]
for q in sys.argv[3].split(','):
    n,y=q.rsplit(':',1); P=np.fromfile(n+'.pos','<f4').reshape(-1,3); U=np.fromfile(n+'.uv','<f4').reshape(-1,2); T=np.fromfile(n+'.tri','<u4').reshape(-1,3); J=json.load(open(n+'.json'))
    tex=np.asarray(Image.open(open(n+'.img','rb')).convert('RGB')).astype(np.float32)/255; th,tw=tex.shape[:2]
    L,R=np.array(J['L']),np.array(J['R']); side=(L-R)*[1,0,1]; side/=np.linalg.norm(side); fwd=np.cross(side,[0,1,0]); a=np.radians(float(y)); view=fwd*np.cos(a)+side*np.sin(a); right=np.cross([0,1,0],view)   # looking from `view` at the body: right of the picture
    c=(L+R)/2; X=(P-c)@right; Y=P[:,1]; Z=(P-c)@view; y0,y1=Y.min()-0.04,Y.max()+0.04; k=H/(y1-y0); W=int(1.15*k); sx=X*k+W/2; sy=(y1-Y)*k
    N=np.zeros_like(P); v0,v1,v2=P[T[:,0]],P[T[:,1]],P[T[:,2]]; f=np.cross(v1-v0,v2-v0)
    for i in range(3): np.add.at(N,T[:,i],f)
    N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9; key=view*0.8+right*-0.45+np.array([0,0.5,0]); key/=np.linalg.norm(key); lam=np.clip(N@key,0,1)*0.75+0.35
    img=np.ones((H,W,3),np.float32)*0.62; zb=np.full((H,W),-9.0); order=range(len(T))
    for t in order:
        i,j,l=T[t]; xs,ys=sx[[i,j,l]],sy[[i,j,l]]; xa,xb=int(max(0,np.floor(xs.min()))),int(min(W-1,np.ceil(xs.max()))); ya,yb=int(max(0,np.floor(ys.min()))),int(min(H-1,np.ceil(ys.max())))
        if xa>xb or ya>yb: continue
        d=(ys[1]-ys[2])*(xs[0]-xs[2])+(xs[2]-xs[1])*(ys[0]-ys[2])
        if abs(d)<1e-9: continue
        gx,gy=np.meshgrid(np.arange(xa,xb+1)+0.5,np.arange(ya,yb+1)+0.5); w0=((ys[1]-ys[2])*(gx-xs[2])+(xs[2]-xs[1])*(gy-ys[2]))/d; w1=((ys[2]-ys[0])*(gx-xs[2])+(xs[0]-xs[2])*(gy-ys[2]))/d; w2=1-w0-w1; m=(w0>=-1e-4)&(w1>=-1e-4)&(w2>=-1e-4)
        if not m.any(): continue
        z=w0*Z[i]+w1*Z[j]+w2*Z[l]; s=zb[ya:yb+1,xa:xb+1]; m&=z>s
        if not m.any(): continue
        s[m]=z[m]; u=w0*U[i,0]+w1*U[j,0]+w2*U[l,0]; v=w0*U[i,1]+w1*U[j,1]+w2*U[l,1]; px=np.clip((u*tw).astype(int),0,tw-1); py=np.clip((v*th).astype(int),0,th-1); g=(w0*lam[i]+w1*lam[j]+w2*lam[l])[...,None]; img[ya:yb+1,xa:xb+1][m]=(tex[py,px]*g)[m]
    tiles.append(np.clip(img,0,1))
im=np.concatenate(tiles,1); Image.fromarray((im**(1/1.0)*255).astype(np.uint8)).save(out); print(out,im.shape)
