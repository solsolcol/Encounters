# get.py <what> : BEAT's recordings (Liu et al. 2022, Apache-2.0: huggingface.co/datasets/haiyangliu0/BEAT), one npz a recording: the face at 60 a second (its own numbers, 0..1, as sixteen bits), the head's and the chest's
#   turns from the body's own file (first joints only), the voice's loudness and pitch a hundred times a second, the words and the sounds with their times. The sound itself is read once and thrown away.
import json,sys,os,re,subprocess,io,time,numpy as np
from concurrent.futures import ProcessPoolExecutor
HERE=os.environ.get('ACT_WORK') or os.getcwd()      # (the work folder: beat/ is filled there)
if not os.path.exists(HERE+'/beat-list.json'): subprocess.run(['curl','-sSf','-m','90','-o',HERE+'/beat-list.json','https://huggingface.co/api/datasets/haiyangliu0/BEAT'],check=True)      # every recording's name, from the collection's own page
os.makedirs(HERE+'/beat',exist_ok=True); L=[s['rfilename'] for s in json.load(open(HERE+'/beat-list.json'))['siblings']]; B='https://huggingface.co/datasets/haiyangliu0/BEAT/resolve/main/'
def curl(u,o=None,t=100):
    for tr in range(6):
        r=subprocess.run(['curl','-sS','-L','-m',str(t),'-w','%{http_code}','-o',o,u],capture_output=True,text=True)
        if r.stdout.strip()=='200': return True
        time.sleep(6*(tr+1))
    print('FAILED',u,r.stdout,r.stderr[:100],flush=True); return False
def grid(f):
    t=open(f,encoding='utf-8',errors='replace').read(); out={}
    for part in re.split(r'item \[\d+\]:',t)[1:]:
        n=re.search(r'name = "([^"]*)"',part); iv=re.findall(r'xmin = ([\d.eE+-]+)\s*xmax = ([\d.eE+-]+)\s*text = "([^"]*)"',part); out[n[1] if n else '?']=[(float(a),float(b),c) for a,b,c in iv]
    return out
def pitch(x,sr=16000,hop=160):
    # autocorrelation pitch, 65 to 420 Hz, voiced where the peak stands high enough (a hundred a second)
    n=len(x)//hop; W=640; F=np.zeros(n,np.float32); V=np.zeros(n,np.float32); w=np.hanning(W).astype(np.float32); lo,hi=sr//420,sr//65; pad=np.concatenate([np.zeros(W//2,np.float32),x,np.zeros(W,np.float32)])
    ww=np.fft.irfft(np.abs(np.fft.rfft(w,2048))**2)[:hi+1]; ww/=ww[0]
    for i0 in range(0,n,4000):
        i=np.arange(i0,min(n,i0+4000)); X=pad[(i*hop)[:,None]+np.arange(W)[None]]*w; X=X-X.mean(1,keepdims=True); A=np.fft.irfft(np.abs(np.fft.rfft(X,2048))**2)[:,:hi+1]; A=A/np.maximum(A[:,:1],1e-9)/ww; A[:,:lo]=0; k=A.argmax(1); v=A[np.arange(len(i)),k]; F[i]=sr/np.maximum(k,1); V[i]=v
    return F,V
def one(s):
    o=HERE+'/beat/'+s.split('/')[-1]+'.npz'
    if os.path.exists(o): return 0
    t='/dev/shm/hact-%d'%os.getpid()
    if not curl(B+s+'.json',t+'.json'): return 1
    try: D=json.load(open(t+'.json'))
    except Exception as e: print('bad json',s,e,flush=True); return 1
    A=np.array([f['weights'] for f in D['frames']],np.float32); T=np.array([f['time'] for f in D['frames']],np.float32); N=D['names']; os.remove(t+'.json')
    if not curl(B+s+'.wav',t+'.wav'): return 1
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',t+'.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32); os.remove(t+'.wav')
    n=len(x)//160; y=x[:n*160].reshape(n,160); X=np.fft.rfft(np.concatenate([np.zeros(240,np.float32),x,np.zeros(400,np.float32)])[(np.arange(n)*160)[:,None]+np.arange(480)[None]]*np.hanning(480).astype(np.float32)) if n<200000 else None
    lo=np.log(np.maximum(np.sqrt((y**2).mean(1)),1e-5)).astype(np.float32); F,V=pitch(x)
    g={}
    if curl(B+s+'.TextGrid',t+'.tg'): g=grid(t+'.tg'); os.remove(t+'.tg')
    H=np.zeros((0,27),np.float32); ft=0
    r=subprocess.run("curl -sS -L -m 200 '%s.bvh' | awk '/^Frame Time/{print; f=1; next} f{s=$1; for(i=2;i<=27;i++) s=s\" \"$i; print s}'"%(B+s),shell=True,capture_output=True,text=True); q=r.stdout.split('\n',1)
    if q[0].startswith('Frame Time'): ft=float(q[0].split(':')[1]); H=np.loadtxt(io.StringIO(q[1]),dtype=np.float32,ndmin=2)
    np.savez_compressed(o,w=np.round(np.clip(A,0,1)*65535).astype(np.uint16),t=T,names=np.array(N),lo=lo.astype(np.float16),f0=F.astype(np.float16),vo=V.astype(np.float16),words=np.array(json.dumps(g)),h=H.astype(np.float16) if np.abs(H).max(initial=0)<60000 else H,ft=ft)
    return 0
if __name__=='__main__':
    W=[]
    for a in sys.argv[1:]:                                     # e.g. 8:1:* or 8:0:1,20,40 or *:1:first
        if a=='used': U={m['rec'] for q in ('ch2','zv2','ck2') for m in json.load(open(HERE+'/out/%s.json'%q)).values()}|{h['rec'] for q in json.load(open(HERE+'/out/listen.json')).values() for h in q.values()}; W+=[s[:-5] for s in L if s.endswith('.json') and s.split('/')[-1][:-5] in U]; continue      # every recording the choices in out/ name
        p,k,i=a.split(':')
        for s in L:
            m=re.search(r'/(\d+)_([a-z]+)_(\d+)_(\d+)_(\d+)\.json$',s)
            if not m or (p!='*' and m[1] not in p.split(',')) or m[3]!=k: continue
            if i=='*' or m[4] in i.split(',') : W.append(s[:-5])
            elif i=='first' and not any(w.startswith(s.rsplit('_',3)[0]+'_'+k+'_') for w in W): W.append(s[:-5])
    t0=time.time(); print(len(W),'recordings',flush=True)
    with ProcessPoolExecutor(4) as ex:
        bad=0
        for j,r in enumerate(ex.map(one,W)):
            bad+=r
            if j%10==9: print(j+1,'of',len(W),'%.0f s'%(time.time()-t0),flush=True)
    print('DONE',len(W),'bad',bad,'%.0f s'%(time.time()-t0),flush=True)
