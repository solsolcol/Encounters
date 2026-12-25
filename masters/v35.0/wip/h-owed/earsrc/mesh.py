# mesh.py <raw folder> : her skin as one welded surface: components, edges and how sharply each is folded inward
import sys,json,numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
D=sys.argv[1]; X=json.load(open(D+'/raw.json')); B=np.memmap(D+'/raw.bin',dtype=np.uint8,mode='r')
def A(k):
    t,at,n=X['arrays'][k]; return np.frombuffer(B[at:at+4*n].tobytes(),np.uint32 if t=='u' else np.float32)
P=[];T=[];UV=[];W=[];off=0
for i,nm in enumerate(('body','face')):
    p=A(nm+'_pos').reshape(-1,3); t=A(nm+'_ix').astype(np.int64).reshape(-1,3); P.append(p); UV.append(A(nm+'_uv').reshape(-1,2)); T.append(t+off); W.append(np.full(len(t),i,np.uint8)); off+=len(p)
P=np.concatenate(P);T=np.concatenate(T);UV=np.concatenate(UV);W=np.concatenate(W)
q=np.round(P*20000).astype(np.int64); _,wi=np.unique(q,axis=0,return_inverse=True); wi=wi.ravel(); TW=wi[T]
print('points',len(P),'welded',wi.max()+1,'triangles',len(T))
g=coo_matrix((np.ones(len(TW)*3),(np.concatenate([TW[:,0],TW[:,1],TW[:,2]]),np.concatenate([TW[:,1],TW[:,2],TW[:,0]]))),shape=(wi.max()+1,)*2); nc,lab=connected_components(g,directed=False); tl=lab[TW[:,0]]; c=np.bincount(tl); o=np.argsort(-c)[:12]
for k in o:
    pp=P[T[tl==k].ravel()]; print('component',k,'triangles',c[k],'from',pp.min(0).round(3),'to',pp.max(0).round(3))
np.savez(D+'/mesh.npz',P=P,T=T,UV=UV,W=W,wi=wi,TW=TW)
