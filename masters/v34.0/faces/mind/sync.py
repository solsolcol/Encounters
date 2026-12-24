# sync.py: is each clip's voice in step with its lips? the lag at which mouth opening and loudness agree best
import numpy as np, wave, glob, os, re, json
from scipy.signal import butter, filtfilt
LAG={}
D=os.path.dirname(os.path.abspath(__file__))+'/vid/'
P={}
for f in sorted(glob.glob(D+'*.npz')): P.setdefault(re.sub(r'(-[a-d])?\.npz$','',os.path.basename(f)),[]).append(f)
for who,fs in P.items():
    m=[]
    for f in fs: z=np.load(f); lm=z['lm']; m.append(np.linalg.norm(lm[:,13]-lm[:,14],axis=1)/np.nanmedian(np.linalg.norm(lm[:,133]-lm[:,362],axis=1)))
    m=np.concatenate(m); w=wave.open(D+who+'.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768; h=16000/30; e=np.array([np.sqrt((x[int(i*h):int((i+1)*h)]**2).mean()+1e-12) for i in range(min(len(m),int(len(x)/h)))]); n=min(len(m),len(e)); m=m[:n]; e=np.log(e[:n]+1e-4); ok=np.isfinite(m); m=np.where(ok,m,np.nanmean(m)); b_,a_=butter(2,[1.5/15,7/15],'band'); m=filtfilt(b_,a_,m); e=filtfilt(b_,a_,e); m=(m-m.mean())/m.std(); e=(e-e.mean())/e.std()
    sg=np.sign; c=[(round(float((m[max(0,L):n+min(0,L)]*e[max(0,-L):n-max(0,L)]).mean()),3),L) for L in range(-60,61)]; b=max(c); LAG[who]=b[1]/30; second=max(q[0] for q in c if abs(q[1]-b[1])>4); print(who,'next best',second,'| best',b[0],'at',round(b[1]/30*1000),'ms (lips later is plus); at 0:',[q[0] for q in c if q[1]==0][0])

json.dump(LAG,open(D+'lag.json','w'))
