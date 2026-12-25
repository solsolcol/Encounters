# transfer.py <who> · THE 53 MOVEMENTS IN THIS HEAD'S OWN PROPORTIONS (deformation transfer, Sumner and Popovic 2004, on the shared skin): each triangle of the kit's skin turns, stretches and shears
#   as the kit's own does; the skin is put together again on the head's form. out: move-<who>.npz: D (53, 11248, 3) metres on the fitted skin
import sys,time; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ictlib import *; import scipy.sparse as sp, scipy.sparse.linalg as spl; from scipy.spatial import cKDTree
def mls(Y,Z,idx,src,k=30):                            # the hidden places carried by their open neighbours: each by the turn and scale those neighbours took
    tr=cKDTree(Y[src]); d,q=tr.query(Y[idx],k=k); out=Z[idx].copy()
    for i,(di,qi) in enumerate(zip(d,q)):
        a,b=Y[src[qi]],Z[src[qi]]; w=1/(di**2+1e-7); w/=w.sum(); ma,mb=w@a,w@b; A,B=a-ma,b-mb; U,s,Vt=np.linalg.svd((w[:,None]*B).T@A); S=np.eye(3); S[2,2]=np.sign(np.linalg.det(U@Vt)); R=U@S@Vt; sc=(s*np.diag(S)).sum()/max((w[:,None]*A*A).sum(),1e-15); out[i]=mb+np.clip(sc,0.7,1.35)*R@(Y[idx[i]]-ma)
    return out
def main(who):
    t0=time.time(); z=np.load(F+'/fit-%s.npz'%who); s,R,t=float(z['s']),z['R'],z['t']; X=s*(NEU*0.01)@R.T+t; W=z['W'].copy(); Y=z['Y']; n9=14062; shut=np.zeros(n9); shut[:9409]=np.load(F+'/ict/shut.npy'); hid=np.where(shut[:9409]>0.42)[0]; op=np.where((shut[:9409]<0.3))[0]; W[hid]=mls(Y,W,hid,op); W[11248:n9]=mls(Y,W,np.arange(11248,n9),op)
    T=part('face','head','socket','eyeSL','eyeSR'); 
    def frame(V): e1=V[T[:,1]]-V[T[:,0]]; e2=V[T[:,2]]-V[T[:,0]]; n=np.cross(e1,e2); n/=np.sqrt(np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-16)); return np.stack([e1,e2,n],2)
    Fr=frame(X); ok=np.abs(np.linalg.det(Fr))>1e-14; Fi=np.zeros_like(Fr); Fi[ok]=np.linalg.inv(Fr[ok]); Fi[~ok]=0
    # the skin's own matrix on the head's form
    P=W[T]; ct=[]; 
    for a,b,c in ((1,2,0),(2,0,1),(0,1,2)): u=P[:,a]-P[:,c]; v=P[:,b]-P[:,c]; q=(u*v).sum(1)/np.maximum(np.linalg.norm(np.cross(u,v),axis=1),1e-14); ct.append(np.clip(q,0.05,6)/2)            # ct[k]: the weight of the edge facing corner k
    I,J,Q=[],[],[]
    for k,(a,b) in enumerate(((1,2),(2,0),(0,1))): I+=[T[:,a],T[:,b]]; J+=[T[:,b],T[:,a]]; Q+=[ct[k],ct[k]]
    A=sp.csr_matrix((np.concatenate(Q),(np.concatenate(I),np.concatenate(J))),shape=(n9,n9)); L=sp.diags(np.asarray(A.sum(1)).ravel())-A
    hold=(NEU[:n9,2]<0.5)|(NEU[:n9,1]<-13.5); eps=np.where(hold,1e2,2e-4); used=np.zeros(n9,bool); used[T.ravel()]=True; eps[~used]=1; lu=spl.splu(sp.csc_matrix(L+sp.diags(eps)),permc_spec='MMD_AT_PLUS_A',options=dict(SymmetricMode=True),diag_pivot_thresh=0.0); D=np.zeros((len(ENAME),n9,3),np.float32)
    for i,nm in enumerate(ENAME):
        E=s*(EXP[i][:n9].astype(float)*0.01)@R.T; Js=frame(X[:n9]+E)@Fi; Js[~ok]=np.eye(3); rhs=np.zeros((n9,3))
        for k,(a,b) in enumerate(((1,2),(2,0),(0,1))): e=P[:,a]-P[:,b]; q=ct[k][:,None]*np.einsum('tij,tj->ti',Js,e); np.add.at(rhs,T[:,a],q); np.add.at(rhs,T[:,b],-q)
        rhs+=eps[:,None]*(W[:n9]+np.where(hold[:,None],0,E)); D[i]=lu.solve(rhs)-W[:n9]
    np.savez(F+'/move-%s.npz'%who,D=D[:,:11248],Dm=D[:,11248:],W=W); m=np.linalg.norm(D,axis=2).max(1)*1000; k=np.linalg.norm(EXP[:,:n9],axis=2).max(1)*10*s; print(who,'53 movements in %.1f s; the most each moves, mm (the kit\'s own, scaled):'%(time.time()-t0)); print('  ',' '.join('%s %.1f(%.1f)'%(n,a,b) for n,a,b in zip(ENAME,m,k)))
if __name__=='__main__':
    for w in sys.argv[1:]: main(w)
