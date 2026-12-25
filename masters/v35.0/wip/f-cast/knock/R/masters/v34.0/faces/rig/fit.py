# fit.py <who> · THE KIT'S FACE LAID OVER ONE OF OUR HEADS (road A's carrier and road B's skin): 1 placed by the 478 points, 2 its form found among 100 identity shapes, 3 its skin drawn onto the head's own
#   out: fit-<who>.npz: W (the kit's whole head, in metres, in the head's form), how it was placed, how near it lies
import sys, time; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ictlib import *; import scipy.sparse as sp, scipy.sparse.linalg as spl; from scipy.spatial import cKDTree
FEAT=float(os.environ.get("FEAT","4e-4"))                                              # how hard a feature's point holds against the skin's stiffness (kg/s2 in all but name: its weight beside a square metre of skin)
def umeyama(A,B,w):
    w=w/w.sum(); ma,mb=(w[:,None]*A).sum(0),(w[:,None]*B).sum(0); a,b=A-ma,B-mb; U,D,Vt=np.linalg.svd((w[:,None]*b).T@a); S=np.eye(3); S[2,2]=np.sign(np.linalg.det(U@Vt)); R=U@S@Vt; s=(D*np.diag(S)).sum()/(w[:,None]*a*a).sum(); return s,R,mb-s*R@ma
def closest(P,tree,VT,TT,TN,k=14):                    # the nearest place on the triangles whose middles are nearest: point, triangle, barycentric
    _,c=tree.query(P,k=k); best=np.full(len(P),9.0); bq=np.zeros((len(P),3)); bt=np.zeros(len(P),int); bb=np.zeros((len(P),3))
    for j in range(k):
        t=c[:,j]; a,b,cc_=VT[TT[t,0]],VT[TT[t,1]],VT[TT[t,2]]; ab,ac,ap=b-a,cc_-a,P-a; d1,d2=(ab*ap).sum(1),(ac*ap).sum(1); bp=P-b; d3,d4=(ab*bp).sum(1),(ac*bp).sum(1); cp=P-cc_; d5,d6=(ab*cp).sum(1),(ac*cp).sum(1)
        va,vb,vc=d3*d6-d5*d4,d5*d2-d1*d6,d1*d4-d3*d2; den=np.where(np.abs(va+vb+vc)<1e-20,1e-20,va+vb+vc); v,w=vb/den,vc/den
        # the regions of a triangle, vectorised
        v=np.where((d1<=0)&(d2<=0),0,v); w=np.where((d1<=0)&(d2<=0),0,w); m=(d3>=0)&(d4<=d3); v=np.where(m,1,v); w=np.where(m,0,w); m=(d6>=0)&(d5<=d6); v=np.where(m,0,v); w=np.where(m,1,w)
        m=(vc<=0)&(d1>=0)&(d3<=0); v=np.where(m,d1/np.where(np.abs(d1-d3)<1e-20,1e-20,d1-d3),v); w=np.where(m,0,w); m=(vb<=0)&(d2>=0)&(d6<=0); w=np.where(m,d2/np.where(np.abs(d2-d6)<1e-20,1e-20,d2-d6),w); v=np.where(m,0,v)
        m=(va<=0)&((d4-d3)>=0)&((d5-d6)>=0); ww=(d4-d3)/np.where(np.abs((d4-d3)+(d5-d6))<1e-20,1e-20,(d4-d3)+(d5-d6)); w=np.where(m,ww,w); v=np.where(m,1-ww,v)
        q=a+v[:,None]*ab+w[:,None]*ac; d=np.linalg.norm(P-q,axis=1); k_=d<best; best[k_]=d[k_]; bq[k_]=q[k_]; bt[k_]=t[k_]; bb[k_]=np.stack([1-v-w,v,w],1)[k_]
    return bq,bt,bb,best
def target(h):                                        # the head's own skin: both pieces, the triangles painted as skin (hair, cloth and the eyes' paint left out)
    Vs,Ts,Us,n=[],[],[],0
    for p in ('face','body'):
        q=h.P[p]; Vs.append(q['pos'].astype(float)*h.SC); Ts.append(q['ix'].astype(np.int64)+n); Us.append(q['uv']); n+=len(q['pos'])
    V=np.vstack(Vs); T=np.vstack(Ts); U=np.vstack(Us); L=h.LMU*h.SC; c=V[T].mean(1); m=(c[:,1]>L[152,1]-0.09)&(c[:,1]<L[10,1]+0.06); T=T[m]; uv=U[T].mean(1); H_,W_=h.T.shape[:2]
    col=h.T[np.clip((uv[:,1]%1*H_).astype(int),0,H_-1),np.clip((uv[:,0]%1*W_).astype(int),0,W_-1)].astype(float)/255; skin=(col.max(1)>0.40)&(col[:,0]>col[:,2]*1.12); return V,T,skin,L
def main(who,quiet=False):
    t0=time.time(); h=head(who); V,T,skin,L=target(h); TN=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); ar=np.linalg.norm(TN,axis=1); TN/=np.maximum(ar[:,None],1e-15); c=V[T].mean(1)
    # what the kit is drawn to: skin only, and never the eyes' painted openings
    eye=np.zeros(len(T),bool)
    from matplotlib.path import Path
    for ids in ([33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7],[263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249]): p=L[ids][:,:2]; ce=p.mean(0); eye|=Path(ce+(p-ce)*1.06).contains_points(c[:,:2])&(c[:,2]>L[ids,2].min()-0.012)
    lipbox=(np.hypot((c[:,0]-L[13,0])/1.45,c[:,1]-L[13,1])<0.021)&(c[:,2]>L[61,2]-0.012); good=(skin|lipbox)&~eye&(ar>1e-12); GT=T[good]; GN=TN[good]; tree=cKDTree(V[GT].mean(1)); print('the head:',len(T),'triangles near the face,',len(GT),'of them skin')
    q=np.load(F+'/ict/mp478.npz'); ok=(q['tri'][:,0]>=0)&(q['tri'].max(1)<9409)&~np.isnan(L).any(1); ok[468:]=False; li=np.where(ok)[0]; tr,bw=q['tri'][li],q['w'][li]
    # (the lids' and the lips' own rims by the kit's published 68: on the drawing the face tool puts some of them on the eyeball)
    M68={36:33,37:160,38:158,39:133,40:153,41:144,42:362,43:385,44:387,45:263,46:373,47:380,60:78,61:81,62:13,63:311,64:308,65:402,66:14,67:178,48:61,54:291}; own=set(M68.values()); sh_=np.load(F+'/ict/shut.npy'); kp=~np.isin(li,list(own))&(sh_[tr].max(1)<0.30)      # (and none that the tool set on the inside of a nostril); li,tr,bw=li[kp],tr[kp],bw[kp]
    li=np.concatenate([li,np.array(list(M68.values()))]); vv=np.array([LM68[k] for k in M68]); tr=np.vstack([tr,np.stack([vv,vv,vv],1)]); bw=np.vstack([bw,np.tile([1.0,0,0],(len(vv),1))])
    OV=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
    lw=np.ones(len(li)); lw[np.isin(li,OV)]=0.15; EYL=[33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7,263,466,388,387,386,385,384,398,362,382,381,380,374,373,390,249]; LIP=[61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146,78,191,80,81,82,13,312,311,310,415,308,95,88,178,87,14,317,402,318,324]
    lw[np.isin(li,EYL)]=3; lw[np.isin(li,LIP)]=3; lw[np.isin(li,[1,2,98,327,4,129,358,168,6,197])]=2; lw[np.isin(li,[70,63,105,66,107,300,293,334,296,336,55,65,52,53,46,285,295,282,283,276])]=2.5
    X0=NEU*0.01; ID=IDM.astype(np.float64)*0.01; pick=lambda X: np.einsum('ij,ijk->ik',bw,X[tr]); a=np.zeros(100); GL=L[li]
    # 2 · the form: the points first, then the surface too
    fv=np.arange(9409); use=fv[(X0[fv,2]>0.025)&(X0[fv,1]>-0.105)]; T9=part('face'); Xc=X0.copy()
    for it in range(14):
        Xc=X0+np.tensordot(a,ID,1); s,R,t=umeyama(pick(Xc),GL,lw); Y=s*Xc@R.T+t
        A=[ (np.sqrt(lw)[:,None,None]*np.einsum('ij,mijk->imk',bw,s*ID[:,tr]@R.T).transpose(0,2,1)).reshape(-1,100)*(1.0 if it<4 else 0.5)]; b=[(np.sqrt(lw)[:,None]*(GL-(s*pick(X0)@R.T+t))).ravel()*(1.0 if it<4 else 0.5)]
        if it>=4:
            P=Y[use]; N=vnor(Y,T9)[use]; cq,ct,_,d=closest(P,tree,V,GT,GN,8); k=(d<(0.012 if it<8 else 0.007))&((GN[ct]*N).sum(1)>0.55); n=GN[ct[k]]; base=s*X0[use[k]]@R.T+t; A.append(0.35*np.einsum('ik,mik->im',n,(s*ID[:,use[k]]@R.T))); b.append(0.35*(n*(cq[k]-base)).sum(1))
        A=np.vstack(A); b=np.concatenate(b); lam=0.00022 if it<4 else 0.00016; a=np.linalg.solve(A.T@A+np.eye(100)*(lam**2)*len(b)/3,A.T@b)
    Xc=X0+np.tensordot(a,ID,1); s,R,t=umeyama(pick(Xc),GL,lw); Y=s*Xc@R.T+t; e=np.linalg.norm(pick(Y)-GL,axis=1)*1000; inner=lw>=1; print('2 · the form: scale %.3f, shapes used up to %.1f of their spread; the inner points %.2f mm off in the middle, %.2f at the 90th'%(s,np.abs(a).max(),np.median(e[inner]),np.percentile(e[inner],90)))
    P=Y[use]; _,_,_,d=closest(P,tree,V,GT,GN,8); print('   its skin off the head: middle %.2f mm, 90th %.2f'%(np.median(d)*1000,np.percentile(d,90)*1000))
    # 3 · the skin drawn onto the head's own: a displacement as smooth as can be, less and less stiff
    n9=11248; TA=part('face','head'); E=np.vstack([TA[:,[0,1]],TA[:,[1,2]],TA[:,[2,0]]]); 
    def lapl(Y):
        I,J,W=[],[],[]
        for p,q_,r in ((0,1,2),(1,2,0),(2,0,1)):
            u=Y[TA[:,p]]-Y[TA[:,r]]; v=Y[TA[:,q_]]-Y[TA[:,r]]; ct=(u*v).sum(1)/np.maximum(np.linalg.norm(np.cross(u,v),axis=1),1e-14); ct=np.clip(ct,0.05,5)/2; I+=[TA[:,p],TA[:,q_]]; J+=[TA[:,q_],TA[:,p]]; W+=[ct,ct]
        M=sp.csr_matrix((np.concatenate(W),(np.concatenate(I),np.concatenate(J))),shape=(n9,n9)); ar_=np.zeros(n9); aa=np.linalg.norm(np.cross(Y[TA[:,1]]-Y[TA[:,0]],Y[TA[:,2]]-Y[TA[:,0]]),axis=1)/6
        for k in range(3): np.add.at(ar_,TA[:,k],aa)
        return sp.diags(np.asarray(M.sum(1)).ravel())-M, np.maximum(ar_,1e-10)
    Lp,Ar=lapl(Y); B0=(Lp@sp.diags(1/Ar)@Lp); seam=np.unique(np.round(X0[:n9]/1e-6).astype(np.int64),axis=0,return_inverse=True)[1].reshape(-1)
    LM=sp.csr_matrix((bw.ravel(),(np.repeat(np.arange(len(li)),3),tr.ravel())),shape=(len(li),n9)); D=np.zeros((n9,3)); mouthIn=np.zeros(n9,bool)
    # the points of the kit that have a place on our head: not the insides of the nose, the lips' inner rims, the lids' inner rims (they fold away from the front)
    I9=sp.identity(n9,format='csc'); NY=Y[:n9]; gy=pick(Y); shut=np.ones(n9); shut[:9409]=np.clip((0.42-np.load(F+'/ict/shut.npy'))/0.2,0,1)      # (what is hidden in the nostrils, behind the lips and under the lids is not drawn to the surface: openmask.py)
    # (each point is drawn to the head's own surface along that surface's normal and is free to slide on it; the features hold it sideways: one small matrix for x, y and z alike)
    for it,(stiff,maxd,wl) in enumerate(((3e-7,0.012,1.0),(3e-7,0.010,1.0),(1e-7,0.008,1.0),(1e-7,0.007,1.0),(3e-8,0.006,1.0),(3e-8,0.005,1.0),(1e-8,0.005,1.0),(1e-8,0.004,1.0),(4e-9,0.004,1.0),(4e-9,0.004,1.0),(2e-9,0.003,1.0),(2e-9,0.003,1.0),(1.2e-9,0.003,1.0),(1.2e-9,0.003,1.0))):
        Z=NY+D; N=vnor(np.vstack([Z,Y[n9:]]),TA)[:n9]; cq,ct,_,d=closest(Z,tree,V,GT,GN,10); al=(GN[ct]*N).sum(1); k=(d<maxd)&(al>0.6)&(NY[:,1]>L[152,1]-0.045)&(N[:,2]>-0.35); wt=np.where(k,Ar,0.0)*np.clip((al-0.6)/0.3,0,1)*np.clip(1.6-d/maxd,0,1)*shut; n=GN[ct]; G=Z+n*((cq-Z)*n).sum(1)[:,None]
        lk=sp.diags(lw*FEAT*wl); M=sp.csc_matrix(sp.diags(wt)+LM.T@lk@LM+B0*stiff+I9*1e-12); lu=spl.splu(M,permc_spec='MMD_AT_PLUS_A',options=dict(SymmetricMode=True),diag_pivot_thresh=0.0); D=lu.solve(wt[:,None]*(G-NY)+LM.T@(lk@(GL-gy)))
    Z=Y.copy(); Z[:n9]+=D
    # the rest of the kit (mouth, teeth, eyes, lashes) goes with the skin nearest to it
    tr9=cKDTree(Y[:n9]); dd,kk=tr9.query(Y[n9:],k=12); w=1/(dd+1e-3)**2; Z[n9:]+=(D[kk]*w[...,None]).sum(1)/w.sum(1)[:,None]
    e=np.linalg.norm(pick(Z)-GL,axis=1)*1000; cq,ct,_,d=closest(Z[use],tree,V,GT,GN,12); N=vnor(Z,T9)[use]; fr=((GN[ct]*N).sum(1)>0.5); ev=(eyeD:=np.min([np.linalg.norm(Z[use][:,:2]-L[i][:2],axis=1) for i in (468,473)],0))>0.016
    print('3 · drawn on: its skin off the head: middle %.2f mm, 90th %.2f, 99th %.2f (away from the eyes); the inner points %.2f / %.2f mm'%(np.median(d[fr&ev])*1000,np.percentile(d[fr&ev],90)*1000,np.percentile(d[fr&ev],99)*1000,np.median(e[inner]),np.percentile(e[inner],90)))
    f0=np.cross(Y[T9[:,1]]-Y[T9[:,0]],Y[T9[:,2]]-Y[T9[:,0]]); f1=np.cross(Z[T9[:,1]]-Z[T9[:,0]],Z[T9[:,2]]-Z[T9[:,0]]); fl=(f0*f1).sum(1)<0; print('   triangles turned over in the drawing:',int(fl.sum()),'of',len(T9),'| %.1f s'%(time.time()-t0))
    if fl.any(): g=(X0[T9[fl]].mean(1)*1000); print('   where (on the kit, mm):',np.unique(np.round(g/8)*8,axis=0).astype(int).tolist()[:12])
    np.savez(F+'/fit-%s.npz'%who,W=Z,Y=Y,a=a,s=s,R=R,t=t); return h,Z
if __name__=='__main__': main(sys.argv[1])
