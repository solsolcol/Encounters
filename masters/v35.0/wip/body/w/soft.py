"""soft.py: the weights of a body's shirt made a smooth function of place: both sides of a fold are tied alike, so a fold moves as one thing"""
import sys,os,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import glb,inv
from scipy.spatial import cKDTree
def dense(M):
    n=len(M['pos']); D=np.zeros((n,len(M['joints']))); 
    for k in range(4): np.add.at(D,(np.arange(n),M['j'][:,k]),M['w'][:,k])
    return D
def scale(M):
    """cm to one unit of the posed space (the thigh is told in arms.sh; here metres in the world)"""
    return 100.0
TR=['Hips','Spine02','Spine01','Spine','neck']
def four(D,J):
    """the four strongest; the fifth and further given to the nearest kin among them, never cut off"""
    D=D.copy(); kin={'Hips':['Spine02'],'Spine02':['Spine01','Hips'],'Spine01':['Spine','Spine02'],'Spine':['Spine01','neck'],'neck':['Spine','Head'],'Head':['neck'],'LeftShoulder':['Spine','LeftArm'],'RightShoulder':['Spine','RightArm'],'LeftArm':['LeftShoulder','LeftForeArm'],'RightArm':['RightShoulder','RightForeArm'],'LeftForeArm':['LeftArm','LeftHand'],'RightForeArm':['RightArm','RightHand'],'LeftHand':['LeftForeArm'],'RightHand':['RightForeArm'],'LeftUpLeg':['Hips'],'RightUpLeg':['Hips']}
    ix={n:i for i,n in enumerate(J)}
    for _ in range(12):
        n=(D>1e-6).sum(1); bad=np.nonzero(n>4)[0]
        if not len(bad): break
        S=np.where(D[bad]>1e-6,D[bad],9); lo=S.argmin(1)
        for b,l in zip(bad,lo):
            v=D[b,l]; D[b,l]=0; to=[ix[k] for k in kin.get(J[l],[]) if k in ix and D[b,ix[k]]>1e-6]
            if to: D[b,to[0]]+=v
            else: s=D[b].sum(); D[b]*=(s+v)/s
    o=np.argsort(-D,axis=1)[:,:4]; w=np.take_along_axis(D,o,1); w/=w.sum(1,keepdims=True); return w,o
def smooth(D,X,A,zone,s,step=0.0055,donor=None):
    """Gaussian of s metres in space over donors thinned to one a `step`; zone 0..1: how far a point follows it"""
    don=np.arange(len(X)) if donor is None else np.nonzero(donor)[0]; key=np.floor(X[don]/step).astype(np.int64); key=key[:,0]*73856093^key[:,1]*19349663^key[:,2]*83492791
    u,inv_=np.unique(key,return_inverse=True); a=np.bincount(inv_,weights=A[don]); P=np.stack([np.bincount(inv_,weights=A[don]*X[don][:,k]) for k in range(3)],1)/a[:,None]; W=np.stack([np.bincount(inv_,weights=A[don]*D[don][:,k]) for k in range(D.shape[1])],1)/a[:,None]
    t=cKDTree(P); q=np.nonzero(zone>1e-3)[0]; out=D.copy()
    for i in range(0,len(q),4000):
        Q=q[i:i+4000]; nb=t.query_ball_point(X[Q],2.8*s); ln=np.array([len(x) for x in nb]); col=np.concatenate([np.asarray(x) for x in nb]).astype(int); row=np.repeat(np.arange(len(Q)),ln)
        g=np.exp(-((X[Q][row]-P[col])**2).sum(1)/(2*s*s))*a[col]; Z=np.bincount(row,weights=g,minlength=len(Q)); R=np.stack([np.bincount(row,weights=g*W[col,k],minlength=len(Q)) for k in range(D.shape[1])],1)/Z[:,None]
        z=zone[Q][:,None]; out[Q]=D[Q]*(1-z)+R*z
    return out
def points(M):
    inv.prep(M); X=M['X0']; a=np.zeros(len(X)); 
    for k in range(3): np.add.at(a,M['idx'][:,k],M['a0']/3)
    return X,np.maximum(a,1e-10)
ss=lambda x:(lambda t:t*t*(3-2*t))(np.clip(x,0,1))
def trunkzone(M,D,X):
    """the shirt from the ribs up, both sleeves to over the elbow, the collar; not the head, the forearms, the hands"""
    J=M['joints']; ix=J.index; G=M['G0']; P=lambda n:G[ix(n)][:3,3]; ch=P('Spine01'); hy=P('Hips')[1]; sy=P('LeftArm')[1]
    z=ss((X[:,1]-(hy+0.02))/((sy-hy)*0.35))                       # nothing at the hem, all of it from a third of the way up
    far=sum(D[:,ix(n)] for n in ('LeftForeArm','RightForeArm','LeftHand','RightHand')); z*=1-ss(far/0.25)
    hd=D[:,ix('Head')]; z*=1-ss(hd/0.15); return z
if __name__=='__main__':
    A='/tmp/claude-0/s/917798009212/scratchpad/ag/body/tree/assets/'; M=glb.load(A+'p54lily.glb'); X,a=points(M); D=dense(M); T=['Idle_3','Talk_with_Right_Hand_Open','Stand_and_Chat','Walking','Hands_Pockets']; print('today'); inv.scan(M,M,T,8)
    z=trunkzone(M,D,X)
    for s in (0.012,0.02,0.03):
        E=smooth(D,X,a,z,s); w,j=four(E,M['joints']); print('sigma',s); inv.scan(M,M,T,8,w=w,j=j)
