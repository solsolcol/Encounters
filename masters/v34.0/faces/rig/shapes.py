# shapes.py · THE WHOLE SET ON ONE HEAD: the 53 movements, the lids' own (sliding over the eye), and the FOLDS, drawn once on the shared skin where the kit's data shows it squeezed; and what drives what
import os,sys,time; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import curtain as CU; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from rig import *; from scipy.spatial import cKDTree; import eyeform as EF
# the fold lines on the kit's skin, its left side, millimetres (x across, y up): line, depth of the crease, its half width, the bulge beside it and how far off, which side the bulge is
LINES={ # name: (points, crease mm, half width mm, bulge mm, bulge off mm, bulge half width, both sides?)
 'foldNaso':([(20.5,-1),(23.5,-7),(27.5,-13),(31.5,-19.5),(34.5,-26.5),(35.5,-32.5),(35.5,-38)],1.0,2.4,0.95,7.0,5.0,1),
 'foldFrown':([(30,-36.5),(33,-42),(34,-49),(33,-56)],0.75,1.8,0.45,-5.5,4.0,1),
 'foldGlab':([(9.5,49),(10.5,55),(11,61),(10,67)],0.60,1.5,0.40,5.0,3.0,1)}
MULTI={ # several lines of one movement: the half width of each, its depth, the ridge between
 'foldBrowIn':([[(-30,79),(-15,76.5),(0,76),(15,76.5),(30,79)],[(-34,88),(-16,85.5),(0,85),(16,85.5),(34,88)],[(-30,97),(0,94.5),(30,97)]],0.42,1.9,0.26,0),
 'foldBrowOut':([[(20,78),(32,80.5),(44,79),(55,72)],[(18,87),(32,90),(46,88),(57,80)]],0.42,1.9,0.26,1),
 'foldCrow':([[(53,38.5),(59,42),(64,46.5)],[(53.5,34),(60,34.5),(66,36)],[(52.5,29.5),(58.5,27),(64,25)]],0.17,1.4,0.09,1),
 'foldNose':([[(4,31),(9.5,28),(14.5,23.5)],[(4.5,25.5),(10,22),(15.5,17)],[(6.5,18.5),(12,15),(17,10.5)]],0.42,1.3,0.28,1)}
def onto(P2):                                          # a drawn point's place on the kit's skin: triangle and shares
    T=part('face'); sh=np.load(F+'/ict/shut.npy'); T=T[sh[T].max(1)<0.45]; A,B_,C=(NEU[T[:,k]]*10 for k in range(3)); out=[]
    for x,y in P2:
        d=(B_[:,0]-A[:,0])*(C[:,1]-A[:,1])-(C[:,0]-A[:,0])*(B_[:,1]-A[:,1]); d=np.where(np.abs(d)<1e-9,1e-9,d); u=((x-A[:,0])*(C[:,1]-A[:,1])-(C[:,0]-A[:,0])*(y-A[:,1]))/d; v=((B_[:,0]-A[:,0])*(y-A[:,1])-(x-A[:,0])*(B_[:,1]-A[:,1]))/d; ok=(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6); z=np.where(ok,A[:,2]+u*(B_[:,2]-A[:,2])+v*(C[:,2]-A[:,2]),-99); j=z.argmax(); out.append((T[j],np.array([1-u[j]-v[j],u[j],v[j]])))
    return out
def dense(p,n=9):
    p=np.array(p,float); t=np.linspace(0,len(p)-1,(len(p)-1)*n+1); i=np.minimum(t.astype(int),len(p)-2); f=t-i; m=np.gradient(p,axis=0); a,b=p[i],p[i+1]; h=f[:,None]; return a*(2*h**3-3*h**2+1)+m[i]*(h**3-2*h**2+h)+b*(-2*h**3+3*h**2)+m[i+1]*(h**3-h**2)      # a smooth line through them
WIDE=float(os.environ.get('WIDE','1.57'))      # (R180: a wide eye's upper lid rose 1.4 mm at full; actors in strong fear 1.2 in the middle and 2.3 in the strongest sixth: 2.2 here)
FOLD={'cheryl':0.65,'grace':0.65}      # (how deep a person's folds go: a young woman's skin folds softer; an old man's would be over 1)
class Full(Rig):
    def __init__(s,who,f=None,fold=None,**q):
        s.foldk=(FOLD.get(who) or WHO.get(who,{}).get('fold',0.9)) if fold is None else fold
        Rig.__init__(s,who,f,**q); z=np.load(F+'/move-%s.npz'%who); s.W=z['W']; s.who=who; s.names2=list(ENAME); s.auto=False; s.cm={}; s.actorBrow(); s.browEnds(); s.makeLids(); s.makeFolds(); s.auto=True; s.makeInner()
    def add(s,name,X,Xm=None):
        if name in s.new: s.X[s.new[name]]=X; 
        else: s.new[name]=len(s.X); s.X=np.concatenate([s.X,X[None]]); s.Xm=np.concatenate([s.Xm,(np.zeros((1,)+s.Xm.shape[1:]) if Xm is None else Xm[None])]); s.names2.append(name)
    def actorBrow(s):                                  # A BROW COMES DOWN AS FAR AS AN ACTOR'S (R178, 24 Dec 2026: "find for values that other developers or animators use ... Learn how others do it"). The shared face's
        #   browDown draws the brows together 4.4 mm but lowers them only 1.9 (inner end) and 2.8 (middle). Twenty-four actors saying a line in anger, measured in 3D (RAVDESS, tracked by Swanson, Livingstone and Russo:
        #   docs/research/V34.0-FACES-LEARNT.md): the middle one's brows come down 5.9, 5.4 and 3.5 mm (inner, middle, outer) and close by 3.4. So the brow's own rise, turned round, is added to it: over the brow and the
        #   forehead whole, fading out toward the lid's crease, which the brow comes down over and does not push
        f=s.f; V=f.V
        for e,(u,l) in enumerate(f.eyes):
            sd='R' if u[:,0].mean()<f.L[1,0] else 'L'; yu=np.interp(V[:,0],u[:,0],u[:,1]); inn=u[-1,0] if sd=='R' else u[0,0]; q_=smo(-0.0030,0.0060,(V[:,0]-inn)*(1 if sd=='R' else -1)); h_=V[:,1]-yu; k=smo(0,1,(h_-(0.0045-0.0075*q_))/(0.0080+0.0135*q_))      # (over the eye a fold of skin comes down on the lid; by the nose it gives way slowly, or the fold ran on to the bridge as a drawn line)
            s.X[s.new['browDown_'+sd]]=s.X[s.new['browDown_'+sd]]-k[:,None]*(0.40*s.X[s.new['browOuterUp_'+sd]]+0.40*s.X[s.new['browInnerUp_'+sd]])
    def browEnds(s):                                   # A BROW'S TWO ENDS, EACH BY ITSELF (R180, 24 Dec 2026: fear and sorrow asked for the raised inner end and the lowered brow together, and on every head the two only cancelled: 5.1 mm up x 0.87 against 5.2 down x 0.82; and
        #   nothing at all brought a brow's outer end down). Actors in strong fear: inner end +3.6 mm, middle -2.0, outer end -2.1, the two brows 3.4 closer (RAVDESS, docs/research/V34.0-FACES-LEARNT.md section 2). So two more a side:
        #   browWorry, the inner end alone lifted 2.9 mm with the forehead over it, nothing from the brow's middle on; browOuterDown, the tail alone lowered 3.0 mm, nothing at the inner end. The first is the head's own movement of that end, masked along
        #   the brow; the second slides down along the skull with the temple under it (curtain.py); the eye, its painted edge and the lashes have none of them
        f=s.f; V=f.V; L=f.L; u88=0.088/np.linalg.norm(L[33]-L[263]); xm=0.5*(L[107,0]+L[336,0])
        for e,(u,l) in enumerate(f.eyes):
            sd='R' if u[:,0].mean()<L[1,0] else 'L'; a,b,c=(107,105,70) if sd=='R' else (336,334,300); sg=-1 if sd=='R' else 1; x=(V[:,0]-L[a,0])*sg; xb,xc=(L[b,0]-L[a,0])*sg,(L[c,0]-L[a,0])*sg; q=np.where(x<xb,x/xb,1+(x-xb)/max(xc-xb,1e-4)); yu=np.interp(V[:,0],u[:,0],u[:,1]); h=V[:,1]-yu
            lidk=smo(0.0040,0.0150,h); at=lambda X,i:float(X[np.argsort(np.linalg.norm(V-L[i],axis=1))[:6],1].mean())*1000*u88
            half=1-0.5*smo(0.0,1.0,np.clip(-x/max((L[a,0]-xm)*sg,1e-4),0,1)); w=s.X[s.new['browInnerUp_'+sd]]*((1-smo(0.12,0.86,q))*half*np.maximum(lidk,smo(0.35,0.0,q)))[:,None]; w=w*(2.9/max(at(w,a),0.3)); w[:,0]-=sg*0.00066/u88*np.clip(w[:,1]*1000*u88/2.9,0,1); s.add('browWorry_'+sd,w)      # (and drawn toward the other by two thirds of a millimetre: in fear the actors' two brows close by 3.4)
            s.add('browOuterDown_'+sd,CU.tailDown(V,f.N,L,sd,f.on,much=0.0030/u88))
            s.X[s.new['browDown_'+sd]]=CU.curtain(V,s.X[s.new['browDown_'+sd]],L,sd,f.on)      # (what lies between brow and lid gathers evenly: curtain.py)
    def makeLids(s):
        f=s.f; V=f.V; L=f.L; lift={}
        for e,(u,l) in enumerate(f.eyes):
            sd='R' if u[:,0].mean()<L[1,0] else 'L'; yu,yl,dx,ins=f.eyeh[e]; x0,x1=u[0,0],u[-1,0]; t=np.clip((V[:,0]-x0)/(x1-x0),0,1); cy=(yu+yl)/2; zc=L[468 if sd=='R' else 473,2]
            # the eye's own ball (eyeform.py: the clear front, the white round it), set at the depth its painted points stand at
            ic=np.array([f.h.EY[e]['xi'],f.h.EY[e]['yi']]); ir=f.h.EY[e]['ir']; dist=lambda P:np.hypot(P[:,0]-ic[0],P[:,1]-ic[1])
            m=ins&(V[:,1]<yu-0.0010)&(V[:,1]>yl+0.0012)&(dist(V)<ir*1.35)&(np.abs(V[:,2]-zc)<0.010); c0=float(np.median(V[m][:,2]-EF.ball(dist(V[m]),ir))); r=V[m][:,2]-EF.ball(dist(V[m]),ir)-c0; ball=(lambda P,c0=c0,dist=dist,ir=ir:c0+EF.ball(dist(P),ir)); s.__dict__.setdefault('ball',{})[sd]=(ball,float(np.abs(r).mean()*1000))
            xs,yb=l[:,0],l[:,1]; s.__dict__.setdefault('lowline',{})[sd]=(xs,yb,len(xs))      # (the lower lid stands on the recipe's own line, a row of points a tenth of a millimetre to either side of it)
            ye=np.interp(V[:,0],xs,yb); over=V[:,2]-ball(V); near=(dx<0.003)&(V[:,1]<cy)&(V[:,1]>yl-0.016)&(np.abs(V[:,2]-zc)<0.014); isball=near&(V[:,1]>ye+8.4e-5); skin=near&~isball; yl=np.minimum(yl,ye)*0+ye
            q_=np.clip((V[:,0]-x0)/(x1-x0),0,1); env=smo(0.02,0.44,q_)*smo(0.02,0.44,1-q_); below=np.clip(yl-V[:,1],0,None); lift[sd]=(skin,env,below,ball,isball)
            # THE RAIL: at rest the lower lid lies on its own skin; over its edge the rail runs on up the eye, the lid's own thickness before it. Every point of the lid slides along it, so none can go through the eye and at rest
            # not one has moved. (The eye as it really stands: the ball, and at its foot whatever floor the face left before the ball, fading out a millimetre and a half up)
            gx=np.linspace(x0,x1,61); near_=lambda m_:np.array([np.median(V[m_&(np.abs(V[:,0]-g)<0.0007),2]) if (m_&(np.abs(V[:,0]-g)<0.0007)).sum()>1 else np.nan for g in gx]); row_=lambda c_:near&(np.abs(V[:,1]-yl-c_)<0.00007); zl_,zb_=near_(row_(-0.0001)),near_(row_(0.0001)); fill=lambda q:np.convolve(np.pad(np.interp(gx,gx[~np.isnan(q)],q[~np.isnan(q)]),3,mode='edge'),np.ones(7)/7,mode='valid'); zl_,zb_=fill(zl_),fill(zb_); ygl=np.interp(gx,l[:,0],l[:,1])
            foot=np.maximum(zb_-ball(np.column_stack([gx,ygl+0.0001,0*gx])),0); step=np.clip(zl_-zb_,0.0002,0.0012); from scipy.interpolate import LinearNDInterpolator
            sk_=np.where(skin&(dx<0.0005))[0]; H=LinearNDInterpolator(V[sk_][:,:2],V[sk_][:,2]); sb_=np.where(isball&(V[:,1]<ye+0.0055)&(dx<0.0008))[0]; HB=LinearNDInterpolator(V[sb_][:,:2],V[sb_][:,2])      # (the eye as it really stands: at her outer corner it comes further forward than the ball)
            def rail(P):
                y_=np.interp(P[:,0],gx,ygl); up_=P[:,1]>y_+8.4e-5; z=H(P[:,:2]); hi=np.maximum(ball(P),-9)+np.interp(P[:,0],gx,foot)*(1-smo(0,0.0015,P[:,1]-y_))+np.interp(P[:,0],gx,step); hb=HB(P[:,:2])+np.interp(P[:,0],gx,step); hi=np.where(np.isfinite(hb),np.maximum(hi,hb),hi); return np.where(up_,hi,np.where(np.isnan(z),hi,z))
            win=(1-smo(0.0,0.0042,dx))*skin; b=smo(0.0012,0.0062,below); base=np.stack([0*env,0.0025*env,0*env],1); r0=rail(V)
            def lay(name,a):                            # the lower lid slides up over the eye by `a` of its reach, the kit's own movement of the cheek taking over below it
                raw=f.raw[EI[name]]*f.keep[:,None]; X0=f.X[EI[name]]; mv=a*base.copy(); k=skin&(below<0.0095)&(dx<0.0005); mv[k,2]=(rail(V[k]+mv[k])-r0[k]); mv[:,2]=np.where(np.isfinite(mv[:,2]),mv[:,2],0); X=(1-b)[:,None]*mv+b[:,None]*raw
                # (and before the little wall that stands between the eye's foot and the raised edge: a straight line from the one to the other)
                P=V+X; yb_=np.interp(V[:,0],gx,ygl); A_=np.maximum(a*base[:,1],1e-5); t_=(P[:,1]-yb_)/A_; w_=k&(t_>-0.08)&(t_<1.02)&(A_>1.5e-4); ed_=rail(np.column_stack([V[:,0],yb_+A_,V[:,2]])); wall=np.interp(V[:,0],gx,zb_)*(1-np.clip(t_,0,1))+ed_*np.clip(t_,0,1)+0.00010*np.clip((1-t_)/0.15,0,1); X[:,2]=np.where(w_&np.isfinite(wall),np.maximum(X[:,2],wall-V[:,2]),X[:,2])
                X=X0+win[:,None]*(X-X0); X[isball]=0; h_=V[:,1]-yl; X[:,2]=np.where(isball,-0.0008*min(1.0,a*1.6)*smo(0,0.35,env)*(1-smo(0.0003,0.0011,h_)),X[:,2]); return X      # (the eye's foot, which the lid is about to cover, sinks back a little: at her outer corner it stands a hair before the lid)
            s.add('eyeSquint_'+sd,lay('eyeSquint_'+sd,1.0))
            for n,a in (('cheekSquint_',0.42),('mouthSmile_',0.16),('noseSneer_',0.30)): s.X[s.new[n+sd]]=np.where((skin|isball)[:,None],lay(n+sd,a),s.X[s.new[n+sd]])      # (a raised cheek pushes the lower lid up with it)
            lu=f.M[:,f.names.index('lidUp')]*(np.sign(V[:,0]-L[1,0])==(1 if sd=='L' else -1))[:,None]; lu=lu*WIDE; lu=s.soften(lu,(V[:,1]>yu-0.0002)&~ins&(np.hypot(np.maximum(V[:,1]-yu,0),dx)>0.0007)); lm=np.linalg.norm(lu,axis=1); wl_=np.clip(lm/max(lm.max(),1e-9),0,1); s.add('eyeWide_'+sd,lu+f.X[EI['eyeWide_'+sd]]*(0.6*(1-wl_))[:,None])      # (the lid's own signed-off rise at its edge, the kit's movement taking over as that fades: never the two together, and no step between them)
        s.lift=lift; s.tieLashes()
    def tieLashes(s):                                  # THE LASHES GO UP WITH THE LID'S OWN EDGE. The shipped strip climbed 1.05 mm where the edge under it climbed 0.85: at a wide eye a line of pale skin came out under the
        #   lashes, and from a normal distance it broke into white specks along the lid (seen on her fear, 24 Dec 2026). Each place of the strip takes the edge's rise at its own place, and a breath less
        f=s.f; q=s.P['lid']; j=s.old.index('lidUp') if 'lidUp' in s.old else -1; s.lashup=None
        if j<0 or q['m'] is None or q['m'].shape[1]<=j: return
        P=q['pos'].astype(float)*s.SC; D=q['m'][:,j].astype(float)*s.SC; new=D.copy(); log=[]
        for e,(u,l) in enumerate(f.eyes):
            sd='R' if u[:,0].mean()<f.L[1,0] else 'L'; X=s.X[s.new['eyeWide_'+sd]]; x0,x1=u[0,0],u[-1,0]; gx=np.linspace(x0,x1,25); yu=np.interp(gx,u[:,0],u[:,1]); zc=f.L[468 if sd=='R' else 473,2]; rs=np.full(25,np.nan); rl=rs.copy(); me=(P[:,0]>f.L[1,0])==(sd=='L')
            for k,(x,y) in enumerate(zip(gx,yu)):
                a=(np.abs(f.V[:,0]-x)<0.0009)&(f.V[:,1]>y-0.00018)&(f.V[:,1]<y+0.00004)&(np.abs(f.V[:,2]-zc)<0.012); b=me&(np.abs(P[:,0]-x)<0.0009)&(np.abs(P[:,1]-y)<0.00016)
                if a.sum()>1: rs[k]=np.median(X[a][:,1])
                if b.sum()>1: rl[k]=np.median(D[b][:,1])
            ok=np.isfinite(rs)&np.isfinite(rl)&(rl>1e-4)
            if ok.sum()<6: continue
            rt=np.interp(gx,gx[ok],np.clip(rs[ok]/rl[ok],0.4,1.05*WIDE)); rt=np.convolve(np.pad(rt,2,mode='edge'),np.ones(5)/5,mode='valid'); new[me]=D[me]*(rt_:=np.interp(P[me][:,0],gx,rt))[:,None]; new[me,1]-=0.00003*np.clip(D[me][:,1]/0.0009,0,1); log.append('%s %.2f to %.2f'%(sd,rt_.min(),rt_.max()))
        m=q['m'].copy(); m[:,j]=(new/s.SC).astype(m.dtype); q['m']=m; s.lashup=m[:,j]; print('   the lashes tied to the lid\'s edge: their rise times',', '.join(log),flush=True)
    def soften(s,X,free,n=30):                         # a movement let fade out over the skin round it: the free points take their neighbours' mean, the held ones stay
        f=s.f; K=f.K; m=K.max()+1; from scipy.sparse import csr_matrix; T=f.T; e=np.unique(np.sort(np.vstack([K[T[:,[0,1]]],K[T[:,[1,2]]],K[T[:,[2,0]]]]),1),axis=0); e=e[e[:,0]!=e[:,1]]; P=np.zeros((m,3)); P[K]=f.V; w=1/np.maximum(np.linalg.norm(P[e[:,0]]-P[e[:,1]],axis=1),1e-4)
        A=csr_matrix((np.r_[w,w],(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(m,m)); d=np.maximum(np.asarray(A.sum(1)).ravel(),1e-9); U=np.zeros((m,3)); U[K]=X; fr=np.zeros(m,bool); fr[K]=free; near=fr&((np.asarray(A@(np.linalg.norm(U,axis=1)>1e-5).astype(float)).ravel()>0)|(np.linalg.norm(U,axis=1)>1e-5))
        for _ in range(n): Q=(A@U)/d[:,None]; U[fr]=0.35*U[fr]+0.65*Q[fr]
        return U[K]
    def makeFolds(s):
        f=s.f; V=f.V; N=s.g0; L=f.L; W=s.W; sc=1.0; em=f.eyemask; keep=f.keep*np.where(f.off<0.0025,1,0)
        def line(p): q=onto(dense(p)); return np.array([(b[:,None]*W[t]).sum(0) for t,b in q])
        def near(ln):
            d=np.full(len(V),9.0); tt=np.zeros(len(V)); sg=np.zeros(len(V)); m=np.where((np.abs(V-ln.mean(0))<(np.ptp(ln,axis=0)/2+0.016)).all(1))[0]; P=V[m]; n=len(ln)-1
            for i in range(n):
                a,b=ln[i],ln[i+1]; ab=b-a; u=np.clip(((P-a)@ab)/max(ab@ab,1e-15),0,1); q=a+u[:,None]*ab; dd=np.linalg.norm(P-q,axis=1); k=dd<d[m]; j=m[k]; d[j]=dd[k]; tt[j]=(i+u[k])/n; sg[j]=np.sign((np.cross(ab,P[k]-q[k])*N[j]).sum(1))
            return d,tt,sg
        g=lambda d,w:np.exp(-(d/w)**2)
        for nm,(p,A,w,Bm,off,bw,two) in LINES.items():
            for sd in ('L','R'):
                ln=line([(x if sd=='L' else -x,y) for x,y in p]); d,t,sg=near(ln); lat=np.where(sd=='L',-1,1)*sg      # (which side of the line is the cheek's: running down the left side, the cheek lies to the line's left)
                tp=smo(0,0.18,t)*smo(0,0.55,1-t); s_=d*np.sign(lat+1e-9); h=-A*g(d,w*0.001)+Bm*g(s_-off*0.001*(1),bw*0.001); s.add(nm+'_'+sd,(s.foldk*h*0.001*tp*keep*em)[:,None]*N)
        for nm,(ps,A,w,rd,two) in MULTI.items():
            for sd in (('L','R') if two else ('',)):
                h=np.zeros(len(V))
                for p in ps:
                    ln=line([(-x if sd=='R' else x,y) for x,y in p]); d,t,_=near(ln); tp=smo(0,0.22,t)*smo(0,0.22,1-t); h+=tp*(-A*g(d,w*0.001)+rd*g(d-0.0042*(w/1.9),0.0022*(w/1.9)))
                s.add(nm+('_'+sd if sd else ''),(s.foldk*h*0.001*keep*em)[:,None]*N)
        # the chin: the groove under the lip deepens, the pad rises and dimples
        ln=line([(-17,-47),(-9,-49.5),(0,-50.5),(9,-49.5),(17,-47)]); d,t,_=near(ln); tp=smo(0,0.25,t)*smo(0,0.25,1-t); c=line([(0,-66),(0.5,-66)])[0]; r=np.linalg.norm(V-c,axis=1); rs=np.random.RandomState(5); K=rs.normal(size=(26,3)); K/=np.linalg.norm(K,axis=1,keepdims=True); K*=2*np.pi/0.0052; ph=rs.uniform(0,6.28,26); nz=np.cos(V@K.T+ph).mean(1)*2.4; h=-0.9*tp*g(d,0.0024)+smo(0.017,0.004,r)*(0.55+0.34*nz); s.add('foldChin',(s.foldk*h*0.001*keep)[:,None]*N)
        # under the eye: the soft roll right below the lashes and the crease under it
        for e,sd in enumerate(('R','L')):
            skin,env,below,ball,isb=s.lift[sd]; h=0.55*g(below-0.0032,0.0019)-0.42*g(below-0.0078,0.0022); s.add('foldUnder_'+sd,(s.foldk*h*0.001*env**0.6*skin*f.keep)[:,None]*N)
    MOV=['mouthClose','cheekSquint','noseSneer','mouthSmile','mouthFrown','mouthDimple','mouthPress','mouthStretch','mouthUpperUp','mouthLowerDown','cheekPuff','jawOpen','jawForward','jawLeft','jawRight','mouthPucker','mouthFunnel','mouthLeft','mouthRight','mouthRollLower','mouthRollUpper','mouthShrugLower','mouthShrugUpper']
    amount=staticmethod(lambda k,n: k.get(n,0.0) if n+'_L' not in EI else (k.get(n+'_L',0.0)+k.get(n+'_R',0.0))/2)
    def makeInner(s,least=0.00025):                    # TWO MOVEMENTS AT ONCE may press the skin past what lies behind it though neither does alone: for each pair the inner mouth's own correction, kept only where it is needed
        import itertools; q=s.P['mouth']; V=q['pos'].astype(float)*s.SC; T=q['ix']; from scipy.sparse import csr_matrix; e_=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); AD=csr_matrix((np.ones(2*len(e_)),(np.r_[e_[:,0],e_[:,1]],np.r_[e_[:,1],e_[:,0]])),shape=(len(V),len(V))); AD.data[:]=1; dg=np.maximum(np.asarray(AD.sum(1)).ravel(),1); sel=s.sel_front(); s.inner=(V,AD,dg,sel)
        # (R180: a lower lip rolled in, the lips a little apart, had her lower teeth standing out through it, a dotted line with notches; a mouth torn wide open had the gum's foot through the fold under the lip, small dark shards. A pair's own correction
        #  goes with both of its strengths, a tenth of itself where the jaw hardly opens; so what the lower row has to give way goes with the roll itself, and the gum's foot with the jaw)
        low=s.Xm[s.new['jawOpen']][:,1]<-0.004
        for k,to in (({'mouthRollLower':1.0,'jawOpen':0.2},'mouthRollLower'),(mix(B('mouthLowerDown',0.65),B('mouthStretch',0.85),{'jawOpen':0.8}),'jawOpen')):
            P,_=s.skin(k); M,_=s.posed(k,'mouth'); X=(M-V)[None].copy(); s.keepin(X,0,P,V,sel,s.room,AD,dg); c=np.minimum(X[0,:,2]-(M-V)[:,2],0)*low; s.Xm[s.new[to]][:,2]+=c/k[to]; print('   the lower row goes back behind the skin with %s: by up to %.1f mm'%(to,-c.min()*1000))
        for a,b in itertools.combinations(s.MOV,2):
            if {a,b}<={'mouthLeft','mouthRight','jawLeft','jawRight'}: continue
            k=mix(*[(B(n,0.8) if n+'_L' in EI else {n:0.45 if n=='jawOpen' else 0.8}) for n in (a,b)]); P,_=s.skin(k); M,_=s.posed(k,'mouth'); X=(M-V)[None].copy(); s.keepin(X,0,P,V,sel,s.room,AD,dg); c=X[0,:,2]-(M-V)[:,2]
            if c.min()<-least: s.cm[(a,b)]=(c/(0.8*(0.45 if 'jawOpen' in (a,b) else 0.8))).astype(np.float32)
    def drive(s,k):                                    # WHAT BRINGS WHAT: folds come with the movements that squeeze them, late and soft; a squint takes the upper lid with it; lips that touch stay touching
        o=dict(k); v=lambda n:o.get(n,0.0); r=lambda x,a=0.25,b=1.05: float(smo(a,b,np.clip(x,0,1.3)))
        # A MUSCLE SATURATES: the movements that raise the same cheek, and those that raise the same lower lid, do not add up without end (measured two by two: a cheek raise with a nose wrinkle, or with a squint, folded the skin under the eye over itself)
        for sd in ('L','R'):
            c,n_=v('cheekSquint_'+sd),v('noseSneer_'+sd); own=c+0.8*n_; rest=0.35*v('mouthSmile_'+sd)+0.30*v('mouthUpperUp_'+sd); room=max(1.05-rest,0.45)
            if own>room: q=room/own; o['cheekSquint_'+sd],o['noseSneer_'+sd]=c*q,n_*(0.5+0.5*q)
            up=0.42*v('cheekSquint_'+sd)+0.30*v('noseSneer_'+sd)+0.16*v('mouthSmile_'+sd); e_=v('eyeSquint_'+sd)
            if e_+up>0.95: o['eyeSquint_'+sd]=max(0.95-up,0.25*e_)
        for sd in ('L','R'):                            # (the brow's two ends come with fear and sorrow by themselves: src/faces/head.mjs hdDrive has the same rule)
            if 'browWorry_'+sd in s.new: b_=v('browInnerUp_'+sd)*v('browDown_'+sd); o['browWorry_'+sd]=v('browWorry_'+sd)+b_; o['browOuterDown_'+sd]=v('browOuterDown_'+sd)+(0.65*v('browDown_'+sd)+0.3*b_)*(1-min(v('browOuterUp_'+sd),1.0))
        for sd in ('L','R'):
            o['foldNaso_'+sd]=v('foldNaso_'+sd)+r(v('mouthSmile_'+sd)+0.55*v('noseSneer_'+sd)+0.35*v('mouthUpperUp_'+sd)+0.30*v('cheekSquint_'+sd)+0.25*v('mouthDimple_'+sd),0.18)
            o['foldCrow_'+sd]=v('foldCrow_'+sd)+r(0.85*v('cheekSquint_'+sd)+0.35*v('eyeSquint_'+sd)+0.25*v('mouthSmile_'+sd),0.25); o['foldUnder_'+sd]=v('foldUnder_'+sd)+r(0.75*v('cheekSquint_'+sd)+0.6*v('eyeSquint_'+sd)+0.35*v('mouthSmile_'+sd),0.12)
            o['foldGlab_'+sd]=v('foldGlab_'+sd)+r(v('browDown_'+sd)+0.25*v('browInnerUp_'+sd)*v('browDown_'+sd),0.2); o['foldFrown_'+sd]=v('foldFrown_'+sd)+r(v('mouthFrown_'+sd)+0.35*v('mouthShrugLower'),0.2); o['foldNose_'+sd]=v('foldNose_'+sd)+r(v('noseSneer_'+sd),0.2); o['foldBrowOut_'+sd]=v('foldBrowOut_'+sd)+r(v('browOuterUp_'+sd),0.2)
        if v('mouthShrugLower') or v('mouthShrugUpper'): o['mouthShrugUpper']=max(0.85*v('mouthShrugLower'),min(v('mouthShrugUpper'),v('mouthShrugLower')))      # (a raised chin pushes the upper lip up with the lower; without the chin there is no such movement, whatever a tracker or a voice model says)
        o['foldBrowIn']=v('foldBrowIn')+r((v('browInnerUp_L')+v('browInnerUp_R'))/2,0.2); o['foldChin']=v('foldChin')+r(v('mouthShrugLower'),0.15)
        sq=max(v('eyeSquint_L'),v('eyeSquint_R'))
        if not o.pop('_lid',0): o['blink']=max(v('blink'),0.0)+0.20*sq*(1-v('blink'))+0.06*max(v('browDown_L'),v('browDown_R'))*(1-v('blink'))
        return {a:b for a,b in o.items() if abs(b)>1e-5}
    def draw(s,k,*a,**q):                              # (the lids' PAINT must know the lid a squint brought down, as its skin and its lashes do: told only of the blink asked for, it left the eye's white on the lowered lid)
        if s.auto and any(n in s.new and w for n,w in k.items()): k=dict(k); k['blink']=s.drive(k).get('blink',0.0); k['_lid']=1
        return Rig.draw(s,k,*a,**q)
    def lipmeet(s,k,V,d):                              # after all is added: where the lower lip has come up through the upper, both give way by half; nothing for lips apart
        if not any(n in s.new and w for n,w in k.items()): return d      # (the old eleven movements stay exactly what they were)
        f=s.f; pr=f.pairs; P=V+d; g=P[pr[:,0],1]-P[pr[:,1],1]; behind=P[pr[:,0],2]-P[pr[:,1],2]; c=np.where((g<0)&(behind<0.0022),-g,0.0); out=np.zeros_like(d); s.lipgap=g
        if c.max()<2e-5: return out
        x=f.V[pr[:,0],0]; o=np.argsort(x); c=np.convolve(np.pad(c[o],2,mode='edge'),np.ones(5)/5,mode='valid'); i=np.where((np.abs(f.hv)<0.014)&(np.abs(f.V[:,2]-np.interp(f.V[:,0],f.line[0],f.line[2]))<0.012)&(f.V[:,0]>f.ends[0]-0.003)&(f.V[:,0]<f.ends[1]+0.003))[0]
        sd=np.where(f.tw[i],np.where(f.lowtw[i],-1,1),np.where(f.hv[i]>=0,1,-1)); out[i,1]=0.5*sd*np.interp(f.V[i,0],x[o],c,left=0,right=0)*np.exp(-(np.abs(f.hv[i])/0.006)**2); return out
    def skin(s,k):
        k=s.drive(k) if s.auto else k; V,N=Rig.skin(s,k); d=s.lipmeet(k,V,np.zeros_like(V)) if s.auto else 0; return V+d,N
    def posed(s,k,piece):
        V,N=Rig.posed(s,s.drive(k) if s.auto and piece!='face' else k,piece)
        if piece=='lid':                              # the lashes rise with a wide eye, each eye its own
            q=s.P['lid']; j=s.old.index('lidUp')
            if q['m'] is not None and q['m'].shape[1]>j:
                x=q['pos'][:,0]*s.SC-s.f.L[1,0]; a=np.where(x>0,k.get('eyeWide_L',0.0),k.get('eyeWide_R',0.0)); V=V+q['m'][:,j].astype(float)*s.SC*a[:,None]
        if piece=='mouth' and s.auto: W_,_=Rig.skin(s,s.drive(k)); d=s.lipmeet(k,W_,np.zeros_like(W_)); V=V+s.mlink[1][:,None]*d[s.mlink[0]]      # (the linings give way with the lips that meet)
        if piece=='mouth' and s.auto and s.cm:
            o=s.drive(k); V=V.copy(); dz=np.zeros(len(V))
            for (a,b),c in s.cm.items(): dz=np.minimum(dz,min(s.amount(o,a)*s.amount(o,b),1.0)*c)      # (the greatest of them, never their sum)
            V[:,2]+=dz
        return V,N
