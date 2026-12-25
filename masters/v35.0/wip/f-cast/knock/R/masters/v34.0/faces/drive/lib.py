import numpy as np, json, os, subprocess, re
HERE=os.path.dirname(os.path.abspath(__file__)); F=os.path.join(HERE,'..'); H=F+'/src/hf/v3/'
VOW=set('ɑaʌɐæɛeiɪəɜɚɔɒoʊuʉɯyᵻäõ')
def find(a): return a if os.path.exists(a) else next((x for x in (f'/home/user/Encounters/assets/audio-opus/{a}.ogg',f'/home/user/Encounters/assets/audio/{a}.mp3') if os.path.exists(x)),None)
def wav(a,sr=16000): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',find(a),'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def isv(p): return p[0] in VOW
def bil(p): return p.rstrip('ːʰʲ') in ('p','b','m')
def lab(p): return p.rstrip('ːʰʲ') in ('f','v')
def loud(x,t,sr=16000,win=0.04): w=int(win*sr); e=np.sqrt(np.convolve(x**2,np.ones(w)/w,'same')+1e-12); return np.interp(t,np.arange(len(x))/sr,e,right=0)
def pitch(x,sr=16000,hop=0.01):
    n=int(0.04*sr); h=int(hop*sr); T=[];P=[]; g=np.sqrt((x**2).mean())
    for i in range(0,len(x)-n,h):
        w=x[i:i+n]*np.hanning(n); T.append((i+n/2)/sr)
        if np.sqrt((w**2).mean())<0.12*g: P.append(0); continue
        r=np.correlate(w,w,'full')[n-1:]; r/=r[0]+1e-9; a,b=int(sr/420),int(sr/75); k=a+np.argmax(r[a:b]); P.append(sr/k if r[k]>0.38 else 0)
    return np.array(T),np.array(P)
# ---- our present track, as c_zface.js plays it
def lip55():
    s=open('/home/user/Encounters/masters/v33.0/parts/a_talk.js',encoding='utf8').read(); return dict(re.findall(r"\b([a-z0-9A-Z]+):\s*'([0-9a-f]+)'",s))
def lipsAt(S,t):
    n=len(S)//4; A=np.array([[int(S[j*4+c],16) for c in range(4)] for j in range(n)],float); f=t*25; i=np.floor(f).astype(int); k=f-i; at=lambda j: np.where(((j>=0)&(j<n))[:,None],A[np.clip(j,0,n-1)],0); k=k[:,None]; k2=k*k; k3=k2*k
    o=((1-3*k+3*k2-k3)*at(i-1)+(4-6*k2+3*k3)*at(i)+(1+3*k+3*k2-3*k3)*at(i+1)+k3*at(i+2))/90; o[(i>=n-1)|(t<0)]=0; return o
def ours(S,t): lp=lipsAt(S,t); fr=1-0.85*lp[:,3]; return np.stack([lp[:,0]*0.80*fr,lp[:,1]*0.75*fr,lp[:,2]*0.85*fr,lp[:,3]*0.95],1)      # jaw wide round press
class OurHead:
    def __init__(s,k):
        R=json.load(open(F+f'/out/{k}.json')); f=[r for r in R if r['node']=='face'][0]; sc=1000.0;   # (both files hold metres: a skinned mesh pays no heed to its node's scale)
        s.pos=np.array(f['pos']).reshape(-1,3)*sc; s.S=np.stack([np.array(q).reshape(-1,3)*sc for q in f['shapes']]); s.ix=np.array(f['ix']).reshape(-1,3); s.names=f['names']
        J=s.S[1]; # the lower lip's edge: what the jaw moves most near the mouth's middle, and what stands just above it unmoved
        mv=np.linalg.norm(J,axis=1); cx=np.median(s.pos[mv>mv.max()*0.8,0]); s.cx=cx; front=s.pos[:,2]>np.percentile(s.pos[:,2],75); mid=(np.abs(s.pos[:,0]-cx)<9)&front
        lo=np.where(mid&(-J[:,1]>0.75*(-J[:,1]).max()))[0]; top=s.pos[lo,1].max(); lo=lo[s.pos[lo,1]>top-1.5]; up=np.where(mid&(np.abs(J[:,1])<0.12*(-J[:,1]).max())&(s.pos[:,1]>top-1.5)&(s.pos[:,1]<top+4))[0]; s.lo,s.up=lo,up
        s.reg=np.where((np.abs(s.pos[:,0]-cx)<32)&(np.abs(s.pos[:,1]-top)<16)&front)[0]
    def gap(s,W): y0=s.pos[:,1]; d=lambda v: np.tensordot(W,s.S[1:5,v,1],1); u=y0[s.up]+d(s.up); l=y0[s.lo]+d(s.lo); return u.min(1)-l.max(1)
    def region(s,W): return np.tensordot(W,s.S[1:5][:,s.reg],1)
class Arkit:                          # a head of NVIDIA's, moved by the 52 weights
    def __init__(s,idn):
        B=np.load(H+f'bs_skin_{idn}.npz'); s.names=[n.decode() for n in B['poseNames']][1:]; s.n=B['neutral']*10; s.D=np.stack([B[k] for k in s.names])*10; j=s.D[s.names.index('jawOpen')]; n=s.n
        f=n[:,2]>np.percentile(n[:,2],90); mid=np.abs(n[:,0])<12; lo=np.where(f&mid&(j[:,1]<-18))[0]; up=np.where(f&mid&(np.abs(j[:,1])<3.5)&(n[:,1]>n[lo,1].min()))[0]; lo=lo[n[lo,1]>n[lo,1].max()-3.5]; ty=n[lo,1].mean(); s.up=up[np.abs(n[up,1]-ty)<6]; s.lo=lo
        s.reg=np.where(f&(np.abs(n[:,0])<32)&(np.abs(n[:,1]-ty)<16))[0]; s.mask=B['frontalMask']
    def gap(s,W): d=lambda v: np.tensordot(W,s.D[:,v,1],1); return (s.n[s.up,1]+d(s.up)).min(1)-(s.n[s.lo,1]+d(s.lo)).max(1)
    def region(s,W): return np.tensordot(W,s.D[:,s.reg],1)
def rpw(X,t,P):                       # Serrano & Musialski, Oct 2026: the lips' path from vowel to consonant to vowel over the shortest way through the three
    out=[]; nr=lambda a: np.sqrt((a**2).sum(-1).mean(-1))
    for a,b,c in zip(P,P[1:],P[2:]):
        if isv(a[0]) and not isv(b[0]) and isv(c[0]) and c[1]-a[1]<0.5 and c[1]-a[1]>0.07:
            T=np.linspace(a[1],c[1],max(4,int(round((c[1]-a[1])*30))+1)); Y=np.stack([np.interp(T,t,X[:,i,j]) for i in range(X.shape[1]) for j in range(3)],1).reshape(len(T),-1,3); kn=[np.stack([np.interp([q],t,X[:,i,j]) for i in range(X.shape[1]) for j in range(3)],1).reshape(-1,3) for q in (a[1],b[1],c[1])]
            L=nr(np.diff(Y,axis=0)).sum(); d=nr(kn[1]-kn[0])+nr(kn[2]-kn[1]); 
            if d>0.4: out.append((b[0],L/d,L))
    return out
