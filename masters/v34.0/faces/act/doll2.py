# doll2.py: Cheryl's new head (H-HEAD's drop) moved by the engine's names, with her own skin, the engine's own rule for a frightened brow (src/faces/head.mjs), her eyes turned
import os,sys,pickle,ctypes,re; SC='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad'; os.environ.setdefault('FACERIG_DATA',SC+'/ag/f-rig'); sys.path[:0]=['/home/user/Encounters/masters/v34.0/faces/rig',SC+'/ag/h-head']
import numpy as np, ictlib as K; from PIL import Image
class _U(pickle.Unpickler):
    def find_class(s,m,n):
        try: return super().find_class(m,n)
        except Exception: return type(n,(),{'__setstate__':lambda s,st:s.__dict__.update(st if isinstance(st,dict) else {}),'__init__':lambda s,*a:None})
LIB=ctypes.CDLL(os.path.dirname(os.path.abspath(__file__))+'/libdoll2.so'); P_=lambda a:a.ctypes.data_as(ctypes.c_void_p)
lin=lambda c:np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)
class Doll2:
    def __init__(s,who='cheryl',file=None):
        D=_U(open(file or SC+'/hero/drop/hero-%s-shape.pkl'%who,'rb')).load(); s.P=np.asarray(D['P'],np.float64); s.D={k:np.asarray(v,np.float32) for k,v in D['D'].items()}; s.E={}
        for k,v in D['E'].items(): d=v if isinstance(v,dict) else v.__dict__; s.E[k]=d
        n=len(s.P); s.col=np.zeros((n,3),np.float32); R=K.RNG; q=lambda a:slice(*R[a])
        for a,c in (('head',(.52,.33,.24)),('socket',(.20,.05,.05)),('eyeSL',(.42,.2,.16)),('eyeSR',(.42,.2,.16)),('gums',(.36,.12,.12)),('teeth',(.72,.68,.60)),('ballL',(.62,.60,.58)),('ballR',(.62,.60,.58))): s.col[q(a)]=c
        s.wet=np.zeros(n,np.uint8); s.c={}
        for e in 'LR':
            a,b=R['ball'+e]; v=s.P[a:b]; c=v.mean(0); s.c[e]=c; r=np.hypot(v[:,0]-c[0],v[:,1]-c[1]); f=v[:,2]>c[2]; rad=np.abs(v-c).max(); s.col[a:b][f&(r<0.50*rad)]=(.07,.035,.02); s.col[a:b][f&(r<0.20*rad)]=(.004,.004,.004); s.wet[a:b]=1
        names=[('face',1),('head',0),('socket',0),('gums',0),('teeth',0)]; T=[]; UV=[]
        for a,tx in names:
            ok=np.zeros(n,bool); ok[q(a)]=True
            k=np.where(K.QUAD>=0,ok[K.QUAD],True).all(1); Q,U=K.QUAD[k],K.QUADT[k]; tr=K.tris(Q); 
            hs=Q[:,3]>=0; tu=np.vstack([U[:,[0,1,2]],U[hs][:,[0,2,3]]]); uv=K.VT[tu].copy(); uv[...,1]=1-uv[...,1]; T.append(tr); UV.append(uv.reshape(-1,6) if tx else np.full((len(tr),6),-1.0))
        T=np.vstack(T).astype(np.int32); UV=np.vstack(UV).astype(np.float32); zc=s.P[T].mean(1)[:,2]; keep=zc>s.P[:,2].min()+0.42*np.ptp(s.P[:,2]); s.T=np.ascontiguousarray(T[keep]); s.UV=np.ascontiguousarray(UV[keep])
        # the balls she has: a sphere each at its own middle, white, iris and pupil by the angle from where it looks
        th=np.linspace(0,np.pi*0.62,26); ph=np.linspace(0,2*np.pi,41)[:-1]; G=np.array([[np.sin(a)*np.cos(b),np.sin(a)*np.sin(b),np.cos(a)] for a in th for b in ph]); nb=len(ph); F=[]
        for i in range(len(th)-1):
            for j in range(nb): a,b,c,d=i*nb+j,i*nb+(j+1)%nb,(i+1)*nb+j,(i+1)*nb+(j+1)%nb; F+=[(a,c,d),(a,d,b)]
        ang=np.degrees(np.repeat(th,nb)); cb=np.empty((len(G),3),np.float32); cb[:]=(.60,.575,.55); m=ang<30.5; cb[m]=(.030,.020,.016); m=ang<28.5; cb[m]=(.085,.042,.024); m=ang<11.5; cb[m]=(.003,.003,.003); s.G=G; s.at={}
        for e in 'LR':
            s.at[e]=(len(s.col),len(s.col)+len(G)); s.T=np.vstack([s.T,np.array(F,np.int32)+len(s.col)]); s.UV=np.vstack([s.UV,np.full((len(F),6),-1,np.float32)]); s.col=np.vstack([s.col,cb]); s.wet=np.concatenate([s.wet,np.ones(len(G),np.uint8)])
        s.T=np.ascontiguousarray(s.T.astype(np.int32)); s.UV=np.ascontiguousarray(s.UV.astype(np.float32)); s.col=np.ascontiguousarray(s.col.astype(np.float32))
        t=np.asarray(Image.open(SC+'/hero/drop/skin-%s-face.jpg'%who).convert('RGB').resize((1024,1024),Image.LANCZOS),np.float32)/255; s.tex=np.ascontiguousarray(lin(t).astype(np.float32)); s.u=0.088/np.linalg.norm(s.P[K.LM68[36]]-s.P[K.LM68[45]]); s.ctr=np.array([s.P[K.LM68[30],0],s.P[K.LM68[30],1]+0.004/s.u,s.P[:,2].mean()]); s.neck=np.array([s.ctr[0],s.P[K.LM68[8],1]-0.005,s.P[K.LM68[30],2]-0.105])
    def weights(s,w):                                            # engine names to the head's own, with the engine's rule for two muscles on one brow
        o={}
        for n,v in w.items():
            if n in('browInnerUp','cheekPuff'): o[n+'_L']=o.get(n+'_L',0)+v; o[n+'_R']=o.get(n+'_R',0)+v
            else:
                m=re.match(r'(.*)(Left|Right)$',n); k=m[1]+('_L' if m[2]=='Left' else '_R') if m and m[1] not in('jaw','mouth') else n; o[k]=o.get(k,0)+v
        for e in 'LR':
            i,d,u=o.get('browInnerUp_'+e,0),o.get('browDown_'+e,0),o.get('browOuterUp_'+e,0); v=i*d; o['browWorry_'+e]=min(1,v); o['browOuterDown_'+e]=min(1,(0.65*d+0.30*v+0.45*o.get('cheekSquint_'+e,0)*o.get('mouthSmile_'+e,0))*(1-min(1,u)))
        return o
    def pic(s,w,head=(0,0,0),yaw=20,K_=2.0,hw=84,asp=1.22,gaze=(0,0),ss=2):     # head: nod, turn, tilt in degrees; gaze: (to their left, up) against the head
        o=s.weights(w); V=s.P.copy()
        for k,v in o.items():
            if v>1e-3 and k in s.D: V+=v*s.D[k]
        V=np.vstack([V,np.zeros((2*len(s.G),3))])
        for e in 'LR':
            a,b=s.at[e]; y,p=np.radians(gaze[0]),-np.radians(gaze[1]); R=np.array([[np.cos(y),0,np.sin(y)],[0,1,0],[-np.sin(y),0,np.cos(y)]])@np.array([[1,0,0],[0,np.cos(p),-np.sin(p)],[0,np.sin(p),np.cos(p)]]); E=s.E[e]; V[a:b]=(s.G*float(E['r']))@R.T+np.asarray(E['c'],float)
        p,y,r=np.radians(head); Rx=np.array([[1,0,0],[0,np.cos(p),-np.sin(p)],[0,np.sin(p),np.cos(p)]]); Ry=np.array([[np.cos(y),0,np.sin(y)],[0,1,0],[-np.sin(y),0,np.cos(y)]]); Rz=np.array([[np.cos(r),-np.sin(r),0],[np.sin(r),np.cos(r),0],[0,0,1]]); V=(V-s.neck)@(Ry@Rx@Rz).T+s.neck
        a=np.radians(yaw); Rm=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); k=K_*ss; W=ss*2*int(round(hw*K_)); H=ss*2*int(round(hw*K_*asp)); Q=((V-s.ctr)@Rm.T*1000*s.u*k).astype(np.float32); Q[:,0]+=W/2; Q[:,1]+=H/2; Q=np.ascontiguousarray(Q); im=np.empty((W*H,3),np.float32); im[:]=(.03,.04,.055)
        LIB.doll2(len(Q),P_(Q),P_(s.col),P_(s.wet),len(s.T),P_(s.T),P_(s.UV),s.tex.shape[1],s.tex.shape[0],P_(s.tex),W,H,P_(im)); im=im.reshape(H//ss,ss,W//ss,ss,3).mean((1,3)); return (np.clip(im,0,1)**(1/2.2)*255).astype(np.uint8)
if __name__=='__main__':
    import time; d=Doll2(); t=time.time(); A=[d.pic(w,K_=2.9) for w in ({},{'browInnerUp':.55,'browOuterUpLeft':.4,'browOuterUpRight':.4,'eyeWideLeft':.35,'eyeWideRight':.35,'jawOpen':.12},{'browInnerUp':.9,'browDownLeft':.45,'browDownRight':.45,'eyeWideLeft':.45,'eyeWideRight':.45,'jawOpen':.12,'mouthStretchLeft':.3,'mouthStretchRight':.3},{'mouthSmileLeft':.35,'mouthSmileRight':.35,'cheekSquintLeft':.3,'cheekSquintRight':.3})]; print(time.time()-t,A[0].shape,list(d.D)[:60]); Image.fromarray(np.hstack(A)).save('pic/d2.jpg',quality=92)
