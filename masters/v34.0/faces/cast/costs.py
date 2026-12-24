# costs.py: what faces would add to each chapter: how many of its people, megabytes at the finale's measured size (0.89 MB a face with 11 shapes) and with about 50 shapes packed the same way (0.6 + 50 x 0.0205 = 1.6 MB), beside what the chapter downloads now
import json,sys
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; sys.path.insert(0,F)
import cast; P=cast.P; N=json.load(open(F+'named.json')); C=json.load(open(F+'chapters.json')); X=json.load(open(F+'facts.json'))
order=['ch%d'%i for i in range(1,6)]+['e%dc%d'%(e,c) for e in (2,3,4,5) for c in range(1,6)]; out={}
def mb(c):
    v=C.get(c); 
    if isinstance(v,dict): return v.get('mb') or v.get('total') or v
    return v
print('chapter.json sample',str(C.get('e5c4'))[:200])
for c in order:
    w={0:[],1:[],2:[],3:[],4:[]}
    for k,v in P.items():
        if X.get(k,{}).get('wave') in w and any(f in N.get(c,[]) for f in v['files']): 
            full=v['files'][0] in N[c]; w[X[k]['wave']].append(k if full else k+'*')
    n=sum(len([q for q in w[i] if q[-1]!='*']) for i in (0,1,2,3)); h=len(w[0]) if c=='e5c5' else 0; out[c]=dict(waves=w,faces=n,add_11=round((n-h)*0.89,1),add_50=round((n-h)*1.65+h*39*0.0205,1),now=mb(c)); print(c,out[c])
json.dump(out,open(F+'costs.json','w'),indent=1)
