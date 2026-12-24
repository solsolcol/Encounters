# bychapter.py: for every chapter: who is seen close enough to read (120 px) in its films, for how long, and how much of it they are speaking
import json,glob,collections,sys
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; sys.path.insert(0,F)
from cast import P,H; from films import lines
f2p={}
for k,v in P.items():
    for f in v['files']: f2p[f if f=='lb' else f+'.glb']=k
V2P={w:k for k,v in P.items() for w in v['voices']}
A=collections.defaultdict(lambda: collections.defaultdict(lambda:[0.0,0.0,0,0.0])); L=collections.defaultdict(float)
for p in sorted([x for x in glob.glob(F+'run/out/*.json') if '/near-' not in x and '-first' not in x]):
    d=json.load(open(p))
    for fl,f in d['films'].items():
        L[d['ch']]+=len(f['samples'])/10
        for q in f['samples']:
            best={}
            for h in q[3]:
                k=f2p.get(h[0])
                if not k or abs(h[3])>1 or abs(h[4])>0.8 or h[5]>75: continue
                if k not in best or h[2]>best[k][2]: best[k]=h
            for k,h in best.items():
                a=A[d['ch']][k]
                if h[2]>=120: a[0]+=0.1
                if h[2]>=240: a[1]+=0.1
                a[2]=max(a[2],h[2])
for ch,fl,vid,r,sm,tel in lines():
    k=V2P.get(r['who'])
    if not k: continue
    for q in sm:
        if any(f2p.get(h[0])==k and abs(h[3])<=1 and abs(h[4])<=0.8 and h[5]<=75 and h[2]>=120 for h in q[3]): A[ch][k][3]+=0.1
out={}
for ch in ['ch%d'%i for i in range(1,6)]+['e%dc%d'%(e,c) for e in (2,3,4,5) for c in range(1,6)]:
    if ch not in L: print(ch,'not scanned yet'); continue
    r=sorted(((k,*v) for k,v in A[ch].items() if v[0]>=0.5), key=lambda x:-x[1]); out[ch]={'film_s':round(L[ch]),'people':[{'who':k,'readable_s':round(a,1),'large_s':round(b,1),'max_px':m,'talking_s':round(t,1)} for k,a,b,m,t in r]}
    print(f"{ch:5} films {L[ch]:4.0f}s | "+', '.join(f"{k} {a:.0f}s (talking {t:.0f}, up to {m}px)" for k,a,b,m,t in r))
json.dump(out,open(F+'bychapter.json','w'),indent=1)
