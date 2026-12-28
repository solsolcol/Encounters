#!/usr/bin/env python3
# ryanhead.py <his head .glb> <his lighter body .glb> <out folder> · THE BOY'S BROWS, LIDS AND FRINGE MENDED, NOTHING ELSE OF HIS FILES TOUCHED (HEADS, 28 Dec 2026, v35.0)
#   WHY: he stands nearest the lens of all nine of episode 5 chapter 4, and two judges who did not know which picture was new named his hair and brows first: "one smooth black helmet with a fringe like cut felt, over brows whose outer ends are lumpy and look glued on", "his eyelids are thick, like plaster".
#   WHAT WAS THERE (measured on his own file): the maker had modelled each brow as a bar standing up to 3.4 mm off the skin; over each eye a shelf of two layers, one folded behind the other; and a fringe whose painted locks go on as bright skin toward their tips.
#   WHAT IS DONE, on the points and the paint he has (R200: he is who he was; no new head, no new hair):
#     the brows     let down into the skin, a fifth of their height kept; their painted hairs as they are
#     the lids      from the lashes' line to the skin over the eye one smooth surface with its own light and one drawn fold; the paint of the fold's inside, dark, taken from the skin over it; the folds nobody sees from any side let go (466 triangles)
#     the fringe    every lock hair to its tip: it keeps the strands it was painted with, and what was bright skin between them is the shade of hair; the skin under it lies in its shade; the locks are lit as one
#     his movements each of the 52: the lid goes as one piece between its edge and the skin over it, and every point's light turns by the skin's own area as it is now
#     the lighter body (drawn past arm's length): the same fringe by the same forehead
#   Order: heads.sh (his head), tools/face/mouthnew.mjs (his mouth), THIS, then masters/v32.0/people/mend.sh (his shirt) and tools/face/listpack.mjs (his list); finish.sh does all of it for the nine.
#   FACE_ND: the folder whose node_modules hold gltf-transform and meshoptimizer (/home/user/deps); a python with numpy, scipy and cv2.
import sys,os,json,subprocess,tempfile,numpy as np,cv2
from scipy.sparse import coo_matrix,diags; from scipy.sparse.linalg import splu; from scipy.spatial import cKDTree; from scipy.interpolate import RBFInterpolator
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'../../..')); ND=os.environ.get('FACE_ND','/home/user/deps')
if len(sys.argv)<4: sys.exit('ryanhead.py <his head .glb> <his lighter body .glb> <out folder>')
# (THE FRINGE STAYS AS IT WAS MADE since the evening of that day: the third blind judge, of twelve pairs whose faces it all gave to the mended one: "hair goes the other way: the winning side's student has a harder, notched fringe where the losing side has soft wisps". `--fringe` does it all the same)
FRINGE='--fringe' in sys.argv; HEAD,LIGHT,OUT=[os.path.abspath(a) for a in sys.argv[1:4]]; os.makedirs(OUT,exist_ok=True); TMP=tempfile.mkdtemp(prefix='ryanhead-')
def marked(glb): b=open(glb,'rb').read(); return bool((json.loads(b[20:20+int.from_bytes(b[12:16],'little')])['asset'].get('extras') or {}).get('fringe'))
def dump(glb,name):
    D=os.path.join(TMP,name)+'/'; os.makedirs(D); subprocess.run(['cp',ROOT+'/tools/face/facedump.mjs',ND+'/facedump.mjs'],check=True); subprocess.run(['node','facedump.mjs',glb,D],cwd=ND,stdout=subprocess.DEVNULL,check=True); subprocess.run(['node',ROOT+'/tools/face/faceraw.mjs',glb,D],stdout=subprocess.DEVNULL,check=True); return D
# ---- a file as plain lists
class Head:
    def __init__(s,D):
        s.D=D; X=s.X=json.load(open(D+'raw.json')); raw=open(D+'raw.bin','rb').read(); s.SC=json.load(open(D+'index.json'))['scale']*1000
        def g(k,c):
            t,o,n=X['arrays'][k]; return np.frombuffer(raw,np.float32 if t=='f' else np.uint32,n,o).reshape(-1,c).copy()
        s.g=g; s.P={}
        for p in X['pieces']:
            q=s.P[p]={}
            for k,c in (('pos',3),('uv',2),('ix',3),('nor',3),('uv1',2)):
                if p+'_'+k in X['arrays']: q[k]=g(p+'_'+k,c)
            q['pos']=q['pos']*s.SC
        s.sheet=cv2.imdecode(np.frombuffer(open(D+'sheet.img','rb').read(),np.uint8),1)
# ---- drawing (which triangle is seen where)
def raster(V,T,K,x0,x1,y0,y1,yaw=0.0,pitch=0.0,C=None):
    if yaw or pitch:
        c=C; a,b=np.radians(yaw),np.radians(pitch); Ry=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); Rx=np.array([[1,0,0],[0,np.cos(b),-np.sin(b)],[0,np.sin(b),np.cos(b)]]); V=(V-c)@(Rx@Ry).T+c
    w=int((x1-x0)*K); hh=int((y1-y0)*K); Z=np.full((hh,w),-1e9,np.float32); I=np.full((hh,w),-1,np.int32); B=np.zeros((hh,w,3),np.float32)
    P=np.stack([(V[:,0]-x0)*K,(y1-V[:,1])*K,V[:,2]],1); t=P[T]; mn=t[:,:,:2].min(1); mx=t[:,:,:2].max(1); ok=np.where((mx[:,0]>0)&(mn[:,0]<w)&(mx[:,1]>0)&(mn[:,1]<hh))[0]
    for i in ok:
        a,b,c=t[i]; xa,ya=np.floor(mn[i]).astype(int); xb,yb=np.ceil(mx[i]).astype(int); xa,ya=max(0,xa),max(0,ya); xb,yb=min(w,xb+1),min(hh,yb+1)
        if xb<=xa or yb<=ya: continue
        X,Y=np.meshgrid(np.arange(xa,xb)+.5,np.arange(ya,yb)+.5); d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-9: continue
        u=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/d; v=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/d; q=1-u-v; m=(u>=-1e-6)&(v>=-1e-6)&(q>=-1e-6)
        if not m.any(): continue
        z=u*a[2]+v*b[2]+q*c[2]; zz=Z[ya:yb,xa:xb]; m&=z>zz; zz[m]=z[m]; I[ya:yb,xa:xb][m]=i; B[ya:yb,xa:xb][m]=np.stack([u,v,q],2)[m]
    return Z,I,B
# ---- the forehead under a fringe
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
# ---- the skin welded; the brows; the lids. The two lines of each lid (LO its edge, UP the skin over it) were read off his own mesh
LO={'R':[(-51.5,721.2),(-49,721.6),(-48,722.0),(-45.5,722.9),(-44,723.7),(-42,724.8),(-40,725.3),(-38,725.8),(-36,726.0),(-34,725.9),(-32,725.4),(-30,724.9),(-28,724.2),(-26,723.2),(-24,722.3),(-22,721.4),(-20,720.2)],
    'L':[(16.5,720.4),(18.5,721.3),(20,722),(22,723),(24,724.7),(26,725.7),(28,726.2),(30,726.3),(32,726.2),(34,725.9),(36,725.5),(38,724.9),(40,724.2),(42,723.6),(44,723.2),(46,722.6),(48,722.0)]}
UP={'R':[(-51.5,722.8),(-48,724.2),(-46.5,725.5),(-45,726.4),(-42,727.4),(-40,728),(-36,728.3),(-33,728.2),(-30,727.4),(-28,726.2),(-26,725),(-24,723.7),(-22,722.5),(-20,721)],
    'L':[(16.5,721.2),(18,722.5),(20,724.2),(22,725.6),(24,727),(26,728),(28,728.6),(30,728.8),(32,728.9),(34,728.6),(36,728.2),(38,727.7),(40.5,727.1),(43,726.0),(45,725.1),(47,723.8),(48.5,722.8)]}
ip=lambda L,x: np.interp(x,[p[0] for p in L],[p[1] for p in L])
sst=lambda a,b,x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
class Skin:
    def __init__(s,h):
        s.h=h; q=h.P['face']; s.V,s.N,s.U,s.T=q['pos'],q['nor'],q['uv'],q['ix'].astype(int); s.G=h.g('face_g0',3); k=np.round(s.V*200).astype(np.int64); g=np.round(s.G*127).astype(np.int64); K=np.concatenate([k,g],1); _,s.w=np.unique(K,axis=0,return_inverse=True); s.w=s.w.ravel(); s.n=s.w.max()+1
        s.P=np.zeros((s.n,3)); s.P[s.w]=s.V; t=s.w[s.T]; t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,2]!=t[:,0])]; s.t=t; e=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); e=np.concatenate([e,e[:,::-1]]); A=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(s.n,s.n)).tocsr(); A.data[:]=1; s.A=A; s.deg=np.asarray(A.sum(1)).ravel()
        cnt={}; ee=np.sort(np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1); u,c=np.unique(ee,axis=0,return_counts=True); s.rim=np.zeros(s.n,bool); s.rim[u[c==1].ravel()]=True      # (where the piece ends: never moved)
    def normals(s,P): f=np.cross(P[s.t[:,1]]-P[s.t[:,0]],P[s.t[:,2]]-P[s.t[:,0]]); n=np.zeros((s.n,3)); [np.add.at(n,s.t[:,j],f) for j in range(3)]; return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
    def grow(s,seed,ok,block=None):
        m=seed.copy(); 
        while True:
            q=(s.A@m.astype(float)>0)&ok&~m
            if block is not None: q&=~block
            if not q.any(): return m
            m|=q
    def fill(s,P,M,order=2,cot=False):      # the places of M such that the surface runs on as smoothly as it can from what is round it
        i=np.where(M)[0]; W=s.A.tocoo(); d=np.maximum(np.linalg.norm(P[W.row]-P[W.col],axis=1),0.05) if cot else np.ones(len(W.row)); w=1/d; L=coo_matrix((w,(W.row,W.col)),(s.n,s.n)).tocsr(); L=diags(1/np.maximum(np.asarray(L.sum(1)).ravel(),1e-9))@L-diags(np.ones(s.n)); 
        Q=L if order==1 else L.T@L; Q=Q.tocsr(); a=Q[i][:,i].tocsc(); f=~M; b=-(Q[i][:,np.where(f)[0]]@P[f]); lu=splu(a); return np.stack([lu.solve(b[:,c]) for c in range(3)],1)
def lids(S,P):
    out=P.copy(); masks={}; S.lidf={}; S.ln=np.zeros((S.n,3)); S.lk=np.zeros(S.n)
    for e in 'RL':
        x,y,z=P.T; X0,X1=LO[e][0][0],LO[e][-1][0]; lo,up=ip(LO[e],x),ip(UP[e],x); inx=(x>X0)&(x<X1)
        box=(x>X0-3)&(x<X1+3)&(y>lo-4)&(y<up+7)&(z>50); i=np.where(box)[0]; tr=cKDTree(P[i][:,:2]); near=tr.query_ball_point(P[i][:,:2],0.35); top=np.array([z[i][q].max() for q in near]); vis=np.zeros(S.n,bool); vis[i]=z[i]>top-0.6
        wall=vis&(np.abs(y-lo)<0.30)&inx; band=box&inx&(y>lo-0.25)&(y<up+1.7); seed=vis&band&(y>lo+0.35); M=S.grow(seed,band,wall)&~wall; masks[e]=M
        # the lid's new surface: runs on from the skin over it to the strip's own lower edge
        ab=vis&(y>up+1.3)&(y<up+6.5); ed=vis&(np.abs(y-lo-0.35)<0.35)&inx; D=np.concatenate([np.where(ab)[0],np.where(ed)[0]]); w=np.r_[np.full(ab.sum(),0.05),np.full(ed.sum(),0.6)]
        rb=RBFInterpolator(P[D][:,:2]/10,z[D],kernel='thin_plate_spline',smoothing=w*0.02,neighbors=None); S.lidf[e]=rb
        # whatever shows between the lid's edge and the skin over it is lid, whichever way it was reached
        for _ in range(4):
            i=np.where(M)[0]; Q=out.copy(); Q[i,2]=rb(P[i][:,:2]/10)-0.12*(~vis[i]); v=Q[S.w]; T=S.T; kk=(v[T][:,:,2].max(1)>50)&(v[T][:,:,0].max(1)>X0)&(v[T][:,:,0].min(1)<X1)&(v[T][:,:,1].max(1)>lo.min() if False else v[T][:,:,1].max(1)>715)&(v[T][:,:,1].min(1)<734); t=T[kk]; Z,I,_B=raster(v,t,14,X0,X1,716,733); sh=np.unique(S.w[t[np.unique(I[I>=0])]]); add=np.zeros(S.n,bool); add[sh]=True; add&=~M&(x>X0+0.6)&(x<X1-0.6)&(y>lo+0.45)&(y<up+1.0)
            if not add.any(): break
            M|=add; vis[add]=True; print(e,'more that shows:',add.sum())
        masks[e]=M
        i=np.where(M)[0]; f=rb(P[i][:,:2]/10); hid=~vis[i]; k=np.clip(np.minimum(x[i]-X0,X1-x[i])/2.0,0,1); k=k*k*(3-2*k); k*=1-sst(up[i]+0.9,up[i]+1.7,y[i]); nz=f-0.12*hid; out[i,2]=z[i]*(1-k)+nz*k; h=0.15; fx=(rb((P[i][:,:2]+[h,0])/10)-rb((P[i][:,:2]-[h,0])/10))/(2*h); fy=(rb((P[i][:,:2]+[0,h])/10)-rb((P[i][:,:2]-[0,h])/10))/(2*h); nn=np.stack([-fx,-fy,np.ones(len(i))],1); S.ln[i]=nn/np.linalg.norm(nn,axis=1,keepdims=True); S.lk[i]=k
        print(e,'lid points',M.sum(),'hidden',hid.sum(),'wall',wall.sum(),'front ones moved %.2f to %.2f mm'%((nz-z[i])[~hid].min(),(nz-z[i])[~hid].max()))
    return out,masks
def brows(S,P,keep=0.22):
    out=P.copy(); masks={}
    B={'R':([(-66,733.6),(-61.6,733.4),(-51.2,735.6),(-43.8,736.4),(-30.5,734.9),(-21.6,732.0),(-15,732.4),(-11,734.5)],[(-66,741.5),(-58.6,745.6),(-51.2,748.1),(-40.1,749.2),(-29,748.4),(-20,744.6),(-15,741.6),(-11,738.5)]),
       'L':([(7,736.5),(11.5,734.2),(20.8,736.6),(34.1,737.8),(44.5,738.5),(50.4,737.8),(56.3,735.5),(61.5,734.5)],[(7,739.5),(11.9,743.2),(17.8,747.3),(28.2,749.5),(37.8,749.9),(47.4,748.0),(54.1,744.8),(61.5,738.5)])}
    for e,(lo,up) in B.items():
        x,y,z=P.T; X0,X1=lo[0][0],lo[-1][0]; m=(x>X0)&(x<X1)&(y>ip(lo,x))&(y<ip(up,x))&(z>30); M=m; masks[e]=M; new=S.fill(out,M); i=np.where(M)[0]; rel=out[i]-new
        # a little of the body the brow had, softly
        old=out.copy(); r=np.zeros((S.n,3)); r[i]=rel; Aw=diags(1/S.deg)@S.A
        for _ in range(12): r=0.5*r+0.5*(Aw@r); r[~M]=0
        out[i]=new+keep*r[i]; print(e,'brow points',M.sum(),'stood out by up to %.2f mm, now %.2f'%(np.linalg.norm(rel,axis=1).max(),np.linalg.norm(keep*r[i],axis=1).max()))
    return out,masks
# ---- the sheet
def texels(U,T,h,w):      # every texel whose middle lies on a triangle: (row, column, triangle, three shares)
    out=[]; q=U[T]*[w,h]; mn=np.floor(q.min(1)-0.5).astype(int); mx=np.ceil(q.max(1)-0.5).astype(int)
    for i in range(len(T)):
        a,b,c=q[i]; d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-12: continue
        xs=np.arange(mn[i,0],mx[i,0]+1); ys=np.arange(mn[i,1],mx[i,1]+1); 
        if len(xs)*len(ys)>40000: continue
        X,Y=np.meshgrid(xs+.5,ys+.5); u=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/d; v=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/d; r=1-u-v; m=(u>=-1e-4)&(v>=-1e-4)&(r>=-1e-4)
        if m.any(): yy,xx=np.nonzero(m); out.append(np.stack([ys[yy],xs[xx],np.full(len(yy),i),u[m],v[m],r[m]],1))
    return np.concatenate(out)
lin=lambda c:(np.asarray(c,float)/255)**2.2; srgb=lambda c:np.clip(c,0,1)**(1/2.2)*255

def fringe(V,N,U,T,sheet,cx=-3.65,off=4.2,B=None,say='',ytop=803):
    Hh,W=sheet.shape[:2]; B=B or Brow(V,None,cx,5.0); a,r=B.polar(V); zone=(np.abs(a)<0.98)&(V[:,1]>742)&(V[:,1]<ytop)&(V[:,2]>15); k=zone[T].all(1); tx=texels(U%1,T[k],Hh,W); t=T[k][tx[:,2].astype(int)]; b=tx[:,3:]; rc=tx[:,:2].astype(int)%[Hh,W]; p=(V[t]*b[...,None]).sum(1); n=(N[t]*b[...,None]).sum(1); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    an,_=B.polar(p); o=B.off(p); rad=n[:,0]*np.sin(an)+n[:,2]*np.cos(an); hair=((o>off)|((rad<-0.15)&(o>1.2)))&(p[:,1]>750.0+9*sst(0.62,0.9,np.abs(an)))&(np.abs(an)<0.86+0.12*sst(757,770,p[:,1])); print(say,'fringe texels',len(rc),'hair %.0f in a hundred'%(100*hair.mean()))
    # where the lowest of the hair stands, round the head
    g=np.arange(-1.12,1.12,0.012); low=np.array([np.quantile(p[hair&(np.abs(an-x)<0.016),1],0.01) if (hair&(np.abs(an-x)<0.016)).sum()>20 else np.nan for x in g]); ok=np.isfinite(low); yt=np.interp(an,g[ok],low[ok]); up=p[:,1]-yt
    c0=sheet[rc[:,0],rc[:,1]].astype(float); v0=c0.max(1)/255; s=sst(0.20,0.60,v0); tip=1-sst(0.0,12.0,up); c=lin(c0)
    # a lock keeps the strands it was painted with; what was painted between them as bright skin is hair in the shade of hair, dark brown high up, letting go toward its tip
    Yh=(c@np.array([0.07,0.72,0.21]))[:,None]*np.array([0.85,1.0,1.15]); dark=lin([14,13,16]); k=(0.045+0.075*sst(0.25,1.0,tip))[:,None]; new=dark+np.maximum(np.minimum(Yh,0.42)-dark,0)*k      # (b g r; how light it was painted, not how red)
    out=c.copy(); hh=hair.astype(float); out=out*(1-hh[:,None])+new*hh[:,None]
    # what was already hair stays as it was
    keep=1-sst(0.10,0.22,v0); low=(1-sst(777,790,p[:,1]))[:,None]; out=out*(1-(keep*hh)[:,None])+(c*(1-low)+Yh*0.75*low)*(keep*hh)[:,None]      # (what was already hair keeps its strands; toward the fringe's edge it was brown)
    # the hairs painted on the skin between the locks and under them were red-brown, and so was the skin round them ("a red-brown edge above the forehead", MAIN of picture s5): how much darker than his forehead a place is says how much of it is hair, and hair is his own black
    sk=~hair; Y=c@np.array([0.07,0.72,0.21]); fh=sk&(v0>0.6)&(p[:,1]>743)&(p[:,1]<750)&(np.abs(an)<0.6); ref=np.median(c[fh],0); Lr=Y/(ref@np.array([0.07,0.72,0.21])); hh2=sst(0.0,1.0,(0.90-Lr)/0.55); wz=(sst(-9.0,1.0,up)*(np.abs(an)<0.95))[:,None]; own=ref*np.clip(Lr,0,1.15)[:,None]; q=(0.86*hh2**0.9)[:,None]; inked=own*(1-q)+lin([21,21,24])*q; c=np.where(sk[:,None],c*(1-wz)+inked*wz,c); out=np.where(sk[:,None],c,out)
    tr=cKDTree(p[hair]); d,_=tr.query(p[sk]); sh=(0.36*np.exp(-(d/3.6)**2)+0.08*np.exp(-(d/8.0)**2))*(p[sk][:,1]>744)*(np.abs(an[sk])<0.9); out[sk]=c[sk]*(1-sh[:,None]*np.array([0.92,1.0,1.02])); 
    res=sheet.astype(float).copy(); res[rc[:,0],rc[:,1]]=srgb(out); cov=np.zeros((Hh,W),np.uint8); cov[rc[:,0],rc[:,1]]=1; return np.clip(res,0,255).astype(np.uint8),cov,B
def calm(V,N,w,n,B,off=4.2,k=0.25):      # (the points of the locks look where the forehead under them looks: a fringe is lit as one)
    a,r=B.polar(V); o=B.off(V); y=V[:,1]; m=(np.abs(a)<0.98)&(y>749.5)&(y<812)&(V[:,2]>15)&(o>2.0); e=0.02; q=np.clip(y,745,800); f=lambda a,y: basis(np.clip(a,-1.15,1.15),np.clip(y,728,806))@B.c; R=f(a,q); da=(f(a+e,q)-f(a-e,q))/(2*e); dy=(f(a,q+1)-f(a,q-1))/2; er=np.stack([np.sin(a),0*a,np.cos(a)],1); et=np.stack([np.cos(a),0*a,-np.sin(a)],1); g=er-et*(da/R)[:,None]-np.array([0,1.0,0])*dy[:,None]; g/=np.linalg.norm(g,axis=1,keepdims=True)
    g=g+np.array([0,0.10,0]); g/=np.linalg.norm(g,axis=1,keepdims=True); kk=k*m*sst(749.5,751,y)*(1-sst(796,812,y))*(1-sst(0.80,0.98,np.abs(a)))*sst(2.0,4.2,o); out=N*(1-kk[:,None])+g*kk[:,None]; return out/np.maximum(np.linalg.norm(out,axis=1,keepdims=True),1e-9),kk
def gutter(new,old,painted,used,r=4):      # the empty rows round an island take the island's edge as it is now
    from scipy.ndimage import distance_transform_edt as edt; d,(iy,ix)=edt(~painted.astype(bool),return_indices=True); m=(d>0)&(d<=r)&(used==0); o=new.copy(); o[m]=new[iy[m],ix[m]]; return o
# ======== his head
if marked(HEAD): sys.exit(os.path.basename(HEAD)+' has been through this already: begin from the head as heads.sh and mouthnew.mjs left it')
DH=dump(HEAD,"head")
S=Skin(Head(DH)); P,ML=lids(S,S.P); P,MB=brows(S,P); n1=S.normals(P); nf=np.zeros((S.n,3)); np.add.at(nf,S.w,S.N); nf/=np.linalg.norm(nf,axis=1,keepdims=True)+1e-9      # (the file's own light)
mb=(MB['R']|MB['L']); d=np.zeros(S.n); d[mb]=1; 
for _ in range(3): d=np.maximum(d,0.7*(S.A@d)/np.maximum(S.deg,1))
N=nf*(1-d[:,None])+n1*d[:,None]; N=N*(1-S.lk[:,None])+S.ln*S.lk[:,None]; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
h=S.h; sh=h.sheet.astype(float); Hh,W=sh.shape[:2]; V=P[S.w]; NV=N[S.w]; LK=S.lk[S.w]
# ---- the skin's own sheet, in the lids' band
T=S.T; zoneT=np.zeros(len(T),bool)
for e in 'RL': c=V[T].mean(1); zoneT|=(c[:,0]>LO[e][0][0]-2)&(c[:,0]<LO[e][-1][0]+2)&(c[:,1]>ip(LO[e],c[:,0])-0.2)&(c[:,1]<ip(UP[e],c[:,0])+1.8)&(c[:,2]>50)
k=(LK[T].max(1)>0.02)|zoneT; tx=texels(S.U%1,T[k],Hh,W); t=T[k][tx[:,2].astype(int)]; b=tx[:,3:]; p=(V[t]*b[...,None]).sum(1); lk=(LK[t]*b).sum(1); rc=tx[:,:2].astype(int); print('lid texels',len(rc))
K=20; tt=T[(V[T][:,:,2].max(1)>45)&(V[T][:,:,1].max(1)>712)&(V[T][:,:,1].min(1)<740)]; new=sh.copy(); wt=np.zeros((Hh,W)); 
for e in 'RL':
    x0,x1=LO[e][0][0]-3,LO[e][-1][0]+3; V0=S.P[S.w]; Z,I,B=raster(V0,tt,K,x0,x1,714,738); m=I>=0; uv=(S.U[tt[I]]*B[...,None]).sum(2)%1; C=lin(sh[np.clip((uv[...,1]*Hh).astype(int),0,Hh-1),np.clip((uv[...,0]*W).astype(int),0,W-1)]); xs=x0+(np.arange(Z.shape[1])+.5)/K; ys=738-(np.arange(Z.shape[0])+.5)/K
    ab=[]; 
    for j,x in enumerate(xs): u=ip(UP[e],x); r=(ys>u+1.6)&(ys<u+3.4)&m[:,j]; ab.append(np.median(C[r,j],0) if r.any() else [np.nan]*3)
    ab=np.array(ab); g=np.isfinite(ab[:,0]); ab=np.stack([np.interp(xs,xs[g],ab[g,c]) for c in range(3)],1); ab=cv2.GaussianBlur(ab[:,None],(0,0),sigmaX=0.01,sigmaY=1.6*K)[:,0]
    q=(p[:,0]>x0)&(p[:,0]<x1)&(p[:,2]>50); x,y=p[q,0],p[q,1]; cu=np.polyfit(np.linspace(LO[e][0][0]+1,LO[e][-1][0]-1,60),ip(UP[e],np.linspace(LO[e][0][0]+1,LO[e][-1][0]-1,60)),4); us=np.polyval(cu,x)+0.15; lo=ip(LO[e],x); v=np.clip((y-lo)/np.maximum(us-lo,0.8),0,2.2)
    base=np.stack([np.interp(x,xs,ab[:,c]) for c in range(3)],1); low=base*np.array([0.62,0.68,0.78]); f=sst(-0.1,1.25,v)[:,None]; c=low*(1-f)+base*f      # (b g r: toward the lashes a little darker and warmer)
    X0,X1=LO[e][0][0],LO[e][-1][0]; inner=(x-X0) if e=='L' else (X1-x); outer=(X1-x) if e=='L' else (x-X0); fade=sst(1.0,6.0,inner)*sst(0.5,5.0,outer); ln=np.exp(-((y-us)/0.42)**2)*0.42*fade+np.exp(-np.maximum(us-y,0)/0.9)*(y<us)*0.10*fade; c=c*(1-ln[:,None]*np.array([1.05,1.0,0.88]))
    r=rc[q]; o=lin(sh[r[:,0]%Hh,r[:,1]%W]); lum=lambda c:c@np.array([0.07,0.72,0.21]); dk=(lum(o)<0.55*lum(base))&(y>lo+0.35)&(y<ip(UP[e],x)+1.6); a=np.maximum(np.clip(lk[q]*1.6,0,1),dk*1.0)[:,None]      # (what lay in the fold was painted dark: at the lid's two ends it came to the light)
    new[r[:,0]%Hh,r[:,1]%W]=srgb(o*(1-a)+c*a); wt[r[:,0]%Hh,r[:,1]%W]=np.maximum(wt[r[:,0]%Hh,r[:,1]%W],a[:,0])
wt1=wt; w=S.w; lk0=S.lk; sheet1=np.clip(new,0,255).astype(np.uint8)
# ---- the fringe, on the skin and the face at once
f=h.P['face']; b=h.P['body']; fV,fN=P[w],N[w]; no=len(b['pos']); VA=np.vstack([b['pos'],fV]); NA=np.vstack([b['nor'],fN]); UA=np.vstack([b['uv'],f['uv']]); TA=np.vstack([b['ix'].astype(int),f['ix'].astype(int)+no])
if FRINGE: new,cov,BR=fringe(VA,NA,UA,TA,sheet1,say='full body'); N1,kk=calm(VA,NA,None,None,BR); print('points of the locks turned:',(kk>0.02).sum())
else: new,cov,N1,kk=sheet1,np.zeros(sheet1.shape[:2],np.uint8),NA,np.zeros(len(NA)); print('his fringe as it was made')
al=texels(UA%1,TA,*sheet1.shape[:2]); used=np.zeros(sheet1.shape[:2],np.uint8); used[al[:,0].astype(int)%sheet1.shape[0],al[:,1].astype(int)%sheet1.shape[1]]=1; sheet2=gutter(new,sheet1,cov.astype(bool)|(wt1>0),used)
def webp(img,path): cv2.imwrite(path,img,[cv2.IMWRITE_WEBP_QUALITY,92]); a=cv2.imread(path).astype(float); print('   the sheet %d bytes, off by %.2f of 255'%(os.path.getsize(path),np.sqrt(((a-img.astype(float))**2).mean())))
SC=h.SC; J={}; fP=P[w]; dp=np.linalg.norm(fP-f['pos'],axis=1); dn=np.linalg.norm(N1[no:]-f['nor']/np.maximum(np.linalg.norm(f['nor'],axis=1,keepdims=True),1e-9),axis=1); at=np.where((dp>0.004)|(dn>0.02))[0]; J['face']=dict(at=at.tolist(),pos=np.round(fP[at]/SC,7).ravel().tolist(),nor=np.round(N1[no:][at],5).ravel().tolist())
kb=np.where(kk[:no]>0.02)[0]; J['Mesh_0']=dict(at=kb.tolist(),nor=np.round(N1[:no][kb],5).ravel().tolist())
# ---- what the mended skin does with every movement: the lid from its edge to the skin over it goes as one piece, every fold that is never seen is gone, and each point's light turns by the skin's own area as it is now
lk=S.lk; mb=MB["R"]|MB["L"]; pc=h.X['pieces']['face']; names=pc['names']; turn=pc.get('turn') or {}; kc=np.zeros(S.n); np.maximum.at(kc,w,kk[no:]); Tw=S.w[S.T]      # (every triangle of the piece, by welded points)
lid=lk>0.02; x,y,z=P.T; full=np.array([h.g('face_t%d'%i,3) for i in range(len(names))]).astype(float)*h.SC; D0=np.zeros((len(names),S.n,3)); D0[:,w]=full; D1=D0.copy()
ch0=np.zeros(S.n,bool); vis=np.zeros(S.n,bool); seen=np.zeros(len(Tw),bool); seen_all=seen.copy()
for e in 'RL':
    x0,x1=LO[e][0][0]-2,LO[e][-1][0]+2; k=np.where((P[Tw][:,:,2].max(1)>50)&(P[Tw][:,:,0].max(1)>x0)&(P[Tw][:,:,0].min(1)<x1)&(P[Tw][:,:,1].max(1)>712)&(P[Tw][:,:,1].min(1)<740))[0]
    ce=np.array([(x0+x1)/2,726.0,60.0]); dn=names.index('blink')
    for shut in (0,0.5,1):
        for yaw in (0,-25,25,-50,50,-75,75):
            for pit in (0,-20,20) if shut==0 else (0,):
                a_,b_=np.radians(yaw),np.radians(pit); Ry=np.array([[np.cos(a_),0,np.sin(a_)],[0,1,0],[-np.sin(a_),0,np.cos(a_)]]); Rx=np.array([[1,0,0],[0,np.cos(b_),-np.sin(b_)],[0,np.sin(b_),np.cos(b_)]]); Q_=(P+shut*D0[dn]-ce)@(Rx@Ry).T+ce; Zb,I,B=raster(Q_+[0.011,0,0],Tw[k],24,x0-6,x1+6,706,746); q=k[np.unique(I[I>=0])]; seen_all[q]=True
                if shut==0 and yaw==0 and pit==0: seen[q]=True
    vis[np.unique(Tw[seen])]=True
    # two smooth lines, the lid's edge and the skin over it, and whatever lies between them goes between them
    lo,up=ip(LO[e],x),ip(UP[e],x); X0,X1=LO[e][0][0],LO[e][-1][0]; inx=(x>X0-1.5)&(x<X1+1.5); gx=np.arange(X0-2,X1+2.01,0.5); lw=np.where(vis&inx&(np.abs(y-lo)<0.45)&(z>50))[0]; uw=np.where(vis&~lid&inx&(y>up+0.9)&(y<up+3.2)&(z>50))[0]
    def line(q,sg): W_=np.exp(-((gx[:,None]-x[q][None])/sg)**2)+1e-9; md=np.einsum('gi,kic->kgc',W_,D0[:,q])/W_.sum(1)[None,:,None]; return md
    Dl,Du=line(lw,1.3),line(uw,1.8); M=np.where((lid|(vis&(np.abs(y-lo)<0.9)&(z>50)))&inx)[0]; v=np.clip((y[M]-lo[M])/np.maximum(up[M]+1.5-lo[M],0.8),0,1); s_=(v*v*(3-2*v))[None,:,None]; at=lambda D:np.stack([[np.interp(x[M],gx,D[k_,:,c]) for c in range(3)] for k_ in range(len(names))]).transpose(0,2,1)
    new=at(Dl)*(1-s_)+at(Du)*s_; kk=np.maximum(np.clip(lk[M]*1.5,0,1),sst(-0.9,-0.15,y[M]-lo[M])*(np.abs(y[M]-lo[M])<0.9))*sst(X0-1.5,X0+1.0,x[M])*(1-sst(X1-1.0,X1+1.5,x[M])); D1[:,M]=D0[:,M]*(1-kk[None,:,None])+new*kk[None,:,None]; ch0[M]|=kk>0.02; b=names.index('blink'); print(e,'lid points',len(M),'from',len(lw),'and',len(uw),'; the blink moved them up to %.2f mm, now %.2f'%(np.linalg.norm(D0[b,M],axis=1).max(),np.linalg.norm(D1[b,M],axis=1).max()))
allid=lid[Tw].all(1); drop=allid&~seen_all&~seen; print('triangles of the lids',allid.sum(),'never seen, let go',drop.sum()); hid=lid&~vis
W1=diags(1/np.maximum(S.deg,1))@S.A
for i in range(len(names)):
    q=D1[i]
    if np.abs(q[mb]).max()<1e-4: continue
    for _ in range(8): zz=0.5*q+0.5*(W1@q); q=np.where(mb[:,None],zz,q)
    D1[i]=q
T1=Tw[~drop]; T1=T1[(T1[:,0]!=T1[:,1])&(T1[:,1]!=T1[:,2])&(T1[:,2]!=T1[:,0])]
def area(Q): q=np.cross(Q[T1[:,1]]-Q[T1[:,0]],Q[T1[:,2]]-Q[T1[:,0]]); A=np.zeros((S.n,3)); [np.add.at(A,T1[:,j],q) for j in range(3)]; return A
A0=area(P); l0=np.linalg.norm(A0,axis=1,keepdims=True); a0=np.maximum(l0,1e-9); ch=lid|mb|ch0; near=ch.copy()
for _ in range(2): near|=(S.A@near.astype(float))>0
alone=(l0[:,0]<1e-7); aff=near&~alone; hair=kc>0.3; first=np.zeros(S.n,int); first[w]=np.arange(len(w)); by=[[] for _ in range(S.n)]
for v,s in enumerate(w): by[s].append(v)
out={}; stat=[]
for i,k in enumerate(names):
    d,d1=D0[i],D1[i]; n0=np.zeros((S.n,3)); n0[w]=h.g('face_n%d'%i,3)*turn.get(k,1); A=area(P+0.6*d1); nn=(A-A0)/a0/0.6; nn*=np.minimum(1,4/np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9)); tch=np.linalg.norm(d1,axis=1)>0.004; ring=tch|((S.A@tch.astype(float))>0); n1=n0.copy(); n1[aff]=np.where(ring[aff][:,None],nn[aff],0); n1[alone]=0; n1[hair]=0
    c=np.where((np.abs(d1-d).max(1)>0.003)|(np.abs(n1-n0).max(1)>0.012))[0]
    if not len(c): continue
    at=[v for s in c for v in by[s]]; rep=np.repeat(np.arange(len(c)),[len(by[s]) for s in c]); out[k]=dict(at=at,pos=np.round(d1[c][rep]/SC,7).ravel().tolist(),nor=np.round(n1[c][rep],4).ravel().tolist()); stat.append((k,len(c),round(float(np.linalg.norm(d1-d,axis=1).max()),2)))
print(len(out),'movements touched;',sorted(stat,key=lambda q:-q[2])[:8])
gc=np.where(aff)[0]; ga=[v for s_ in gc for v in by[s_]]; gr=np.repeat(np.arange(len(gc)),[len(by[s_]) for s_ in gc]); G1=(A0/a0)[gc][gr]
J['face']['g0']=dict(at=ga,v=np.round(G1,4).ravel().tolist()); J['face']['moves']=out; J['face']['drop']=np.where(drop)[0].tolist();
def write(src,dst,J,img): json.dump(J,open(TMP+'/mend.json','w')); webp(img,TMP+'/sheet.webp'); subprocess.run(['node',ROOT+'/tools/face/skinmend.mjs',src,dst,'--face='+TMP+'/mend.json','--sheet='+TMP+'/sheet.webp','--mark=fringe'],check=True,env={**os.environ,'ENC_DEPS':ND})
write(HEAD,os.path.join(OUT,os.path.basename(HEAD)),J,sheet2)
# ======== the lighter body: the same fringe, by the same forehead (one that has been through says so, and is given back as it is)
if not FRINGE or marked(LIGHT): subprocess.run(['cp',LIGHT,OUT],check=True); subprocess.run(['rm','-rf',TMP]); print(os.path.basename(LIGHT)+': left as it is'); sys.exit(0)
l=Head(dump(LIGHT,'light')); q=l.P['body']; Q,NQ,UQ,TQ=q['pos']/l.SC*SC,q['nor'],q['uv'],q['ix'].astype(int); new,cov,_=fringe(Q,NQ,UQ,TQ,l.sheet,B=BR,say='lighter body'); al=texels(UQ%1,TQ,*l.sheet.shape[:2]); used=np.zeros(l.sheet.shape[:2],np.uint8); used[al[:,0].astype(int)%l.sheet.shape[0],al[:,1].astype(int)%l.sheet.shape[1]]=1; new=gutter(new,l.sheet,cov,used); N2,kk2=calm(Q,NQ,None,None,BR); k=np.where(kk2>0.02)[0]
write(LIGHT,os.path.join(OUT,os.path.basename(LIGHT)),{'Mesh_0':dict(at=k.tolist(),nor=np.round(N2[k],5).ravel().tolist())},new); subprocess.run(['rm','-rf',TMP])
