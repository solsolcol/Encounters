# leafmask.py <key> ... : which corners of a tree's model are leaf and which are bark, by its shape (a leaf is a flat thing with two sides close together, a branch is round) and its paint; kept in pic/dump/<key>-leaf.npy; a picture of it in pic/dump/<key>-leaf.png
import sys,numpy as np,cv2
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix,diags
from scipy.sparse.csgraph import connected_components
D='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/dump/'; SIZE={'w54rain':12.7,'w54rainhd':12.7,'w54rainfar':12.7,'w54ang':1.37,'w54anghd':1.37,'w54angfar':1.37,'w54tree':1.0,'w54treefar':1.0}
lin=lambda c: np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)
def view(P,I,C,az,W=900,H=900,box=None):      # (a plain picture: triangles far to near, flat colour and a little shade)
    a=np.radians(az); R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); Q=P@R.T; T=Q[I]; n=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9); sh=0.55+0.45*np.abs(n[:,2]); lo,hi=(Q.min(0),Q.max(0)) if box is None else box; k=min(W/(hi[0]-lo[0]),H/(hi[1]-lo[1]))*0.98
    im=np.full((H,W,3),40,np.uint8); o=np.argsort(T[:,:,2].mean(1)); xy=np.stack([(T[...,0]-(lo[0]+hi[0])/2)*k+W/2,H-(T[...,1]-lo[1])*k-4],-1); 
    for t in o: cv2.fillConvexPoly(im,np.round(xy[t]*8).astype(np.int32),tuple(int(v) for v in np.clip(C[t]*sh[t],0,255)[::-1]),cv2.LINE_AA,3)
    return im
for key in sys.argv[1:]:
    z=np.load(D+key+'.npz'); P=z['pos'].astype(np.float64)*SIZE[key]; I=z['idx'].astype(np.int64); _,w=np.unique(np.round(z['pos'],5),axis=0,return_inverse=True); w=w.ravel(); J=w[I]; nw=w.max()+1; Pw=np.zeros((nw,3)); Pw[w]=P
    T=P[I]; cr=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]); ar=np.linalg.norm(cr,axis=1)/2; N=cr/np.maximum(2*ar[:,None],1e-12)
    # paint: how green, each triangle by seven of its points, in linear light
    if 'pic' in z.files:
        pic=lin(z['pic'].astype(np.float64)/255); h,wd=pic.shape[:2]; uv=z['uv'][I]; B=np.array([[1,0,0],[0,1,0],[0,0,1],[1/3,1/3,1/3],[.5,.5,0],[0,.5,.5],[.5,0,.5]])*0.86+0.14/3; u=np.einsum('bk,tkc->tbc',B,uv); c=pic[np.clip((u[...,1]*h).astype(int),0,h-1),np.clip((u[...,0]*wd).astype(int),0,wd-1)]
    else: c=z['col'][I].astype(np.float64)
    m=c.mean(1); g=(m[:,1]-np.maximum(m[:,0],m[:,2]))/np.maximum(m[:,1],1e-4)
    # shape: points strewn over the whole skin, and what stands within a hand's breadth of each triangle
    rs=np.random.RandomState(5); n=min(900000,max(200000,int(ar.sum()*1500))); t=rs.choice(len(I),n,p=ar/ar.sum()); r=rs.rand(n,2); s=np.sqrt(r[:,0]); X=T[t,0]*(1-s)[:,None]+T[t,1]*(s*(1-r[:,1]))[:,None]+T[t,2]*(s*r[:,1])[:,None]; tr=cKDTree(X); C0=T.mean(1); K=72; far='far' in key
    R=0.13 if not far else 0.30; dd,ii=tr.query(C0,K,distance_upper_bound=R,workers=4); ok=np.isfinite(dd); ii=np.where(ok,ii,0); Nn=N[t][ii]; W=ok[...,None].astype(float); cnt=np.maximum(ok.sum(1),1); S=np.einsum('tki,tkj->tij',Nn*W,Nn)/cnt[:,None,None]; ev=np.linalg.eigvalsh(S); flat=ev[:,2]-ev[:,1]; opp=((np.einsum('tki,ti->tk',Nn,N)<-0.5)&ok).sum(1)/cnt; leafy=np.clip(flat*1.4,0,1)*np.clip(opp*3.2,0,1)
    sc=0.55*np.clip((g-0.02)/0.30,0,1)+0.60*leafy-0.05
    # smoothed over the skin itself, by area
    F=np.repeat(np.arange(len(I)),3); V=J.ravel(); M=coo_matrix((np.repeat(np.maximum(ar,1e-7),3),(V,F)),shape=(nw,len(I))).tocsr(); M=diags(1/np.maximum(np.asarray(M.sum(1)).ravel(),1e-12))@M; Mt=coo_matrix((np.full(len(V),1/3),(F,V)),shape=(len(I),nw)).tocsr(); s1=sc.copy()
    for _ in range(5): s1=0.45*s1+0.55*(Mt@(M@s1))
    L=s1>0.46
    # islands: a patch of one kind smaller than so much skin goes with what is round it
    E=np.concatenate([np.sort(J[:,[0,1]],1),np.sort(J[:,[1,2]],1),np.sort(J[:,[2,0]],1)]); tid=np.tile(np.arange(len(I)),3); o=np.lexsort((E[:,1],E[:,0])); Eo=E[o]; to=tid[o]; same=(Eo[1:]==Eo[:-1]).all(1); a,b=to[:-1][same],to[1:][same]
    for _ in range(3):
        k=L[a]==L[b]; gph=coo_matrix((np.ones(k.sum()*2),(np.r_[a[k],b[k]],np.r_[b[k],a[k]])),shape=(len(I),)*2); nc,lb=connected_components(gph,False); A=np.bincount(lb,ar,nc); tot=ar.sum(); small=A<(0.10 if not far else 0.6); touch=np.zeros(nc,bool); touch[lb[a[~k]]]=True; touch[lb[b[~k]]]=True; flip=small&touch; L=np.where(flip[lb],~L,L)
    # a shard that hangs on a limb by its own skin was averaged with the limb: what is plainly leaf by itself (flat, two-sided, green) and of some size is leaf
    s2=sc.copy()
    for _ in range(1): s2=0.6*s2+0.4*(Mt@(M@s2))
    c2=(~L)&(s2>0.66)&(g>0.16); k=c2[a]&c2[b]; gph=coo_matrix((np.ones(k.sum()*2),(np.r_[a[k],b[k]],np.r_[b[k],a[k]])),shape=(len(I),)*2); nc,lb=connected_components(gph,False); A=np.bincount(lb,ar*c2,nc); more=c2&(A[lb]>0.05); print('   shards on limbs given back to the leaves: m2',ar[more].sum().round(2),'of bark',ar[~L].sum().round(1)); L=L|more
    vw=np.zeros(nw); va=np.zeros(nw); np.add.at(vw,V,np.repeat(np.maximum(ar,1e-7)*L,3)); np.add.at(va,V,np.repeat(np.maximum(ar,1e-7),3)); leaf=(vw/np.maximum(va,1e-12)>0.5)[w]; np.save(D+key+'-leaf.npy',leaf)
    fl=L; print(key,'leaf share of faces',round(fl.mean(),3),'of skin',round(ar[fl].sum()/ar.sum(),3),'corners',round(leaf.mean(),3),'skin m2',round(ar.sum(),1),'old rule cuts of bark: green>0.2',round(ar[(~fl)&(g>0.2)].sum()/max(ar[~fl].sum(),1e-9),3),'leaf not green',round(ar[fl&(g<0.2)].sum()/max(ar[fl].sum(),1e-9),3))
    col=np.clip(m**(1/2.2)*255*1.5,0,255); lab=np.where(L[:,None],[60,190,60],[200,140,90]).astype(float); lab[more]=[250,60,200]; box=None
    top=view(P,I,col,20); bot=view(P,I,lab,20); hi=P.max(0); lo=P.min(0); mid=(lo+hi)/2; zb=(np.array([mid[0]-2.6,0.0,0]),np.array([mid[0]+2.6,5.2,0])); cv2.imwrite(D+key+'-leaf.png',np.vstack([np.hstack([top,bot]),np.hstack([view(P,I,col,20,box=zb),view(P,I,lab,20,box=zb)])]))
