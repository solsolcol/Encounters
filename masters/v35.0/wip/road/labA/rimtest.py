# which edges of the crowns' shards end in a straight cut: open edges (one triangle alone has them) of leaf triangles, and how far their corners lean
import numpy as np, sys
D='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/dump/'
for k in sys.argv[1:] or ['w54anghd','w54ang','w54rainhd','w54rain']:
    d=np.load(D+k+'.npz'); P=d['pos']; I=d['idx'].astype(int); N=d['nor']; L=np.load(D+k+'-leaf.npy').astype(bool) if True else None
    span=P.max(0)-P.min(0); q=np.round((P-P.min(0))/span.max()*65535).astype(np.int64); key=q[:,0]*(1<<34)+q[:,1]*(1<<17)+q[:,2]; u,w=np.unique(key,return_inverse=True)
    W=w[I]; ok=(W[:,0]!=W[:,1])&(W[:,1]!=W[:,2])&(W[:,0]!=W[:,2]); A,B,C=P[I[:,0]],P[I[:,1]],P[I[:,2]]; fn=np.cross(B-A,C-A); ar=np.linalg.norm(fn,axis=1); fn/=np.maximum(ar,1e-12)[:,None]
    leafT=L[I].all(1)&ok; nn=N/np.maximum(np.linalg.norm(N,axis=1),1e-9)[:,None]; lean=1-np.abs(np.einsum('tcx,tx->tc',nn[I],fn))
    E=np.concatenate([np.sort(W[:,[a,b]],1) for a,b in ((0,1),(1,2),(2,0))]); T=np.tile(np.arange(len(I)),3); ed=np.concatenate([np.stack([np.full(len(I),a),np.full(len(I),b)],1) for a,b in ((0,1),(1,2),(2,0))]); ek=E[:,0]*len(u)+E[:,1]; use=ok[T]; ue,inv,cnt=np.unique(np.where(use,ek,-1),return_inverse=True,return_counts=True); one=use&(cnt[inv]==1)&leafT[T]
    ln=np.linalg.norm(P[I[T,ed[:,0]]]-P[I[T,ed[:,1]]],axis=1); la=np.minimum(lean[T,ed[:,0]],lean[T,ed[:,1]])
    # creased edges: two triangles that face away from one another (a pad's two sides meeting at its rim)
    o=np.argsort(np.where(use,ek,-1),kind='stable'); s=np.where(use,ek,-1)[o]; two=np.zeros(len(ek),bool); m=(s[1:]==s[:-1])&(s[1:]>=0); i1=o[:-1][m]; i2=o[1:][m]; dd=np.einsum('ij,ij->i',fn[T[i1]],fn[T[i2]]); cre=dd<0.3; two[i1[cre]]=1; two[i2[cre]]=1; two&=leafT[T]
    print(k,'leaf triangles',leafT.sum(),'of',len(I),'| open edges',one.sum(),'length %.0f'%ln[one].sum(),'without lean %.0f'%ln[one&(la<0.1)].sum(),'| creased edges',two.sum(),'length %.0f'%ln[two].sum(),'without lean %.0f'%ln[two&(la<0.1)].sum(),'| all leaf edges %.0f'%ln[leafT[T]].sum(), 'size of a leaf triangle m2 %.3f'%(ar[leafT].mean()/2))
