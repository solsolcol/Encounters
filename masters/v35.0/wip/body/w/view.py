"""view.py: a posed body drawn at home by a small z-buffer of our own: the paint lit softly, a surface seen from behind in red"""
import sys,ctypes,numpy as np,cv2,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import glb
_L=ctypes.CDLL(os.path.dirname(os.path.abspath(__file__))+'/rast.so'); fp=np.ctypeslib.ndpointer
_L.rast.argtypes=[ctypes.c_int,fp(np.int32),fp(np.float32),ctypes.c_int,ctypes.c_int,fp(np.float32),fp(np.int32),fp(np.float32)]
_L.sdist.argtypes=[ctypes.c_int,fp(np.float64),ctypes.c_int,fp(np.float64),fp(np.float64),fp(np.float64),fp(np.float64),ctypes.c_double,ctypes.c_int,fp(np.float64),fp(np.int32),fp(np.float64)]
def img_of(M):
    im=cv2.imdecode(np.fromfile(M['img'],np.uint8),cv2.IMREAD_COLOR); return im
def look(eye,at,fov,W,H,P):
    f=at-eye; f/=np.linalg.norm(f); r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f); d=P-eye; z=d@f; s=H/2/np.tan(np.radians(fov)/2); zz=np.where(z<1e-6,1e-6,z)
    return np.c_[W/2+(d@r)/zz*s, H/2-(d@u)/zz*s, z].astype(np.float32), f
def draw(M,X,N,eye,at,fov=24,W=900,H=900,mode='paint',tex=None,tint=None,keep=None):
    idx=M['idx'] if keep is None else M['idx'][keep]; idx=idx.astype(np.int32).copy(); P,f=look(np.array(eye,float),np.array(at,float),fov,W,H,X); zb=np.empty(W*H,np.float32); tid=np.empty(W*H,np.int32); ba=np.zeros(W*H*3,np.float32); _L.rast(len(idx),idx,np.ascontiguousarray(P),W,H,zb,tid,ba)
    m=tid>=0; t=idx[tid[m]]; b=ba.reshape(-1,3)[m]; out=np.full((W*H,3),(58,52,48),float); n=(N[t]*b[:,:,None]).sum(1); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    p=X[t]; g=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]); g/=np.linalg.norm(g,axis=1,keepdims=True)+1e-12; pt=(p*b[:,:,None]).sum(1); v=np.array(eye)-pt; v/=np.linalg.norm(v,axis=1,keepdims=True); back=(g*v).sum(1)*M.get('wind',1)<0
    r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f); key=(-f*0.55+u*0.6-r*0.45); key/=np.linalg.norm(key); lam=np.clip((n*key).sum(1),0,1); amb=0.5+0.22*n[:,1]; sh=np.clip(amb+0.62*lam,0,1.25)
    if mode=='grey': c=np.full((len(t),3),165.)
    elif mode=='tint': c=(tint[t]*b[:,:,None]).sum(1)
    else:
        if tex is None: tex=img_of(M)
        uv=(M['uv'][t]*b[:,:,None]).sum(1); h,w=tex.shape[:2]; x=np.clip(uv[:,0]*w-0.5,0,w-1.001); y=np.clip(uv[:,1]*h-0.5,0,h-1.001); x0=x.astype(int); y0=y.astype(int); fx=(x-x0)[:,None]; fy=(y-y0)[:,None]; c=(tex[y0,x0]*(1-fx)*(1-fy)+tex[y0,x0+1]*fx*(1-fy)+tex[y0+1,x0]*(1-fx)*fy+tex[y0+1,x0+1]*fx*fy)
    c=c*sh[:,None]; c[back]=c[back]*0.25+np.array([40,30,235])*0.75; out[m]=np.clip(c,0,255); return out.reshape(H,W,3).astype(np.uint8)
def frame(G,M):
    """the body's own directions: left, front (level), from the hips and the feet"""
    J=M['joints']; p=lambda n:G[J.index(n)][:3,3]; l=p('LeftUpLeg')-p('RightUpLeg'); l[1]=0; l/=np.linalg.norm(l); return l,np.cross(l,[0,1,0])
def shot(M,take,t,az,at,span,off=(0,0,0),el=0,fov=24,W=900,H=900,mode='paint',pos=None,nrm=None,by=None,**k):
    """at: a joint, 'whole' or a place; by: the body whose takes are worn"""
    B,G=glb.pose(by or M,take,t) if take else glb.pose(by or M); X,N=glb.skin(M,B,pos,M['nrm'] if nrm is None else nrm); l,f=frame(G,M)
    if 'wind' not in M:
        c=X.mean(0); a,b,d=[X[M['idx'][:,i]]-c for i in range(3)]; M['wind']=1 if (a*np.cross(b,d)).sum()>0 else -1
    J=M['joints']; 
    if at=='whole': lo,hi=X[:,1].min(),X[:,1].max(); A=G[J.index('Hips')][:3,3].copy(); A[1]=(lo+hi)/2
    elif isinstance(at,str): A=G[J.index(at)][:3,3].copy()
    else: A=np.array(at,float)
    A=A+l*off[0]+np.array([0,1,0])*off[1]+f*off[2]; a=np.radians(az); e=np.radians(el); d=(f*np.cos(a)+l*np.sin(a))*np.cos(e)+np.array([0,1,0])*np.sin(e); dist=span/2/np.tan(np.radians(fov)/2); return draw(M,X,N,A+d*dist,A,fov,W,H,mode,**k)
