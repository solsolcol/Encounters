import sys,numpy as np,cv2,json; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from load import Head
from scipy.spatial import cKDTree; from scipy.sparse import csr_matrix; from scipy.sparse.csgraph import connected_components
def soup(h):
    V=[];U=[];N=[];T=[];W=[];o=0
    for p in ('body','face'): q=h.P[p]; V.append(q['pos']); U.append(q['uv']); N.append(q['nor']); T.append(q['ix'].astype(np.int64)+o); W.append(np.full(len(q['pos']),p=='face')); o+=len(q['pos'])
    return np.vstack(V),np.vstack(U),np.vstack(N),np.vstack(T),np.concatenate(W)
def basis(a,y): a=a/1.1; y=(y-760)/30; return np.stack([a**i*y**j for i in range(5) for j in range(4) if i+j<6],1)
class Brow:      # the forehead under a fringe, round the head's own axis
    def __init__(s,V,C,cx,cz,y0=733,y1=800,amax=1.12,skinL=None):
        s.cx,s.cz=cx,cz; a,r=s.polar(V); m=(np.abs(a)<amax)&(V[:,1]>y0)&(V[:,1]<y1)&(r>60); 
        k=np.stack([np.round(a[m]/0.022),np.round(V[m,1]/2.0)],1).astype(int); i=np.where(m)[0]; o=np.lexsort((r[i],k[:,1],k[:,0])); i=i[o]; k=k[o]; f=np.r_[True,(np.diff(k,axis=0)!=0).any(1)]; i=i[f]; s.cells=i
        w=np.ones(len(i),bool); A=basis(a[i],V[i,1]); 
        for it in range(40):
            c,*_=np.linalg.lstsq(A[w]*1.0,r[i][w],rcond=None); e=r[i]-A@c; t=np.quantile(e[w],0.80) if it<12 else 0.45+0.6*max(0,(25-it)/13); w2=(e<max(t,0.4))&(e>-3.0); 
            if (w2==w).all() and it>25: break
            w=w2
        s.c=c; s.used=i[w]; s.res=e
        s.rng=(a[i[w]].min(),a[i[w]].max(),V[i[w],1].min(),V[i[w],1].max())
    def polar(s,V): x=V[:,0]-s.cx; z=V[:,2]-s.cz; return np.arctan2(x,z),np.hypot(x,z)
    def off(s,V): a,r=s.polar(V); return r-basis(np.clip(a,-1.15,1.15),np.clip(V[:,1],728,806))@s.c
if __name__=='__main__':
    h=Head(); V,U,N,T,F=soup(h); L=h.P['lid']['pos']; mx=np.median(L[:,0]); cx=(L[L[:,0]>mx][:,0].mean()+L[L[:,0]<=mx][:,0].mean())/2; print('middle',cx)
    B=Brow(V,None,cx,5.0); print('cells',len(B.cells),'used',len(B.used),'range',np.round(B.rng,2),'res of used',np.round(np.quantile(B.res[np.isin(B.cells,B.used)],[0,.05,.5,.95,1]),2))
    d=np.load('hair/front.npz'); Z,I,BB=d['Z'],d['I'],d['B']; keep=(V[T][:,:,1].max(1)>700)&(V[T][:,:,2].max(1)>20); TT=T[keep]; m=I>=0; P=(V[TT[I]]*BB[...,None]).sum(2); o=np.zeros(I.shape); o[m]=B.off(P[m]); o[~m]=np.nan
    D=cv2.applyColorMap(np.clip((np.nan_to_num(o)+2)/8*255,0,255).astype(np.uint8),cv2.COLORMAP_TURBO); C=cv2.imread('pic/fr-paint.png'); q=(o>0.7); e=cv2.morphologyEx(q.astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8)); C2=C.copy(); C2[e>0]=(0,255,0); cv2.imwrite('pic/fr-seg.png',np.vstack([D,C2])); print(np.nanquantile(o,[.01,.1,.5,.9]))
