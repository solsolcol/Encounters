# calltree.py <cpuprofile> <function name|file:line:col> [depth] [least ms] : what is under a function, by share
import json,sys
P=json.load(open(sys.argv[1])); want=sys.argv[2]; D=int(sys.argv[3]) if len(sys.argv)>3 else 6; L=float(sys.argv[4]) if len(sys.argv)>4 else 40
N={n['id']:n for n in P['nodes']}; self={}
for i,d in zip(P['samples'],P['timeDeltas']): self[i]=self.get(i,0)+max(0,d)/1000
def nm(n): c=n['callFrame']; return (c['functionName'] or '(anon)')+' '+c['url'].split('/')[-1][:12]+':'+str(c['lineNumber'])+':'+str(c['columnNumber'])
def merge(ids):      # nodes of one function under one parent, merged
    G={}
    for i in ids: G.setdefault(nm(N[i]),[]).append(i)
    return G
import functools
sys.setrecursionlimit(20000)
@functools.lru_cache(None)
def tot(i): return self.get(i,0)+sum(tot(c) for c in N[i].get('children',[]))
def show(ids,d,ind):
    k=[c for i in ids for c in N[i].get('children',[])]; G=merge(k); R=sorted(((sum(tot(i) for i in v),sum(self.get(i,0) for i in v),n,v) for n,v in G.items()),reverse=True)
    for t,s,n,v in R:
        if t<L: continue
        print('%s%6.0f %6.0f  %s'%('  '*ind,t,s,n)); 
        if d>1: show(v,d-1,ind+1)
tops=[i for i,n in N.items() if want in nm(n)]
kids=set()
def under(i):
    for c in N[i].get('children',[]): kids.add(c); under(c)
for i in tops: under(i)
tops=[i for i in tops if i not in kids]; print(want,len(tops),'places; total %.0f self %.0f'%(sum(tot(i) for i in tops),sum(self.get(i,0) for i in tops))); show(tops,D,1)
