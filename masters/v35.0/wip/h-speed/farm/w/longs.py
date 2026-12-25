# longs.py : the long frames of the runs in $FARM_OUT that come in both, with their seconds
import json,glob,os
F=sorted(glob.glob(os.environ['FARM_OUT']+'/e5c5.*.json')); R=[json.load(open(f))['runs'] for f in F]
for k in range(min(len(r) for r in R)):
    f=R[0][k]; v=[min(x) for x in zip(*[r[k]['own'] for r in R])]; L=[(round(f['from']+i/60,2),round(a)) for i,a in enumerate(v) if a>25]; print(f['film'],f['from'],f['to'],'frames over 25 ms in both runs:',len(L),L[:12])
    print('   ',' | '.join(f"{n} {s:.2f}/{t:.2f}" for n,s,t in f.get('fn',[])[:16]))
