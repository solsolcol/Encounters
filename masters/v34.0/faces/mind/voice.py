# voice.py: the same clips, face against voice: do blinks fall in the pauses, do heads and brows go with the stressed syllables, how still is a talker who has stopped talking
import numpy as np, json, wave, os
from scipy.signal import butter, filtfilt, find_peaks
D=os.path.dirname(os.path.abspath(__file__))+'/vid/'; A=json.load(open(D+'stats2.json')); rng=np.random.default_rng(1); tot={}; LAG=json.load(open(D+'lag.json'))
for who,r in A.items():
    w=wave.open(D+who+'.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768; sr=w.getframerate(); h=sr//100; n=len(x)//h
    e=20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))+1e-6); top=np.percentile(e,95); on=e>top-28; on=np.convolve(on.astype(float),np.ones(9)/9,'same')>0.35   # speech: within 28 dB of the loud
    t=np.arange(n)/100.0; end=min(t[-1],r['seconds']+5 if r['seconds']<95 else 100.0)
    # pauses of a quarter of a second and more
    P=[]; i=0
    while i<n:
        if not on[i]:
            j=i
            while j<n and not on[j]: j+=1
            if j-i>=25: P.append((i/100,j/100))
            i=j
        else: i+=1
    inp=np.zeros(n,bool)
    for a,b in P: inp[int(max(0,a*100-15)):int(b*100)]=True        # from 0.15 s before the pause to its end
    dl=-LAG.get(who,0.0); B=np.array(r['t_blink'])+dl; B=B[(B<t[-1]-0.1)&(B>0)]; share=np.mean([inp[int(b*100)] for b in B]) if len(B) else np.nan; chance=inp.mean()
    # stressed syllables: peaks of the smoothed loudness that stand 5 dB over their surroundings
    b_,a_=butter(2,6/50); es=filtfilt(b_,a_,np.maximum(e,top-40)); pk,_=find_peaks(es,prominence=6,distance=18); pk=pk/100.0
    def near(T,lag=0.0,win=0.12): T=np.array(T); return np.mean([np.min(np.abs(pk-(q+lag)))<win for q in T]) if len(T) and len(pk) else np.nan
    nods=[q[0]+dl for q in r['t_nod']]; big=[q[0]+dl for q in r['t_nod'] if abs(q[1])>1.8]; brow=[q[0]+dl for q in r['t_brow'] if q[1]=='up']
    lo,hi=pk.min(),pk.max(); shuf=np.mean([near(rng.uniform(lo,hi,400)) for _ in range(5)])
    tot[who]=dict(speech=round(float(on.mean()),2),pauses_min=round(len(P)/t[-1]*60,1),blinks=len(B),in_pause=round(float(share),2),chance=round(float(chance),2),ratio=round(float((share/chance)/((1-share)/(1-chance))),2) if 0<share<1 else None,stress_min=round(len(pk)/t[-1]*60),nods_on_stress=round(float(near(nods)),2),big_on_stress=round(float(near(big)),2),nods_chance=round(float(shuf),2),brows=len(brow),brow_on_stress=round(float(near(brow)),2) if brow else None)
    print(who,tot[who])
json.dump(tot,open(D+'voice.json','w'))
