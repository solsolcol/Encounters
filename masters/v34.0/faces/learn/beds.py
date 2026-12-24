# beds.py <rows.json> <notes.txt> <out.json> · A REAL PERSON'S BROWS, LIDS AND CHEEKS UNDER EVERY LINE (R178, 24 Dec 2026: "find some sort of facial animations library ... Learn how others do it").
#   BEAT (Liu et al. 2022, Apache-2.0: huggingface.co/datasets/haiyangliu0/BEAT) holds thirty people talking for a minute in seven feelings, their faces recorded by iPhone on Apple's shapes. What a rule cannot write is in there: how
#   a brow, a lid and a cheek come and go together while someone talks. So for each of our lines: the people recorded in the feeling the line's note names; every stretch of theirs as long as the line, at three paces; the one whose
#   VOICE rises and falls most like ours (loudness against loudness, thirty times a second) gives its face. Only the upper face is taken, and only what moves over its own quiet level: the mood, the note and the voice's own lips stay
#   as they are. Run in a folder holding beat/ (beat_get.py). The recordings' sound is fetched for the chosen people, read once for its loudness and thrown away.
import sys,json,re,os,glob,subprocess,time,numpy as np
ROWS,NOTES,OUT=sys.argv[1:4]; REPO=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../..'))+'/'; FPS=30; UP=['browInnerUp','browDown','browOuterUp','eyeSquint','eyeWide','cheekSquint','noseSneer']
FEEL={'frightened':'fear','terrified':'fear','uneasy':'fear','near tears':'sadness','hurt':'sadness','concerned':'sadness','ashamed':'sadness','tired':'neutral','relieved':'joy','polite':'joy','amused':'joy','disbelieving':'surprise','puzzled':'surprise','doubtful':'contempt','angry':'anger','calm':'neutral','reverent':'neutral','sick':'disgust'}      # (possessed, taken: nobody's)
num=lambda n:'neutral' if n<65 else 'joy' if n<73 else 'anger' if n<81 else 'sadness' if n<87 else 'contempt' if n<95 else 'surprise' if n<103 else 'fear' if n<111 else 'disgust'
def loud(x,sr): h=sr//FPS; n=len(x)//h; e=np.sqrt((x[:n*h].reshape(n,h)**2).mean(1)); e=np.log(np.maximum(e,1e-4)); k=np.array([.06,.24,.4,.24,.06]); return np.convolve(np.pad(e,2,mode='edge'),k,mode='valid')
def wav(f,sr=16000): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def face(f):
    D=np.load(f); N=[str(x) for x in D['names']]; w=D['w'].astype(np.float32)/255; g=lambda n:w[:,N.index(n)] if n in N else 0.5*(w[:,N.index(n+'Left')]+w[:,N.index(n+'Right')]); W=np.stack([g(n) for n in UP],1); k=np.exp(-0.5*(np.arange(-6,7)/1.8)**2); k/=k.sum()
    bl=np.maximum(w[:,N.index('eyeBlinkLeft')],w[:,N.index('eyeBlinkRight')])      # (a blink drags the brow and the lids with it: bridged, or a stray blink's shadow would lie on a face that is not blinking)
    b=np.convolve(bl>0.35,np.ones(7),mode='same')>0; t=np.arange(len(W)); ok=~b
    if ok.sum()>20: W=np.stack([np.interp(t,t[ok],W[ok,c]) for c in range(W.shape[1])],1)
    return np.apply_along_axis(lambda c:np.convolve(np.pad(c,6,mode='edge'),k,mode='valid'),0,W)
# the liveliest and cleanest of each feeling
C={}
for f in sorted(glob.glob('beat/*.npz')):
    m=re.match(r'(\d+)_([a-z]+)_0_(\d+)_',f.split('/')[-1]); W=face(f); br=W[:,0]-W[:,1]+W[:,2]; ref=br[0]; mv=0
    for x in br:
        if abs(x-ref)>0.15: mv+=1; ref=x
    C.setdefault(num(int(m[3])),[]).append((mv/(len(W)/300)-4*max(0,np.abs(np.diff(W,2,axis=0)).mean()*900-1.0),f,W))
B='https://huggingface.co/datasets/haiyangliu0/BEAT/resolve/main/beat_english_v0.2.1/beat_english_v0.2.1/'; pool={}
for e,q in C.items():
    q.sort(key=lambda r:-r[0]); pool[e]=[]
    for s,f,W in q[:9]:
        n=f.split('/')[-1][:-4]; l='beat/'+n+'.loud.npy'
        if not os.path.exists(l):
            for tr in range(5):
                r=subprocess.run(['curl','-sS','-L','-m','60','-o','beat/x.wav','-w','%{http_code}',B+n.split('_')[0]+'/'+n+'.wav'],capture_output=True,text=True)
                if r.stdout.strip()=='200': break
                time.sleep(40*(tr+1))
            else: continue
            np.save(l,loud(wav('beat/x.wav'),16000)); os.remove('beat/x.wav'); time.sleep(1.2)
        L=np.load(l); n_=min(len(L),len(W)); pool[e].append((n,L[:n_],W[:n_]))
    print(e,len(q),'people, taken:',', '.join(p[0] for p in pool[e]),flush=True)
TOP=np.array([0.60,0.35,0.55,0.35,0.45,0.35,0.25]); notes={}; k=None
for ln in open(NOTES,encoding='utf-8'):
    m=re.match(r'# (\w+) \| ',ln); k=m[1] if m else k
    if k and ln.startswith('Feels:'): notes.setdefault(k,[re.split(r'[,.]',x)[0].strip() for x in ln[6:].split(';')])
R=json.load(open(ROWS)); used={}; out={}; sc=[]
for key,r in R.items():
    fl=[FEEL[f] for f in notes.get(key,[]) if f in FEEL]
    if not fl: continue
    q=next((p for p in (REPO+'assets/audio-opus/%s.ogg'%key,REPO+'assets/audio/%s.mp3'%key) if os.path.exists(p)),None)
    if not q: continue
    a=loud(wav(q),16000); a=np.maximum(a,np.percentile(a,97)-4.5); n=len(a)
    if n<12: continue
    za=(a-a.mean())/max(a.std(),1e-3); best=None
    for name,L,W in pool.get(fl[0]) or pool.get('neutral') or []:
        L=np.maximum(L,np.percentile(L,97)-4.5)
        for pace in (0.92,1.0,1.08):
            m=int(round(n*pace))
            if len(L)<=m+2: continue
            x=np.arange(n)*pace; S=np.lib.stride_tricks.sliding_window_view(L,m+1)[::2]; i0=np.floor(x).astype(int); fr=x-i0; Y=S[:,i0]*(1-fr)+S[:,np.minimum(i0+1,m)]*fr; Y=(Y-Y.mean(1,keepdims=True))/np.maximum(Y.std(1,keepdims=True),1e-3); c=Y@za/n
            for j in np.argsort(-c)[:6]:
                o=2*int(j); near=sum(1 for q0 in used.get(name,[]) if abs(q0-o)<150); seg=W[o:o+m+1]; act=float(np.abs(np.diff(seg,axis=0)).sum(1).mean()*30); s=float(c[j])-0.12*near+0.05*min(act,2.0)
                if best is None or s>best[0]: best=(s,float(c[j]),name,o,pace,act)
    if best is None: continue
    s,c,name,o,pace,act=best; used.setdefault(name,[]).append(o); W=next(p[2] for p in pool.get(fl[0]) or pool['neutral'] if p[0]==name); x=o+np.arange(n)*pace; T=np.arange(len(W)); Z=np.stack([np.interp(x,T,W[:,c_]) for c_ in range(W.shape[1])],1); Z=np.maximum(Z-np.percentile(Z,18,axis=0),0); e=np.clip(np.minimum(np.arange(n),np.arange(n)[::-1])/6,0,1); Z*= (e*e*(3-2*e))[:,None]; Z=TOP*(1-np.exp(-Z/TOP))      # (a soft ceiling: one lively storyteller's frown under a quiet line of ours would act over the note)
    out[key]=dict(who=name,at=round(o/FPS,2),pace=pace,fit=round(c,2),w=np.round(np.clip(Z,0,1),3).tolist()); sc.append(c)
json.dump(dict(rate=FPS,names=UP,lines=out),open(OUT,'w')); print(len(out),'lines given a face; how like the two voices are: middle %.2f, worst %.2f'%(np.median(sc),min(sc)),'; people used:',len(used))
