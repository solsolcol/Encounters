"""worn.py <a folder with dump.mjs's arrays in it> [-v] · HIS BACKPACK, WORN (24 Dec 2026, R234: "Zavier's backpack bag straps clips into his body and is not properly worn")
The very bag of his rack (assets/w55bag.glb), its own two straps taken out of the loops they stand in on a table and laid over his coat as a man wears them; bound to his bones by the coat under them. README.md says how, from what measures, and what was proved. Step by step:
  bag, param      the model's own straps, each point by where it lies: along, across, through
  Coat, guide     his coat as he stands with his arms hanging, and the road a strap takes over it
  Lay, put        the road drawn taut, the coat's height under the band, the model's points laid on it
  weights, fit    the bones: a strap goes with the coat under it, the bag with his upper back, the webbing under the arm by how it lies at 90 real moments of the film (poses.json)
  shade, out      how open the air is over it, and what it takes of the light on his coat; plain arrays for glb.mjs"""
import sys,os,json,subprocess,warnings; import numpy as np; warnings.filterwarnings('ignore')
from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter1d, gaussian_filter; from scipy.interpolate import CubicSpline, make_smoothing_spline; from scipy.optimize import nnls
HERE=os.path.dirname(os.path.abspath(__file__))+'/'; H=os.path.abspath(sys.argv[1])+'/'
class Body:
    def __init__(s,name,mesh=0):
        s.J=json.load(open(H+name+'.json')); m=[m for m in s.J['meshes'] if m['k']==mesh][0]; s.m=m
        def rd(a): n,e=m['att'][a]; return np.fromfile(H+f'{name}.{mesh}.{a}.f32',np.float32).reshape(n,e).astype(np.float64)
        s.P=rd('POSITION'); s.N=rd('NORMAL') if 'NORMAL' in m['att'] else None; s.UV=rd('TEXCOORD_0') if 'TEXCOORD_0' in m['att'] else None
        s.I=np.fromfile(H+f'{name}.{mesh}.idx.u32',np.uint32).reshape(-1,3).astype(int)
        if 'JOINTS_0' in m['att']:
            s.ji=rd('JOINTS_0').astype(int); s.jw=rd('WEIGHTS_0'); s.jw/=np.maximum(1e-9,s.jw.sum(1,keepdims=True)); sk=s.J['skins'][m['skin']]; s.joints=sk['joints']; s.ibm=np.array(sk['ibm']).reshape(-1,4,4).transpose(0,2,1); s.names=[s.J['nodes'][j]['name'] for j in s.joints]
            s.W=np.array([np.array(s.J['nodes'][j]['w']).reshape(4,4).T for j in s.joints])
    def skin(s,W=None,P=None,ji=None,jw=None,vec=False):
        W=s.W if W is None else W; P=s.P if P is None else P; ji=s.ji if ji is None else ji; jw=s.jw if jw is None else jw; M=np.einsum('nij,njk->nik',W,s.ibm)
        h=np.c_[P,np.zeros(len(P)) if vec else np.ones(len(P))]; return np.einsum('ni,nijk,nk->nj',jw,M[ji],h)[:,:3]
def qmul(a,b):
    ax,ay,az,aw=a; bx,by,bz,bw=b; return np.array([aw*bx+ax*bw+ay*bz-az*by,aw*by-ax*bz+ay*bw+az*bx,aw*bz+ax*by-ay*bx+az*bw,aw*bw-ax*bx-ay*by-az*bz])
def qmat(q):
    x,y,z,w=q/np.linalg.norm(q); return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def slerp(a,b,k):
    d=float(np.dot(a,b)); b=b if d>=0 else -b; d=abs(d)
    if d>0.9995: r=a+(b-a)*k; return r/np.linalg.norm(r)
    th=np.arccos(d); return (np.sin((1-k)*th)*a+np.sin(k*th)*b)/np.sin(th)
class Anim:
    def __init__(s,B):
        s.B=B; s.A=json.load(open(H+'anim.json')); s.nodes=B.J['nodes']
    def pose(s,name,t):
        T=[np.array(n['t'],float) for n in s.nodes]; Rr=[np.array(n['r'],float) for n in s.nodes]; S=[np.array(n['s'],float) for n in s.nodes]
        for c in s.A[name]:
            tt=np.array(c['t']); v=np.array(c['v']).reshape(len(tt),-1); u=t; i=int(np.clip(np.searchsorted(tt,u)-1,0,max(0,len(tt)-2))); k=0 if len(tt)<2 else float(np.clip((u-tt[i])/max(1e-9,tt[i+1]-tt[i]),0,1)); j=min(i+1,len(tt)-1)
            if c['i']=='STEP': k=0
            if c['p']=='rotation': Rr[c['n']]=slerp(v[i],v[j],k)
            elif c['p']=='translation': T[c['n']]=v[i]+(v[j]-v[i])*k
            elif c['p']=='scale': S[c['n']]=v[i]+(v[j]-v[i])*k
        W=[None]*len(s.nodes)
        def w(i):
            if W[i] is None:
                M=np.eye(4); M[:3,:3]=qmat(Rr[i])*S[i]; M[:3,3]=T[i]; p=s.nodes[i]['p']; W[i]=M if p<0 else w(p)@M
            return W[i]
        return np.array([w(j) for j in s.B.joints])

def design(B,A,take='Idle_3',t=0.5,arms=('LeftShoulder','LeftArm','LeftForeArm','RightShoulder','RightArm','RightForeArm')):
    """the bind pose with the arms hanging as the take has them: the arm bones' LOCAL turns from the take, everything else as bound"""
    nodes=B.J['nodes']; W0={j:B.W[i] for i,j in enumerate(B.joints)}; Wt={j:w for j,w in zip(B.joints,A.pose(take,t))}; W={}
    nm={nodes[j]['name']:j for j in B.joints}
    def par(j): p=nodes[j]['p']; return p if p in W0 else None
    order=[]; 
    def visit(j):
        if j in order: return
        p=par(j)
        if p is not None: visit(p)
        order.append(j)
    for j in B.joints: visit(j)
    for j in order:
        p=par(j)
        if p is None: W[j]=W0[j].copy(); continue
        L0=np.linalg.inv(W0[p])@W0[j]
        if nodes[j]['name'] in arms: Lt=np.linalg.inv(Wt[p])@Wt[j]; L=L0.copy(); L[:3,:3]=Lt[:3,:3]
        else: L=L0
        W[j]=W[p]@L
    return np.array([W[j] for j in B.joints])

"""THE MODEL'S OWN STRAPS, each point by where it lies: s along (metres from its root at the bag's top), u across (metres, + outward from his neck), v through (metres, 0 its underside, the side that touches him)"""
ZC=-0.0565
def bag(LMAX=0.0100):
    """the shipped bag, its straps' long edges halved until none is over LMAX (they lie straight on the model and must bend round a shoulder): new points on the model's own flat triangles, so nothing of it changes shape"""
    if bag.got: return bag.got
    B=Body('w55bag'); P=B.P*0.23+[0,0.23,0]; N=B.N; UV=B.UV; I=B.I.copy()
    for _ in range(4):
        on=(P[:,2]<ZC)&(np.abs(P[:,0])>0.03); e={}; cut=[]; 
        def mid(a,b):
            k=(min(a,b),max(a,b)); r=e.get(k)
            if r is None: r=e[k]=(len(P)+len(cut)) if on[a] and on[b] and np.linalg.norm(P[a]-P[b])>LMAX else -1; (cut.append(k) if r>=0 else None)
            return r
        out=[]
        for a,b,c in I.tolist():
            x,y,z=mid(a,b),mid(b,c),mid(c,a); n=(x>=0)+(y>=0)+(z>=0)
            if n==0: out.append((a,b,c)); continue
            if n==3: out+=[(a,x,z),(x,b,y),(z,y,c),(x,y,z)]; continue
            while x<0 or (n==2 and z>=0): a,b,c,x,y,z=b,c,a,y,z,x      # (turned so that the first side is cut, and with two cut, the first and the second)
            if n==1: out+=[(a,x,c),(x,b,c)]
            else: out+=[(x,b,y),(a,x,y),(a,y,c)]
        if not cut: break
        k=np.array(cut); P=np.r_[P,(P[k[:,0]]+P[k[:,1]])/2]; UV=np.r_[UV,(UV[k[:,0]]+UV[k[:,1]])/2]; m=N[k[:,0]]+N[k[:,1]]; N=np.r_[N,m/np.maximum(1e-9,np.linalg.norm(m,axis=1,keepdims=True))]; I=np.array(out)
    B.P=(P-[0,0.23,0])/0.23; B.N=N; B.UV=UV; B.I=I; bag.got=(B,P); return bag.got
bag.got=None
def param(P,side,verbose=False):
    q=P*[side,1,1]; m=(q[:,2]<ZC)&(q[:,0]>0.03); idx=np.where(m)[0]; q=q[idx]; phi=np.arctan2(q[:,1]-0.22,-(q[:,2]+0.045))
    # a first middle line by turn round the loop's middle, then its own length
    g=np.radians(np.linspace(-86,84,60)); C=[]
    for a in g:
        w=np.exp(-((phi-a)/np.radians(5.0))**2); lo=q[w>0.3]
        if len(lo)<4: C.append([np.nan]*3); continue
        C.append([(lo[:,0].min()+lo[:,0].max())/2,*(w[:,None]*q[:,1:]).sum(0)/w.sum()])
    C=np.array(C)[::-1]; ok=~np.isnan(C[:,0]); g=g[::-1][ok]; C=C[ok]; L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))]; sp=[make_smoothing_spline(L,C[:,i],lam=2e-7) for i in range(3)]; LL=L[-1]
    f=lambda s:np.stack([k(s) for k in sp],-1); df=lambda s:np.stack([k.derivative()(s) for k in sp],-1)
    s=np.interp(-phi,-g,L)
    for _ in range(12):
        c=f(np.clip(s,0,LL)); t=df(np.clip(s,0,LL)); t/=np.linalg.norm(t,axis=1,keepdims=True); s=s+np.einsum('ij,ij->i',q-c,t)*0.8*(1); 
    sc=np.clip(s,0,LL); c=f(sc); t=df(sc); t/=np.linalg.norm(t,axis=1,keepdims=True); w=np.array([1.0,0,0])-t*t[:,:1]; w/=np.linalg.norm(w,axis=1,keepdims=True); n=np.cross(w,t); # which way is out: away from the loop's middle
    out=c-np.array([0,0.22,-0.045])*[0,1,1]; out[:,0]=0; sg=np.sign(np.einsum('ij,ij->i',n,out)); n*=np.where(sg==0,1,sg)[:,None]
    u=np.einsum('ij,ij->i',q-c,w); v=np.einsum('ij,ij->i',q-c,n); m3=np.array([side,1,1]); param.fr=(t*m3,w*m3,n*m3); 
    def end(x):
        c=f(np.array([x]))[0]; t=df(np.array([x]))[0]; t/=np.linalg.norm(t); w=np.array([1.0,0,0])-t*t[0]; w/=np.linalg.norm(w); n=np.cross(w,t); o=c-np.array([0,0.22,-0.045]); n*=np.sign(n[1:]@o[1:]) or 1; return [c*[side,1,1],t*[side,1,1],w*[side,1,1],n*[side,1,1]]
    param.ends=(end(0.0),end(LL)); return idx,s,u,v,LL

BASE=0.985; PANEL=-0.0505; STAND=0.0180; TILT=1.4      # the bag's foot above the floor (as he is bound); its back panel's plane in the bag's own z; how far that plane stands off his back
ARM=('LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand')
class Coat:
    def __init__(s,W=None):
        s.B=Body('p55zavh'); s.A=Anim(Body('p55zav')); s.W=design(s.B,s.A) if W is None else W; B=s.B; s.P=B.skin(s.W); nm=B.names
        arm=np.array([any(n.startswith(a) for a in ARM) for n in nm]); s.aw=(arm[B.ji]*B.jw).sum(1); hd=np.array([n in ('Head','head_end','headfront') for n in nm]); s.hw=(hd[B.ji]*B.jw).sum(1)
        far=(s.aw>0.5)&(((s.P[:,1]<1.215)&(abs(s.P[:,0])>0.138))|(abs(s.P[:,0])>0.185)); t=(~far[B.I]).all(1)&(s.hw[B.I]<0.5).all(1)&(s.P[B.I][:,:,1]>0.9).all(1); s.T=B.I[t]; s.tri=s.P[s.T]; s.n=np.cross(s.tri[:,1]-s.tri[:,0],s.tri[:,2]-s.tri[:,0]); s.n/=np.maximum(1e-12,np.linalg.norm(s.n,axis=1,keepdims=True)); s.c=s.tri.mean(1)
    def cast(s,O,D,far=0.6,near=None):
        """the first thing a ray meets: distance (inf for none), which triangle, where in it"""
        O=np.asarray(O,np.float32); D=np.asarray(D,np.float32); D=D/np.linalg.norm(D,axis=1,keepdims=True); a=s.tri[:,0].astype(np.float32); e1=(s.tri[:,1]-s.tri[:,0]).astype(np.float32); e2=(s.tri[:,2]-s.tri[:,0]).astype(np.float32); R=np.full(len(O),np.inf); K=np.full(len(O),-1); BC=np.zeros((len(O),2)); c=s.c.astype(np.float32)
        for i in range(len(O)):
            v=c-O[i]; k=v@D[i]; d2=(v*v).sum(1)-k*k; m=np.where((d2<0.03**2)&(k>-0.03)&(k<far+0.03))[0]
            if not len(m): continue
            h=np.cross(D[i],e2[m]); det=(e1[m]*h).sum(1); ok=np.abs(det)>1e-12; m=m[ok]; h=h[ok]; det=det[ok]; f=1/det; S=O[i]-a[m]; u=f*(S*h).sum(1); q=np.cross(S,e1[m]); v2=f*(q@D[i]); t=f*(e2[m]*q).sum(1); g=(u>=-1e-4)&(v2>=-1e-4)&(u+v2<=1.0002)&(t>0)&(t<far)
            if g.any(): j=np.where(g)[0][t[g].argmin()]; R[i]=t[j]; K[i]=m[j]; BC[i]=(u[j],v2[j])
        return R,K,BC
NODES=[((.060,1.330,-.03),(0,0,-1)),((.064,1.372,-.03),(0,.25,-1)),((.077,1.385,-.035),(.02,.9,-.9)),((.090,1.385,-.035),(.05,1,0)),((.098,1.380,-.03),(.06,.9,.9)),((.102,1.350,-.02),(.06,.35,1)),((.102,1.30,0),(.06,.1,1)),((.101,1.25,0),(.06,0,1)),((.100,1.205,0),(.10,0,1)),((.085,1.17,0),(.55,0,.85)),((.07,1.135,-.01),(1,0,.35)),((.07,1.10,-.03),(1,0,-.35)),((.08,1.065,-.05),(.8,0,-1))]
def guide(C,side,n=160):
    c=np.array([q[0] for q in NODES],float); d=np.array([q[1] for q in NODES],float); d/=np.linalg.norm(d,axis=1,keepdims=True); k=np.arange(len(c)); t=np.linspace(0,len(c)-1,n); cs=CubicSpline(k,c)(t); ds=CubicSpline(k,d)(t); ds/=np.linalg.norm(ds,axis=1,keepdims=True); cs[:,0]*=side; ds[:,0]*=side
    R,K,_=C.cast(cs+ds*0.35,-ds,far=0.45); P=cs+ds*(0.35-R)[:,None]; return t,cs,ds,P,np.isfinite(R)

DS=0.004; OUTW=0.0; BACKZ=-0.118; ZW=PANEL+BACKZ-STAND     # the bag's middle in his depth, so that its panel stands STAND off his back
_a=np.radians(TILT); TY=BASE+0.10; TZ=BACKZ-STAND      # (leant TILT degrees toward his shoulder blades, about the place on its panel 10 cm over its foot: his back is not upright)
def lean(q): q=np.asarray(q,float); return np.stack([q[...,0],q[...,1]*np.cos(_a)-q[...,2]*np.sin(_a),q[...,1]*np.sin(_a)+q[...,2]*np.cos(_a)],-1)
def wdir(p): return lean(np.array([-p[0],p[1],-p[2]]))
def wear(p): return lean(np.c_[-p[:,0],BASE+p[:,1]-TY,ZW-p[:,2]-TZ])+[0,TY,TZ]     # the bag's own place -> on his back (turned to face away from him)
PADEND=(0.292,0.425); BUCK=(0.350,0.483)                       # [the model's length, his]: the pad's end, the buckle's end; between them nothing is drawn out
KU=[(0,1.06),(0.10,1.10),(0.24,1.05),(0.29,1.0),(0.35,0.86),(0.36,0.74),(0.5,0.74)]; KV=[(0,0.50),(0.27,0.48),(0.30,0.62),(0.345,0.62),(0.36,0.55),(0.5,0.55)]
def lp(T,x): return np.interp(x,[a for a,_ in T],[b for _,b in T])
def norm(v): return v/np.maximum(1e-12,np.linalg.norm(v,axis=-1,keepdims=True))
class Lay:
    def __init__(s,C,side):
        """side: +1 his left. The line, taut, over the coat; the frame along it; the coat's height under the ribbon"""
        s.C=C; s.side=side; t,c,d,P,ok=guide(C,side,220); assert ok.all(); _,MP=bag(); param(MP,-side); E0,E1=param.ends; R0=wear(E0[0][None])[0]; R1=wear(E1[0][None])[0]; k=t>=2.0      # (from the strap's own root at the bag's top seam, to its own tab at the bag's corner)
        P=np.r_[np.linspace(R0,P[k][0],14)[:-1],P[k],np.linspace(P[-1],R1,14)[1:]]; d=np.r_[np.repeat(d[k][:1],13,0),d[k],np.repeat(d[-1:],13,0)]
        L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; n=int(round(L[-1]/DS)); q=np.linspace(0,L[-1],n+1); P=np.stack([np.interp(q,L,P[:,i]) for i in range(3)],1); d=norm(np.stack([np.interp(q,L,d[:,i]) for i in range(3)],1))
        V=C.P[np.unique(C.T)]; vn=np.zeros_like(C.P); 
        for k in range(3): np.add.at(vn,C.T[:,k],np.cross(C.tri[:,1]-C.tri[:,0],C.tri[:,2]-C.tri[:,0]))
        vn=norm(vn)[np.unique(C.T)]; tree=cKDTree(V); eps=0.002; free=(q>0.375)|(q<0.13)
        fix=np.zeros(len(P),bool); fix[:2]=True; fix[-2:]=True; P[2:-2]=P[2:-2]+d[2:-2]*eps
        for it in range(700):
            m=np.zeros_like(P); m[1:-1]=(P[:-2]+P[2:])/2-P[1:-1]; f=0.5*m; f=np.where(free[:,None],f,d*np.einsum('ij,ij->i',f,d)[:,None]); f[fix]=0; P=P+f
            if it%2==0:
                k=tree.query(P,k=6); w=1/(k[0]+1e-4); w/=w.sum(1,keepdims=True); h=np.einsum('ij,ijk,ijk->i',w,P[:,None]-V[k[1]],vn[k[1]]); nn=norm((w[:,:,None]*vn[k[1]]).sum(1)); g=(h<eps)&(h>-0.05)&~fix&(k[0].min(1)<0.05); P[g]+=((eps-h[g])[:,None]*nn[g])
        L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; n=int(round(L[-1]/DS)); q=np.linspace(0,L[-1],n+1); P=np.stack([np.interp(q,L,P[:,i]) for i in range(3)],1); d=np.stack([np.interp(q,L,d[:,i]) for i in range(3)],1); P=np.c_[[gaussian_filter1d(P[:,i],3,mode='nearest') for i in range(3)]].T if False else P
        s.L=L[-1]; s.q=q; T=norm(np.gradient(gaussian_filter1d(P,2.5,axis=0,mode='nearest'),axis=0)); k=tree.query(P,k=40); N=vn[k[1]].mean(1); N=np.where((k[0].min(1)<0.02)[:,None],N,d); N=norm(gaussian_filter1d(N,7,axis=0,mode='nearest')); sm=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)); Ne=wdir(E1[3]); Xe=wdir(E1[2]); Xe=Xe*np.sign(Xe@np.array([side,0,0])); s.Ne,s.Xe=Ne,Xe; ke=sm((q-(L[-1]-0.095))/0.088)[:,None]; N=norm(N*(1-ke)+Ne*ke); N=norm(N-T*np.einsum('ij,ij->i',N,T)[:,None]); bo=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)); out=OUTW*bo((q-(L[-1]-0.150))/0.06)*(1-bo((q-(L[-1]-0.060))/0.055)); P=P+N*out[:,None]; s.P=P; s.T=T; s.N=N; s.X=np.cross(T,N); s.X*=np.sign(s.X[len(P)//4]@np.array([side,0,0]))      # (X: across, outward from his neck)
        # the coat's height under the ribbon
        s.uu=np.linspace(-0.032,0.032,13); O=(P[:,None]+s.X[:,None]*s.uu[None,:,None]).reshape(-1,3); D=np.repeat(N,len(s.uu),0); R,K,_=C.cast(O+D*0.05,-D,far=0.11); h=(0.05-R).reshape(len(P),-1); h=np.where(np.isfinite(h),h,np.nan); h=np.where((q>L[-1]-0.150)[:,None],np.minimum(h,-0.001),h); s.raw=h.copy()
        md=np.nanmedian(np.where(np.abs(s.uu)<0.012,h,np.nan),1,keepdims=True); h=np.where(np.isnan(h),md-0.004,h); h=np.where(np.isnan(h),0,h); h=np.clip(h,-0.012,0.03); Hh=gaussian_filter(h,(3,1.2),mode='nearest')
        for _ in range(30): Hh=np.maximum(gaussian_filter(np.maximum(Hh,h),(2.2,1.0),mode='nearest'),h-0.0008)
        Hh=np.maximum(gaussian_filter(Hh,(1.6,0.8),mode='nearest'),h+0.0002); s.H=np.maximum(Hh,Hh.max(1,keepdims=True)-0.007)+(0.0012+0.0022*(1-bo((q-0.05)/0.05)))[:,None]
    def at(s,sq,u,v):
        i=np.clip(sq/s.q[-1]*(len(s.q)-1),0,len(s.q)-1.001); a=i.astype(int); f=(i-a)[:,None]; g=lambda A:A[a]*(1-f)+A[a+1]*f; P=g(s.P); N=norm(g(s.N)); X=norm(g(s.X)); TT=norm(g(s.T)); j=np.clip((u-s.uu[0])/(s.uu[1]-s.uu[0]),0,len(s.uu)-1.001); b=j.astype(int); r=j-b; f=f[:,0]; hh=(s.H[a,b]*(1-r)+s.H[a,b+1]*r)*(1-f)+(s.H[a+1,b]*(1-r)+s.H[a+1,b+1]*r)*f
        return P+X*u[:,None]+N*(hh+v)[:,None],N,X,TT
def put(C,lays,B,P):
    Nn=norm(lean(np.c_[-B.N[:,0],B.N[:,1],-B.N[:,2]])); put.N=Nn
    """the model's straps laid on the coat: new places for their points; which triangles are strap, which bag"""
    Q=wear(P); st=np.zeros(len(P),int); info={}
    for ms in (1,-1):          # the model's +x strap goes over his right shoulder: he wears the bag turned round
        side=-ms; Y=lays[side]; idx,s,u,v,LL=param(P,ms); o=np.argsort(s); lo=np.array([np.percentile(v[(s>x-0.006)&(s<x+0.006)],3) if ((s>x-0.006)&(s<x+0.006)).sum()>5 else np.nan for x in np.arange(0,LL+0.005,0.005)]); xs=np.arange(0,LL+0.005,0.005); g=~np.isnan(lo); vl=np.interp(s,xs[g],gaussian_filter1d(lo[g],1.2)); vh=np.maximum(0,v-vl)
        sq=np.interp(s,[0,0.02,PADEND[0],BUCK[0],LL],[0,0.02,PADEND[1],BUCK[1],Y.L]); uw=u*lp(KU,s); p,N,X,T=Y.at(sq,uw,vh*lp(KV,s)); sm=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)); k=(sm((s+0.001)/0.013)*(1-sm((s-(LL-0.016))/0.015)))[:,None]; p=Q[idx]*(1-k)+p*k; Q[idx]=p; ft,fw,fn=param.fr; b=B.N[idx]; nl=T*np.einsum('ij,ij->i',b,ft)[:,None]+X*np.einsum('ij,ij->i',b,fw)[:,None]+N*np.einsum('ij,ij->i',b,fn)[:,None]; Nn[idx]=norm(Nn[idx]*(1-k)+nl*k); st[idx]=ms; info[side]=(idx,s,sq,uw,vh*lp(KV,s))
    return Q,st,info

def vnorm(P,T):
    n=np.zeros_like(P); f=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for k in range(3): np.add.at(n,T[:,k],f)
    return norm(n)

"""THE BAG BOUND TO HIS BONES: a strap's point goes with the coat under it (its weights, evened along and across the strap), the bag with his upper back, the last centimetres of a strap handed over to the bag"""
BN=['Hips','Spine02','Spine01','Spine','neck','LeftShoulder','LeftArm','RightShoulder','RightArm']
def bagw(y):      # the bag's own share by height (its own metres, 0 its foot): Spine (his upper back) and Spine01 under it
    w=np.zeros((len(y),len(BN))); k=np.clip((y-0.02)/0.36,0,1); a=BAGLOW[0]+(BAGLOW[1]-BAGLOW[0])*k; w[:,3]=1-a; w[:,2]=a; return w
BAGLOW=(0.35,0.0)
def weights(C,lays,info,P,st):
    B=C.B; nm=B.names; bi=[nm.index(n) for n in BN]; W=np.zeros((len(P),len(BN))); W[:]=bagw(P[:,1])
    dense=np.zeros((len(C.P),len(nm))); np.add.at(dense,(np.arange(len(C.P))[:,None],B.ji),B.jw); D=dense[:,bi]; D/=np.maximum(1e-9,D.sum(1,keepdims=True)); DT=D.copy(); DT[:,[6,8]]=0; DT=np.where(DT.sum(1,keepdims=True)>0.05,DT/np.maximum(1e-9,DT.sum(1,keepdims=True)),0); V=np.unique(C.T); tree=cKDTree(C.P[V])
    for side,Y in lays.items():
        g=(Y.P[:,None]+Y.X[:,None]*Y.uu[None,:,None]); k=tree.query(g.reshape(-1,3),k=12); w=1/(k[0]+0.004)**2; w/=w.sum(1,keepdims=True); G=(w[:,:,None]*D[V][k[1]]).sum(1).reshape(len(Y.P),len(Y.uu),-1); GT=(w[:,:,None]*DT[V][k[1]]).sum(1).reshape(len(Y.P),len(Y.uu),-1); GT[GT.sum(2)<1e-6]=np.eye(len(BN))[2]; GT/=GT.sum(2,keepdims=True); GT=np.stack([gaussian_filter(GT[:,:,j],(WSM,6.0),mode='nearest') for j in range(GT.shape[2])],2); wk=np.clip((Y.q-0.40)/0.09,0,1); wk=(wk*wk*(3-2*wk))[:,None,None]
        G=np.stack([gaussian_filter(G[:,:,j],(SM,4.0),mode='nearest') for j in range(G.shape[2])],2); G/=G.sum(2,keepdims=True); G=G*(1-wk)+GT*wk; idx,s,sq,uw,vv=info[side]; i=np.clip(sq/Y.q[-1]*(len(Y.q)-1),0,len(Y.q)-1.001); a=i.astype(int); f=(i-a)[:,None]; j=np.clip((uw-Y.uu[0])/(Y.uu[1]-Y.uu[0]),0,len(Y.uu)-1.001); b=j.astype(int); r=(j-b)[:,None]
        S=(G[a,b]*(1-r)+G[a,b+1]*r)*(1-f)+(G[a+1,b]*(1-r)+G[a+1,b+1]*r)*f; sm=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)); kk=(sm((sq-0.0)/TOPB)*(1-sm((sq-(Y.L-LOWB))/LOWB)))[:,None]; W[idx]=W[idx]*(1-kk)+S*kk
    W/=W.sum(1,keepdims=True); o=np.argsort(-W,axis=1)[:,:4]; w4=np.take_along_axis(W,o,1); w4/=w4.sum(1,keepdims=True); return np.array(bi)[o],w4
SM=5.0; WSM=9.0; TOPB=0.075; LOWB=0.16      # (the webbing under the arm is drawn taut between his chest and the bag: it never goes with the sleeve)
def unbind(C,Q,ji,jw):
    M=np.einsum('nij,njk->nik',C.W,C.B.ibm); A=np.einsum('ni,nijk->njk',jw,M[ji]); return np.einsum('nij,nj->ni',np.linalg.inv(A),np.c_[Q,np.ones(len(Q))])[:,:3]
def unturn(C,n,ji,jw):
    M=np.einsum('nij,njk->nik',C.W,C.B.ibm); A=np.einsum('ni,nijk->njk',jw,M[ji])[:,:3,:3]; return norm(np.einsum('nij,nj->ni',np.linalg.inv(A),n))
def frames():
    D=json.load(open(HERE+'poses.json')); m=np.array(D['m']).reshape(len(D['at']),len(D['bones']),12); W=np.zeros((len(m),len(D['bones']),4,4)); W[:,:,3,3]=1
    for a in range(4):
        for b in range(3): W[:,:,b,a]=m[:,:,a*3+b]
    return np.array(D['at']),D['bones'],W,D
def pose(C,bones,Wf):      # all his joints: those not in the list ride their nearest listed parent as bound
    nm=C.B.names; nodes=C.B.J['nodes']; j2=dict(zip(C.B.joints,range(len(nm)))); have={n:i for i,n in enumerate(bones)}; out=np.zeros((len(nm),4,4))
    for i,n in enumerate(nm):
        k=i; 
        while nm[k] not in have: k=j2[nodes[C.B.joints[k]]['p']]
        out[i]=Wf[have[nm[k]]]@np.linalg.inv(C.B.W[k])@C.B.W[i]
    return out

"""THE WEBBING UNDER HIS ARM, FITTED TO HOW IT REALLY LIES: at 90 real moments of the film the band is drawn taut over his posed coat from the buckle on his chest to the bag's corner; then each of its points gets the share of his bones that follows those lines best"""
Q0=0.445; OFFF={1:0.003,-1:0.009}      # (how far off his chest the band may stand before it goes under the arm, his left and his right: judged by what the film's own lens sees of either)
def fit(C,lays,info,ji,jw,eps=0.0035,verbose=True):
    at,bones,W,D=frames(); pick=np.array(D['fit']); B=C.B; nm=B.names; bi=np.array([nm.index(n) for n in BN]); V=np.unique(C.T); out={}
    M=[]; P=[]; Nn=[]
    for i in pick: Wp=pose(C,bones,W[i]); M.append(np.einsum('nij,njk->nik',Wp,B.ibm)); p=B.skin(Wp); n=vnorm(p,C.T); P.append(p[V]); Nn.append(n[V])
    for side,Y in lays.items():
        k=np.where(Y.q>=Q0)[0]; c0=(Y.P+Y.N*(np.interp(0,Y.uu,np.arange(len(Y.uu))) and Y.H[:,len(Y.uu)//2])[:,None])[k]      # (the band's underside, its middle)
        # its present weights: the nearest strap points' own
        idx,s,sq,uw,vv=info[side]; t=cKDTree(sq[:,None]); g=t.query(Y.q[k][:,None],k=12)[1]; dense=np.zeros((len(idx),len(nm))); np.add.at(dense,(np.arange(len(idx))[:,None],ji[idx]),jw[idx]); w0=dense[g].mean(1); w0/=w0.sum(1,keepdims=True)
        A=np.einsum('nj,jab->nab',w0,np.einsum('nij,njk->nik',C.W,B.ibm)); r=np.einsum('nij,nj->ni',np.linalg.inv(A),np.c_[c0,np.ones(len(c0))]); T=[]
        wb=np.zeros(len(nm)); wb[[nm.index(n) for n in BN]]=bagw(np.array([0.02]))[0]
        for f in range(len(pick)):
            m=M[f]; L=np.einsum('nj,jab,nb->na',w0,m,r)[:,:3]; tab=np.einsum('j,jab,b->a',wb,m,np.r_[(np.linalg.inv(np.einsum('j,jab->ab',wb,np.einsum('nij,njk->nik',C.W,B.ibm)))@np.r_[c0[-1],1])[:3],1])[:3]; L[-1]=tab; tr=cKDTree(P[f]); fix=np.zeros(len(L),bool); fix[:3]=True; fix[-2:]=True; L[-2]=tab+(L[-2]-L[-1])*0+ (L[-3]-tab)*0.5
            for it in range(500):
                mm=np.zeros_like(L); mm[1:-1]=(L[:-2]+L[2:])/2-L[1:-1]; mm[fix]=0; L=L+0.5*mm
                if it%2==0: d,j=tr.query(L,k=6); w=1/(d+1e-4); w/=w.sum(1,keepdims=True); h=np.einsum('ij,ijk,ijk->i',w,L[:,None]-P[f][j],Nn[f][j]); nn=norm((w[:,:,None]*Nn[f][j]).sum(1)); g2=(h<eps)&(h>-0.05)&~fix&(d.min(1)<0.05); L[g2]+=((eps-h[g2])[:,None]*nn[g2])
            T.append(L)
        T=np.array(T); MB=np.array(M)[:,bi]; seen=np.where(at[pick]>83.5,3.0,1.0); nrm=Y.N[k]; OFF=np.array([0,0.003,0.006,0.009]); FR=OFFF[side]; cost=np.zeros((len(k),len(OFF))); WW=np.zeros((len(k),len(OFF),len(bi)))
        # which way is out, in each moment, at each point of the taut line (the posed coat's own, evened along it)
        O=np.zeros_like(T)
        for f in range(len(pick)): d,j=cKDTree(P[f]).query(T[f],k=12); O[f]=norm(gaussian_filter1d(Nn[f][j].mean(1),3.0,axis=0,mode='nearest'))
        for oi,of in enumerate(OFF):
            c1=c0+nrm*of; r1=np.einsum('nij,nj->ni',np.linalg.inv(A),np.c_[c1,np.ones(len(c1))]); X=np.einsum('fbij,nj->fnbi',MB[:,:,:3,:],r1)
            for n in range(len(k)):
                a=X[:,n].transpose(0,2,1); y=T[:,n]; g=seen.copy(); 
                for it in range(5):
                    q=np.sqrt(g)[:,None,None]; w=nnls(np.r_[(a*q).reshape(-1,len(bi)),np.full((1,len(bi)),60.0)],np.r_[(y*q[:,:,0]).reshape(-1),60.0])[0]; w/=w.sum(); e=((a@w)-y); u=np.einsum('fi,fi->f',e,O[:,n]); g=seen*np.where(u<0,9.0,1.0)*(1+np.clip(-u/0.004,0,6))
                WW[n,oi]=w; cost[n,oi]=(seen*(np.where(u<-0.001,(u+0.001)**2*40,0)+np.maximum(0,u-0.006)**2*2+0.6*((e**2).sum(1)-u**2))).mean()
        cost=gaussian_filter1d(cost,4.0,axis=0,mode='nearest'); oi=cost.argmin(1); cap=np.interp(Y.q[k],[0.55,0.60],[FR,0.009]); oi=np.minimum(oi,np.array([np.where(OFF<=c+1e-6)[0].max() for c in cap])); of=gaussian_filter1d(OFF[oi],3.0,mode='nearest'); Wn=np.array([WW[n,oi[n]] for n in range(len(k))]); Wn=np.stack([gaussian_filter1d(Wn[:,j],3.0,mode='nearest') for j in range(len(bi))],1); Wn/=Wn.sum(1,keepdims=True)
        if verbose:
            c1=c0+nrm*of[:,None]; r1=np.einsum('nij,nj->ni',np.linalg.inv(A),np.c_[c1,np.ones(len(c1))]); X=np.einsum('fbij,nj->fnbi',MB[:,:,:3,:],r1); e=np.einsum('nb,fnbi->fni',Wn,X)-T; u=np.einsum('fni,fni->fn',e,O); X0=np.einsum('fbij,nj->fnbi',MB[:,:,:3,:],r); u0=np.einsum('fni,fni->fn',np.einsum('nb,fnbi->fni',w0[:,bi],X0)-T,O)
            print('side',side,'out of its taut line (below nought: into the coat): 1%% %.4f, 10%% %.4f, middle %.4f, 90%% %.4f, 99%% %.4f ; before: 1%% %.4f 10%% %.4f 90%% %.4f ; set out by %.1f to %.1f mm'%(*np.percentile(u,[1,10,50,90,99]),*np.percentile(u0,[1,10,90]),of.min()*1e3,of.max()*1e3)); [print('   %.2f '%Y.q[k[n]]+' '.join('%s %.2f'%(BN[j],Wn[n,j]) for j in np.argsort(-Wn[n])[:4])+'  out 2%% %.4f 98%% %.4f'%tuple(np.percentile(u[:,n],[2,98]))) for n in range(0,len(k),6)]
        sm=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)); of=of*sm((Y.q[k]-Q0-0.005)/0.05)*(1-sm((Y.q[k]-(Y.L-0.045))/0.04)); out.setdefault('off',{})[side]=(Y.q[k],of)
        out[side]=(Y.q[k],Wn)
    return out
def taut(W4,info,lays,fitd,nm):
    """the fitted shares laid on the band's points: from the buckle's end on, handed over to the bag's own at the tab"""
    ji,jw=W4; bi=np.array([nm.index(n) for n in BN]); sm=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)); d=np.zeros((len(ji),len(nm))); np.add.at(d,(np.arange(len(ji))[:,None],ji),jw)
    for side,(q,Wn) in ((a,b) for a,b in fitd.items() if a!='off'):
        idx,s,sq,uw,vv=info[side]; L=lays[side].L; w=np.stack([np.interp(sq,q,Wn[:,j]) for j in range(len(bi))],1); k=(sm((sq-Q0-0.005)/0.05)*(1-sm((sq-(L-0.030))/0.025)))[:,None]; f=np.zeros((len(idx),len(nm))); f[:,bi]=w; d[idx]=d[idx]*(1-k)+f*k
    o=np.argsort(-d,axis=1)[:,:4]; w4=np.take_along_axis(d,o,1); return o,w4/w4.sum(1,keepdims=True)
def push(Q,info,lays,fitd):
    for side,(q,of) in fitd['off'].items():
        idx,s,sq,uw,vv=info[side]; Y=lays[side]; N=np.stack([np.interp(sq,Y.q,Y.N[:,j]) for j in range(3)],1); Q[idx]=Q[idx]+norm(N)*np.interp(sq,q,of,left=0)[:,None]
    return Q

"""THE SOFT SHADE: how open the air is over every point of the worn bag with him in it, and what the bag and its straps take of the light on his coat (laid on the coat's own triangles, bound as the coat is: his body's file is not touched). The mean of six real moments of the film"""
MOM=(43.6,46.5,51.0,73.8,86.6,93.0)
def trace(tris,kind,P,N,rays=256):
    d=H; 
    with open(d+'o.in','wb') as f: np.array([len(tris),len(P)],np.uint32).tofile(f); tris.astype(np.float32).tofile(f); kind.astype(np.uint32).tofile(f); P.astype(np.float32).tofile(f); N.astype(np.float32).tofile(f)
    print('  ',subprocess.run([H+'open',d+'o.in',d+'o.out',str(rays)],capture_output=True,text=True).stdout.strip()); return np.fromfile(d+'o.out',np.float32).reshape(-1,5)
def shade():
    Z=np.load(H+'bound.npz'); C=Coat(); at,bones,W,D=frames(); B=C.B; b1=Body('p55zavh',1); L=Body('p55zav',0); R,ji,jw,I,Nb=Z['R'],Z['ji'],Z['jw'],Z['I'],Z['Nb']; nL=len(L.P); sky=np.zeros((len(R),4)); lit=np.zeros((nL,2)); n=0
    # his coat's points near the bag, on his light body (its triangles are what the shade is laid on)
    for t in MOM:
        i=int(np.abs(at-t).argmin()); Wp=pose(C,bones,W[i]); p0=B.skin(Wp); p1=b1.skin(Wp); q=B.skin(Wp,P=R,ji=ji,jw=jw); nq=norm(B.skin(Wp,P=Nb,ji=ji,jw=jw,vec=True)); l=L.skin(Wp); nl=norm(L.skin(Wp,P=L.N,vec=True)); T=np.concatenate([p0[B.I].reshape(-1,9),p1[b1.I].reshape(-1,9),q[I].reshape(-1,9)]); k=np.r_[np.zeros(len(B.I)+len(b1.I)),np.ones(len(I))]
        near=cKDTree(q).query(l,distance_upper_bound=0.14)[0]<0.14; idx=np.where(near)[0]; print('%.1f s: %d of his coat\'s points near it'%(t,len(idx))); O=trace(T,k,np.r_[q,l[idx]+nl[idx]*0.0015],np.r_[nq,nl[idx]]); m=len(q)
        # (the open way turned back to the file's own space, as a normal)
        M=np.einsum('nij,njk->nik',Wp,B.ibm); A=np.einsum('ni,nijk->njk',jw,M[ji])[:,:3,:3]; d=norm(np.einsum('nij,nj->ni',np.linalg.inv(A),O[:m,2:5])); sky[:,:3]+=d; sky[:,3]+=O[:m,0]; r=np.ones(nL); r[idx]=(O[m:,0]+0.03)/(O[m:,1]+0.03); lit[:,0]+=np.minimum(1,r); n+=1
    sky[:,:3]=norm(sky[:,:3]); sky[:,3]/=n; lit=lit[:,0]/n
    # evened once over each surface's own triangles (seams share one answer)
    def even(v,I,P,rounds):
        key=np.unique(np.round(P/2e-4).astype(int),axis=0,return_inverse=True)[1].ravel(); m=key.max()+1
        for _ in range(rounds):
            a=np.zeros((m,v.shape[1])); w=np.zeros(m); 
            for x in range(3):
                for y in range(3): np.add.at(a,key[I[:,x]],v[I[:,y]]); np.add.at(w,key[I[:,x]],1)
            v=(a/np.maximum(1,w)[:,None])[key]*0.6+v*0.4
        return v
    sky=even(sky,I,Z['Q'],1); sky[:,:3]=norm(sky[:,:3]); lit=even(lit[:,None],L.I,L.skin(),1)[:,0]
    print('the bag: open %.2f on average (its outside %.2f)'%(sky[:,3].mean(),np.percentile(sky[:,3],90))); np.savez(H+'shade.npz',sky=sky,lit=lit); a=1-lit; keep=(a[L.I]>0.05).any(1); print('his coat shaded by it: %d triangles of %d, the darkest %.2f'%(keep.sum(),len(L.I),a.max()))

def put_(name,**a):
    for k,(v,t) in a.items(): np.asarray(v).astype(t).tofile(H+name+'.'+k)
def out():
    """both pieces as plain arrays for glb.mjs: the bag with its soft shade, and what it shades of his coat"""
    Z=np.load(H+'bound.npz'); S=np.load(H+'shade.npz'); L=Body('p55zav',0); hb=Body('p55zavh'); ji,jw=Z['ji'],Z['jw']; nmB=hb.names; nmL=L.names; a=1-np.clip(S['lit'],0,1)**0.6; keep=(a[L.I]>0.03).any(1); T=L.I[keep]; v=np.unique(T); re=np.full(len(L.P),-1); re[v]=np.arange(len(v))
    lw=np.where(L.jw[v]>0.004,L.jw[v],0); lw/=lw.sum(1,keepdims=True); used=[]; [used.append(n) for n in [nmB[i] for i in sorted(set(ji[jw>1e-6].ravel().tolist()))]+[nmL[i] for i in sorted(set(L.ji[v][lw>0].ravel().tolist()))] if n not in used]; m={n:i for i,n in enumerate(used)}
    mp=lambda J,W,nm:np.vectorize(lambda x:m.get(nm[x],0))(J)
    w=np.where(jw>1e-6,jw,0); w/=w.sum(1,keepdims=True); sky=np.c_[np.rint(S['sky'][:,:3]*15),np.rint(np.clip(S['sky'][:,3],0,1)*31)]
    put_('worn',p=(Z['R'],np.float32),n=(Z['Nb'],np.float32),t=(Z['UV'],np.float32),i=(Z['I'],np.uint32),j=(mp(ji,w,nmB),np.uint8),w=(w,np.float32),s=(sky,np.int8))
    o=np.argsort(-lw,axis=1); lw=np.take_along_axis(lw,o,1); lj=np.take_along_axis(L.ji[v],o,1); put_('wshade',p=(L.P[v],np.float32),c=(np.c_[np.zeros((len(v),3)),np.rint(np.clip(a[v],0,1)*255)],np.uint8),i=(re[T],np.uint32),j=(mp(lj,lw,nmL),np.uint8),w=(lw,np.float32))
    I2=[nmB.index(n) for n in used]; json.dump({'bones':used,'ibm':[hb.ibm[u].T.ravel().tolist() for u in I2],'n':len(Z['R'])},open(H+'worn.meta.json','w')); print('bones',used); print('the bag',len(Z['R']),'points; the shade',len(v),'points',len(T),'triangles'); d=max(abs(hb.ibm[nmB.index(n)]-L.ibm[nmL.index(n)]).max() for n in used); print('inverse binds of his two bodies differ by',d)

def make():
    C=Coat(); lays={sd:Lay(C,sd) for sd in (1,-1)}; B,P=bag(); Q,st,info=put(C,lays,B,P); ji,jw=weights(C,lays,info,P,st); fd=fit(C,lays,info,ji,jw,verbose='-v' in sys.argv); Q=push(Q,info,lays,fd); ji,jw=taut((ji,jw),info,lays,fd,C.B.names); R=unbind(C,Q,ji,jw); Nb=unturn(C,put.N,ji,jw)
    np.savez(H+'bound.npz',Nn=put.N,Nb=Nb,R=R,ji=ji,jw=jw,Q=Q,st=st,sq=np.concatenate([info[1][2],info[-1][2]]),I=B.I,UV=B.UV,N=B.N,P=P); print('laid and bound: straps %.3f and %.3f m'%(lays[1].L,lays[-1].L))
if __name__=='__main__': make(); shade(); out()
