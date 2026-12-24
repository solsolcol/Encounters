# look.py <faces.json> [films]: how a viewer sees them: eyes open (blinks out), how often a brow, a lid or a corner turns back, how fast, any smile, one side of a mouth by itself. In the head's own list of movements
import json,sys,numpy as np
from scipy.signal import savgol_filter, find_peaks
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'; F=json.load(open(sys.argv[1]))['faces']
for key,who in (('p55cheryl','cheryl'),('p55zav','zavier'),('p55clerk','clerk')):
    M=json.load(open(S+'alive/%s.json'%who)); N=M['names']; I={n:i for i,n in enumerate(N)}; D=np.array(M['move']); op0=0.5*(M['rest'][159][1]-M['rest'][145][1]+M['rest'][386][1]-M['rest'][374][1]); L=np.array([0.5*(D[i,159,1]-D[i,145,1]+D[i,386,1]-D[i,374,1]) for i in range(len(N))]); T=dict(o=[],b=0,turn=[],sp=[],sm=[],asy=[],bi=[]); secs=0; per=[]
    for f in F:
        A=F[f].get(key) or []
        if len(A)<30: continue
        W=np.array([a[2] for a in A]); b=W[:,0]; wide=(op0+W[:,1:len(N)]@L[1:])/op0*(1-b); bl=np.convolve((b>0.5).astype(float),np.ones(23),'same')>0; o=wide[~bl]; T['o'].append(o); T['b']+=int((np.diff((b>0.6).astype(int))==1).sum()); secs+=len(A)/30; t=0
        for c in ('browInnerUp','browDown','browOuterUp','eyeSquint','cheekSquint','mouthFrown'):
            x=0.5*(W[:,I[c+'Left']]+W[:,I[c+'Right']]); s=savgol_filter(x,5,2); k=sum(len(find_peaks(g*s,prominence=0.04)[0]) for g in (1,-1)); T['turn'].append(k); t+=k; T['sp'].append(np.abs(np.gradient(s))*30)
        T['sm'].append(0.5*(W[:,I['mouthSmileLeft']]+W[:,I['mouthSmileRight']])); T['asy'].append(np.maximum.reduce([np.abs(W[:,I[n+'Left']]-W[:,I[n+'Right']]) for n in ('mouthSmile','mouthDimple','mouthFrown','mouthPress','mouthStretch')]+[W[:,I['mouthLeft']],W[:,I['mouthRight']]])); T['bi'].append(0.5*(W[:,I['browInnerUpLeft']]+W[:,I['browInnerUpRight']]))
        per.append('%s %.0f %%'%(f,100*np.mean(o<0.85)))
    if not secs: continue
    o=np.concatenate(T['o']); s=np.concatenate(T['sm']); v=np.concatenate(T['sp']); a=np.concatenate(T['asy']); bi=np.concatenate(T['bi'])
    print('%-7s %4.0f s | eyes open, of their own at rest: middle %.0f %%, a quarter under %.0f %%, a tenth under %.0f %%; under 85 %%: %s | brows, lids, cheeks, corners turn %.1f times in ten seconds, fastest %.2f of full a second (99.9th %.2f) | %.0f blinks a minute | smile over a tenth %.0f %% of the time | one side of the mouth over a twentieth %.0f %% | inner brow 95th %.2f'%(who,secs,100*np.median(o),100*np.percentile(o,25),100*np.percentile(o,10),', '.join(per),sum(T['turn'])/secs*10,np.percentile(v,99),np.percentile(v,99.9),T['b']/secs*60,100*np.mean(s>0.1),100*np.mean(a>0.05),np.percentile(bi,95)))
