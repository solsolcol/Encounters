# roadb.py <who> <movement|rest> · THE OTHER ROAD, LOOKED AT: the kit's own face mesh in this head's form, wearing this head's own paint (read where each of its places touches the head), beside the head itself
import sys,time; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from expr import *; from ictlib import part,vnor,draw as kdraw; import fit as FT
from scipy.spatial import cKDTree
who=sys.argv[1]; h=head(who); z=np.load(F+'/move-%s.npz'%who); W=z['W'].astype(float); D=z['D'].astype(float); T=part('face','head'); V=W[:11248].copy(); X={n:D[EI[n]] for n in ('mouthSmile_L','mouthSmile_R','cheekSquint_L','cheekSquint_R','jawOpen','browInnerUp_L','browInnerUp_R')}
def sub(V,T,Xs):
    e=np.sort(np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1); u,iv=np.unique(e,axis=0,return_inverse=True); iv=iv.reshape(-1); n=len(V); m=len(T); a,b,c=n+iv[:m],n+iv[m:2*m],n+iv[2*m:]; mid=lambda M:np.vstack([M,(M[u[:,0]]+M[u[:,1]])/2])
    return mid(V),np.vstack([np.stack([T[:,0],a,c],1),np.stack([a,T[:,1],b],1),np.stack([c,b,T[:,2]],1),np.stack([a,b,c],1)]),{k:mid(x) for k,x in Xs.items()}
for _ in range(3): V,T,X=sub(V,T,X)
q=h.P['face']; HV=q['pos'].astype(float)*h.SC; HT=q['ix']; HN=np.cross(HV[HT[:,1]]-HV[HT[:,0]],HV[HT[:,2]]-HV[HT[:,0]]); HN/=np.maximum(np.linalg.norm(HN,axis=1,keepdims=True),1e-15); C_=HV[HT].mean(1); tree=cKDTree(C_)
t0=time.time(); P,ti,bw,d=FT.closest(V,tree,HV,HT,HN,10); uv=(q['uv'][HT[ti]]*bw[:,:,None]).sum(1); im=h.T; Hh,Ww=im.shape[:2]; col=im[np.clip((uv[:,1]%1*Hh).astype(int),0,Hh-1),np.clip((uv[:,0]%1*Ww).astype(int),0,Ww-1)].astype(float)/255; col=col[:,:3]**2.2
C=centre(h); real={'mouthSmile_L':0.8,'mouthSmile_R':0.74,'cheekSquint_L':0.6,'cheekSquint_R':0.6,'jawOpen':0.05}; a=[]
im0,_=h.draw({},0,C,80,6,asp=1.2,ss=2); a.append(im0)
for k in ({},real): Y=V+sum((v*X[n] for n,v in k.items()),np.zeros_like(V)); b,_=kdraw(Y,T,col,0,C,80,6,asp=1.2,amb=0.45); a.append(b)
g=min(x.shape[0] for x in a); w=min(x.shape[1] for x in a); save(np.concatenate([x[:g,:w] for x in a],1),F+'/pic/roadb-%s.png'%who); print(who,'the kit wearing the paint: points',len(V),'| paint found %.2f mm off in the middle, %.2f at the 95th'%(np.median(d)*1000,np.percentile(d,95)*1000),'%.0f s'%(time.time()-t0))
