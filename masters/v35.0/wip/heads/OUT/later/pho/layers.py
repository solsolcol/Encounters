# is there a second skin behind the first round his eyes and his mouth? the number of times a straight line from the front meets skin facing forward, over the face
from draw import *
b=All('../tree/assets/pho.glb'); f=b.P['1']; p=f['pos'].astype(float)*850; ix=f['idx']; 
A,B,C=p[ix[:,0]],p[ix[:,1]],p[ix[:,2]]; n=np.cross(B-A,C-A); mn=np.minimum(np.minimum(A,B),C); mx=np.maximum(np.maximum(A,B),C)
def hits(x,y):
    k=np.where((mn[:,0]<=x)&(mx[:,0]>=x)&(mn[:,1]<=y)&(mx[:,1]>=y)&(mx[:,2]>20))[0]; a,b_,c=A[k],B[k],C[k]; d=(b_[:,0]-a[:,0])*(c[:,1]-a[:,1])-(c[:,0]-a[:,0])*(b_[:,1]-a[:,1]); ok=np.abs(d)>1e-9; k,a,b_,c,d=k[ok],a[ok],b_[ok],c[ok],d[ok]
    u=((x-a[:,0])*(c[:,1]-a[:,1])-(c[:,0]-a[:,0])*(y-a[:,1]))/d; v=((b_[:,0]-a[:,0])*(y-a[:,1])-(x-a[:,0])*(b_[:,1]-a[:,1]))/d; i=(u>=0)&(v>=0)&(u+v<=1); return sorted([(round(float(a[j,2]+u[j]*(b_[j,2]-a[j,2])+v[j]*(c[j,2]-a[j,2])),1),'+' if n[k[j],2]>0 else '-') for j in np.nonzero(i)[0]],reverse=True)
for nm,x,y in (('left eye',45,736),('left iris',50,736),('left outer',58,733),('right eye',-40,734),('right outer',-52,733),('mouth',0,672),('lip',10,675),('under lip',0,655),('cheek',35,700),('nose',0,715),('brow',-40,752),('above eye',-40,745)): print(nm,hits(x,y))
g=np.zeros((60,60),int)
for i,y in enumerate(np.linspace(775,640,60)):
    for j,x in enumerate(np.linspace(-68,68,60)): g[i,j]=sum(1 for h in hits(x,y) if h[1]=='+')
for r in g: print(''.join('.123456789'[min(v,9)] for v in r))
