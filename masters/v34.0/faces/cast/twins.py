# twins.py: lines whose speaker's body stands in the picture more than once (one body worn by several people at once): there the engine cannot tell by itself whose mouth should move
import collections,sys
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; sys.path.insert(0,F)
from cast import P; from films import lines
f2p={}
for k,v in P.items():
    for f in v['files']: f2p[f if f=='lb' else f+'.glb']=k
V2P={w:k for k,v in P.items() for w in v['voices']}; amb=collections.defaultdict(list); one=0; none=0; npc=0
for ch,fl,vid,r,sm,tel in lines():
    k=V2P.get(r['who'])
    if not k or r['who'] in ('jamesAdult','jamesTeen','james'): continue
    npc+=1; m=max([sum(1 for h in q[3] if f2p.get(h[0])==k and h[2]>=30) for q in sm] or [0])
    if m>1: amb[(ch,k)].append(vid)
    elif m==1: one+=1
    else: none+=1
print('lines of other people said in films:',npc,'| one body of theirs in the picture',one,'| none in the picture',none,'| several',sum(len(v) for v in amb.values()))
for k,v in amb.items(): print('  ',k,v)
