# weigh.py <before.json> <after.json>: not how many lines, but how much: the pictures somebody is at fault in, how many of them past twice the limit, and the worst of each kind of snap
import json,sys
LIM={'head':16,'hips':14,'handL':46,'handR':46,'footL':75,'footR':75}
for p in sys.argv[1:]:
    d=json.load(open(p))['films']; n=pic=big=0; W={}
    for f in d:
        for q in d[f].get('faults',[]):
            n+=1; pic+=q['n']
            if q['kind']=='snap':
                L=LIM.get(q['note'],50); r=q['worst']/L; W.setdefault('snap',[]).append(r)
            elif q['kind']=='spin': W.setdefault('spin',[]).append(q['worst'])
    s=sorted(W.get('snap',[]),reverse=True); print(p.split('/')[-1],n,'faults on',pic,'pictures; snaps',len(s),'past twice the limit',sum(1 for x in s if x>2),'past five times',sum(1 for x in s if x>5),'the middle one %.1f times'%(s[len(s)//2] if s else 0),'| spins',len(W.get('spin',[])))
