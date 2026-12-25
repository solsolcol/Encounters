import json,sys,os
O,k=sys.argv[1:3]
for F in ('phone','desk'):
    try: a,b=[json.load(open(f'{O}/{k}-{F}-{w}.json'))['of'] for w in ('today','mended')]
    except Exception as e: print(k,F,'not both:',e); continue
    new=0
    for w in b:
        A,B=a.get(w,{}),b[w]
        if A.get('bad') or B.get('bad') or 'rec' not in A or 'rec' not in B: print(f'{k} {F} {w}: NOT READ in one of the two'); continue
        had=[tuple(q[1:4]) for q in A['rec']]; L=[]
        for q in B['rec']:
            t=tuple(q[1:4])
            if t in had: had.remove(t)
            else: L.append(q)
        if L or B['tex']>A['tex'] or B['geo']>A['geo']:
            print(f"{k} {F} {w}: programs {len(A['rec'])} -> {len(B['rec'])}, pictures {A['tex']} -> {B['tex']}, shapes {A['geo']} -> {B['geo']}"); new+=len(L)
            for q in L: print('      first in it:',' | '.join(map(str,q))[:200])
        if A.get('calls') and (B['calls']!=A['calls'] or B['tris']!=A['tris']): print(f"{k} {F} {w}: draws a frame {A['calls']} -> {B['calls']}, triangles {A['tris']} -> {B['tris']}")
    print(f"{k} {F}: {new} programs first made after the curtain that today has not; stood at the curtain {max(r.get('base',0) for r in a.values())} -> {max(r.get('base',0) for r in b.values())}")
