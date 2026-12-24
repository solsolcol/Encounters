# atonce.py: how many readable faces stand in the picture at one moment, over every film (0.1 s a sample): what a phone would have to move at once
import json,glob,collections
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; T=collections.Counter(); T2=collections.Counter(); W={}; n=0
for p in sorted(glob.glob(F+'run/out/*.json')):
    if '/near-' in p or '-first' in p: continue
    d=json.load(open(p))
    for fl,f in d['films'].items():
        for q in f['samples']:
            c=sum(1 for h in q[3] if abs(h[3])<=1 and abs(h[4])<=.8 and h[5]<=75 and h[2]>=120); c2=sum(1 for h in q[3] if abs(h[3])<=1 and abs(h[4])<=.8 and h[5]<=75 and h[2]>=60); T[c]+=1; T2[c2]+=1; n+=1
            if c>W.get(d['ch'],(0,))[0]: W[d['ch']]=(c,fl,q[0],[(h[0],h[2]) for h in q[3] if h[2]>=120 and h[5]<=75][:9])
print('samples',n,'= %.0f s'%(n/10)); print('faces of 120 px or more at once:',{k:'%.1f%%'%(100*v/n) for k,v in sorted(T.items())}); print('faces of 60 px or more at once:',{k:'%.1f%%'%(100*v/n) for k,v in sorted(T2.items())})
for c,v in sorted(W.items()): print(c,v)
