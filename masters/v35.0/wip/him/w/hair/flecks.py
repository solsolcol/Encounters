# flecks.py <dump>: which texels of his hair are light, and whether they lie in the paint or only at a chart's rim. Every texel under a triangle above the neck, its place on the head and its colour; a light one with nearly all dark round it within 4 mm is a fleck
import numpy as np, cv2, json, sys
from scipy.spatial import cKDTree
D=sys.argv[1]; J=json.load(open(D+'/parts.json')); q=[p for p in J if p['part']=='Material_0'][0]; k=q['k']; P=np.fromfile(f'{D}/{k}.pos',np.float32).reshape(-1,3); U=np.fromfile(f'{D}/{k}.uv',np.float32).reshape(-1,2); T=np.fromfile(f'{D}/{k}.tri',np.uint32).reshape(-1,3)
import glob; I=cv2.imread(glob.glob(f"{D}/tex{q['base']}.*")[0]); H,W=I.shape[:2]; print(I.shape)
up=P[T][:,:,1].min(1)>0.60; TT=T[up]; print('triangles above the neck',len(TT)); mm=890.0   # (a unit of the file: his 1.78 m over 2)
cov=np.zeros((H,W),np.int32)-1; uv=U*[W,H]-0.5
# rasterise by barycentrics, small triangles
X=[];Y=[];TI=[];B=[]
for i,t in enumerate(TT):
    a,b,c=uv[t]; x0,y0=np.floor(np.minimum(np.minimum(a,b),c)).astype(int); x1,y1=np.ceil(np.maximum(np.maximum(a,b),c)).astype(int)
    if x1-x0>200 or y1-y0>200: continue
    gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
    if abs(d)<1e-9: continue
    l0=((b[1]-c[1])*(gx-c[0])+(c[0]-b[0])*(gy-c[1]))/d; l1=((c[1]-a[1])*(gx-c[0])+(a[0]-c[0])*(gy-c[1]))/d; l2=1-l0-l1; m=(l0>=-1e-6)&(l1>=-1e-6)&(l2>=-1e-6)&(gx>=0)&(gy>=0)&(gx<W)&(gy<H)
    if m.any(): X.append(gx[m]);Y.append(gy[m]);TI.append(np.full(m.sum(),i));B.append(np.stack([l0[m],l1[m],l2[m]],1))
X=np.concatenate(X);Y=np.concatenate(Y);TI=np.concatenate(TI);B=np.concatenate(B); Q=(P[TT[TI]]*B[:,:,None]).sum(1)*mm; C=I[Y,X].astype(np.float32); L=C.max(1); print('texels',len(X),'a texel is about',round(float(np.sqrt((np.linalg.norm(np.cross(P[TT[:,1]]-P[TT[:,0]],P[TT[:,2]]-P[TT[:,0]]),axis=1)/2*mm*mm).sum()/len(X))),2),'mm')
np.savez_compressed(D+'/tx.npz',X=X.astype(np.int16),Y=Y.astype(np.int16),Q=Q.astype(np.float32),C=C.astype(np.uint8),TI=TI.astype(np.int32))
print('light shares', [(v,round(float((L>v).mean()),3)) for v in (40,60,80,100)])
tr=cKDTree(Q); cand=np.where(L>62)[0]; n=0; F=[]
for s in range(0,len(cand),20000):
    c=cand[s:s+20000]; nb=tr.query_ball_point(Q[c],4.0); F+= [i for i,l in zip(c,nb) if (L[l]<46).mean()>0.72]
F=np.array(F); print('light',len(cand),'flecks',len(F))
filled=np.zeros((H,W),np.uint8); filled[Y,X]=1; er=cv2.erode(filled,np.ones((3,3),np.uint8)); print('of the flecks at a chart rim (within a texel):',round(float((er[Y[F],X[F]]==0).mean()),2)); np.save(D+'/F.npy',F)
