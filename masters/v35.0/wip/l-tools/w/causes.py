# causes.py <folder of the answers>: what one mend would cure: the turns, the takes that give way, the steps of the lens, the breath
import json,sys,os,collections
D=sys.argv[1]; order=['ch%d'%i for i in range(1,6)]+['e%dc%d'%(e,c) for e in (2,3,4) for c in range(1,6)]
LIM={'head':16,'hips':14,'handL':46,'handR':46,'footL':75,'footR':75}
def load(p): return json.load(open(p))['films'] if os.path.exists(p) else {}
def weigh(d):
    A=[q for f in d for q in d[f].get('faults',[])]; s=[q['worst']/LIM.get(q['note'],50) for q in A if q['kind']=='snap']
    return dict(n=len(A),snap=len(s),big=sum(1 for x in s if x>2),spin=sum(1 for q in A if q['kind']=='spin'),lens=sum(1 for q in A if q['kind']=='lens'),eyes=sum(1 for q in A if q['kind'] in('still','slide')),other=sum(1 for q in A if q['kind'] in('buzz','skin','wall','door','apart','glide','pace','stoop')))
T=collections.defaultdict(lambda: collections.Counter()); print('| chapter | as it is | people asked | camera asked | both | thrown | thrown past twice the limit | turns | lens | no breath, no step | the rest |\n|---|---|---|---|---|---|---|---|---|---|---|')
for c in reversed(order):
    R=[weigh(load(p)) for p in (D+'/o-%s.json'%c,D+'/tries/people-%s.json'%c,D+'/tries/camera-%s.json'%c,D+'/tries/people-camera-%s.json'%c)]
    for i,r in enumerate(R):
        for k,v in r.items(): T[i][k]+=v
    a,b=R[0],R[3]; print('| %s | %d | %d | %d | **%d** | %s |'%(c,a['n'],R[1]['n'],R[2]['n'],b['n'],' | '.join('%d to %d'%(a[k],b[k]) if a[k] or b[k] else '' for k in ('snap','big','spin','lens','eyes','other'))))
a,b=T[0],T[3]; print('| all | **%d** | %d | %d | **%d** | %s |'%(a['n'],T[1]['n'],T[2]['n'],b['n'],' | '.join('%d to %d'%(a[k],b[k]) for k in ('snap','big','spin','lens','eyes','other'))))
