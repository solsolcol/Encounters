# rv.py : a head drawn here, fast (its paint, its pieces, any movement, from any side); see()
import ctypes,json,os,subprocess,numpy as np,cv2
H_=os.path.dirname(os.path.abspath(__file__)); D=os.environ.get('RVDIR') or os.path.join(__import__('tempfile').gettempdir(),'rv')+'/'; os.makedirs(D+'d',exist_ok=True)
if not os.path.exists(D+'ras.so'): subprocess.run(['cc','-O3','-shared','-fPIC','-o',D+'ras.%d'%os.getpid(),H_+'/ras.c','-lm'],check=True); os.replace(D+'ras.%d'%os.getpid(),D+'ras.so')
L_=ctypes.CDLL(D+'ras.so'); fp=lambda a,t: a.ctypes.data_as(ctypes.POINTER(t))
class Head:
    def __init__(s,f,again=False):
        k=D+'d/'+os.path.basename(f)[:-4]+'-%d'%int(os.path.getmtime(f)); s.f=f
        if again or not os.path.exists(k+'/list.json'): subprocess.run(['node',H_+'/dump.mjs',f,k],check=True,stdout=subprocess.DEVNULL)
        s.L=json.load(open(k+'/list.json')); s.P={}; r=lambda i,e,t,c: np.fromfile(k+'/%d.%s'%(i,e),t).reshape(-1,c); ims={}
        for l in s.L:
            i=l['id']; q=dict(l); q['pos']=r(i,'pos',np.float32,3); q['idx']=r(i,'idx',np.uint32,3).astype(np.int32)
            for e,c in (('nor',3),('uv',2),('uv1',2),('col',4)): q[e]=r(i,e,np.float32,c) if os.path.exists(k+'/%d.%s'%(i,e)) else None
            for e,c in l['at'].items():
                if e[0]=='_': q[e]=r(i,e,np.float32,c)
            q['tg']=np.fromfile(k+'/%d.tg'%i,np.float32).reshape(l['T'],l['N'],3) if l['T'] else None
            if l['img'] is not None:
                if l['img'] not in ims: ims[l['img']]=cv2.imdecode(np.fromfile(k+'/img%d'%l['img'],np.uint8),cv2.IMREAD_UNCHANGED)
                q['im']=ims[l['img']]
            else: q['im']=None
            s.P.setdefault(l['name'],q)
        m=s.P['mouth']['pos']; s.c=(m.min(0)+m.max(0))/2; s.mm=24.0/((m[:,0].max()-m[:,0].min())/2)
        f_=s.P['face']; x=np.abs(f_['tg'][f_['names'].index('lookX')][:,0]); on=x>0.92*x.max(); p=f_['pos'][on]; mid=np.median(p[:,0]); s.eyes=[p[p[:,0]<mid].mean(0),p[p[:,0]>=mid].mean(0)]; io=abs(s.eyes[1][0]-s.eyes[0][0]); s.mm=63.0/io
    def pose(s,w,n):
        q=s.P[n]; X=q['pos'].copy()
        if q['tg'] is not None:
            for k,v in w.items():
                for m in ([k] if k in q['names'] else [k+'Left',k+'Right']):
                    if m in q['names'] and abs(v)>1e-5: X+=v*q['tg'][q['names'].index(m)]
        return X
def see(h,w={},yaw=0,pitch=0,at=None,half=(34,30),k=12,pieces=None,lit=True,raw=False):
    at=h.c if at is None else np.asarray(at); W,Hh=int(2*half[0]*k),int(2*half[1]*k); zb=np.full((Hh,W),-1e9,np.float32); idm=np.full((Hh,W),-1,np.int32); bc=np.zeros((Hh,W,2),np.float32); a,b=np.radians(yaw),np.radians(pitch); Ry=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); Rx=np.array([[1,0,0],[0,np.cos(b),-np.sin(b)],[0,np.sin(b),np.cos(b)]]); R=Rx@Ry; base=0; parts=[]
    for n,q in h.P.items():
        if pieces and n not in pieces: continue
        if not pieces and q.get('alpha') not in (None,'OPAQUE'): continue
        X=h.pose(w,n); Y=((X-at)*h.mm@R.T).astype(np.float32); V=Y.copy(); V[:,0]=(V[:,0]+half[0])*k; V[:,1]=(V[:,1]+half[1])*k; T=np.ascontiguousarray(q['idx'],np.int32); V=np.ascontiguousarray(V,np.float32)
        L_.ras(fp(V,ctypes.c_float),fp(T,ctypes.c_int),len(T),W,Hh,fp(zb,ctypes.c_float),fp(idm,ctypes.c_int),fp(bc,ctypes.c_float),0 if q['ds'] else 1,base); parts.append((n,q,Y,base,base+len(T))); base+=len(T)
    o=np.zeros((Hh,W,3),np.float32); pid=np.full((Hh,W),-1,np.int8); face=np.zeros((Hh,W),bool)
    for j,(n,q,Y,b0,b1) in enumerate(parts):
        m=(idm>=b0)&(idm<b1)
        if not m.any(): continue
        pid[m]=j; t=q['idx'][idm[m]-b0]; u=bc[m]; B=np.stack([u[:,0],u[:,1],1-u[:,0]-u[:,1]],1); mix=lambda A: (A[t]*B[:,:,None]).sum(1)
        c=np.ones((len(t),3),np.float32)*np.array(q['cf'][:3])[::-1]
        if q['im'] is not None: uv=mix(q['uv']); im=q['im']; c*=(im[(uv[:,1]%1*im.shape[0]).astype(int)%im.shape[0],(uv[:,0]%1*im.shape[1]).astype(int)%im.shape[1],:3]/255.0)**2.2
        if q['col'] is not None: c*=mix(q['col'])[:,:3][:,::-1]
        e=np.cross(Y[q['idx'][:,1]]-Y[q['idx'][:,0]],Y[q['idx'][:,2]]-Y[q['idx'][:,0]]); fr=e[idm[m]-b0][:,2]>0; face[m]=fr
        if lit: vn=np.zeros_like(Y); [np.add.at(vn,q['idx'][:,z],e) for z in range(3)]; vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9); N=mix(vn); N=np.where(fr[:,None],N,-N); c=c*(0.25+0.75*np.clip(N@np.array([.35,.45,.82]),0,1))[:,None]
        o[m]=c
    pic=(np.clip(o,0,1)**(1/2.2)*255).astype(np.uint8)
    return (pic,[p[0] for p in parts],pid,face,zb) if raw else pic
