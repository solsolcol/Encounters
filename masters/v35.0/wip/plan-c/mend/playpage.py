#!/usr/bin/env python3
# playpage.py <chapter> ...   the stills of play, old and new, under names a film's stills have (play-<screen>-00N.0.jpg, a step of 10 so that each may be chosen), so that lay.py lays them too
import sys, pathlib, shutil
R=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/m3/out')
for ch in sys.argv[1:]:
    for s in ('phone','desk'):
        a={q.name for q in (R/'old'/ch/'play').glob(f'*-{s}.jpg')}; b={q.name for q in (R/'new'/ch/'play').glob(f'*-{s}.jpg')}
        for w in ('old','new'):
            (R/w/ch/'page').mkdir(exist_ok=True); [q.unlink() for q in (R/w/ch/'page').glob(f'play-{s}-*.jpg')]
            for i,n in enumerate(sorted(a&b)): shutil.copy(R/w/ch/'play'/n,R/w/ch/'page'/f'play-{s}-{i*10+10:03d}.0.jpg')
        print(ch,s,len(a&b),'of play')
