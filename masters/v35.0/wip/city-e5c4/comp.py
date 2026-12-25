import numpy as np,sys,cv2
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city-e5c4/tex/'
for k in sys.argv[1:]:
    p=np.fromfile(D+k+'.pos.bin',np.float32).reshape(-1,3); I=np.fromfile(D+k+'.idx.bin',np.uint32).reshape(-1,3); uv=np.fromfile(D+k+'.uv.bin',np.float32).reshape(-1,2)
    q=np.round(p*4096).astype(np.int64); _,w=np.unique(q,axis=0,return_inverse=True); w=w.ravel(); J=w[I]; n=J.max()+1
    g=coo_matrix((np.ones(len(J)*2),(np.r_[J[:,0],J[:,1]],np.r_[J[:,1],J[:,2]])),shape=(n,n)); c,l=connected_components(g,False); f=l[J[:,0]]; s=np.bincount(f,minlength=c); o=np.argsort(-s)
    img=cv2.imread(D+k+'-col.jpeg') if (uv.any()) else None
    e1=p[I[:,1]]-p[I[:,0]]; e2=p[I[:,2]]-p[I[:,0]]; ar=np.linalg.norm(np.cross(e1,e2),axis=1)/2
    if img is not None:
        h=img.shape[0]; t=uv[I].mean(1); C=img[np.clip((t[:,1]*h).astype(int),0,h-1),np.clip((t[:,0]*h).astype(int),0,h-1)].astype(float); gr=C[:,1]-C[:,2]
    else: C=None
    print(k,'components',c,'largest',s[o[:8]],'share of faces in the largest',round(s[o[0]]/len(J),3))
    for i in o[:4]:
        m=f==i; print('   comp',s[i],'y',p[I[m]].min((0,1))[1].round(2),p[I[m]].max((0,1))[1].round(2),'green over red', None if C is None else round(gr[m].mean(),1),'greenish share',None if C is None else round((gr[m]>6).mean(),2))
    if C is not None:
        for lo,hi in ((-1,-.5),(-.5,-.25),(-.25,0),(0,.25),(.25,.5),(.5,1)):
            y=p[I].mean(1)[:,1]; m=(y>=lo*np.abs(p[:,1]).max())&(y<hi*np.abs(p[:,1]).max()); print('   height',lo,hi,m.sum(),'green-red mean',gr[m].mean().round(1) if m.any() else None,'share green',round((gr[m]>6).mean(),2) if m.any() else None)
