# held.py <a night's folder> [<another ending's folder> ...] : what the night cost, stretch by stretch, whether anything grows, and what is held on the graphics card at its end that no ending given draws (tools/probes/e5c5whole.mjs METER=10 writes both files of a folder). H-SPEED, 25 Dec 2026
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
N=sys.argv[1:]; E=[]; late=lambda e:any(l.startswith('ending') or l=='the last card' for l in e['lab'])
for d in N:
    for t in json.load(open(d+'/held.json'))['tex']: E.append({'d':d,'mb':t['mb'],'k':(t['w'],t['h'],t['name'],t['kind']),'who':[x.replace('(stands there) ','') for x in t['who']],'lab':set(t['lab'])})
P=list(range(len(E))); seen={}      # a picture is known over the nights by its size, its name and who drew it; alike ones are counted as one group, by the fewest that stay undrawn in any night
def f(i):
    while P[i]!=i: P[i]=P[P[i]]; i=P[i]
    return i
for i,e in enumerate(E):
    for w in e['who'] or ['?']:
        if (e['k'],w) in seen: P[f(i)]=f(seen[(e['k'],w)])
        else: seen[(e['k'],w)]=i
C=collections.defaultdict(list); R=[]
for i,e in enumerate(E): C[f(i)].append(e)
for M in C.values():
    per=[[e for e in M if e['d']==d] for d in N]; R.append((M[0]['mb'],M[0]['k'],max(map(len,per)),min(len(x)-sum(map(late,x)) for x in per),next((w for e in M for w in e['who']),''),set().union(*[e['lab'] for e in M if not late(e)] or [set()])))
print(f"\nHELD AT THE LAST CARD: {sum(r[0]*r[2] for r in R):.0f} MB in {sum(r[2] for r in R)} pictures; NOT DRAWN IN {'THE ENDING' if len(N)==1 else 'ANY OF THE ENDINGS'} GIVEN: {sum(r[0]*r[3] for r in R):.0f} MB in {sum(r[3] for r in R)}")
O=['the page opens','opening','his room','glimpse 1','the knock','glimpse 2','glimpse 3','her room','the mirror','the question']; G=collections.defaultdict(list)
for r in R:
    if r[3]: G[max((O.index(l) for l in r[5] if l in O),default=-1)].append(r)
for g in sorted(G):
    print(f"\n  LAST DRAWN IN {O[g].upper() if g>=0 else 'NOTHING (never seen drawn)'}: {sum(r[0]*r[3] for r in G[g]):.1f} MB in {sum(r[3] for r in G[g])}"); W=collections.defaultdict(lambda:[0,[]])
    for mb,k,n,u,w,_ in G[g]: w=' > '.join(re.sub('^e5c5 > ','',w or k[3] or '?').split(' > ')[:3]); W[w][0]+=mb*u; W[w][1].append(f"{u} of {k[0]}x{k[1]}")
    for w,(mb,z) in sorted(W.items(),key=lambda x:-x[1][0])[:18]:
        if mb>=0.2: print(f"    {mb:6.1f} MB  {w[-90:]}  [{'; '.join(z[:5])}]")
g=json.load(open(D+'/held.json'))['geo']; print(f"\nSHAPES HELD: {sum(x['mb'] for x in g):.0f} MB in {len(g)}; not drawn in this ending: {sum(x['mb'] for x in g if not any(l.startswith('ending') or l=='the last card' for l in x['lab'])):.0f} MB")
