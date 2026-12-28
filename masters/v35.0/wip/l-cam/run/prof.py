import json,sys,collections
D=json.load(open(sys.argv[1])); N={n['id']:n for n in D['nodes']}; par={}
for n in D['nodes']:
    for c in n.get('children',[]): par[c]=n['id']
S=D['samples']; dt=D['timeDeltas']; T=collections.Counter()
for s,d in zip(S,dt): T[s]+=d
def nm(i): f=N[i]['callFrame']; return f['functionName'] or '(anon):%d'%f['lineNumber']
names=set(sys.argv[2].split(','))
self=collections.Counter(); under=collections.Counter(); tot=0
for i,d in T.items():
    j=i; path=[]
    while j in N:
        path.append(j); 
        if j not in par: break
        j=par[j]
    lo,hi=(int(x) for x in sys.argv[3].split('-'))
    hit=[k for k,p in enumerate(path) if nm(p) in names and lo<=N[p]['callFrame']['lineNumber']<=hi]
    if hit:
        k=hit[-1]; tot+=d; self[nm(i)+':'+str(N[i]['callFrame']['lineNumber'])]+=d
        seen=set()
        for p in path[:k+1]:
            q=nm(p)+':'+str(N[p]['callFrame']['lineNumber'])
            if q not in seen: seen.add(q); under[q]+=d
print('under these: %.1f ms of %.1f'%(tot/1000,sum(T.values())/1000))
print('SELF'); [print('  %8.1f ms  %s'%(d/1000,n)) for n,d in self.most_common(22)]
print('WITH ALL IT CALLS'); [print('  %8.1f ms  %s'%(d/1000,n)) for n,d in under.most_common(26)]
