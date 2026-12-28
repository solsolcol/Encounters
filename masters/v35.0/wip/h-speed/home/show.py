# show.py <json> [n] : the runs of hsprof, their costliest functions by self time
import json,sys
J=json.load(open(sys.argv[1])); n=int(sys.argv[2]) if len(sys.argv)>2 else 40
for r in J['runs']:
    o=sorted(r['own']); print(f"== {r['film']} {r['from']}-{r['to']} mean {sum(o)/len(o):.2f} middle {o[len(o)//2]:.2f} 90th {o[int(len(o)*.9)]:.2f} 99th {o[int(len(o)*.99)]:.2f} task {r['task']}")
    for f,s,t in r.get('fn',[])[:n]: print(f'  {s:7.3f} {t:7.3f} {f}')
