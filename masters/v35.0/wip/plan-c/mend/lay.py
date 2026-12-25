#!/usr/bin/env python3
# lay.py <set> <chapter> <film[:from-to],film,...> [phone,desk] [most] [every] [least %]   old beside new, and a blind judge's folder, by the farm's own maker, from the stills brought home
#        (m3/out/{old,new}/<chapter>/page); a film's stretch where the mend is seen, and the least part of a picture that must differ, keep out the pairs that differ only by a turning fan
import sys, pathlib, shutil, re; sys.path.insert(0,'/home/user/Encounters/tools/farm'); import film
P=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c'); n,ch,films=sys.argv[1:4]; a=sys.argv[4:]; S=(a[0] if a else 'phone,desk').split(',')
most=int(a[1]) if len(a)>1 else 18; ev=float(a[2]) if len(a)>2 else 2; least=float(a[3]) if len(a)>3 else 0
F={x.split(':')[0]:[tuple(map(float,y.split('-'))) for y in x.split(':')[1:]] for x in films.split(',')}; was=film.changed; film.changed=lambda p,q:(lambda x: x if x>=least else 0)(was(p,q))
o=P/'judge'/n; shutil.rmtree(o,ignore_errors=True); (o/'new/page').mkdir(parents=True)
for q in (P/'m3/out/new'/ch/'page').glob('*.jpg'):
    m=re.fullmatch(r'([A-Za-z0-9]+)-(phone|desk)-(\d+\.\d)\.jpg',q.name)
    if m and m[1] in F and (not F[m[1]] or any(x<=float(m[3])<=y for x,y in F[m[1]])): (o/'new/page'/q.name).symlink_to(q)
L=[]; film.pairs(P/'m3/out/old'/ch,o,ch,list(F),S,{},{},ev,most,L); print('\n'.join(l[:200] for l in L if 'no picture' not in l)); print(len([l for l in L if 'no picture' in l]),'without a before')
