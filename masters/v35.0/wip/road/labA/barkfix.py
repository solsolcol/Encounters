# barkfix.py : the patches of a road tree called bark, each by its size, its green and its flatness; the green flat ones go back to the leaves; writes the masks again and the table
import numpy as np,sys
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
D='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/dump/'; SIZE={'w54rain':12.7,'w54rainhd':12.7,'w54rainfar':12.7,'w54ang':1.37,'w54anghd':1.37,'w54angfar':1.37}
lin=lambda c: np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)
for k in SIZE:
    z=np.load(D+k+'.npz'); P=z['pos'].astype(float)*SIZE[k]; I=z['idx'].astype(np.int64); L=np.load(D+k+'-leaf.npy').copy(); _,w=np.unique(np.round(z['pos'],5),axis=0,return_inverse=True); w=w.ravel(); J=w[I]; T=P[I]; cr=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); a=np.linalg.norm(cr,axis=1)/2; n=cr/np.maximum(2*a[:,None],1e-12)
    if 'pic' in z.files:
        pic=lin(z['pic'].astype(float)/255); h,wd=pic.shape[:2]; B=np.array([[1/3,1/3,1/3],[.6,.2,.2],[.2,.6,.2],[.2,.2,.6]]); u=np.einsum('bk,tkc->tbc',B,z['uv'][I]); c=pic[np.clip((u[...,1]*h).astype(int),0,h-1),np.clip((u[...,0]*wd).astype(int),0,wd-1)].mean(1)
    else: c=z['col'][I].astype(float).mean(1)
    g=(c[:,1]-np.maximum(c[:,0],c[:,2]))/np.maximum(c[:,1],1e-4); bark=(~L[I]).sum(1)>=2; f=np.flatnonzero(bark)
    E=np.concatenate([np.sort(J[f][:,[0,1]],1),np.sort(J[f][:,[1,2]],1),np.sort(J[f][:,[2,0]],1)]); t=np.tile(np.arange(len(f)),3); o=np.lexsort((E[:,1],E[:,0])); E=E[o]; t=t[o]; s=(E[1:]==E[:-1]).all(1); x,y=t[:-1][s],t[1:][s]; nc,l=connected_components(coo_matrix((np.ones(len(x)),(x,y)),shape=(len(f),)*2),False)
    A=np.bincount(l,a[f],nc); G=np.bincount(l,a[f]*g[f],nc)/np.maximum(A,1e-9); back=0; rows=[]
    for q in np.argsort(-A)[:40]:
        m=f[l==q]; Y=P[J[m]] if False else T[m].reshape(-1,3); S=np.einsum('ti,tj->ij',n[m]*a[m][:,None],n[m])/a[m].sum(); ev=np.linalg.eigvalsh(S); rows.append((A[q].round(2),G[q].round(2),(ev[2]-ev[1]).round(2),np.linalg.norm(Y.max(0)-Y.min(0)).round(2),Y.mean(0).round(1).tolist()))
    print(k,'patches',nc,'of bark skin',A.sum().round(1)); 
    for r in rows[:14]: print('   m2 %.2f green %.2f flat %.2f long %.2f at %s'%r)
    # a green patch that is not the tree's own trunk and limbs (the largest) goes back to the leaves
    big=np.argmax(A); gone=[q for q in range(nc) if q!=big and G[q]>0.16]; m=np.isin(l,gone); vv=np.unique(I[f[m]]); keep=np.zeros(len(L),bool); keep[np.unique(I[f[~m]])]=True; ch=vv[~keep[vv]&~L[vv]]; L[ch]=True; print('   back to the leaves',len(gone),'patches',a[f][m].sum().round(2),'m2,',len(ch),'corners; bark corners now',int((~L).sum())); np.save(D+k+'-leaf.npy',L) if 'write' in sys.argv else None
