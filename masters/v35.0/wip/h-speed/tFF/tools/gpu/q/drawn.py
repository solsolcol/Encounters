# drawn.py <words of the build before> <words of the new one> : what drawn.js found in each, held against each other. Nothing read is nothing proved: it ends red (exit 3)
import json,re,sys
R=[]
for f in sys.argv[1:3]:
    m=re.search(r'DRAWN (\{.*\})',open(f,encoding='utf-8',errors='replace').read()); R.append(json.loads(m[1]) if m else None)
if any(r is None or not r['things'] or r['drawings']<100 for r in R): print('NOT PROVED: nothing, or next to nothing, was read in',' and '.join(f for f,r in zip(sys.argv[1:3],R) if r is None or not r['things'] or r['drawings']<100)); sys.exit(3)
A,B=[dict((k,v) for k,v in r['bad']) for r in R]
for n,r in zip(('before','new'),R): print(f"{n}: {r['drawings']} drawings, {r['things']} things drawn, {r['places']} places read, {len(r['bad'])} things not where their numbers say")
D=[(k,A.get(k,[0,0]),B.get(k,[0,0])) for k in sorted(set(A)|set(B)) if A.get(k,[0])[0]!=B.get(k,[0])[0]]
print('THE SAME IN BOTH' if not D else f'{len(D)} THINGS DIFFER')
for k,a,b in D[:40]: print(f"  {k}: before {a[0]} times (up to {a[1]:.3g}), new {b[0]} times (up to {b[1]:.3g})")
sys.exit(1 if D else 0)
