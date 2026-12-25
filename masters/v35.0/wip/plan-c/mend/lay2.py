#!/usr/bin/env python3
# lay2.py <set> <chapter> <film[:from-to],...> <pairs a film and screen> [every] [least %]   as lay.py, but every film gets its share on a phone AND on a desktop (up to so many, the most changed, well apart),
#         and the order is shuffled: ../judge/<set>/pairs (AS IT IS beside NEW, mine), /judge (X and Y, numbered only), /judge-key.json (never shown to the judge)
import sys, pathlib, shutil, re, random, json; sys.path.insert(0,'/home/user/Encounters/tools/farm'); import film
P=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c'); n,ch,films,per=sys.argv[1:5]; per=int(per); a=sys.argv[5:]; ev=float(a[0]) if a else 2; least=float(a[1]) if len(a)>1 else 0.5
F={x.split(':')[0]:[tuple(map(float,y.split('-'))) for y in x.split(':')[1:]] for x in films.split(',')}; o=P/'judge'/n; shutil.rmtree(o,ignore_errors=True); [(o/d).mkdir(parents=True) for d in ('pairs','judge')]
A=P/'m3/out/old'/ch/'page'; B=P/'m3/out/new'/ch/'page'; D=[]
for f,W in F.items():
    for s in ('phone','desk'):
        C=[]
        for q in sorted(B.glob(f'{f}-{s}-*.jpg')):
            m=re.fullmatch(r'[A-Za-z0-9]+-(?:phone|desk)-(\d+\.\d)\.jpg',q.name)
            if not m or not (A/q.name).exists(): continue
            t=float(m[1])
            if W and not any(x<=t<=y for x,y in W): continue
            c=film.changed(A/q.name,q)
            if c>=least: C.append((c,t,q.name))
        pick=[]
        for c in sorted(C,reverse=True):
            if len(pick)<per and all(abs(c[1]-p[1])>=1.9*ev for p in pick): pick.append(c)
        D+=[(c,name,s) for c,t,name in pick]; print(f'{f} {s}: {len(C)} stills changed, {len(pick)} pairs')
R=random.Random(); R.shuffle(D); KEY={}
for i,(c,name,s) in enumerate(D,1):
    new=R.choice('XY'); a_,b_=A/name,B/name; film.beside(a_,b_,s,('AS IT IS','NEW')).save(o/'pairs'/f'{i:02d}-{name}',quality=88); film.beside(*((b_,a_) if new=='X' else (a_,b_)),s,('X','Y')).save(o/'judge'/f'{i:02d}.jpg',quality=92); KEY[i]=dict(still=name,new=new,changed=round(c,2))
(o/'judge-key.json').write_text(json.dumps(KEY,indent=1)); shutil.copy(P/'judge/ASK.txt',o/'judge/ASK.txt'); print(len(D),'pairs:',o/'judge')
