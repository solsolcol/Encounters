"""worn.py <a folder with dump.mjs's arrays in it> [-v] · HIS BACKPACK, WORN (24 Dec 2026, R234: "Zavier's backpack bag straps clips into his body and is not properly worn")
The very bag of his rack (assets/w55bag.glb), its own two straps taken out of the loops they stand in on a table and laid over his coat as a man wears them; bound to his bones by the coat under them. README.md says how, from what measures, and what was proved. Step by step:
  bag, param      the model's own straps, each point by where it lies: along, across, through
  strapof         which of the model's points are strap: from the bag's own top seam on
  Coat, guide     his coat as he stands with his arms hanging, and the road a strap takes over it, outside his collar
  Skin, Lay       the band walked out from its road over the coat's own surface to both its edges
  section, pad    the model's round roll made the soft pad it is under a bag's weight; put: its points laid on the band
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
def design(B,arms=('LeftShoulder','LeftArm','LeftForeArm','RightShoulder','RightArm','RightForeArm')):
    """the bind pose with the arms hanging as stance.json has them: the arm bones' LOCAL turns from it, everything else as bound"""
    nodes=B.J['nodes']; W0={j:B.W[i] for i,j in enumerate(B.joints)}; S=json.load(open(HERE+'stance.json'))['w']; Wt={B.joints[B.names.index(n)]:np.array(v).reshape(4,4) for n,v in S.items()}; W={}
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
def strapof(q):
    """which of the model's points are strap: the loops behind the bag, and the short piece of each from the bag's top seam (z -.031, over the corner of its back panel; the handle beside it stands higher than .4065) to them: left stiff, that piece stood out at his back like a stub"""
    x=np.abs(q[:,0]); return ((q[:,2]<ZC)&(x>0.03))|((q[:,2]<=-0.0312)&(q[:,1]>=0.3708)&(q[:,1]<0.4065)&(x>0.022)&(x<0.095))
def bag(LMAX=0.0100):
    """the shipped bag, its straps' long edges halved until none is over LMAX (they lie straight on the model and must bend round a shoulder): new points on the model's own flat triangles, so nothing of it changes shape"""
    if bag.got: return bag.got
    B=Body('w55bag'); P=B.P*0.23+[0,0.23,0]; N=B.N; UV=B.UV; I=B.I.copy()
    for _ in range(4):
        on=strapof(P); e={}; cut=[]; 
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
    q=P*[side,1,1]; m=strapof(q)&(q[:,0]>0); idx=np.where(m)[0]; q=q[idx]; phi=np.arctan2(q[:,1]-0.22,-(q[:,2]+0.045))
    # a first middle line by turn round the loop's middle, then its own length
    g=np.radians(np.linspace(-86,84,60)); C=[]
    for a in g:
        w=np.exp(-((phi-a)/np.radians(5.0))**2); lo=q[w>0.3]
        if len(lo)<4: C.append([np.nan]*3); continue
        C.append([(lo[:,0].min()+lo[:,0].max())/2,*(w[:,None]*q[:,1:]).sum(0)/w.sum()])
    C=np.array(C)[::-1]; ok=~np.isnan(C[:,0]); C=C[ok]; h=np.abs(q[:,2]+0.047)<0.004; xm=(q[h,0].min()+q[h,0].max())/2; h&=np.abs(q[:,0]-xm)<0.018; C=np.r_[[[xm,0.3788,-0.036],[xm,(q[h,1].min()+q[h,1].max())/2,-0.047]],C]; L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))]; sp=[make_smoothing_spline(L,C[:,i],lam=2e-7) for i in range(3)]; LL=L[-1]
    f=lambda s:np.stack([k(s) for k in sp],-1); df=lambda s:np.stack([k.derivative()(s) for k in sp],-1)
    dense=np.linspace(0,LL,500); s=dense[cKDTree(f(dense)).query(q)[1]]
    for _ in range(12):
        c=f(np.clip(s,0,LL)); t=df(np.clip(s,0,LL)); t/=np.linalg.norm(t,axis=1,keepdims=True); s=s+np.einsum('ij,ij->i',q-c,t)*0.8*(1); 
    sc=np.clip(s,0,LL); c=f(sc); t=df(sc); t/=np.linalg.norm(t,axis=1,keepdims=True); w=np.array([1.0,0,0])-t*t[:,:1]; w/=np.linalg.norm(w,axis=1,keepdims=True); n=np.cross(w,t); # which way is out: away from the loop's middle
    out=c-np.array([0,0.22,-0.045])*[0,1,1]; out[:,0]=0; sg=np.sign(np.einsum('ij,ij->i',n,out)); n*=np.where(sg==0,1,sg)[:,None]
    u=np.einsum('ij,ij->i',q-c,w); v=np.einsum('ij,ij->i',q-c,n); m3=np.array([side,1,1]); param.fr=(t*m3,w*m3,n*m3); 
    def end(x):
        c=f(np.array([x]))[0]; t=df(np.array([x]))[0]; t/=np.linalg.norm(t); w=np.array([1.0,0,0])-t*t[0]; w/=np.linalg.norm(w); n=np.cross(w,t); o=c-np.array([0,0.22,-0.045]); n*=np.sign(n[1:]@o[1:]) or 1; return [c*[side,1,1],t*[side,1,1],w*[side,1,1],n*[side,1,1]]
    param.ends=(end(0.0),end(LL)); return idx,s,u,v,LL

BASE=0.985; PANEL=-0.0505; STAND=0.0210; TILT=0.4      # the bag's foot above the floor (as he is bound); its back panel's plane in the bag's own z; how far that plane stands off his back
ARM=('LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand')
class Coat:
    def __init__(s,W=None):
        s.B=Body('p55zavh'); s.W=design(s.B) if W is None else W; B=s.B; s.P=B.skin(s.W); nm=B.names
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
# THE ROAD OF A STRAP over his coat, outside his collar all the way (its edge is a step of 22 to 28 mm, and a strap half on it stands on its edge like a hood: R243). Each place: how far from his middle (his left, his right), its height, its depth, and the way it is looked for from outside. His collar's edge and his sleeve leave a lane 5 to 6 cm wide down his chest; the road is its middle
ROAD=[((.057,.057),1.385,-.050,(.02,.17,-1)),((.067,.067),1.385,-.050,(.05,.50,-1)),((.085,.085),1.383,-.048,(.04,.85,-.75)),((.104,.104),1.380,-.040,(.03,1,-.20)),((.120,.120),1.380,-.028,(.02,1,.25)),((.134,.134),1.375,-.020,(.02,.80,.75)),((.141,.140),1.350,0,(0,.30,1)),((.134,.131),1.315,0,(0,.05,1)),((.122,.117),1.280,0,(0,0,1)),((.111,.105),1.245,0,(0,0,1)),((.103,.097),1.212,0,(.08,0,1)),((.090,.086),1.180,0,(.42,0,.9)),((.078,.076),1.148,-.005,(.85,0,.6)),((.072,.072),1.112,-.025,(1,0,-.10)),((.078,.078),1.072,-.045,(.85,0,-.8))]
def guide(C,side,n=240):
    c=np.array([[q[0][0 if side>0 else 1],q[1],q[2]] for q in ROAD],float); d=np.array([q[3] for q in ROAD],float); d/=np.linalg.norm(d,axis=1,keepdims=True); k=np.arange(len(c)); t=np.linspace(0,len(c)-1,n); cs=CubicSpline(k,c)(t); ds=CubicSpline(k,d)(t); ds/=np.linalg.norm(ds,axis=1,keepdims=True); cs[:,0]*=side; ds[:,0]*=side
    R,K,_=C.cast(cs+ds*0.35,-ds,far=0.45); P=cs+ds*(0.35-R)[:,None]; return t,cs,ds,P,np.isfinite(R)

DS=0.004; BACKZ=-0.118; ZW=PANEL+BACKZ-STAND     # the bag's middle in his depth, so that its panel stands STAND off his back
_a=np.radians(TILT); TY=BASE+0.10; TZ=BACKZ-STAND      # (leant TILT degrees toward his shoulder blades, about the place on its panel 10 cm over its foot: his back is not upright)
def lean(q): q=np.asarray(q,float); return np.stack([q[...,0],q[...,1]*np.cos(_a)-q[...,2]*np.sin(_a),q[...,1]*np.sin(_a)+q[...,2]*np.cos(_a)],-1)
def wdir(p): return lean(np.array([-p[0],p[1],-p[2]]))
def wear(p): return lean(np.c_[-p[:,0],BASE+p[:,1]-TY,ZW-p[:,2]-TZ])+[0,TY,TZ]     # the bag's own place -> on his back (turned to face away from him)
PADEND=((0.296,0.350),(0.342,0.376)); BUCK=(0.388,0.422)       # [the model's length, his]: where the pad begins to round off, its end, the buckle's end. The model's pad narrows over 46 mm, which drawn out with the rest was a leaf's point: here in 26, a round end; the buckle is not drawn out. (The pad ends 21 cm below the top of his shoulder: lower, his chest turns its face away and from the other side its end ran out behind the collar's fold like a knife's point)
KU=[(0,1.02),(0.05,1.05),(0.138,1.10),(0.268,1.10),(0.300,1.12),(0.312,1.16),(0.324,1.17),(0.331,1.12),(0.338,1.0),(0.346,0.84),(0.360,0.74),(0.388,0.74),(0.398,0.74),(0.54,0.74)]; KV=[(0,0.50),(0.308,0.48),(0.330,0.46),(0.338,0.50),(0.350,0.62),(0.383,0.62),(0.398,0.55),(0.54,0.55)]
def lp(T,x): return np.interp(x,[a for a,_ in T],[b for _,b in T])
def norm(v): return v/np.maximum(1e-12,np.linalg.norm(v,axis=-1,keepdims=True))
ROADEND=9.0       # (from this place of the road on it is drawn taut to the bag's corner: inside the pad's last centimetres, so that the pad itself turns toward the bag, as a strap that carries does, and the webbing leaves it straight)
TURN=7.0          # (how softly it turns there, in steps of DS)
sm=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
class Skin:
    """his coat as one even surface: any place near it brought onto it, and which way it faces there, by the planes of the coat's own points round it (the knit's bumps evened out; a fold's other side is not asked)"""
    def __init__(s,C):
        s.v=np.unique(C.T); n=np.zeros_like(C.P); f=np.cross(C.tri[:,1]-C.tri[:,0],C.tri[:,2]-C.tri[:,0])
        for k in range(3): np.add.at(n,C.T[:,k],f)
        s.n=norm(n)[s.v]; s.V=C.P[s.v]; s.t=cKDTree(s.V)
    def on(s,P,N,sig=0.006,k=72,rounds=3):
        for _ in range(rounds):
            d,j=s.t.query(P,k=k); w=np.exp(-(d**2-d[:,:1]**2)/sig**2)*np.clip(np.einsum('ijk,ik->ij',s.n[j],N),0,1)+1e-12; w/=w.sum(1,keepdims=True); c=np.einsum('ij,ijk->ik',w,s.V[j]); n=norm(np.einsum('ij,ijk->ik',w,s.n[j])); P=P-np.einsum('ij,ij->i',P-c,n)[:,None]*n; N=n
        return P,N,j,w
class Lay:
    def __init__(s,C,side):
        """side: +1 his left. The road, then the band walked out from it over the coat to both its edges: s.G, where each place along and across the band lies on him, s.M, which way it faces there"""
        s.C=C; s.side=side; K=s.K=Skin(C); t,c,d,P,ok=guide(C,side); assert ok.all(); _,MP=bag(); param(MP,-side); E0,E1=param.ends; R0=wear(E0[0][None])[0]; R1=wear(E1[0][None])[0]      # (from the strap's own root at the bag's top seam, to its own tab at the bag's corner)
        n0=len(P); F=s.F0=[wdir(E0[1]),wdir(E0[3]),wdir(E0[2])*np.sign(wdir(E0[2])[0]*side)]; R0=R0-F[1]*0.0080; l=np.linalg.norm(P[0]-R0); go=norm(P[3]-P[0]); h=np.linspace(0,1,14)[:-1,None]; first=(2*h**3-3*h**2+1)*R0+(h**3-2*h**2+h)*F[0]*l+(3*h**2-2*h**3)*P[0]+(h**3-h**2)*go*l      # (the line is the strap's underside)
        P=np.r_[first,P,np.linspace(P[-1],R1,14)[1:]]; d=np.r_[np.repeat(d[:1],13,0),d,np.repeat(d[-1:],13,0)]; road=np.r_[np.ones(13),np.ones(n0),np.zeros(13)]*(np.r_[np.zeros(13),t,np.full(13,99)]<ROADEND)
        def even(P,d,road):
            L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; n=int(round(L[-1]/DS)); q=np.linspace(0,L[-1],n+1); f=lambda A:np.stack([np.interp(q,L,A[:,i]) for i in range(3)],1); return q,f(P),norm(f(d)),np.interp(q,L,road)
        q,P,d,road=even(P,d,road); a,b=np.where(road>0.5)[0][[0,-1]]; w=np.zeros(len(P),bool); w[a:b+1]=True
        # the road evened within the coat's surface (its first piece comes down onto it from the bag's seam); after it, the webbing, a line drawn taut over him
        S=P.copy(); S[a:b+1]=np.stack([gaussian_filter1d(P[a:b+1,i],4.0,mode='nearest') for i in range(3)],1); s0,sn,_,_=K.on(S[a:b+1],d[a:b+1]); h=np.einsum('ij,ij->i',S[a:b+1]-s0,sn); t0=np.arange(len(h))*DS; S[a:b+1]=s0+sn*(np.maximum(h,0)*(1-sm((t0-0.030)/0.030)))[:,None]; S[0]=P[0]; P=S; fix=w.copy(); fix[:2]=True; fix[-2:]=True; fix[b-3:b+1]=False; eps=0.0015
        for it in range(900):
            m=np.zeros_like(P); m[1:-1]=(P[:-2]+P[2:])/2-P[1:-1]; m[fix]=0; P=P+0.5*m
            if it%2==0:
                k=K.t.query(P,k=6); x=1/(k[0]+1e-4); x/=x.sum(1,keepdims=True); h=np.einsum('ij,ijk,ijk->i',x,P[:,None]-K.V[k[1]],K.n[k[1]]); nn=norm((x[:,:,None]*K.n[k[1]]).sum(1)); g=(h<eps)&(h>-0.05)&~fix&(k[0].min(1)<0.05); P[g]+=((eps-h[g])[:,None]*nn[g])
        # the turn eased, on the coat
        i0,i1=max(3,b-26),min(len(P)-3,b+26); e=np.stack([gaussian_filter1d(P[:,i],TURN,mode='nearest') for i in range(3)],1); k=np.zeros(len(P)); k[i0:i1]=np.hanning(i1-i0)**0.5; P=P*(1-k[:,None])+e*k[:,None]; r,n,_,_=K.on(P[i0:i1],d[i0:i1]); h=np.einsum('ij,ij->i',P[i0:i1]-r,n); near=h<0.012; P[i0:i1]+=n*((np.maximum(eps,np.minimum(h,eps+0.0*h))-h)*near*(k[i0:i1]**0.5))[:,None]
        q,P,d,_=even(P,d,road); L=s.L=q[-1]; s.q=q; P0,N0,_,_=K.on(P,d,sig=0.010); gap=np.einsum('ij,ij->i',P-P0,N0); s.gap=gap; T=norm(np.gradient(gaussian_filter1d(P,2.5,axis=0,mode='nearest'),axis=0)); N=norm(gaussian_filter1d(N0,3.0,axis=0,mode='nearest')); k0=sm((q-0.004)/0.045)[:,None]; N=norm(F[1]*(1-k0)+N*k0)
        # which way it lies across at the bag's seam and at its corner is the model's own there, turned with the bag
        o=np.array([side,0,0]); Ne,Xe=wdir(E1[3]),wdir(E1[2]); Xe=Xe*np.sign(Xe@o); s.Ne,s.Xe=Ne,Xe; ke=sm((q-(L-0.095))/0.088)[:,None]; N=norm(N*(1-ke)+Ne*ke); N=norm(N-T*np.einsum('ij,ij->i',N,T)[:,None]); X=np.cross(T,N); X*=np.sign(X[len(P)//3]@o)
        s.T,s.X,s.N,s.P=T,X,N,P; s.uu=np.linspace(-0.032,0.032,27); s.uu=np.arange(-17,18)*(s.uu[1]-s.uu[0]); du=s.uu[1]-s.uu[0]; mid=len(s.uu)//2; on=1-sm((gap-0.0025)/0.006); s.on=on; G=np.zeros((len(P),len(s.uu),3)); M=np.zeros_like(G); G[:,mid]=P*(1-on[:,None])+P0*on[:,None]; M[:,mid]=N
        for g in (1,-1):      # walked out step by step: on the coat along its surface, off it straight on
            p=G[:,mid].copy(); n=N.copy(); e=X*g
            for j in range(1,mid+1):
                r=p+e*du; r1,n1,_,_=K.on(r,n); far=np.linalg.norm(r1-r,axis=1); k=(on*(1-sm((far-0.004)/0.006)))[:,None]; r=r*(1-k)+r1*k; n=norm(n*(1-k)+n1*k); e=r-p; e=norm(e-n*np.einsum('ij,ij->i',e,n)[:,None]); p=r; G[:,mid+g*j]=r; M[:,mid+g*j]=n
        for _ in range(3):      # a pad does not follow every hollow: evened along and across, and never under the coat
            G=np.stack([gaussian_filter(G[:,:,i],(1.6,1.6),mode='nearest') for i in range(3)],2); g=G.reshape(-1,3); r,n,_,_=K.on(g,M.reshape(-1,3),sig=0.004,rounds=1); h=np.einsum('ij,ij->i',g-r,n); up=(h<0)&(h>-0.02)&(np.linalg.norm(g-r,axis=1)<0.02); g[up]-=n[up]*h[up][:,None]; G=g.reshape(G.shape)
        a=np.gradient(G,axis=0); b=np.gradient(G,axis=1); m=norm(np.cross(a,b)); m*=np.sign((m*M).sum(2,keepdims=True)); s.M=norm(np.stack([gaussian_filter(m[:,:,i],(1.5,1.2),mode='nearest') for i in range(3)],2)); s.G=G
    def at(s,sq,u,v):
        i=np.clip(sq/s.q[-1]*(len(s.q)-1),0,len(s.q)-1.001); a=i.astype(int); f=(i-a)[:,None]; j=np.clip((u-s.uu[0])/(s.uu[1]-s.uu[0]),0,len(s.uu)-1.001); b=j.astype(int); r=(j-b)[:,None]; g=lambda A:(A[a,b]*(1-r)+A[a,b+1]*r)*(1-f)+(A[a+1,b]*(1-r)+A[a+1,b+1]*r)*f; h=lambda A:A[a]*(1-f)+A[a+1]*f; N=norm(g(s.M)); return g(s.G)+N*v[:,None],N,norm(h(s.X)),norm(h(s.T))
"""THE PAD'S OWN CROSS-SECTION. The model's strap is a round roll, 54 mm by 25, leaning to one side; under a bag's weight it is a soft pad: 9.5 mm in the middle, thinner to both sides, its edges round and lying on the coat. Each of the model's points keeps its place along, across, and between the underside and the top"""
THICK=0.0085; SINK=0.0010; EDGE=0.30
def section(B,P,idx,s,u,v,LL):
    """for each point of a strap: its share across (-1 to 1) and its share between the model's own underside (0) and top (1) there"""
    inv=np.full(len(P),-1); inv[idx]=np.arange(len(idx)); T=inv[B.I]; T=T[(T>=0).all(1)]; A=np.stack([s,u,v],1)[T]; gs=np.arange(0.002,LL,0.004); gx=np.linspace(-1,1,41); lo=np.zeros(len(gs)); hi=np.zeros(len(gs)); top=np.full((len(gs),41),np.nan); bot=top.copy(); segs=[]
    for i,z in enumerate(gs):
        a=A[(A[:,:,0].min(1)<z)&(A[:,:,0].max(1)>z)]; p=[]
        for x,y in ((0,1),(1,2),(2,0)):
            f=(z-a[:,x,0])/np.where(np.abs(a[:,y,0]-a[:,x,0])<1e-9,1e-9,a[:,y,0]-a[:,x,0]); ok=(f>=0)&(f<=1); q=a[:,x,1:]+(a[:,y,1:]-a[:,x,1:])*f[:,None]; q[~ok]=np.nan; p.append(q)
        p=np.stack(p,1); two=[r[np.isfinite(r[:,0])][:2] for r in p]; g=np.array([r for r in two if len(r)==2]); segs.append(g); lo[i],hi[i]=g[:,:,0].min(),g[:,:,0].max()
    m=int(0.014/0.004); lo[:m]=lo[m]; hi[:m]=hi[m]; lo=gaussian_filter1d(lo,1.0,mode='nearest'); hi=gaussian_filter1d(hi,1.0,mode='nearest')      # (at the very seam a cut across is not whole)
    for i,g in enumerate(segs):
        x=(g[:,:,0]-(lo[i]+hi[i])/2)/((hi[i]-lo[i])/2)
        for j,z in enumerate(gx*0.985):
            f=(z-x[:,0])/np.where(np.abs(x[:,1]-x[:,0])<1e-9,1e-9,x[:,1]-x[:,0]); ok=(f>=0)&(f<=1); 
            if ok.any(): y=g[ok,0,1]+(g[ok,1,1]-g[ok,0,1])*f[ok]; top[i,j],bot[i,j]=y.max(),y.min()
    for M in (top,bot):
        for i in range(len(gs)): k=np.isfinite(M[i]); M[i]=np.interp(np.arange(41),np.where(k)[0],M[i][k]) if k.any() else 0
    top[:m]=top[m]; bot[:m]=bot[m]
    from scipy.ndimage import maximum_filter1d; top=gaussian_filter(maximum_filter1d(top,7,axis=1,mode='nearest'),(1.0,1.5),mode='nearest'); bot=gaussian_filter(bot,(1.0,1.0),mode='nearest')      # (its stitched line stays a line: the top is read over it)
    xn=(u-(np.interp(s,gs,lo)+np.interp(s,gs,hi))/2)/((np.interp(s,gs,hi)-np.interp(s,gs,lo))/2); i=np.clip((s-gs[0])/0.004,0,len(gs)-1.001); a=i.astype(int); f=i-a; j=np.clip((xn+1)/2*40,0,39.999); b=j.astype(int); r=j-b; g=lambda A:(A[a,b]*(1-r)+A[a,b+1]*r)*(1-f)+(A[a+1,b]*(1-r)+A[a+1,b+1]*r)*f; vt,vb=g(top),g(bot); return np.clip(xn,-1,1),np.clip((v-vb)/np.maximum(0.002,vt-vb),-0.05,1.05),(np.interp(s,gs,hi)-np.interp(s,gs,lo))/2,v-vb
def pad(x,k,T=THICK):
    X=np.clip(np.abs(x),0,1); e=EDGE*T; top=e+(T-e)*(1-X**3.2)**(1/2.2); low=-SINK+(e+SINK)*(1-np.sqrt(1-X**7)); return low+(top-low)*k
def put(C,lays,B,P):
    Nn=norm(lean(np.c_[-B.N[:,0],B.N[:,1],-B.N[:,2]])); put.k=np.zeros(len(P))
    """the model's straps laid on the coat: new places for their points; which triangles are strap, which bag"""
    Q=wear(P); st=np.zeros(len(P),int); info={}
    for ms in (1,-1):          # the model's +x strap goes over his right shoulder: he wears the bag turned round
        side=-ms; Y=lays[side]; idx,s,u,v,LL=param(P,ms); x,k,half,vh=section(B,P,idx,s,u,v,LL); sq=np.interp(s,[0,0.05,PADEND[0][0],PADEND[1][0],BUCK[0],LL],[0,0.055,PADEND[0][1],PADEND[1][1],BUCK[1],Y.L]); uw=x*half*lp(KU,s); b=sm((s-0.316)/0.020); h=pad(x,k,THICK+0.0080*(1-sm(s/0.075)))*(1-b)+(vh*lp(KV,s)+0.0009)*b; h=np.minimum(h,np.interp(s,[0.322,0.334,0.342,CUT],[0.0095,0.0056,0.0014,0.0003])); p,N,X,T=Y.at(sq,uw,h); kk=(sm((s-0.001)/0.014)*(1-sm((s-(LL-0.016))/0.015)))[:,None]; Q[idx]=Q[idx]*(1-kk)+p*kk; st[idx]=ms; info[side]=(idx,s,sq,uw,h); put.k[idx]=kk[:,0]
    # which way it faces now: read from the laid shape itself (points of one place share one answer), given over to the model's own at the bag
    key=np.unique(np.round(P/1e-5).astype(np.int64),axis=0,return_inverse=True)[1].ravel(); n=np.zeros((key.max()+1,3)); f=np.cross(Q[B.I[:,1]]-Q[B.I[:,0]],Q[B.I[:,2]]-Q[B.I[:,0]])
    for a in range(3): np.add.at(n,key[B.I[:,a]],f)
    n=norm(n)[key]; g=np.sign((norm(np.cross(P[B.I[:,1]]-P[B.I[:,0]],P[B.I[:,2]]-P[B.I[:,0]]))*norm(B.N[B.I].sum(1))).sum(1).mean()); m=put.k[:,None]; put.N=norm(Nn*(1-m)+n*g*m)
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
    dense=np.zeros((len(C.P),len(nm))); np.add.at(dense,(np.arange(len(C.P))[:,None],B.ji),B.jw); D=dense[:,bi]; D/=np.maximum(1e-9,D.sum(1,keepdims=True)); DT=D.copy(); DT[:,[6,8]]=0; DT=np.where(DT.sum(1,keepdims=True)>0.05,DT/np.maximum(1e-9,DT.sum(1,keepdims=True)),0)
    for side,Y in lays.items():
        _,_,j,w=Y.K.on(Y.G.reshape(-1,3),Y.M.reshape(-1,3),sig=0.0045,rounds=1); o=lambda A:np.einsum('ij,ijk->ik',w,A[Y.K.v][j]).reshape(len(Y.P),len(Y.uu),-1); G=o(D); GT=o(DT); GT[GT.sum(2)<1e-6]=np.eye(len(BN))[2]; GT/=GT.sum(2,keepdims=True); GT=np.stack([gaussian_filter(GT[:,:,j],(WSM,13.0),mode='nearest') for j in range(GT.shape[2])],2); wk=np.clip((Y.q-0.433)/0.09,0,1); wk=(wk*wk*(3-2*wk))[:,None,None]
        G/=np.maximum(1e-9,G.sum(2,keepdims=True)); G=np.stack([gaussian_filter(G[:,:,j],(SM,1.0),mode='nearest') for j in range(G.shape[2])],2); G/=G.sum(2,keepdims=True); G=G*(1-wk)+GT*wk; idx,s,sq,uw,vv=info[side]; i=np.clip(sq/Y.q[-1]*(len(Y.q)-1),0,len(Y.q)-1.001); a=i.astype(int); f=(i-a)[:,None]; j=np.clip((uw-Y.uu[0])/(Y.uu[1]-Y.uu[0]),0,len(Y.uu)-1.001); b=j.astype(int); r=(j-b)[:,None]
        S=(G[a,b]*(1-r)+G[a,b+1]*r)*(1-f)+(G[a+1,b]*(1-r)+G[a+1,b+1]*r)*f; sm=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1)); kk=(sm((sq-0.0)/TOPB)*(1-sm((sq-(Y.L-LOWB))/LOWB)))[:,None]; W[idx]=W[idx]*(1-kk)+S*kk
    W/=W.sum(1,keepdims=True)
    for idx,s,sq,uw,vv in info.values(): W[idx]=four(W[idx],sq)
    o=np.argsort(-W,axis=1)[:,:4]; w4=np.take_along_axis(W,o,1); w4/=w4.sum(1,keepdims=True); return np.array(bi)[o],w4
def four(W,sq):
    """a point holds four bones and no more: past the pad's end the fifth one's share is taken off all of them, so that a bone leaves a row only when its share is nothing. Cut off at four, the band stepped aside wherever one of the four changed: 1.9 mm at his left side, 3.6 at his right"""
    r=np.clip((sq-PADEND[1][1]-0.004)/0.016,0,1); r=r*r*(3-2*r); return np.maximum(0,W-np.sort(W,1)[:,-5:-4]*r[:,None])
SM=1.2; WSM=9.0; TOPB=0.050; LOWB=0.16      # (the webbing under the arm is drawn taut between his chest and the bag: it never goes with the sleeve)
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
Q0=0.478; OFFF={1:0.003,-1:0.009}      # (how far off his chest the band may stand before it goes under the arm, his left and his right: judged by what the film's own lens sees of either)
def fit(C,lays,info,ji,jw,eps=0.0035,verbose=True):
    at,bones,W,D=frames(); pick=np.array(D['fit']); B=C.B; nm=B.names; bi=np.array([nm.index(n) for n in BN]); V=np.unique(C.T); out={}
    M=[]; P=[]; Nn=[]
    for i in pick: Wp=pose(C,bones,W[i]); M.append(np.einsum('nij,njk->nik',Wp,B.ibm)); p=B.skin(Wp); n=vnorm(p,C.T); P.append(p[V]); Nn.append(n[V])
    for side,Y in lays.items():
        k=np.where(Y.q>=Q0)[0]; c0=Y.G[k,len(Y.uu)//2]      # (the band's underside, its middle)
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
        cost=gaussian_filter1d(cost,4.0,axis=0,mode='nearest'); oi=cost.argmin(1); cap=np.interp(Y.q[k],[0.583,0.633],[FR,0.009]); oi=np.minimum(oi,np.array([np.where(OFF<=c+1e-6)[0].max() for c in cap])); of=gaussian_filter1d(OFF[oi],3.0,mode='nearest'); Wn=np.array([WW[n,oi[n]] for n in range(len(k))]); Wn=np.stack([gaussian_filter1d(Wn[:,j],3.0,mode='nearest') for j in range(len(bi))],1); Wn/=Wn.sum(1,keepdims=True)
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
        idx,s,sq,uw,vv=info[side]; L=lays[side].L; Wn=gaussian_filter1d(Wn,0.010/np.median(np.diff(q)),axis=0,mode='nearest'); w=np.stack([np.interp(sq,q,Wn[:,j]) for j in range(len(bi))],1); k=(sm((sq-Q0-0.005)/0.05)*(1-sm((sq-(L-0.030))/0.025)))[:,None]; f=np.zeros((len(idx),len(nm))); f[:,bi]=w; d[idx]=four(d[idx]*(1-k)+f*k,sq)
    o=np.argsort(-d,axis=1)[:,:4]; w4=np.take_along_axis(d,o,1); return o,w4/w4.sum(1,keepdims=True)
def push(Q,info,lays,fitd):
    for side,(q,of) in fitd['off'].items():
        idx,s,sq,uw,vv=info[side]; Y=lays[side]; N=np.stack([np.interp(sq,Y.q,Y.N[:,j]) for j in range(3)],1); Q[idx]=Q[idx]+norm(N)*np.interp(sq,q,of,left=0)[:,None]
    return Q

"""WHERE A STRAP PRESSES: a dark line on the knit along both its edges, darkest where they meet and gone within a centimetre, lying on the coat and riding it (its own weights there); it goes into the same piece as the soft shade"""
CUT=0.354      # [the model's length]: the pad's end goes down under the webbing here; past it its webbing and its buckle (thin loops, lumps) give way to the two pieces made below
def web(lays):
    """THE WEBBING AND ITS BUCKLE, made here: a flat nylon band 25 mm wide out of the middle of the pad's round end, over the end bars of one ladder-lock and under its middle one, and on, taut, to the bag's corner. Each point: which strap, along, across, over the coat; each facet its own points, so its edges take the light"""
    A={k:[] for k in ('side','q','u','h','uv')}; I=[]; O=[]; n=0; Q1=PADEND[1][1]; lock=Q1+0.010
    def grid(side,q,u,h,uv,out,close=False):      # a sheet of (rows, columns) points
        nonlocal n; r,c=q.shape; 
        for k,v in (('side',np.full(q.shape,side)),('q',q),('u',u),('h',h)): A[k].append(v.reshape(-1))
        A['uv'].append(uv.reshape(-1,2)); O.append(out.reshape(-1,3)); a=np.arange(r*c).reshape(r,c)+n; n+=r*c; t=np.r_[np.c_[a[:-1,:-1].ravel(),a[1:,:-1].ravel(),a[1:,1:].ravel()],np.c_[a[:-1,:-1].ravel(),a[1:,1:].ravel(),a[:-1,1:].ravel()]]; I.append(t)
    def prism(side,path,sect,along):      # an eight-sided bar: its section's corners, facet by facet, along its length
        m=len(sect)
        for i in range(m):
            p,r=np.array(sect[i]),np.array(sect[(i+1)%m]); e=r-p; o=np.array([e[1],-e[0]])/np.hypot(*e); L_=len(path); a=np.repeat(np.array(path)[:,None],2,1); b=np.repeat(np.array([p[0],r[0]])[None],L_,0); h=np.repeat(np.array([p[1],r[1]])[None],L_,0); uv=np.full((L_,2,2),0.5/64); z=np.zeros((L_,2,3)); z[:,:,2]=o[1]
            if along: z[:,:,1]=o[0]; grid(side,a,b,h,uv,z)
            else: z[:,:,0]=o[0]; grid(side,b,a,h,uv,z)
    oct_=lambda c,w,lo,hi,b:[(c-w/2+b,lo),(c-w/2,lo+b),(c-w/2,hi-b),(c-w/2+b,hi),(c+w/2-b,hi),(c+w/2,hi-b),(c+w/2,lo+b),(c+w/2-b,lo)][::-1]
    for side,Y in lays.items():
        q=np.r_[np.arange(Q1-0.016,lock+0.034,0.0015),np.arange(lock+0.034,Y.L-0.002,0.004)]; bars=(lock+0.0025,lock+0.0125,lock+0.0225); top=np.interp(q,[Q1-0.016,Q1,lock-0.004,bars[0]-0.002,bars[0]+0.002,bars[1]-0.004,bars[1]+0.004,bars[2]-0.002,bars[2]+0.002,bars[2]+0.009],[0.0026,0.0026,0.0024,0.0058,0.0058,0.0016,0.0016,0.0058,0.0058,0.0022]); top=gaussian_filter1d(top,1.2,mode='nearest')+np.interp(q,[lock+0.034,lock+0.062,lock+0.130,lock+0.190],[0,0.0042,0.0042,0.0015])      # (over the hollow of his side it is drawn a little off the knit: there the coat moves most, and bit into its edge)
        half=0.0125; th=0.0015; T_=[(-half,.35),(-half+.0009,.92),(-.0062,1.0),(0,1.0),(.0062,1.0),(half-.0009,.92),(half,.35)]; w=np.arange(len(T_)); u=np.repeat(np.array([a for a,_ in T_])[None],len(q),0); h=(top-th)[:,None]+th*np.array([b for _,b in T_])[None]; uv=np.stack([u/0.0084,np.repeat((q/0.0084)[:,None],len(T_),1)],2); o=np.zeros(u.shape+(3,)); o[:,:,1]=np.array([-.9,-.5,0,0,0,.5,.9]); o[:,:,2]=np.array([.3,.85,1,1,1,.85,.3]); grid(side,np.repeat(q[:,None],len(T_),1),u,h,uv,o)
        ub=np.array([half,.0062,0,-.0062,-half]); u=np.repeat(ub[None],len(q),0); o=np.zeros(u.shape+(3,)); o[:,:,2]=-1; grid(side,np.repeat(q[:,None],5,1),u,np.repeat((top-th)[:,None],5,1),np.stack([u/0.0084,np.repeat((q/0.0084)[:,None],5,1)],2),o)
        r=np.linspace(lock-0.0005,lock+0.0255,5)
        for c in (-.0152,.0152): prism(side,r,oct_(c,.0044,.0006,.0056,.0011),True)
        for b_,hi in ((bars[0],.0040),(bars[1],.0050),(bars[2],.0040)): prism(side,np.linspace(-.0140,.0140,6),oct_(b_,.0046,.0008,hi,.0010),False)
        for e_,sg in ((r[0],-1),(r[-1],1)):      # (the rails' two ends)
            for c in (-.0152,.0152): s8=np.array(oct_(c,.0044,.0006,.0056,.0011)); 
            for c in (-.0152,.0152):
                s8=np.array(oct_(c,.0044,.0006,.0056,.0011)); a=np.full((2,4),e_); u=np.array([s8[[7,6,5,4],0],s8[[0,1,2,3],0]]); h=np.array([s8[[7,6,5,4],1],s8[[0,1,2,3],1]]); o=np.zeros((2,4,3)); o[:,:,0]=sg; grid(side,a,u,h,np.full((2,4,2),0.5/64),o)
    A={k:np.concatenate(v) for k,v in A.items()}; return A,np.concatenate(I),np.concatenate(O)

SKIRT=((-0.0035,0.0),(0.0002,0.48),(0.0035,0.24),(0.0100,0.0))      # (how far out from the strap's edge, how dark. Nothing at its inner side: the game draws the shade a little nearer the lens, and from behind, over the top of his shoulder, a dark inner side stood as a line on the strap's own rim)
def skirt(C,lays,info):
    B=C.B; nm=B.names; P=[];J=[];W=[];A=[];I=[]; n=0
    for side,Y in lays.items():
        idx,s,sq,uw,h=info[side]; q=np.arange(0.060,Y.L-0.030,0.006); lo=np.array([uw[np.abs(sq-a)<0.005].min() for a in q]); hi=np.array([uw[np.abs(sq-a)<0.005].max() for a in q]); lo=gaussian_filter1d(lo,1.0,mode='nearest'); hi=gaussian_filter1d(hi,1.0,mode='nearest'); on=np.interp(q,Y.q,Y.on)*(1-sm((q-Q0)/0.10))      # (only where it lies on him: the webbing hangs free)
        for e,g in ((lo,-1),(hi,1)):
            cols=[]
            for d,a in SKIRT:
                p,N,_,_=Y.at(q,e+g*d,np.full(len(q),0.0004)); r,_,j,w=Y.K.on(p,N,sig=0.0045,rounds=1); v=Y.K.v[j]; f=np.zeros((len(q),len(nm))); np.add.at(f,(np.repeat(np.arange(len(q)),v.shape[1]*4),B.ji[v].reshape(-1)),(B.jw[v]*w[:,:,None]).reshape(-1)); o=np.argsort(-f,1)[:,:4]; f=np.take_along_axis(f,o,1); f/=f.sum(1,keepdims=True); P.append(p); J.append(o); W.append(f); A.append(a*on); cols.append(n+np.arange(len(q))); n+=len(q)
            for a,b in zip(cols[:-1],cols[1:]): t=np.r_[np.c_[a[:-1],b[:-1],b[1:]],np.c_[a[:-1],b[1:],a[1:]]]; I.append(t if g*side>0 else t[:,::-1])
    P,J,W,A,I=np.concatenate(P),np.concatenate(J),np.concatenate(W),np.concatenate(A),np.concatenate(I); I=I[(A[I]>0.01).any(1)]; k=np.unique(I); re=np.full(len(P),-1); re[k]=np.arange(len(k)); return unbind(C,P[k],J[k],W[k]),J[k],W[k],A[k],re[I]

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

OPEN=0.72; RIM=0.75
def put_(name,**a):
    for k,(v,t) in a.items(): np.asarray(v).astype(t).tofile(H+name+'.'+k)
def out():
    """both pieces as plain arrays for glb.mjs: the bag with its soft shade, and what it shades of his coat"""
    Z=np.load(H+'bound.npz'); S=np.load(H+'shade.npz'); L=Body('p55zav',0); hb=Body('p55zavh'); ji,jw=Z['ji'],Z['jw']; nmB=hb.names; nmL=L.names; a=1-np.clip(S['lit'],0,1)**0.6; keep=(a[L.I]>0.03).any(1); T=L.I[keep]; v=np.unique(T); re=np.full(len(L.P),-1); re[v]=np.arange(len(v))
    lw=np.where(L.jw[v]>0.004,L.jw[v],0); lw/=lw.sum(1,keepdims=True); used=[]; [used.append(n) for n in [nmB[i] for i in sorted(set(ji[jw>1e-6].ravel().tolist()))]+[nmL[i] for i in sorted(set(L.ji[v][lw>0].ravel().tolist()))] if n not in used]; m={n:i for i,n in enumerate(used)}
    mp=lambda J,W,nm:np.vectorize(lambda x:m.get(nm[x],0))(J)
    w=np.where(jw>1e-6,jw,0); w/=w.sum(1,keepdims=True); kj,kw=Z['KJ'],np.where(Z['KW']>0.004,Z['KW'],0); kw/=kw.sum(1,keepdims=True); [used.append(n) for n in [nmB[i] for i in sorted(set(kj[kw>0].ravel().tolist()))] if n not in used]; m.update({n:i for i,n in enumerate(used)}); sky=np.c_[np.rint(S['sky'][:,:3]*15),np.rint(np.clip(S['sky'][:,3],0,1)*31)]
    n0=int(Z['n0']); XI=Z['I']; wq=Z['sq2'][n0:]; w3=np.maximum(sky[n0:,3],np.rint(31*np.clip(OPEN-(wq-PADEND[1][1]-0.05)*2.2,0.25,OPEN))); fall=np.where(Z['st'][n0:]==1,np.interp(wq-PADEND[1][1],[0.002,0.008,0.0115,0.0145,0.0175],[0.30,0.40,0.52,0.72,1.0]),1.0); sky[n0:,3]=np.minimum(w3,np.rint(31*fall))      # (the webbing beside its buckle is in the open: never the black of the arm's shade. On his right the lamp stands behind his arm, and what rises there from under the pad's end to the buckle comes out of the pad's shade by degrees: without it that was a pale fleck, and all of it in the dark a black square)
    mB,mP=bag()      # the pad's two rims take a hair more light: from far off his coat and his straps are nearly one grey, and an edge is what tells them apart
    for ms in (1,-1): i_,s_,u_,v_,LL_=param(mP,ms); x_,k_,_,_=section(mB,mP,i_,s_,u_,v_,LL_); r=i_[(np.abs(x_)>0.70)&(k_>0.35)&(s_>0.06)&(s_<0.330)]; sky[r,3]=np.maximum(sky[r,3],np.rint(31*RIM))
    for name,t in (('worn',XI[(XI<n0).all(1)]),('web',XI[(XI>=n0).all(1)])): v2=np.unique(t); r2=np.full(len(Z['R']),-1); r2[v2]=np.arange(len(v2)); put_(name,p=(Z['R'][v2],np.float32),n=(Z['Nb'][v2],np.float32),t=(Z['UV'][v2],np.float32),i=(r2[t],np.uint32),j=(mp(ji,w,nmB)[v2],np.uint8),w=(w[v2],np.float32),s=(sky[v2],np.int8)); print(name,len(v2),'points',len(t),'triangles')
    o=np.argsort(-lw,axis=1); lw=np.take_along_axis(lw,o,1); lj=np.take_along_axis(L.ji[v],o,1); al=np.r_[a[v],Z['KA']]; put_('wshade',p=(np.r_[L.P[v],Z['KP']],np.float32),c=(np.c_[np.zeros((len(al),3)),np.rint(np.clip(al,0,1)*255)],np.uint8),i=(np.r_[re[T],Z['KI']+len(v)],np.uint32),j=(np.r_[mp(lj,lw,nmL),mp(kj,kw,nmB)],np.uint8),w=(np.r_[lw,kw],np.float32))
    I2=[nmB.index(n) for n in used]; json.dump({'bones':used,'ibm':[hb.ibm[u].T.ravel().tolist() for u in I2],'n':len(Z['R'])},open(H+'worn.meta.json','w')); print('bones',used); print('the bag',len(Z['R']),'points; the shade',len(v),'points',len(T),'triangles, and',len(Z['KP']),'points',len(Z['KI']),'triangles beside the straps'); d=max(abs(hb.ibm[nmB.index(n)]-L.ibm[nmL.index(n)]).max() for n in used); print('inverse binds of his two bodies differ by',d)

def make():
    C=Coat(); lays={sd:Lay(C,sd) for sd in (1,-1)}; B,P=bag(); n0=len(P); cut=np.zeros(n0,bool); tab={}
    for ms in (1,-1): idx,s,_,_,_=param(P,ms); cut[idx[s>CUT]]=True; tab[-ms]=param.ends[1][0]
    Q,st,info=put(C,lays,B,P); B.I=B.I[~cut[B.I].any(1)]      # (the model's own webbing and buckle are out: web() makes them)
    X,XI,XO=web(lays); m=len(X['side']); Q=np.r_[Q,np.zeros((m,3))]; XN=np.zeros((m,3)); o=np.zeros((m,3)); st[cut]=0; st=np.r_[st,-X['side'].astype(int)]; P=np.r_[P,np.array([tab[sd] for sd in X['side']])]
    for sd,Y in lays.items():
        w=np.where(X['side']==sd)[0]; p,N,Xv,T=Y.at(X['q'][w],X['u'][w],X['h'][w]); Q[n0+w]=p; o[w]=T*XO[w,:1]+Xv*XO[w,1:2]+N*XO[w,2:]; idx,s,sq,uw,h=info[sd]; ok=~cut[idx]; info[sd]=(np.r_[idx[ok],n0+w],np.r_[s[ok],X['q'][w]],np.r_[sq[ok],X['q'][w]],np.r_[uw[ok],X['u'][w]],np.r_[h[ok],X['h'][w]])
    q=Q[n0:]; f=np.cross(q[XI[:,1]]-q[XI[:,0]],q[XI[:,2]]-q[XI[:,0]]); back=(f*o[XI].sum(1)).sum(1)<0; XI[back]=XI[back][:,::-1]; f[back]*=-1; [np.add.at(XN,XI[:,k],f) for k in range(3)]; put.N=np.r_[put.N,norm(XN)]; B.I=np.r_[B.I,XI+n0]; B.UV=np.r_[B.UV,X['uv']]; B.N=np.r_[B.N,np.zeros((m,3))]; print('the webbing and its two buckles: %d points, %d triangles'%(m,len(XI)))
    ji,jw=weights(C,lays,info,P,st); fd=fit(C,lays,info,ji,jw,verbose='-v' in sys.argv); Q=push(Q,info,lays,fd); ji,jw=taut((ji,jw),info,lays,fd,C.B.names); R=unbind(C,Q,ji,jw); Nb=unturn(C,put.N,ji,jw)
    KP,KJ,KW,KA,KI=skirt(C,lays,info); sq2=np.zeros(len(P)); [sq2.__setitem__(info[sd][0],info[sd][2]) for sd in (1,-1)]; np.savez(H+'bound.npz',KP=KP,KJ=KJ,KW=KW,KA=KA,KI=KI,Nn=put.N,Nb=Nb,R=R,ji=ji,jw=jw,Q=Q,st=st,sq=np.concatenate([info[1][2],info[-1][2]]),sq2=sq2,I=B.I,UV=B.UV,N=B.N,P=P,n0=n0); print('laid and bound: straps %.3f and %.3f m'%(lays[1].L,lays[-1].L))
if __name__=='__main__': make(); shade(); out()
