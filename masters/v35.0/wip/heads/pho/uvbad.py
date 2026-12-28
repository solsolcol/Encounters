import numpy as np,cv2
D=np.load('w/full.npz',allow_pickle=True); p,uv,ix=D['pos'],D['uv'],D['ix']; SC=0.85*1000; T=cv2.imread('w/tex.png'); H=T.shape[0]
# how many texels a millimetre each triangle has: one whose paint is stretched or squeezed far from its neighbours', or lies elsewhere
a=p[ix]*SC; A=np.linalg.norm(np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]),axis=1)/2; u=uv[ix]*H; B=np.abs((u[:,1,0]-u[:,0,0])*(u[:,2,1]-u[:,0,1])-(u[:,1,1]-u[:,0,1])*(u[:,2,0]-u[:,0,0]))/2; d=np.sqrt(B/np.maximum(A,1e-9))
c=a.mean(1); face=(c[:,1]/SC>0.76)&(c[:,1]/SC<0.93)&(c[:,2]/SC>0.05)&(np.abs(c[:,0]/SC)<0.09); print('triangles of the face',face.sum(),'texels a mm: median',np.median(d[face]).round(2),'5 to 95',np.percentile(d[face],[1,5,95,99]).round(2))
key=np.round(p*1e5).astype(np.int64); _,g=np.unique(key,axis=0,return_inverse=True); g=g.ravel(); t=g[ix]
import sys
eye=face&(np.hypot(c[:,0]/SC-0.0412,c[:,1]/SC-0.867)<0.011)&(c[:,2]/SC>0.09)
for i in np.nonzero(eye)[0]:
    col=T[np.clip((u[i].mean(0)[1]).astype(int),0,H-1),np.clip((u[i].mean(0)[0]).astype(int),0,H-1)]; nz=np.cross(a[i][1]-a[i][0],a[i][2]-a[i][0])[2]; print(i,"front" if nz>0 else "back","at",(c[i]/SC).round(4),'area',A[i].round(1),'uv',uv[ix[i]].round(4).tolist(),'dens',d[i].round(2),'paint',col[::-1])
