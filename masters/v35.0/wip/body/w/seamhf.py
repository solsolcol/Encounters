"""seamhf.py: a moving head's file before and after the cloth: how far its face's lower edge stands from the skin it is sewn to, as he talks"""
import sys,os; sys.path.insert(0,'.'); import glb,numpy as np, facegap
from scipy.spatial import cKDTree
S='/tmp/claude-0/s/917798009212/scratchpad'
def parts(path,tag):
    import shutil; p=S+f'/ag/body/w/npz/{tag}.glb'; shutil.copy(path,p); return [facegap.loadprim(p,k) for k in (0,1)]
for k,by,t in (('p54bennyhf','p54benny','Talk_with_Hands_Open'),('p54jasonhf','p54jason','Talk_with_Hands_Open'),('p53desmondhf','p54desmond','Talk_with_Hands_Open')):
    N=glb.load(S+'/ag/body/fin/'+by+'.glb'); D=glb.dur(N,t); res=[]
    for d,tag in ((S+'/ag/heads/new/','old'),(S+'/ag/body/hf/','new')):
        B0,F=parts(d+k+'.glb',k+'-'+tag); Bn,G=glb.pose(F); X=glb.skin(F,Bn); I=F['idx']; key=np.round(X*1e5).astype(np.int64); _,iv=np.unique(key,axis=0,return_inverse=True); iv=iv.ravel(); E=np.sort(np.concatenate([iv[I[:,[0,1]]],iv[I[:,[1,2]]],iv[I[:,[2,0]]]]),1); u,c=np.unique(E,axis=0,return_counts=True); b=np.unique(u[c==1]); first=np.zeros(iv.max()+1,int); first[iv]=np.arange(len(iv)); e=first[b]; ny=G[F['joints'].index('neck')][:3,3]; e=e[X[e][:,1]<ny[1]+.06]; Xb=glb.skin(B0,Bn); g0=cKDTree(Xb).query(X[e])[0]; m=[]
        for q in range(8):
            M4,_=glb.pose(N,t,D*(q+.5)/8); fa=glb.skin(F,M4); bo=glb.skin(B0,M4); m.append(cKDTree(bo).query(fa[e])[0])
        m=np.max(m,0)*1000; res.append((len(e),np.median(g0)*1000,g0.max()*1000,np.median(m),np.quantile(m,.95),m.max()))
    print(k,*('%s: %d edge points; as modelled %.2f/%.2f mm; talking middle %.2f, 95 %.2f, most %.2f mm'%((n,)+r) for n,r in zip(('before','after'),res)),sep='\n   ')
