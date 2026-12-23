import sys, ctypes, numpy as np, time; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S)
from fdraw import Face; from PIL import Image
A=ctypes.CDLL(S+'ao.so'); fp=np.ctypeslib.ndpointer(np.float32,flags='C'); A.ao.argtypes=[ctypes.c_int,fp,fp,ctypes.c_int,fp,ctypes.c_int,fp,ctypes.c_float,ctypes.c_float,fp]
R='/home/user/Encounters/masters/v33.0/src/people/face-zavier/'; lm=np.load(R+'lm3d.npy'); D=np.load(R+'full.npz',allow_pickle=True); SC=0.87; P=SC*(D['pos'].astype(float)+np.array([0,1,0])); ix=D['ix']
c0=lm[2]; q=(P-c0)*1000; tri=q[ix]; near=(np.abs(tri[:,:,0]).min(1)<18)&(np.abs(tri[:,:,1]-4).min(1)<18)&(tri[:,:,2].max(1)>-14); V=(tri[near]).astype(np.float32); print('triangles near',near.sum())
# rays: cosine weighted, a fixed good set
n=48; i=np.arange(n)+0.5; r=np.sqrt(i/n); th=np.pi*(1+5**0.5)*i; Ry=np.stack([r*np.cos(th),r*np.sin(th),np.sqrt(1-i/n)],1).astype(np.float32)
# the front skin at each place on the face (0.2 mm), its height and normal
import ctypes as C; K=3; W,H=int(34*K),int(20*K); L=C.CDLL(S+'ras.so'); ip=np.ctypeslib.ndpointer(np.int32,flags='C'); L.ras.argtypes=[C.c_int]*3+[ip,fp,fp,fp,fp,ip,fp,fp,C.c_int]
def flat(yaw=0,pitch=0):
    a,b=np.radians(yaw),np.radians(pitch); Rm=np.array([[1,0,0],[0,np.cos(b),-np.sin(b)],[0,np.sin(b),np.cos(b)]])@np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])
    Q=(V.reshape(-1,3)-np.array([0,4,0]))@Rm.T; x=(Q[:,0]*K+W/2).astype(np.float32); y=(-Q[:,1]*K+H/2).astype(np.float32); z=Q[:,2].astype(np.float32); Z=np.full(W*H,-1e9,np.float32); T=np.full(W*H,-1,np.int32); l0=np.zeros(W*H,np.float32); l1=np.zeros(W*H,np.float32); t=np.arange(len(V)*3,dtype=np.int32).reshape(-1,3); L.ras(W,H,len(t),t,x,y,z,Z,T,l0,l1,0); ok=T>=0
    pts=V[T[ok],0]*l0[ok][:,None]+V[T[ok],1]*l1[ok][:,None]+V[T[ok],2]*(1-l0[ok]-l1[ok])[:,None]; fn=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]); fn/=np.maximum(np.linalg.norm(fn,axis=1,keepdims=True),1e-9); return ok,pts.astype(np.float32),fn[T[ok]].astype(np.float32),Rm
out=[]
for yaw,pitch in ((0,0),(0,-25),(0,-45)):
    ok,pts,nn,Rm=flat(yaw,pitch); o=np.zeros(len(pts),np.float32); t0=time.time(); A.ao(len(pts),pts,np.ascontiguousarray(nn),len(V),V.reshape(-1),n,Ry,14.0,0.05,o); g=np.zeros(W*H); g[ok]=o; out.append(g.reshape(H,W)); print(yaw,pitch,len(pts),'points',round(time.time()-t0,1),'s; openness',np.percentile(o,[1,5,25,50]).round(2))
I=np.hstack(out); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).resize((I.shape[1]*3,I.shape[0]*3),Image.BICUBIC).save(S+'ao1.png'); print(I.shape)
