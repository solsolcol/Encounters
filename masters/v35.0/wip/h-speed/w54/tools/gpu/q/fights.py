import re,json,sys
P={}; M={}
for f in sys.argv[1:]:
    k=None; s='phone' if '-p' in f else 'desktop'
    for l in open(f):
        m=re.match(r' *\d+s ([a-zA-Z0-9]+) ([\d.]+) *$',l)
        if m: k=m[1]+' '+m[2]
        i=l.find('FIGHTS {')
        if i<0 or not k: continue
        J=json.loads(l[i+7:]); M[(s,k)]=J['n']
        for q in J['L']:
            key=tuple(sorted((q['a'],q['b']))) if 'mm' in q else (q['a'],q['b'])
            e=P.setdefault(key,dict(n=0,d=0,mom=[],mm=[],at=q.get('at'),m=[])); e['n']+=q['n']; e['d']=max(e['d'],q['d']); e['mom'].append(f"{k} {s[0]}"); e['m'].append(q['m'])
            if 'mm' in q: e['mm'].append(q['mm'])
print(len(M),'moments; those with more than 400 points turned over:',', '.join(f"{k} {s[0]} {n}" for (s,k),n in sorted(M.items(),key=lambda q:-q[1]) if n>400)[:900])
for k,e in sorted(P.items(),key=lambda q:-q[1]['n'])[:60]:
    print(f"{e['n']:6d} points, up to {e['d']} levels, {len(e['mom'])} moments ({', '.join(sorted(set(e['mom']))[:4])}), {min(e['m'])} to {max(e['m'])} m off{', apart '+str(min(e['mm']))+' to '+str(max(e['mm']))+' mm' if e['mm'] else ''}: {k[0]}  ||  {k[1]}{'  at '+str(e['at']) if e['at'] else ''}")
