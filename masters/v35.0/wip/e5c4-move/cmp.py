# cmp.py <tag> [desk|phone] [--list film ...] : what is still there against the known lists: by kind, by film; what is new
import json,sys,collections
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/'
tag=sys.argv[1]; ph='phone' in sys.argv[2:]; x='-phone' if ph else ''
B=json.load(open('/home/user/Encounters/tools/filmcheck/e5c4/baseline%s.json'%x))['faults']
J=json.load(open(D+'out/m-%s%s.json'%(tag,x)))
F=[]
for f in J['films']:
    for q in J['films'][f].get('faults',[]) if isinstance(J['films'],dict) else f.get('faults',[]):
        q=dict(q); q.setdefault('film', f if isinstance(f,str) else f.get('film')); F.append(q)
def by(L,k): return collections.Counter(tuple(z.get(w) for w in k) for z in L)
print('%s %s: %d known before, %d now'%(tag,'phone' if ph else 'desktop',len(B),len(F)))
a,b=by(B,['kind']),by(F,['kind'])
print('  '+'  '.join('%s %d>%d'%(k[0],a[k],b[k]) for k in sorted(set(a)|set(b),key=lambda k:-a[k])))
a,b=by(B,['film']),by(F,['film'])
print('  '+'  '.join('%s %d>%d'%(k[0],a[k],b[k]) for k in sorted(set(a)|set(b),key=lambda k:-a[k])))
if '--list' in sys.argv:
    want=[w for w in sys.argv[sys.argv.index('--list')+1:]]
    for q in sorted([q for q in F if not want or q['film'] in want],key=lambda q:(q['film'],q['t0'],q['who'])): print('  %-6s %7.2f-%-7.2f %-6s %-17s %-26s %8s n%-3s seen %-3s %s'%(q['film'],q['t0'],q.get('t1',0),q['kind'],q['who'],q['note'][:26],q['worst'],q['n'],q.get('seen'),q.get('take','')))
