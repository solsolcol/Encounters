# person.py <prefix> ... : ONE PERSON READ WHOLE: their rest, their usual, their furthest, a muscle at a time, over everything of theirs; how the lids follow the eyes; written to person-<n>.json
import sys; sys.path.insert(0,'.'); from lib import *
def clean(r):                                                   # one recording's face with the blinks lifted out and the phone's tremble off; the blinks by themselves
    N=r.names; W=r.W.copy(); T=np.arange(len(W)); bl=np.maximum(r.g('eyeBlinkLeft'),r.g('eyeBlinkRight')); lk=0.5*(r.g('eyeLookDownLeft')+r.g('eyeLookDownRight')); base=median_filter(bl,61,mode='nearest'); up=bl-base; from scipy.signal import find_peaks
    pk,pr=find_peaks(gaussian_filter1d(up,0.8),height=0.22,prominence=0.20,distance=9); ev=[]; hide=np.zeros(len(T),bool)
    for p in pk:
        h=up[p]; a=p
        while a>0 and up[a]>0.25*h and p-a<30: a-=1
        b=p
        while b<len(up)-1 and up[b]>0.25*h and b-p<40: b+=1
        ev.append((p/60,float(min(1,bl[p])),(p-a)/60,(b-p)/60)); hide[max(0,a-4):b+7]=True
    ok=~hide
    for i,n in enumerate(N):
        if re.match(r'(brow|cheekSquint|eyeSquint|eyeWide|eyeBlink|noseSneer)',n) and ok.sum()>50: W[:,i]=np.interp(T,T[ok],W[ok,i])      # (a blink drags the brow, the cheek and the lower lid with it in the phone's eyes: bridged)
    return W,ev,ok
if __name__=='__main__':
    for p in sys.argv[1:]:
        F=sorted(glob.glob('beat/%s_*.npz'%p)); X=[]; Q=[]; TK=[]; PLAIN=[]; BL=0; SEC=0
        for f in F:
            r=Rec(f); W,ev,ok=clean(r); W=gaussian_filter1d(W,2.0,axis=0); N=r.names; X.append(W[::6]); TK.append(r.talk[::6]); PLAIN.append('_1_' in r.n or int(r.n.split('_')[3])<65); BL+=sum(1 for e in ev if e[1]>0.45); SEC+=r.dur; Q.append('_1_' in f[len('beat/')+len(p)-1:])
        A=np.concatenate(X); tk=np.concatenate(TK); down=0.5*(A[:,N.index('eyeLookDownLeft')]+A[:,N.index('eyeLookDownRight')]); up=0.5*(A[:,N.index('eyeLookUpLeft')]+A[:,N.index('eyeLookUpRight')]); G=np.stack([down,up,np.ones(len(down))],1); o={}
        gz={n:np.linalg.lstsq(G,A[:,N.index(n)],rcond=None)[0].tolist() for n in N if re.match(r'eye(Blink|Squint|Wide)',n)}
        for i,n in enumerate(N):
            x=A[:,i].copy()
            if n in gz: x=x-gz[n][0]*down-gz[n][1]*up
            per=[]; q0=0
            for v,pl in zip(X,PLAIN):
                y=x[q0:q0+len(v)]; q0+=len(v)
                if pl and len(y)>60: per.append(np.percentile(y,22))
            o[n]=dict(rest=float(np.median(per)) if per else float(np.percentile(x,22)),mid=float(np.percentile(x[tk],50)),p90=float(np.percentile(x[tk],90)),far=float(np.percentile(x,99.7)),gaze=gz.get(n))
        json.dump(dict(names=N,o=o,bpm=BL/SEC*60,sec=SEC,files=[os.path.basename(f)[:-4] for f in F]),open('person-%s.json'%p,'w')); print(p,len(F),'recordings, %.0f min, blinks %.0f a minute'%(SEC/60,BL/SEC*60))
        for n in ('browInnerUp','browDownLeft','browDownRight','browOuterUpLeft','browOuterUpRight','eyeSquintLeft','eyeWideLeft','eyeBlinkLeft','cheekSquintLeft','noseSneerLeft','mouthSmileLeft','mouthSmileRight','mouthFrownLeft','mouthDimpleLeft','mouthPressLeft','mouthStretchLeft','mouthShrugLower','mouthRollLower','jawForward','mouthLeft','mouthRight'): q=o[n]; print('   %-16s rest %.2f mid %.2f p90 %.2f far %.2f'%(n,q['rest'],q['mid'],q['p90'],q['far']))
