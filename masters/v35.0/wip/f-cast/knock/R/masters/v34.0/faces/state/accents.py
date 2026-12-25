# accents.py <npz ...> : does the face move ON the voice's stresses? The voice's loudness peaks (int10.m4a, the same clock as the pictures) against the head's speed, the nod, the brows and the jaw, at every lag; a random shift of the same shot is the chance level
import numpy as np, subprocess, sys, warnings; warnings.filterwarnings('ignore')
import stats as Z, table as TB; from scipy.signal import find_peaks, butter, sosfiltfilt
raw=subprocess.run(['ffmpeg','-v','error','-i','../vid/int10.m4a','-ac','1','-ar','16000','-f','s16le','-'],stdout=subprocess.PIPE).stdout; x=np.frombuffer(raw,np.int16).astype(np.float32)/32768; x=sosfiltfilt(butter(3,[150,4000],'band',fs=16000,output='sos'),x)
rng=np.random.default_rng(1); H=30; LG=np.arange(-18,19); ACC={}; tot=0; secs=0; rates=[]
for p in sys.argv[1:]:
    d=np.load(p); a,b=float(d['a']),float(d['b']); q=Z.load(p); c=Z.chans(q); f=q['fps']; n=len(q['yaw']); v=x[int(a*16000):int(a*16000)+int(n/f*16000)+1]
    e=np.array([np.sqrt((v[int(i/100*16000):int(i/100*16000)+640]**2).mean()+1e-12) for i in range(int(n/f*100)-3)]); db=20*np.log10(e); db=np.convolve(db,np.ones(7)/7,'same'); top=np.percentile(db,95)
    pk,_=find_peaks(db,prominence=6,distance=22,height=top-14); t=pk/100+0.02; 
    if len(t)<4: print('few accents',p,len(t)); continue
    bl=Z.blinks(c,f); nb=np.zeros(n,bool)
    for u in bl: i=int(u[0]*f); nb[max(0,i-int(u[1]*f)-2):i+int(u[3]*f)+3]=True
    hole=lambda s:np.interp(np.arange(n),np.flatnonzero(~nb),s[~nb]) if nb.any() else s
    bi=Z.smooth(hole(TB.clean((c['browInR']+c['browInL'])/2,q)),5); bo=Z.smooth(hole(TB.clean((c['browOutR']+c['browOutL'])/2,q)),5); y,pt,r=[Z.smooth(q[k],5) for k in ('yaw','pit','rol')]; hs=np.sqrt(sum((np.gradient(k)*f)**2 for k in (y,pt,r)))
    sig={'jaw open':Z.smooth(c['gap'],5),'head speed':hs,'nod speed':np.abs(np.gradient(pt)*f),'brow speed':np.abs(np.gradient(bi)*f)+np.abs(np.gradient(bo)*f),'brow height':(bi+bo)/2,'eye wide':hole(Z.smooth((c['lidR']+c['lidL'])/2,5))}
    rates.append((q['name'],len(t)/(n/f))); tot+=len(t); secs+=n/f
    for k,s in sig.items():
        s=(s-s.mean())/(s.std()+1e-9)
        def curve(sh): 
            o=np.full(len(LG),np.nan); idx=np.round(((t+sh)%(n/f))*f).astype(int)
            for j,l in enumerate(LG): w=idx+l; w=w[(w>=0)&(w<n)]; o[j]=s[w].mean() if len(w) else np.nan
            return o
        A=ACC.setdefault(k,[[],[]]); A[0].append((len(t),curve(0))); A[1].append([curve(rng.uniform(0.8,n/f-0.8)) for _ in range(200)] if n/f>2.4 else [curve(0)*0]*200)
print('stresses',tot,'in',round(secs,1),'s =',round(tot/secs,2),'a second;',rates)
for k,(R,B) in ACC.items():
    w=np.array([a for a,_ in R],float); M=np.nansum([a*c for a,c in R],0)/w.sum(); N=np.array([np.nansum([w[i]*np.array(B[i][j]) for i in range(len(w))],0)/w.sum() for j in range(200)]); z=(M-N.mean(0))/(N.std(0)+1e-9); j=int(np.nanargmax(z)); top=np.percentile(np.nanmax((N-N.mean(0))/(N.std(0)+1e-9),1),95)
    print(k.ljust(12),'peak z %.1f (chance reaches %.1f in 1 of 20) at %+d ms; size %.2f of its own spread'%(z[j],top,round(LG[j]*1000/30),M[j]),' curve',' '.join('%.1f'%v for v in z[::3]))
