# voiced.py <rows.json> <key> ... : WORDLESS SOUNDS GIVEN A MOUTH (a groan, a growl, a moan, a retch, a murmur nobody can make out): where the recogniser hears no speech there is still a voice, and it needs an open mouth. Every stretch the voice stands (its own loudness, 90 Hz to 1 kHz) is one open sound, as long as it lasts;
# a murmur's own small beats are sounds that open and close, one after another
import sys, json, os, numpy as np
sys.path.insert(0,'tools/face/voice'); os.environ.setdefault('PHMODEL','/home/user/phmodel')
import lips; from net import take
R=json.load(open(sys.argv[1])); rng=np.random.default_rng(52)
def mk(p,t,a,b): return dict(p=p,t=round(float(t),3),a=round(float(a),3),b=round(float(b),3),sure=0.9,stress=1,word='',w=-1)
for k in sys.argv[2:]:
    x=lips.wav(k); L=lips.loud(x); L=np.asarray(L,float); n=len(L); t=np.arange(n)/120
    from scipy.ndimage import gaussian_filter1d as g
    s=g(L,6); P=[]
    if k.endswith('pee'):
        q=g(L,3); pk=[i for i in range(2,n-2) if q[i]>=q[i-1] and q[i]>q[i+1] and q[i]>-16]; last=-1; V=['AH','OW','IH','AA','UW']; C=['M','N','B','D']
        for i in pk:
            if t[i]-last<0.13: continue
            P.append(mk(V[rng.integers(len(V))],t[i],t[i],t[i])); last=t[i]
            j=i+int(0.09*120)
            if rng.random()<0.55 and j<n and q[min(j,n-1)]>-24: P.append(mk(C[rng.integers(len(C))],t[min(j,n-1)],t[min(j,n-1)],t[min(j,n-1)]))
    else:
        on=s>-13; i=0
        while i<n:
            if on[i]:
                j=i
                while j<n and on[j]: j+=1
                if (j-i)/120>0.10: m=i+int(np.argmax(s[i:j])); P.append(mk('AA' if 'grl' in k or 'retch' in k else 'AH',t[m],t[i]+0.05,max(t[j-1]-0.05,t[i]+0.05)))
                i=j
            else: i+=1
    P.sort(key=lambda q:q['t']); R[k]['say']=dict(p=P,words=[],miss=[],heard=True); print(k,round(len(x)/16000,2),'s',len(P),'sounds',[(q['p'],q['a'],q['b']) for q in P][:7])
json.dump(R,open(sys.argv[1]+'.t','w')); os.replace(sys.argv[1]+'.t',sys.argv[1])
