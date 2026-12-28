import json,sys,collections
LEN={'Hands_Pockets':7.97,'Idle_3':9.97,'Idle_4':13.97,'Long_Breathe_and_Look_Around':11.27,'Walking':None,'Sit_and_Doze_Off':17.3,'Sit_Rest':None}
for k in ('e5c4','e5c3','e5c2','e5c1'):
    L=json.load(open(f'tools/filmcheck/{k}/baseline.json')); F=L['faults']; G=collections.defaultdict(list)
    for q in F:
        if q['kind'] in ('snap','buzz','spin'): G[(q['film'],q['who'],q.get('take') or '')].append(q)
    seam=0; other=collections.Counter(); per={}
    for (f,w,t),Q in G.items():
        T=sorted({round(q['t0'],2) for q in Q}); best=None
        for P in ([LEN[t]] if LEN.get(t) else [])+[5.97,7.97]:
            S=[a for a in T if any(abs(abs(a-b)-round(abs(a-b)/P)*P)<0.06 and abs(a-b)>P*0.9 for b in T)]
            if len(S)>=2 and (best is None or len(S)>len(best[1])): best=(P,S)
        S=set(best[1]) if best else set(); n=sum(1 for q in Q if round(q['t0'],2) in S); seam+=n; per[(w,t)]=per.get((w,t),0)+n
        for q in Q:
            if round(q['t0'],2) not in S: other[(f,w)]+=1
    print(k,'faults',len(F),'at a loop\'s seam',seam,{f'{a} {b}':n for (a,b),n in per.items() if n}); print('   the rest of snaps, trembles and spins by film and person:',dict(collections.Counter({f:sum(n for (g,w),n in other.items() if g==f) for f in {g for g,_ in other}})))
