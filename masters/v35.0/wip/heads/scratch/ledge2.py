import sys,numpy as np; sys.path.insert(0,'.'); import facedraw as F, lidatlas as LA
h=F.Head(sys.argv[1]); f=h.P['face']; P=f['pos']*h.SC*1000; N=f['nor']; N=N/np.linalg.norm(N,axis=1,keepdims=True); qx,qy=h.place(f['pos']); inn=(qx>0)&(qx<1)&(qy>0)&(qy<1); v,tr,u=h.num(np.clip(qx,0,1),np.clip(qy,0,1))
al=np.asarray(F.read(h.P8, np.clip(qx,0.002,0.998), np.clip(qy,0.004,0.996)*LA.LAYOUT[0]))[:,3]
# the open edge's height at each column: y of the points with v ~ 0
for s,nm in ((P[:,0]<0,'right'),(P[:,0]>0,'left')):
    e=s&inn&(abs(v)<0.03)&(tr>0.002); ye=np.median(P[e,1]); xe=P[e,0].min(),P[e,0].max(); 
    up=s&inn&(N[:,1]>0.4)&(P[:,1]>ye-6)&(P[:,1]<ye+16)
    print(nm,'eye edge y %.1f x %.1f..%.1f'%(ye,*xe),'up-facing points',up.sum())
    H_,xb,yb=np.histogram2d(P[up,1]-ye,al[up],bins=[np.arange(-6,17,2),[-.01,.05,.2,.5,.8,1.01]]); print('  height over the edge (rows, mm) by the lid paint\'s cover (0..1)'); 
    for i in range(len(xb)-1): print('  %4d..%d'%(xb[i],xb[i+1]),H_[i].astype(int))
    q=up&(al<0.3)&(P[:,1]-ye<8); print('  bare ones: x from the nose',np.round(np.percentile(abs(P[q,0]),[0,25,50,75,100]),1) if q.any() else '-', 'v', np.round(np.percentile(v[q],[0,50,100]),2) if q.any() else '')
