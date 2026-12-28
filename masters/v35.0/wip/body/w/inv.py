"""inv.py: WHERE A POSED BODY'S SKIN IS TURNED INSIDE OUT: each triangle's posed face against the way its own bones turn it; area (cm2 at rest) turned over, by take and by the nearest joint"""
import sys,os,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import glb
def prep(M):
    if 'p3' in M: return
    B,G=glb.pose(M); X=glb.skin(M,B); M['X0']=X; I=M['idx']; e1,e2=X[I[:,1]]-X[I[:,0]],X[I[:,2]]-X[I[:,0]]; c=np.cross(e1,e2); a=np.linalg.norm(c,axis=1); M['a0']=a/2; M['n0']=c/(a[:,None]+1e-20); M['c0']=X[I].mean(1); M['G0']=G; M['Binv0']=np.linalg.inv(B); M['p3']=1
def turned(M,B,w=None,j=None):
    prep(M); w=M['w'] if w is None else w; j=M['j'] if j is None else j; I=M['idx']
    R=np.einsum('jab,jbc->jac',B,M['Binv0'])           # from the modelled pose to this one
    h=np.c_[M['X0'],np.ones(len(M['X0']))]; X=np.einsum('nk,nkab,nb->na',w,R[j][:,:,:3],h,optimize=True)
    A=np.einsum('nk,nkab->nab',w,R[j][:,:,:3,:3]); A=A[I].mean(1); cof=np.stack([np.cross(A[:,1],A[:,2]),np.cross(A[:,2],A[:,0]),np.cross(A[:,0],A[:,1])],1); n1=np.einsum('nab,nb->na',cof,M['n0'])
    c=np.cross(X[I[:,1]]-X[I[:,0]],X[I[:,2]]-X[I[:,0]]); a=np.linalg.norm(c,axis=1)/2; s=(c*n1).sum(1)/(np.linalg.norm(c,axis=1)*np.linalg.norm(n1,axis=1)+1e-30); return X,s,a
def scan(M,by,takes=None,n=10,cos=-0.05,w=None,j=None,verbose=True):
    prep(M); J=M['joints']; P=np.array([M['G0'][i][:3,3] for i in range(len(J))]); near=np.argmin(((M['c0'][:,None]-P[None])**2).sum(2),1); tot=np.zeros(len(M['idx'])); out={}
    for T in by['meta']['takes']:
        nm=T['name']
        if takes and nm not in takes: continue
        d=glb.dur(by,nm); 
        if d<0.05: continue
        worst=0; mean=0; W=np.zeros(len(M['idx']))
        for i in range(n):
            t=d*(i+.5)/n; B,G=glb.pose(by,nm,t); X,s,a=turned(M,B,w,j); bad=s<cos; W+=bad*M['a0']/n; v=(bad*M['a0']).sum()*1e4; mean+=v/n; worst=max(worst,v)
        tot=np.maximum(tot,W); L=np.bincount(near,weights=W*1e4,minlength=len(J)); top=np.argsort(-L)[:5]; out[nm]=(mean,worst,W)
        if verbose: print(f'  {nm:32s} mean {mean:7.1f} worst {worst:7.1f} cm2 | '+', '.join(f'{J[k]} {L[k]:.1f}' for k in top if L[k]>.05))
    return out,tot
if __name__=='__main__':
    A='/tmp/claude-0/s/917798009212/scratchpad/ag/body/tree/assets/'
    for f in sys.argv[1:]:
        a,b=(f.split(':')+[f])[:2]; M=glb.load(A+a+'.glb'); N=glb.load(A+b+'.glb') if b!=a else M; print('==',a,'worn on',b,len(M['idx'])); scan(M,N)
