import numpy as np, struct
d=open('bed/points.bin','rb').read(); N,C=struct.unpack('<II',d[:8]); P=np.frombuffer(d,'<f4',N*3,8).reshape(N,3).astype('f8'); I=np.frombuffer(d,'<u4',C,8+N*20).reshape(-1,3)
A,B,D=P[I[:,0]],P[I[:,1]],P[I[:,2]]
# raster of the top: 4 mm
x0,x1,z0,z1=-.44,.44,-.30,.58; s=.004; W=int((x1-x0)/s)+1; H=int((z1-z0)/s)+1; G=np.full((H,W),-1.)
for a,b,c in zip(A,B,D):
    lo=np.minimum(np.minimum(a,b),c); hi=np.maximum(np.maximum(a,b),c)
    if hi[0]<x0 or lo[0]>x1 or hi[2]<z0 or lo[2]>z1 or hi[1]<.35: continue
    i0=max(0,int(np.ceil((lo[0]-x0)/s))); i1=min(W-1,int((hi[0]-x0)/s)); j0=max(0,int(np.ceil((lo[2]-z0)/s))); j1=min(H-1,int((hi[2]-z0)/s))
    if i1<i0 or j1<j0: continue
    den=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2])
    if abs(den)<1e-14: continue
    X,Z=np.meshgrid(x0+np.arange(i0,i1+1)*s,z0+np.arange(j0,j1+1)*s)
    u=((b[2]-c[2])*(X-c[0])+(c[0]-b[0])*(Z-c[2]))/den; v=((c[2]-a[2])*(X-c[0])+(a[0]-c[0])*(Z-c[2]))/den; w=1-u-v
    k=(u>=-1e-6)&(v>=-1e-6)&(w>=-1e-6); y=u*a[1]+v*b[1]+w*c[1]; g=G[j0:j1+1,i0:i1+1]; g[k]=np.maximum(g[k],y[k])
np.save('bedtop.npy',G); PX=[0.43,0.42,0.41,0.40,0.38,0.35,0.30,0.0]; PY=[0.394,0.406,0.4125,0.4165,0.4215,0.4255,0.4265,0.4225]
xs=x0+np.arange(W)*s; zs=z0+np.arange(H)*s; base=np.interp(np.abs(xs),PX[::-1],PY[::-1]); 
E=G-base[None]; m=(zs>-.265)&(zs<.545); q=(np.abs(xs)<.40)
R=E[m][:,q]; print('excess of the model over my profile, mm: max %.1f  99%% %.1f mean %.1f min %.1f'%(R.max()*1e3,np.percentile(R,99)*1e3,R.mean()*1e3,R.min()*1e3))
for j in range(0,H,12):
    if m[j]: print('%.2f '%zs[j]+' '.join('%4.1f'%(E[j,i]*1e3) for i in range(8,W-8,12)))
