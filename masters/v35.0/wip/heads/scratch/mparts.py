import json,sys,numpy as np
from scipy.sparse import csr_matrix; from scipy.sparse.csgraph import connected_components
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/mo/'
for n in sys.argv[1:]:
    J=json.load(open(H+n+'.json'))['mouth']; P=np.array(J['P']).reshape(-1,3)*1000; C=np.array(J['C']).reshape(-1,3); T=np.array(J['ix']).reshape(-1,3); jo=np.array(J['T']['jawOpen']).reshape(-1,3)*1000
    key=np.round(P*100).astype(int); u,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.reshape(-1); e=np.concatenate([inv[T][:,[0,1]],inv[T][:,[1,2]]]); k,lb=connected_components(csr_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(u),len(u))),directed=False); lb=lb[inv]
    print(n,len(P),'points',len(T),'triangles',k,'pieces; x %.1f..%.1f y %.1f..%.1f z %.1f..%.1f'%(P[:,0].min(),P[:,0].max(),P[:,1].min(),P[:,1].max(),P[:,2].min(),P[:,2].max()))
    for c in np.argsort(-np.bincount(lb)):
        i=np.where(lb==c)[0]
        if len(i)<12: continue
        q=P[i]; print('  %5d pts x %6.1f..%6.1f y %6.1f..%6.1f z %6.1f..%6.1f colour %s jaw y %.1f..%.1f'%(len(i),q[:,0].min(),q[:,0].max(),q[:,1].min(),q[:,1].max(),q[:,2].min(),q[:,2].max(),np.round(C[i].mean(0),2),jo[i,1].min(),jo[i,1].max()))
