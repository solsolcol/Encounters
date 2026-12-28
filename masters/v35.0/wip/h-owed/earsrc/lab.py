# lab.py: every triangle near a border told what it IS by its shape and its paint together (a cut that is cheap along an inward fold, dear across a smooth surface)
import sys,json,numpy as np,time
from PIL import Image
from scipy.sparse import coo_matrix,csr_matrix
from scipy.sparse.csgraph import maximum_flow,breadth_first_order
D=sys.argv[1]; U=830.0; M=np.load(D+'/mesh.npz'); P,T,UV,TW=M['P'],M['T'],M['UV'],M['TW']; sheet=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); hh,ww=sheet.shape[:2]
C=P[T].mean(1); N=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])*U*U/2; area=np.linalg.norm(N,axis=1); N/=area[:,None]+1e-12
def box(x0,x1,y0,y1,z0,z1): return (C[:,0]>x0)&(C[:,0]<x1)&(C[:,1]>y0)&(C[:,1]<y1)&(C[:,2]>z0)&(C[:,2]<z1)
REG={'earL':box(0.050,0.13,0.765,0.885,-0.075,0.035),'earR':box(-0.13,-0.050,0.765,0.885,-0.075,0.035),'hem':box(-0.16,0.16,0.575,0.745,-0.17,0.06)}
def samples(t):
    out=[]; 
    for a,b in ((1/3,1/3),(0.6,0.2),(0.2,0.6),(0.2,0.2),(0.8,0.1),(0.1,0.8),(0.1,0.1)):
        u=UV[t[:,0]]*a+UV[t[:,1]]*b+UV[t[:,2]]*(1-a-b); out.append(sheet[np.clip((u[:,1]*hh).astype(int),0,hh-1),np.clip((u[:,0]*ww).astype(int),0,ww-1)])
    return np.stack(out,1)
def cls(c):      # how much each colour looks like hair, skin, cloth: 0 to 1
    L=c@np.array([.299,.587,.114]); rb=c[...,0]-c[...,2]; hair=np.clip((95-L)/35,0,1); br=1-hair; skin=br*np.clip((rb-22)/22,0,1); cloth=br*np.clip((44-rb)/22,0,1); return np.stack([hair,skin,cloth],-1)
res={}
for name,m in REG.items():
    t0=time.time(); ids=np.where(m)[0]; t=T[ids]; tw=TW[ids]; n=len(ids); S=cls(samples(t)).mean(1); a=area[ids]
    e=np.concatenate([tw[:,[0,1]],tw[:,[1,2]],tw[:,[2,0]]]); f=np.tile(np.arange(n),3); e.sort(1); k=e[:,0]*(TW.max()+1)+e[:,1]; o=np.argsort(k,kind='stable'); k,f,e=k[o],f[o],e[o]; s=np.where(k[1:]==k[:-1])[0]; i,j=f[s],f[s+1]; ev=e[s]
    wp=np.zeros((TW.max()+1,3)); wp[tw.ravel()]=P[t.ravel()]; Lm=np.linalg.norm(wp[ev[:,0]]-wp[ev[:,1]],axis=1)*U
    ni,nj=N[ids][i],N[ids][j]; d=(C[ids][j]-C[ids][i]); d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-12; bend=np.degrees(np.arccos(np.clip((ni*nj).sum(1),-1,1))); inward=((ni*d).sum(1)>0); con=np.where(inward,bend,0)     # inward: the neighbour stands in front of this one's plane
    w=Lm*(0.02+0.98*np.exp(-(con/12.0)**1.0)); lam=float(sys.argv[2]) if len(sys.argv)>2 else 0.05
    K_=3 if name=='hem' else 2; un=(1-S[:,:K_])*a[:,None]*lam*1.0; lab=S[:,:K_].argmax(1); SC=2000
    def energy(l): return un[np.arange(n),l].sum()+w[l[i]!=l[j]].sum()
    best=energy(lab)
    for it in range(3):
        ch=False
        for al in range(K_):
            # alpha expansion: source side = keep, sink side = take alpha
            src,snk=n,n+1; r=[];c_=[];v=[]; D0=un[np.arange(n),lab].copy(); D1=un[:,al].copy(); D0[lab==al]=1e6
            same=lab[i]==lab[j]; E00=np.where(same,0,w); E01=w*(lab[i]!=al); E10=w*(lab[j]!=al)       # Potts, regular: E00+0<=E01+E10
            # E(x)= a + b x_i + c x_j + d (1-x_i) x_j ; x=1 means takes alpha
            A_=E00; Ci=E10-A_; Cj=0-E10; q=E01+E10-A_-0
            D1i=np.zeros(n); D0i=np.zeros(n); np.add.at(D1i,i,Ci); np.add.at(D1i,j,Cj)
            tot=D1+D1i-D0; cs=np.where(tot>0,tot,0); ct=np.where(tot<0,-tot,0)   # x=1 costs tot: edge source->i cut when i on the sink side (x=1)
            r=np.concatenate([np.full(n,src),np.arange(n),i]); c_=np.concatenate([np.arange(n),np.full(n,snk),j]); v=np.concatenate([cs,ct,q]); v=np.minimum(np.round(v*SC),2**30-1).astype(np.int32); keep=v>0
            G=coo_matrix((v[keep],(r[keep],c_[keep])),shape=(n+2,n+2)).tocsr(); fl=maximum_flow(G,src,snk,method='dinic'); R=G-fl.flow; R.data[R.data<0]=0; R.eliminate_zeros(); reach=breadth_first_order(R,src,return_predecessors=False); x=np.ones(n+2,bool); x[reach]=False; nl=np.where(x[:n],al,lab); en=energy(nl)
            if en<best-1e-3: best=en; lab=nl; ch=True
        if not ch: break
    pc=S.argmax(1); print(name,n,'triangles;',[int((lab==q_).sum()) for q_ in range(K_)],'; paint against shape: triangles',int((pc!=lab).sum()),'area mm2',round(float(a[pc!=lab].sum())),'; energy',round(float(best)),'; s',round(time.time()-t0,1)); res[name+'_ids']=ids; res[name+'_lab']=lab
np.savez(D+'/lab.npz',**res)
