import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from posed import *
from scipy.spatial import cKDTree
for f in sys.argv[1:]:
    V,W,pt,jn,ibm,J=crack.read(f); mm=1700/np.ptp(V[:,1]); C=np.linalg.inv(ibm[jn.index('Head')].T)[:3,3]*mm; X=V*mm; HD=[jn.index(k) for k in ('Head','head_end','headfront') if k in jn]; h=W[:,HD].sum(1); mo=pt=='mouth'; fa=pt=='face'; d,i=cKDTree(X[mo]).query(X[fa]); q=X[fa]; hf=h[fa]; print(f.split('/')[-2:],'mouth hangs on the head by %.3f to %.3f; mouth at y %.0f to %.0f from the head bone'%(h[mo].min(),h[mo].max(),(X[mo][:,1]-C[1]).min(),(X[mo][:,1]-C[1]).max()))
    for a,b in ((0,2),(2,4),(4,8),(8,15),(15,25)): m=(d>=a)&(d<b); print('   skin %d to %d mm from it: %6d points, head share least %.3f, mean %.3f, under .99: %d'%(a,b,m.sum(),hf[m].min(),hf[m].mean(),(hf[m]<.99).sum()))
