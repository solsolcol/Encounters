from draw import *
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
b=All('../tree/assets/pho.glb')
for n,f in b.P.items():
    p=f['pos']; ix=f['idx']; key=np.round(p*1e5).astype(np.int64); u,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); t=inv[ix]
    g=coo_matrix((np.ones(len(t)*3),(t.ravel(),np.roll(t,1,1).ravel())),(len(u),len(u))); c,l=connected_components(g,False); tl=l[t[:,0]]; cnt=np.bincount(tl)
    print(n,f['mat'],'points',len(p),'places',len(u),'tris',len(ix),'pieces',c)
    for k in np.argsort(-cnt)[:12]:
        q=u[l==k]/1e5; print('   ',cnt[k],'tris',q.min(0).round(3),q.max(0).round(3))
    # open edges near the head
    e=np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1); ue,ec=np.unique(e,axis=0,return_counts=True); op=ue[ec==1]; m=(u[op].mean(1)/1e5); hd=m[:,1]>0.68; print('   open edges',len(op),'of them over the collar',hd.sum(), 'their heights',np.histogram(m[hd][:,1],bins=8)[0:2] if hd.any() else '')
f=b.P['1']; at=np.array([0,0.86,0.02]); b.P={'1':f}
cv2.imwrite('only1.png',np.hstack([see(b,at=at,half=(110,140),k=3.4,yaw=y,lit=False) for y in (0,90,180)]))
