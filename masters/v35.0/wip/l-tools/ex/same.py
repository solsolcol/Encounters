# same.py <a.json> <b.json> ... : the rows of runs of one chapter held against the first of them, to the last digit
import json,sys
def rows(f):
    o=json.load(open(f)); return {(k,q['kind'],q['who'],q['t0'],q['t1'],q['n'],q['worst'],q['note']) for k in o['films'] for q in (o['films'][k] or {}).get('faults',[])}, {k:(o['films'][k].get('frames'),tuple(o['films'][k].get('cuts',[])),json.dumps(o['films'][k].get('read',{}),sort_keys=True)) for k in o['films']}
A=[rows(f) for f in sys.argv[1:]]; bad=0
for f,(r,m) in zip(sys.argv[2:],A[1:]):
    d1,d2=A[0][0]-r,r-A[0][0]; dm=[k for k in m if m[k]!=A[0][1].get(k)]
    if d1 or d2 or dm:
        bad+=1; print('NOT THE SAME',f.split('/')[-1],len(d1),'only in the first,',len(d2),'only here; films whose pictures, cuts or people differ:',' '.join(dm))
        for x in sorted(d1)[:5]: print('   first:',x)
        for x in sorted(d2)[:5]: print('   here: ',x)
print(('%d of %d differ'%(bad,len(A)-1)) if bad else 'ALL %d THE SAME, %d rows'%(len(A),len(A[0][0]))); sys.exit(1 if bad else 0)
