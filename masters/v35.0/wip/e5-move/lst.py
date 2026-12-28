# lst.py <name> <frame> [film] : the check's list, a line a fault, in time order, the same thing within half a second joined
import json,sys
W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/run/'
d=json.load(open(W+'%s-%s.json'%(sys.argv[1],sys.argv[2]))); F=sys.argv[3:] 
for f,v in d['films'].items():
    if F and f not in F: continue
    R=v.get('faults',[]); print('==',f,v.get('frames'),len(R))
    G={}
    for q in sorted(R,key=lambda q:q.get('t',0)):
        k=(q.get('kind'),q.get('who')); g=G.setdefault(k,[])
        if g and q['t']-g[-1][-1]['t']<0.6: g[-1].append(q)
        else: g.append([q])
    rows=[(x[0]['t'],k,x) for k,g in G.items() for x in g]
    for t,k,x in sorted(rows,key=lambda r:r[0]): print('  %6.2f%s %-6s %-14s x%d  %s'%(t,('-%.2f'%x[-1]['t']) if len(x)>1 else '       ',k[0],k[1],len(x),' | '.join(sorted({(str(q.get('what',''))+' '+str(q.get('is','') or q.get('v','')))[:70] for q in x}))[:170]))
