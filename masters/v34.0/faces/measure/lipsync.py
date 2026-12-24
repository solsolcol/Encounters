# sync.py: every line's lips (the gap between them, as the game plays it) against the very file the game plays: the lag at which they go best together, and how well
import warnings; warnings.filterwarnings('ignore')
import json, subprocess, numpy as np, os
from scipy.signal import butter, filtfilt
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/b177/'; G=json.load(open(S+'gaps.json')); A='/home/user/Encounters/assets/'
def wav(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True); return np.frombuffer(r.stdout,np.int16).astype(float)/32768
def env(x,lo,hi):
    b,a=butter(2,[lo/8000,hi/8000],'band'); y=filtfilt(b,a,x)**2; n=160; m=len(y)//n; e=np.sqrt(y[:m*n].reshape(m,n).mean(1)); b,a=butter(2,10/50); return np.maximum(filtfilt(b,a,e),0)
R=[]
for k,l in G.items():
    p=A+'audio-opus/%s.ogg'%k
    if not os.path.exists(p): continue
    x=wav(p); 
    if len(x)<16000*0.5: continue
    e=np.log(env(x,250,1200)+3e-3); g=np.array(l['g']); n=min(len(e),len(g)); e=e[:n]; g=g[:n]
    if n<60 or g.std()<1e-3: continue
    e=(e-e.mean())/e.std(); g=(g-g.mean())/g.std(); best=(-9,0)
    c={}
    for d in range(-30,31):
        a=e[max(0,d):n+min(0,d)]; b=g[max(0,-d):n+min(0,-d)]; c[d]=float((a*b).mean())   # d>0: the sound comes d*10 ms AFTER the lips
    d=max(c,key=c.get); R.append((k,d*10,c[d],c[0],len(x)/16000,l['secs'],l['pre']))
R.sort(key=lambda r:r[1]); L=np.array([r[1] for r in R]); C=np.array([r[2] for r in R]); Z=np.array([r[3] for r in R])
print(len(R),'lines; the lips ahead of the sound by, ms: median %.0f, quartiles %.0f to %.0f, 5th %.0f, 95th %.0f; how well they go together: best %.2f, as played %.2f'%(np.median(L),*np.percentile(L,(25,75,5,95)),np.median(C),np.median(Z)))
print('worst together:',[(r[0],r[1],round(r[2],2)) for r in sorted(R,key=lambda r:r[2])[:16]])
print('furthest off:',[(r[0],r[1],round(r[2],2)) for r in R[:8]],[(r[0],r[1],round(r[2],2)) for r in R[-8:]])
json.dump(R,open(S+'sync.json','w'))
