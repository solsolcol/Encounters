# a2f3.py · NVIDIA Audio2Face-3D v3.0 (diffusion) on a plain processor: a port of the SDK's own steps (MIT: executor_diffusion.cpp, multitrack_animator_cuda.cu, blendshape_solver*.cpp)
#   a2f3.py <identity Claire|James|Mark> <out dir> <emotion spec or -> <key or file>...      emotion spec: fear=0.6,pain=0.2
#   writes <out>/<key>.npz: w (frames x 52, 60 a second), names, tongue (frames x 16), eyes (frames x 4 degrees), jaw, lip (frames: gap between the lips' inner edges in cm, from the skin itself)
import onnxruntime as ort, numpy as np, time, sys, os, json, subprocess
from scipy.optimize import lsq_linear
HERE=os.path.dirname(os.path.abspath(__file__)); H=os.path.join(HERE,'..','src','hf','v3')+'/'
SK,TG=72006,16806; EMO=["amazement","anger","cheekiness","disgust","fear","grief","joy","outofbreath","pain","sadness"]; IDS=["Claire","James","Mark"]
def wav(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
def find(a): return a if os.path.exists(a) else next((x for x in (f'/home/user/Encounters/assets/audio-opus/{a}.ogg',f'/home/user/Encounters/assets/audio/{a}.mp3') if os.path.exists(x)),None)
class Solve:   # the SDK's blendshape solve: least squares with small penalties, every weight 0..1
    def __init__(s,npz,cfg,mask=None,tw=1.0):
        B=np.load(npz); c=json.load(open(cfg))['blendshape_params']; names=[n.decode() for n in B['poseNames']][1:]; s.names=names; N=len(names)
        neu=B['neutral']; D=np.stack([B[n] for n in names]).reshape(N,-1); s.neutral=neu.reshape(-1).astype(np.float64)
        idx=B['frontalMask'] if 'frontalMask' in B.files else np.arange(len(neu)); s.vi=(idx[:,None]*3+np.arange(3)).reshape(-1)
        act=np.array(c['bsSolveActivePoses'][:N],bool); s.act=np.where(act)[0]; s.N=N; s.D=D.astype(np.float64); A=s.D[s.act][:,s.vi]; s.A=A; s.off=np.array(c['bsWeightOffsets'][:N]); s.mul=np.array(c['bsWeightMultipliers'][:N])
        sc=(np.linalg.norm(neu.max(0)-neu.min(0))/c['templateBBSize'])**2; n=len(s.act); sym=np.array(c['bsSolveSymmetryPoses'][:N])[s.act]; R=[]
        for k in set(sym.tolist())-{-1}:
            w=np.where(sym==k)[0]
            if len(w)==2: r=np.zeros(n); r[w[0]]=1; r[w[1]]=-1; R.append(r)
        R=np.array(R) if R else np.zeros((1,n)); s.sc=sc; s.T=c['strengthTemporalSmoothing']; s.tw=tw
        M=A@A.T+c['strengthL1regularization']**2*0.25*sc*np.ones((n,n))+c['strengthL2regularization']*10*sc*np.eye(n)+s.T*100*sc*np.eye(n)*tw+c['strengthSymmetry']*10*sc*R.T@R
        s.L=np.linalg.cholesky(M); s.M=M; s.prev=np.zeros(n)
    def rhs(s,pose,ref): return s.A@(pose[s.vi]-ref[s.vi])
    def __call__(s,b):               # b: the pose laid on the shapes (rhs), measured from the network's own resting face (the SDK measures from the shapes' resting face, up to 2 mm away: a constant frown)
        b=b+s.T*s.sc*s.prev*(100*s.tw)   # (their code leaves the 100 out of this one term, so its smoothing only shrinks: here the same factor is on both sides)
        x=np.linalg.solve(s.L,b); y=lsq_linear(s.L.T,x,(0,1),method='bvls',tol=1e-8).x; s.prev=y; o=np.zeros(s.N); o[s.act]=y; return o*s.mul+s.off
def post(P,dt,mc,md):                # the SDK's skin step: two one-pole smoothers for the lower and the upper face, blended by height
    neu=md['neutral_skin'].reshape(-1); y=md['neutral_skin'][:,1]; low=1/(1+np.exp(-(mc['face_mask_level']-(y-y.min())/(y.max()-y.min()))/mc['face_mask_softness'])); low=np.repeat(low,3)
    base=mc['skin_strength']*P+md['eye_close_pose_delta'].reshape(-1)*(-mc['eyelid_open_offset'])+md['lip_open_pose_delta'].reshape(-1)*mc['lip_open_offset']
    def sm(D,h):
        if h<=0: return D
        a=1-0.5**(dt/h); O=np.empty_like(D); p=q=D[0]
        for i,d in enumerate(D): p=p+(d-p)*a; q=q+(p-q)*a; O[i]=q
        return O
    return neu+sm(base,mc['upper_face_smoothing'])*mc['upper_face_strength']*(1-low)+sm(base,mc['lower_face_smoothing'])*mc['lower_face_strength']*low
def lips(md,bs):                     # the inner edges of the lips on this head: the points that part most when the jaw opens, nearest one another at rest
    n=bs['neutral']; j=bs['jawOpen']; f=n[:,2]>np.percentile(n[:,2],90); mid=np.abs(n[:,0])<1.2
    lo=np.where(f&mid&(j[:,1]<-1.8))[0]; up=np.where(f&mid&(np.abs(j[:,1])<0.35)&(n[:,1]>n[lo,1].min()))[0]; lo=lo[n[lo,1]>n[lo,1].max()-0.35]; ty=n[lo,1].mean(); up=up[np.abs(n[up,1]-ty)<0.6]; return up,lo
def run(S,idn,x,emo,seed=1,const=False):
    n=int(np.ceil(len(x)/16000*60)); steps=int(np.ceil((n/30)))+3; pad=np.concatenate([np.zeros(16000,np.float32),x,np.zeros(40000,np.float32)]); rng=np.random.default_rng(seed); lat=np.zeros((2,2,1,256),np.float32); I=np.zeros((1,3),np.float32); I[0,IDS.index(idn)]=1
    out=[]; tm=[]; noise=rng.standard_normal((1,3,60,88831),dtype=np.float32)
    for k in range(steps+1):
        a=k*8000; w=pad[a:a+16000]
        if len(w)<16000: w=np.pad(w,(0,16000-len(w)))
        t0=(a-16000)/16000+0.25; T=t0+np.arange(30)/60; E=np.stack([emo(t) for t in T]).astype(np.float32)[None]
        if not const and k: noise=rng.standard_normal((1,3,60,88831),dtype=np.float32)
        P,lat=S.run(['prediction','output_latents'],{'window':w[None].astype(np.float32),'identity':I,'emotion':E,'input_latents':lat,'noise':noise})
        for i in range(30):
            t=T[i]
            if t>-1e-6 and len(out)<n: out.append(P[0,15+i].copy())
    return np.array(out)
if __name__=='__main__':
    idn,od,spec=sys.argv[1:4]; os.makedirs(od,exist_ok=True); so=ort.SessionOptions(); so.intra_op_num_threads=2; so.log_severity_level=3; S=ort.InferenceSession(H+'network.onnx',so,providers=['CPUExecutionProvider'])
    e=np.zeros(10); [e.__setitem__(EMO.index(k.split('=')[0]),float(k.split('=')[1])) for k in spec.split(',') if '=' in k]; mc=json.load(open(H+f'model_config_{idn}.json'))['config']; md=np.load(H+f'model_data_{idn}.npz'); bs=np.load(H+f'bs_skin_{idn}.npz'); up,lo=lips(md,bs)
    print('lip points',len(up),len(lo))
    for a in sys.argv[4:]:
        f=find(a); key=os.path.basename(a).split('.')[0]; t=time.time(); x=wav(f); R=run(S,idn,x*mc['input_strength'],lambda t:e); t1=time.time()-t; pose=post(R[:,:SK],1/60,mc,md); sv=Solve(H+f'bs_skin_{idn}.npz',H+f'bs_skin_config_{idn}.json'); nm=md['neutral_skin'].reshape(-1).astype(np.float64); B=np.array([sv.rhs(p,nm) for p in pose]); W=np.array([sv(b) for b in B])
        gap=np.array([p.reshape(-1,3)[up,1].min()-p.reshape(-1,3)[lo,1].max() for p in pose]); g0=float(md['neutral_skin'][up,1].min()-md['neutral_skin'][lo,1].max())
        rec=(nm+W@sv.D).reshape(len(W),-1,3); err=np.linalg.norm((rec-pose.reshape(len(W),-1,3))[:,bs['frontalMask']],axis=2)
        np.savez_compressed(f'{od}/{key}.npz',w=W.astype(np.float32),names=np.array(sv.names),eyes=R[:,-4:],jaw=R[:,SK+TG:SK+TG+15],lip=gap,lip0=g0,fps=60,b=B.astype(np.float32),boff=sv.A@(nm[sv.vi]-sv.neutral[sv.vi]),pose=pose[::6].astype(np.float16) if os.environ.get('POSE') else 0)
        print(f'{key} {len(x)/16000:.2f}s net {t1:.1f}s all {time.time()-t:.1f}s  shapes off the skin by mean {err.mean()*10:.2f} mm, 95th {np.percentile(err,95)*10:.2f} mm  lip gap rest {g0*10:.1f} mm min {gap.min()*10:.1f} max {gap.max()*10:.1f}', flush=True)
