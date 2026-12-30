import numpy as np,sys
D=np.load('w/full.npz',allow_pickle=True); p=D['pos'].astype(float)*850; ix=D['ix']; A,B,C=p[ix[:,0]],p[ix[:,1]],p[ix[:,2]]; n=np.cross(B-A,C-A); mn=np.minimum(np.minimum(A,B),C); mx=np.maximum(np.maximum(A,B),C)
def hits(x,y):
    k=np.where((mn[:,0]<=x)&(mx[:,0]>=x)&(mn[:,1]<=y)&(mx[:,1]>=y)&(mx[:,2]>20))[0]; a,b_,c=A[k],B[k],C[k]; d=(b_[:,0]-a[:,0])*(c[:,1]-a[:,1])-(c[:,0]-a[:,0])*(b_[:,1]-a[:,1]); ok=np.abs(d)>1e-9; k,a,b_,c,d=k[ok],a[ok],b_[ok],c[ok],d[ok]
    u=((x-a[:,0])*(c[:,1]-a[:,1])-(c[:,0]-a[:,0])*(y-a[:,1]))/d; v=((b_[:,0]-a[:,0])*(y-a[:,1])-(x-a[:,0])*(b_[:,1]-a[:,1]))/d; i=(u>=0)&(v>=0)&(u+v<=1); return len(set(k[np.nonzero(i)[0]]))
for y in np.linspace(775,640,46): print(''.join('.123456789'[min(hits(x,y),9)] for x in np.linspace(-68,68,60)))
