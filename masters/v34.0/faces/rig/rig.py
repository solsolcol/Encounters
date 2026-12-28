# rig.py · A HEAD WITH THE NEW MOVEMENTS, POSED AND DRAWN as the game draws it (tools/face/facedraw.py), the old eleven still in it
import sys,time; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import carry as CA; from ictlib import *; from scipy.spatial import cKDTree
smo=CA.smo
def rigid(A,B): ma,mb=A.mean(0),B.mean(0); U,s,Vt=np.linalg.svd((B-mb).T@(A-ma)); S=np.eye(3); S[2,2]=np.sign(np.linalg.det(U@Vt)); R=U@S@Vt; return R,mb-R@ma
class Rig(FD.Head):
    def __init__(s,who,f=None,light=True):
        s.__dict__.update(head(who).__dict__); s.f=f or CA.carry(who); f=s.f; s.new={n:i for i,n in enumerate(ENAME)}; s.X=f.X.copy(); s.old=list(s.names); s.light=light
        q=s.P['face']; s.P=dict(s.P); s.P['face']=dict(pos=(f.V/s.SC).astype(np.float32),ix=np.ascontiguousarray(f.T.astype(np.int32)),nor=f.N.astype(np.float32),uv=f.uv.astype(np.float32),uv1=f.uv1.astype(np.float32),m=(f.M/s.SC).astype(np.float32),mn=f.mn.astype(np.float32) if f.mn is not None else None)
        s.K=f.K; s.nk=s.K.max()+1; s.g0=s.gn(f.V)
        if os.environ.get('TEETH','1')!='0': import teeth; s.P['mouth']=teeth.lay(s,who)      # (real teeth, gums and a tongue in the place of the drawn rows)
        s.mouth(who); s.fix=[]
    def gn(s,V):                                       # the skin's own direction at each point, one for a place
        T=s.f.T; n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); N=np.zeros((s.nk,3)); 
        for k in range(3): np.add.at(N,s.K[T[:,k]],n)
        N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-15); return N[s.K]
    def mouth(s,who):                                  # what lies behind the lips: the linings go with the lips' own edge, less and less inward; the lower teeth, the gum and the tongue are the jaw's
        f=s.f; z=np.load(F+'/fit-%s.npz'%who); sc,R,t=float(z['s']),z['R'],z['t']; q=s.P['mouth']; V=q['pos'].astype(float)*s.SC; J=q['m'][:,s.names.index('jaw')].astype(float)*s.SC; col=q['col']; X=np.zeros((len(ENAME),len(V),3)); s.jaw={}
        lt=np.arange(19247,21451); A=sc*(NEU[lt]*0.01)@R.T+t
        for i,n in enumerate(ENAME):
            E=EXP[i][lt].astype(float)*0.01*sc@R.T
            if np.linalg.norm(E,axis=1).max()>2e-4: s.jaw[n]=rigid(A,A+E)
        up=np.where(f.tw&~f.lowtw)[0]; lo=np.where(f.lowtw)[0]; from scipy.sparse import csr_matrix; from scipy.sparse.csgraph import connected_components
        T=q['ix']; e=np.vstack([T[:,[0,1]],T[:,[1,2]]]); _,lb=connected_components(csr_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(V),len(V))),directed=False); s.mpart=lb; zl=f.L[13,2]; yl=f.L[13,1]; info=[]
        # each point's share of the jaw as the old rig gives it: the turn its lower teeth take, and how much of that turn a point takes
        kinds={}
        for c in range(lb.max()+1):
            i=np.where(lb==c)[0]; P=V[i]; red=col[i].mean(0)
            if 'part' in q and q['part'][i[0]]>=0: kinds[c]=['upper teeth','lower teeth','gum','tongue','bag'][q['part'][i[0]]]; continue
            deep=np.ptp(P[:,2]); wide=np.ptp(P[:,0]); teeth=(len(i)>150)&(red[2]/max(red[0],1e-3)>0.6)
            kinds[c]=('upper teeth' if np.abs(J[i]).max()<0.001 else 'lower teeth') if teeth else 'lining' if P[:,2].max()>zl-0.0045 and len(i)>150 else 'cheek' if wide<0.002 else 'tongue' if wide<0.036 and P[:,1].max()<yl else 'throat'
        i=np.where(np.isin(lb,[c for c in kinds if kinds[c]=='lower teeth']))[0]; Rj,tj=rigid(V[i],V[i]+J[i]); full=V@Rj.T+tj-V; share=np.clip((J*full).sum(1)/np.maximum((full*full).sum(1),1e-12),0,1); s.share_jaw=share
        # (F-CAST, 24 Dec 2026, Mala and Auntie Lily: a short lip under the nose. The upper lining's back rows stood up to 7 mm BEFORE the skin with the face at rest, a black bar under her nose; each movement was held
        #  behind the skin, the rest itself never. Only a head whose lining really stands out is touched)
        sel_=s.sel_front(); zc=s.depth(f.V,sel_,V); out=np.isfinite(zc)&(V[:,2]>zc+0.0002)&(cKDTree(f.V[f.tw]).query(V)[0]>0.0012)
        if out.any():
            zs=np.full(len(V),9.0)
            for a_ in (-0.0014,0,0.0014):
                for b_ in (-0.0014,0,0.0014): q_=s.depth(f.V,sel_,V+np.array([a_,b_,0])); zs=np.minimum(zs,np.where(np.isfinite(q_),q_,9.0))
            back=np.where(out&(zs<8),np.clip(V[:,2]-(zs-0.0014),0,0.03),0.0); e0=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); free=cKDTree(f.V[f.tw]).query(V)[0]>0.0012
            for _ in range(6): m0=np.zeros(len(V)); np.maximum.at(m0,e0[:,0],back[e0[:,1]]); np.maximum.at(m0,e0[:,1],back[e0[:,0]]); back=np.where(free,np.maximum(back,0.72*m0),0.0)
            V[:,2]-=back; q['pos']=(V/s.SC).astype(np.float32); print('%s: the inner mouth stood up to %.1f mm before the skin at rest, at %d points: set behind it'%(who,float((q_*0+0).max() if False else back.max())*1000,int(out.sum())))
        s.mlink=(np.zeros(len(V),int),np.zeros(len(V))); s.hold=np.zeros(len(V),bool)      # (`hold`: a lining's first row IS the lip's edge and never leaves it: pushed back with the rest it opened a line of the skin's inside all round an open mouth. Which point of the lips' edge each inner point follows, and how far)
        for c,kind in kinds.items():
            i=np.where(lb==c)[0]; P=V[i]; w=np.zeros(len(i)); g=np.zeros(len(i),int)
            if kind in ('lining','cheek'):
                upper=P[:,1].max()-yl>yl-P[:,1].min() if kind=='lining' else None
                for tw,m in ((up,np.full(len(i),bool(upper)) if kind=='lining' else share[i]<0.5),(lo,np.full(len(i),not upper) if kind=='lining' else share[i]>=0.5)):
                    if m.any(): d,k=cKDTree(f.V[tw][:,:1]).query(P[m][:,:1]); g[m]=tw[k]
                dep=np.clip(f.V[g][:,2]-P[:,2],0,None); w=np.interp(dep,[0,0.0030,0.0055,0.010,0.020,0.04],[1,0.95,0.6,0.28,0.10,0.0]); kind=('upper ' if upper else 'lower ' if upper is not None else '')+kind
            for n,j in s.new.items(): X[j,i]=w[:,None]*(f.X[j,g] if w.any() else 0)+((1-w)*share[i])[:,None]*s.jd(n,P)
            if 'lining' in kind:                       # (the roof of the upper lining rises with the lip and the floor of the lower one sinks with it, deep into the mouth: left behind, its inner rows hung into a smile as dark spikes)
                sg=1.0 if upper else -1.0; wy=np.interp(dep,[0,0.020,0.040],[1,0.95,0.55]); G=f.V[g]
                for n,j in s.new.items(): X[j,i,1]+=sg*np.clip(wy-w,0,None)*np.clip(sg*(f.X[j,g,1]-(s.jd(n,G)[:,1] if n in s.jaw and not upper else 0)),0,None)
            s.mlink[0][i]=g; s.mlink[1][i]=w; s.hold[i]=(w>0.999)&(np.linalg.norm(P-f.V[g],axis=1)<6e-5)
            info.append((kind,len(i)))
        # WHAT LIES BEHIND THE LIPS STAYS BEHIND THEM (her smile showed the gum as a dark bar under the lip; a raised chin the same): for each movement the moved skin's own height is drawn from straight on, and every
        # inner point that would stand before it goes back behind it, by as much as it stood behind at rest, a millimetre and a half at the most; its neighbours a little with it
        s.Xm=X; s.behind=None; sel=s.sel_front(); e_=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); AD=csr_matrix((np.ones(2*len(e_)),(np.r_[e_[:,0],e_[:,1]],np.r_[e_[:,1],e_[:,0]])),shape=(len(V),len(V))); AD.data[:]=1; dg=np.maximum(np.asarray(AD.sum(1)).ravel(),1)
        z0=s.depth(f.V,sel,V); room=np.where(np.isfinite(z0),np.clip(z0-V[:,2],0,0.0015),0.0015); s.room=room
        for n,j in s.new.items(): s.keepin(X,j,f.V+f.X[j],V,sel,room,AD,dg)
        # (the throat's and the cheeks' points that stand on a lining's end take that lining's movement: no crack at the mouth's corners. The two lips' linings are never joined)
        li_=np.where(np.isin(lb,[c for c in kinds if kinds[c]=='lining']))[0]; ot=np.where(np.isin(lb,[c for c in kinds if kinds[c] in ('cheek','throat')]))[0]; t_=cKDTree(V[li_])
        for i,near_ in zip(ot,t_.query_ball_point(V[ot],7e-5)):
            if near_: j_=li_[near_][np.argmin(np.abs(share[li_[near_]]-share[i]))]; X[:,i]=X[:,j_]
        s.Xm=X; s.minfo=info
    def sel_front(s):                                  # the skin round the mouth
        f=s.f; c=f.V[f.T].mean(1); return np.ascontiguousarray(f.T[(np.abs(c[:,0]-f.L[13,0])<0.05)&(np.abs(c[:,1]-f.L[13,1])<0.055)&(c[:,2]>f.L[61,2]-0.03)].astype(np.int32))
    def depth(s,P,sel,Q,K=3000.0,W=300,H=330):          # how far forward the skin stands at each of these places, from straight on (the least of the places round it); nothing where it is open
        cx,cy=s.f.L[13,0],s.f.L[13,1]; x=((P[:,0]-cx)*K+W/2).astype(np.float32); y=(-(P[:,1]-cy)*K+H/2).astype(np.float32); Z=np.full(W*H,-1e9,np.float32); TI=np.full(W*H,-1,np.int32); l0=np.zeros(W*H,np.float32); FD.L_.ras(W,H,len(sel),sel,x,y,np.ascontiguousarray(P[:,2].astype(np.float32)),Z,TI,l0,l0.copy(),0); Z=Z.reshape(H,W); op=Z<-1e8
        from scipy.ndimage import minimum_filter; M=minimum_filter(np.where(op,9.0,Z),3); u=np.clip(((Q[:,0]-cx)*K+W/2).astype(int),0,W-1); v=np.clip((-(Q[:,1]-cy)*K+H/2).astype(int),0,H-1); r=M[v,u]; return np.where(op[v,u]|(r>8),np.nan,r)
    def keepin(s,X,j,P,V,sel,room,AD,dg):
        # asked at the points and all over every triangle between them: a lining's big triangle can bridge a crease its corners stand behind
        T=s.P['mouth']['ix']
        if not hasattr(s,'BC'):
            q=[(i/4,k/4,1-i/4-k/4) for i in range(5) for k in range(5-i)]; s.BC=np.array(q)
            v=V[T]; m=np.linalg.norm(v.max(1)-v.min(1),axis=1)>0.0009; s.TB=np.where(m&(room[T].max(1)>0))[0]
        TB,BC=s.TB,s.BC; tv=T[TB]
        for _ in range(5):
            q=V+X[j]; z=s.depth(P,sel,q); ov=np.where(np.isfinite(z),q[:,2]-(z-room),0); ov=np.where(ov>2e-5,ov,0)
            Q=np.einsum('bk,tkc->tbc',BC,q[tv]).reshape(-1,3); r=np.minimum(np.einsum('bk,tk->tb',BC,room[tv]).reshape(-1),0.0006); z=s.depth(P,sel,Q); o=np.where(np.isfinite(z),Q[:,2]-(z-r),0).reshape(len(TB),-1); o=np.where(o>2e-5,o,0)
            k=o.argmax(1); w=o[np.arange(len(TB)),k]; hit=w>0
            if hit.any():
                bw=BC[k[hit]]; push=(w[hit]/np.maximum((bw*bw).sum(1),0.3))[:,None]*bw; t=tv[hit]
                for c in range(3): np.maximum.at(ov,t[:,c],push[:,c])
            ov[s.hold]=0
            if ov.max()<=0: return
            m=ov.copy()
            for _ in range(4): m=np.maximum(m,0.72*np.asarray((AD@m)/dg))
            m[s.hold]=0; X[j,:,2]-=m
    def jd(s,n,P): 
        if n not in s.jaw: return np.zeros_like(P)
        R,t=s.jaw[n]; return P@R.T+t-P
    def skin(s,k):                                     # the face's points, metres, in these movements (old names and new)
        o={a:b for a,b in k.items() if a in s.old}; V,N=FD.Head.posed(s,o,'face'); d=np.zeros_like(V); 
        for a,b in k.items():
            if a in s.new and b: d+=b*s.X[s.new[a]]
        for fn in s.fix: d+=fn(s,k,V,d)
        return V+d,N
    def posed(s,k,piece):
        if piece=='face':
            V,N=s.skin(k)
            if s.light: 
                o={a:b for a,b in k.items() if a in s.old}; base=s.g0 if not o else s.gn(FD.Head.posed(s,o,'face')[0]); N=N+(s.gn(V)-base); N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
            return V,N
        o={a:b for a,b in k.items() if a in s.old}; V,N=FD.Head.posed(s,o,piece)
        if piece=='mouth':
            for a,b in k.items():
                if a in s.new and b: V=V+b*s.Xm[s.new[a]]
        return V,N
    def shot(s,k,yaw=0,hw=88,K=6.0,asp=1.32,C=None,mode='light',ss=2,**q): im,info=s.draw(k,yaw,centre(s) if C is None else C,hw,K,asp=asp,mode=mode,ss=ss,**q); s.info=info; return im
B=lambda n,v=1.0:{n+'_L':v,n+'_R':v}
def mix(*d):
    o={}
    for q in d:
        for a,b in q.items(): o[a]=o.get(a,0)+b
    return o
