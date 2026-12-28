"""cutline.py: where cloth ends and skin begins on a made body: the cheapest line round the neck and each arm that lies in the valley under the cloth's edge, the paint only its adviser"""
import sys,time; sys.path.insert(0,'.'); import glb,inv,view,soft,numpy as np,cv2
from lab import skinlike,A
from scipy.sparse import csr_matrix,coo_matrix
from scipy.sparse.csgraph import maximum_flow,breadth_first_order,connected_components,dijkstra
def weld(X): k=np.round(X*2e5).astype(np.int64); u,iv=np.unique(k,axis=0,return_inverse=True); iv=iv.ravel(); P=np.zeros((len(u),3)); P[iv]=X; return iv,P
def faces(M):
    inv.prep(M); X=M['X0']; iv,P=weld(X); F=iv[M['idx']]; n=len(F); E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); f=np.tile(np.arange(n),3); s=np.sort(E,1); key=s[:,0].astype(np.int64)*len(P)+s[:,1]; o=np.argsort(key,kind='stable'); k=key[o]; same=np.nonzero(k[1:]==k[:-1])[0]; a,b=f[o[same]],f[o[same+1]]; e=s[o[same]]; return F,P,a,b,e
def valley(P,F,a,b,e,r=.0045):
    """how sharply the surface folds inward across each edge, read over some millimetres: normals averaged over their neighbours"""
    c=P[F].mean(1); q=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]); ar=np.linalg.norm(q,axis=1)/2; vn=np.zeros_like(P)
    for k in range(3): np.add.at(vn,F[:,k],q)
    vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-20; fn=vn[F].mean(1); fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-20; d=c[b]-c[a]; L=np.linalg.norm(d,axis=1)+1e-9; kap=-((fn[b]-fn[a])*d).sum(1)/L**2; return kap,np.linalg.norm(P[e[:,0]]-P[e[:,1]],axis=1),ar,c
def cut(M,r,parts=('neck','LeftArm','RightArm'),k0=90.,wd=.35,floor=.02,verbose=1):
    F,P,a,b,e=faces(M); wind=np.sign((P[F[:,0]]*np.cross(P[F[:,1]]-P.mean(0),P[F[:,2]]-P.mean(0))).sum()+1e-30); kap,Le,ar,c=valley(P,F,a,b,e); 
    if ((np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])*(P[F].mean(1)-P.mean(0))).sum(1)).sum()<0: kap=-kap
    J=M['joints']; ix=J.index; G=M['G0']; j=lambda n:G[ix(n)][:3,3]; rf=np.clip(r[M['idx']].mean(1),-4,4)/4; lab=rf>0; out=np.where(rf>0,1,0).astype(np.int8); roi=np.zeros(len(F),bool); info={}
    from scipy.spatial import cKDTree
    for part in parts:
        if part=='neck': y=j('neck')[1]; cen=j('neck'); reg=(np.linalg.norm((c-cen)*[1,1,1],axis=1)<.17)&(c[:,1]>y-.13)&(c[:,1]<y+.09); sk=reg&(c[:,1]>y+.055)&(np.hypot(c[:,0]-cen[0],c[:,2]-cen[2])<.075); cl=reg&(np.linalg.norm(c-cen,axis=1)>.155)&(c[:,1]<y+.02)
        else: p0,p1=j(part),j(part.replace('Arm','ForeArm')); u=(p1-p0)/np.linalg.norm(p1-p0); t=(c-p0)@u; L=np.linalg.norm(p1-p0); rad=np.linalg.norm(c-p0-t[:,None]*u,axis=1); reg=(t>L*.25)&(t<L*1.25)&(rad<.085); sk=reg&(t>L*1.12); cl=reg&(t<L*.33)
        # only what hangs together with the part
        m=np.nonzero(reg)[0]; loc=-np.ones(len(F),int); loc[m]=np.arange(len(m)); q=(loc[a]>=0)&(loc[b]>=0); la,lb=loc[a[q]],loc[b[q]]; n=len(m); kp=kap[q]; cap=Le[q]*100*(floor+(1-floor)/(1+(np.maximum(kp,0)/k0)**2)); d=rf[m]*ar[m]*1e4*wd
        SC=2000; S,T=n,n+1; big=10**7; cs=np.where(sk[m],big,np.where(d>0,d*SC,0)).astype(np.int64); ct=np.where(cl[m]&~sk[m],big,np.where(d<0,-d*SC,0)).astype(np.int64); w=np.maximum((cap*SC).astype(np.int64),1)
        R=np.concatenate([la,lb,np.full(n,S),np.arange(n)]); C_=np.concatenate([lb,la,np.arange(n),np.full(n,T)]); V=np.concatenate([w,w,cs,ct]); g=coo_matrix((V,(R,C_)),shape=(n+2,n+2)).tocsr(); g.sum_duplicates(); g=csr_matrix((np.minimum(g.data,2**31-2).astype(np.int32),g.indices,g.indptr),shape=g.shape); t0=time.time(); res=maximum_flow(g,S,T); rs=(g-res.flow).tocsr(); rs.data[rs.data<0]=0; rs.eliminate_zeros(); seen=breadth_first_order(rs,S,return_predecessors=False); side=np.zeros(n+2,bool); side[seen]=True; out[m]=side[:n]; roi|=reg
        cu=side[la]!=side[lb]; info[part]=(cu.sum(),Le[q][cu].sum()*100,np.median(kp[cu])); 
        if verbose: print('  ',part,n,'faces',round(time.time()-t0,1),'s; the line',round(Le[q][cu].sum()*100,1),'cm, its middle fold',round(np.median(kp[cu])),'1/m; painted otherwise',round(ar[m][(rf[m]>0)!=side[:n]].sum()*1e4,1),'cm2')
    return out,roi,rf,(F,P,a,b,e,kap,Le,ar,c)
if __name__=='__main__':
    rows=[]; view.shot
    for k in sys.argv[1:] or ['p53lilyh','p54ryanh','p54meilingh','p53desmondh','p54bennyh','p54roseh','p54jasonh']:
        M=glb.load(A+k+'.glb'); r,C=skinlike(M); print(k); L,roi,rf,_=cut(M,r); I=M['idx']; col=np.zeros((len(M['pos']),3)); 
        # a face's own colour: drawn by splitting nothing: the tint of its three corners set by face in an unwelded copy
        U={**M,'idx':np.arange(len(I)*3).reshape(-1,3)}; f=I.ravel(); U['pos']=M['pos'][f]; U['nrm']=M['nrm'][f]; U['uv']=M['uv'][f]; U['w']=M['w'][f]; U['j']=M['j'][f]; base=np.where(L[:,None]==1,[60.,120.,230.],[200.,120.,90.]); wrong=((rf>0)!=(L==1))&roi; base[wrong]=np.where(L[wrong][:,None]==1,[60.,240.,250.],[240.,60.,220.]); t=np.repeat(base,3,0)
        row=[view.shot(U,None,0,az,'neck',.30,off=(0,-.03,0),W=520,H=520,el=el,mode='tint',tint=t) for az,el in ((0,25),(65,22),(-65,22),(180,30))]+[view.shot(U,None,0,az,b,.22,off=(0,.10,0),el=-12,W=520,H=520,mode='tint',tint=t) for az,b in ((60,'LeftForeArm'),(-60,'RightForeArm'))]; im=np.concatenate(row,1); cv2.putText(im,k+' yellow: skin painted as cloth; pink: cloth painted as skin',(8,20),0,.6,(255,255,255),1); rows.append(im)
    cv2.imwrite('cutl.jpg',np.concatenate(rows,0),[1,90])
