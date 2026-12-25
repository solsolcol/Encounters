# censusread.py <census.json> : what is made for whom
import json,sys,collections
D=json.load(open(sys.argv[1])); P=D['progs']; at0=set(D['at0']); F=[k for k in D['when']]; first=collections.Counter(); print('films',{k:v for k,v in D['when'].items()})
def who(u): 
    for k in F:
        if u.get(k): return k
    return 'never' 
C=collections.Counter(); L=collections.defaultdict(list)
for q in P:
    w=who(q['used']); C[(w,'before' if q['id'] in at0 else 'later')]+=1; L[w].append(q)
print('programs by the first film that draws them:'); 
for k in F+['never']: print('  ',k, C[(k,'before')], '+', C[(k,'later')])
def lights(key):
    a=key.split(',')
    # find the run of light counts: after precision ... search the pattern of numDirLights.. by the shadow map type and tone mapping is hard: take the 32nd..40th after 'highp'
    if 'highp' not in a: return None
    i=a.index('highp'); return a[i+1], ','.join(a[i+32:i+43])
T=collections.Counter()
for q in P:
    l=lights(q['key']); T[(who(q['used']) if who(q['used']) in ('open','never') else 'other', str(l))]+=1
for k,v in sorted(T.items(), key=lambda x:-x[1])[:40]: print(v,k)
X=D['tex']; B=collections.Counter(); N=collections.Counter()
for t in X:
    w,h=t['size'][0],t['size'][1]; mb=w*h*4*(1.33 if t['size'][2]>1 else 1)/1048576; k=who(t['used']); B[k]+=mb; N[k]+=1
print('pictures on the card, MB, by the first film that draws them:'); print('  ',{k:(N[k],round(B[k])) for k in F+['never'] if N[k]})
big=sorted(X,key=lambda t:-t['size'][0]*t['size'][1])
for t in big[:60]: print('  ',t['size'][:3],who(t['used']),t['name'])
