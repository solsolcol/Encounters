# held.py <a night's folder> [<another ending's folder> ...] : what the night cost, stretch by stretch, and what was still held at its end though nothing had drawn it for long (tools/probes/e5c5whole.mjs METER=10 wrote both). H-SPEED, 25 Dec 2026
import json,sys,collections,re
D=sys.argv[1]; L=[json.loads(l) for l in open(D+'/night.jsonl')]; L=[r for r in L if r['frames']>3]
print('THE NIGHT, STRETCH BY STRETCH (the page\'s own milliseconds a frame, the slowest tenth, the longest one; the share of all time it works; the card\'s milliseconds; megabytes of pictures, shapes and targets; programs; the page\'s memory)')
G=[]
for r in L:
    if not G or G[-1][0]!=r['label']: G.append([r['label'],[]])
    G[-1][1].append(r)
m=lambda R,k: sum((x[k] or 0) for x in R)/len(R)
for n,R in G: print(f"  {n:16s} {R[0]['s']:6.0f} to {R[-1]['s']:5.0f} s · {m(R,'own'):5.1f} ms ({m(R,'own90'):5.1f}; {max(x['longest'] for x in R):6.0f}) · {m(R,'busy'):3.0f} % · card {m(R,'card'):4.2f} · pictures {R[-1]['tex']:6.1f} ({R[-1]['texN']}) shapes {R[-1]['shapes']:5.1f} targets {R[-1]['targets']:5.1f} · programs {R[-1]['prog']} · page {min(x['page'] for x in R):5.1f} to {max(x['page'] for x in R):5.1f}")
A=[r for r in L if r['label']!='the page opens']; print('\nIS ANYTHING GROWING? (the first and the last reading once the curtain is up; the page\'s memory by the least it fell to in each quarter of the night)')
for k,w in (('tex','pictures, MB'),('texN','pictures, how many'),('shapes','shapes, MB'),('shapesN','shapes, how many'),('targets','targets, MB'),('prog','programs'),('geoms','shapes, by the library'),('texs','pictures, by the library'),('nodes','things of the page'),('listeners','listeners')): print(f"  {w:26s} {A[0].get(k)} -> {A[-1].get(k)}   (most {max(x.get(k) or 0 for x in A)})")
q=max(1,len(A)//4); print('  the page\'s memory, MB        ',' · '.join('%.1f'%min(x['page'] for x in A[i:i+q]) for i in range(0,q*4,q)))
up=[(r['s'],r['label'],r['film'],r['up'],r['upMB']) for r in A if r['upMB']>3]; print('  sent to the card in play, over 3 MB in ten seconds:',up or 'nothing')
H=json.load(open(D+'/held.json')); LAST={}
key=lambda t:(t['w'],t['h'],t['name'],tuple(sorted(x.replace('(stands there) ','') for x in t['who']))[:1])
for d in sys.argv[2:]:
    for t in json.load(open(d+'/held.json'))['tex']: LAST.setdefault(key(t),set()).update(t['lab'])
lab=lambda t:set(t['lab'])|LAST.get(key(t),set()); T=H['tex']; tot=sum(t['mb'] for t in T); print(f"\nHELD AT THE LAST CARD: {tot:.0f} MB in {len(T)} pictures and targets")
late=lambda t:any(x.startswith('ending') or x=='the last card' for x in lab(t)); B=collections.defaultdict(lambda:[0,0,[]])
for t in T:
    k='drawn in an ending' if late(t) else 'never seen drawn' if not lab(t) else 'last drawn: '+(re.sub(' @.*','',t['last']) if t['last'] else sorted(lab(t))[-1]); B[k][0]+=t['mb']; B[k][1]+=1; B[k][2].append(t)
for k,(mb,n,R) in sorted(B.items(),key=lambda x:-x[1][0]):
    print(f"\n  {k.upper()}: {mb:.0f} MB, {n}")
    if k=='drawn in an ending': continue
    W=collections.defaultdict(lambda:[0,0,set()])
    for t in R: w=(t['who'][0] if t['who'] else t['kind'] or '?').replace('(stands there) ',''); w=w.split(' > ')[0] if ' > ' in w else w; W[w][0]+=t['mb']; W[w][1]+=1; W[w][2].add(f"{t['w']}x{t['h']}")
    for w,(mb2,n2,s) in sorted(W.items(),key=lambda x:-x[1][0])[:22]: print(f"    {mb2:7.1f} MB  {n2:3d}  {w[:70]}  {' '.join(sorted(s)[:4])}")
g=H['geo']; print(f"\nSHAPES HELD: {sum(x['mb'] for x in g):.0f} MB in {len(g)}; not drawn in this ending: {sum(x['mb'] for x in g if not any(l.startswith('ending') or l=='the last card' for l in x['lab'])):.0f} MB")
