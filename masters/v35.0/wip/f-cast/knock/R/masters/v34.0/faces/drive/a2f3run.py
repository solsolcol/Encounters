# a2f3run.py <jobs.json> : Audio2Face-3D v3.0 on a plain processor, lean: the model is opened once for every line, and only thirty frames of skin are ever held at once
#   a job: {"key": "ch55k3", "file": optional, "id": "Claire|James|Mark", "emo": {"fear":0.6} or [[seconds,{..}],..] (eased between), "out": folder, "seed": 1}
#   <out>/<key>.npz: b (frames x active shapes: the skin laid on the shapes, so the weights can be solved again for nothing), w (frames x 52), lip (cm, the skin's own gap), reg (the lips' points, mm), eyes (degrees), jaw
import sys,os,json,time,gc; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from a2f3 import *
def emoAt(spec,t):
    k=[[0,spec]] if isinstance(spec,dict) else spec; v=np.array([[q[1].get(n,0.0) for n in EMO] for q in k]); T=np.array([q[0] for q in k],float)
    if len(k)==1 or t<=T[0]: return v[0]
    if t>=T[-1]: return v[-1]
    i=int(np.searchsorted(T,t)-1); u=(t-T[i])/(T[i+1]-T[i]); u=u*u*(3-2*u); return v[i]*(1-u)+v[i+1]*u
class Post:                          # the SDK's skin step a frame at a time
    def __init__(s,mc,md,dt=1/60):
        s.neu=md['neutral_skin'].reshape(-1).astype(np.float32); y=md['neutral_skin'][:,1]; low=1/(1+np.exp(-(mc['face_mask_level']-(y-y.min())/(y.max()-y.min()))/mc['face_mask_softness'])); s.low=np.repeat(low,3).astype(np.float32)
        s.c=(md['eye_close_pose_delta'].reshape(-1)*(-mc['eyelid_open_offset'])+md['lip_open_pose_delta'].reshape(-1)*mc['lip_open_offset']).astype(np.float32); s.k=mc['skin_strength']; s.a=[1-0.5**(dt/mc[q]) for q in ('upper_face_smoothing','lower_face_smoothing')]; s.g=[mc['upper_face_strength'],mc['lower_face_strength']]; s.st=None
    def __call__(s,d):
        d=s.k*d+s.c
        if s.st is None: s.st=[d.copy() for _ in range(4)]
        else:
            for j in (0,1): s.st[2*j]+=(d-s.st[2*j])*s.a[j]; s.st[2*j+1]+=(s.st[2*j]-s.st[2*j+1])*s.a[j]
        return s.neu+s.st[1]*s.g[0]*(1-s.low)+s.st[3]*s.g[1]*s.low
if __name__=='__main__':
    J=json.load(open(sys.argv[1])); so=ort.SessionOptions(); so.intra_op_num_threads=2; so.log_severity_level=3; so.enable_cpu_mem_arena=False; S=ort.InferenceSession(H+'network.onnx',so,providers=['CPUExecutionProvider']); cache={}
    for j in J:
        key,idn=j['key'],j['id']; os.makedirs(j['out'],exist_ok=True); f=find(j.get('file',key)); 
        if not f: print('no take of',key); continue
        if idn not in cache:
            cache.clear(); md=dict(np.load(H+f'model_data_{idn}.npz')); bs=np.load(H+f'bs_skin_{idn}.npz'); n=bs['neutral']; up,lo=lips(md,bs); ty=n[lo,1].mean(); fr=n[:,2]>np.percentile(n[:,2],90); reg=np.where(fr&(np.abs(n[:,0])<3.2)&(np.abs(n[:,1]-ty)<1.6))[0]; cache[idn]=(json.load(open(H+f'model_config_{idn}.json'))['config'],md,Solve(H+f'bs_skin_{idn}.npz',H+f'bs_skin_config_{idn}.json'),up,lo,reg)
        mc,md,sv,up,lo,reg=cache[idn]; t0=time.time(); x=wav(f)*mc['input_strength']; N=int(np.ceil(len(x)/16000*60)); pad=np.concatenate([np.zeros(16000,np.float32),x,np.zeros(40000,np.float32)]); rng=np.random.default_rng(j.get('seed',1)); lat=np.zeros((2,2,1,256),np.float32); I=np.zeros((1,3),np.float32); I[0,IDS.index(idn)]=1
        ps=Post(mc,md); ref=md['neutral_skin'].reshape(-1).astype(np.float64); B=[];G=[];X=[];EY=[];JW=[]; k=0; sv.prev=np.zeros(len(sv.act))
        while len(B)<N:
            a=k*8000; w=pad[a:a+16000]; w=np.pad(w,(0,16000-len(w))) if len(w)<16000 else w; T=(a-16000)/16000+0.25+np.arange(30)/60; E=np.stack([emoAt(j.get('emo') or {},t) for t in T]).astype(np.float32)[None]
            P,lat=S.run(['prediction','output_latents'],{'window':w[None].astype(np.float32),'identity':I,'emotion':E,'input_latents':lat,'noise':rng.standard_normal((1,3,60,88831),dtype=np.float32)}); k+=1
            for i in range(30):
                if T[i]>-1e-6 and len(B)<N:
                    d=P[0,15+i]; p=ps(d[:SK]); q=p.reshape(-1,3); B.append(sv.rhs(p.astype(np.float64),ref)); G.append(q[up,1].min()-q[lo,1].max()); X.append(((q[reg]-md['neutral_skin'][reg])*10).astype(np.float16)); EY.append(d[-4:].copy()); JW.append(d[SK+TG:SK+TG+15].copy())
            del P
        W=np.array([sv(b) for b in B]); G=np.array(G); g0=float(md['neutral_skin'][up,1].min()-md['neutral_skin'][lo,1].max())
        np.savez_compressed(f"{j['out']}/{key}.npz",w=W.astype(np.float32),b=np.array(B,np.float32),names=np.array(sv.names),lip=G,lip0=g0,reg=np.array(X),regi=reg,eyes=np.array(EY),jaw=np.array(JW),fps=60)
        print(f"{key} {idn} {len(x)/16000:.2f}s in {time.time()-t0:.1f}s  gap {G.min()*10:.1f} to {G.max()*10:.1f} mm",flush=True); gc.collect()
