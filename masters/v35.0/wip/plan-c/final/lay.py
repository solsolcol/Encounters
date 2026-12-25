# lay.py · the known lists of the motion check and the guard's allowances into my private copy p/
import json,os,shutil,glob
F='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/final/'
for f in glob.glob(F+'home/*-baseline*.json'):
    b=os.path.basename(f); k,r=b.split('-',1); d=F+'p/tools/filmcheck/'+k; os.makedirs(d,exist_ok=True); shutil.copy(f,d+'/'+r)
cut='R242 of docs/V33.0-E5C5-PLAN.md ("add more things or new things or improve, enhance, refine, upgrade") and v26.2 ("The environment has many things that clip into each other that can be seen in your screenshots, im amazed you were not able to pick up on that"): the parapet outside the front door went on through the flat\'s own wall and stood half a metre into the corridor inside, a brown box between two doors; it ends at the wall now and is whole outside. Judged with the rest of the chapter by a reader who did not know which was new'
A={'ch4':[{'what':'space empty now: 0.4 x 0.9 x 0.3 m round 1.7, 0.65, 4.75, painted #b0a693','his':cut}],
 'ch5':[{'what':'space empty now: 0.4 x 0.9 x 0.3 m round 1.7, 0.65, 4.75, painted #b0a693','his':cut},
  {'what':'space empty now: 0.1 x 0.8 x 0.3 m round 0.65, 1.3, -0.55, painted #6a5c4a','his':'R242 and R17 of docs/V29.0-E5C1-PLAN.md ("And too many character models clipping into things"): nothing is gone: the tang-ki stands 17 cm further from the table he stood in, and the stand-in nobody ever sees (tangProxy, made invisible at v21.16) with him'},
  {'what':'space empty now: 0.1 x 0.2 x 0.2 m round 2.45, 1.6, 1.4, painted #ffe7c2','his':'R242: nothing is gone: one of the twenty-six motes that drift in the light, each a centimetre wide and set down by chance; as many are there'}],
 'e2c5':[{'what':'prop gone: Plane 4 -: 39 -> 29','his':'R242 ("improve, enhance, refine, upgrade"): the same five birds: their ten strips of wing made again in a wing\'s shape, a body and a tail between them: fifteen shapes in the place of ten (the strips beat about their own face and stood on the lens as bent black sticks)'}]}
d=F+'p/docs/inventory'; os.makedirs(d,exist_ok=True); src='/home/user/Encounters/docs/inventory/allow.json'; J=json.load(open(src))
for k,v in A.items(): J.setdefault(k,[]); J[k]+=[e for e in v if e['what'] not in {q['what'] for q in J[k]}]
open(d+'/allow.json','w',encoding='utf-8').write(json.dumps(J,indent=1,ensure_ascii=False)+'\n'); print({k:len(v) for k,v in J.items()})
