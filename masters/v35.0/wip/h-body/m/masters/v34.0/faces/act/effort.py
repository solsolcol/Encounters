# effort.py: how hard each line is said (the files are all as loud as one another): pitch over the speaker's own middle, and how bright the voice is; written to out/effort.json
import sys; sys.path.insert(0,'.'); from match import *; import get as G
o={}
for k in ROWS:
    x=wavof(k)
    if x is None or len(x)<4000: continue
    n=len(x)//160; lo=np.log(np.maximum(np.sqrt((x[:n*160].reshape(n,160)**2).mean(1)),1e-5)); f,v=G.pitch(x); q=(v>.6)&(lo>np.percentile(lo,50)); X=np.abs(np.fft.rfft(x*np.hanning(len(x))))**2; fr=np.fft.rfftfreq(len(x),1/16000); tilt=10*np.log10(X[(fr>1000)&(fr<4000)].sum()/X[(fr>100)&(fr<1000)].sum()); o[k]=dict(f0=float(np.median(f[q])) if q.sum()>8 else 0,f80=float(np.percentile(f[q],85)) if q.sum()>8 else 0,tilt=float(tilt),who=k[:2])
for w in('ch','zv','ck'):
    K=[k for k in o if k.startswith(w) and o[k]['f0']>0]; m=np.median([o[k]['f0'] for k in K]); t=np.median([o[k]['tilt'] for k in K])
    for k in K: st=12*np.log2(o[k]['f80']/m); o[k]['st']=round(float(st),1); o[k]['bright']=round(o[k]['tilt']-t,1); o[k]['gain']=round(float(np.clip(1+0.045*(st-3.2)+0.030*(o[k]['tilt']-t),.85,1.55)),2)
    print(w,'middle pitch %.0f Hz'%m,' '.join('%s %.2f'%(k[4:],o[k]['gain']) for k in sorted(K,key=lambda k:-o[k]['gain'])))
json.dump(o,open('out/effort.json','w'))
