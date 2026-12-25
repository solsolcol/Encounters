import json
p='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/e2c5/p/tools/net/allow/e2c5-mend.json'; L=[r for r in json.load(open(p)) if 'apron' not in r['why']]
w="the two men who walk the apron: each comes to a stop at his end, turns on his own feet toward the other and sets off again (they went round at full stride in nine tenths of a second), and his take no longer stands still for two pictures a round; the same way, the same pace, the same place as play begins; a way there and back is 3.8 s longer, so later on they are elsewhere along it"
L+=[{"chapter":"e2c5","seg":"*","kind":"body","who":"botak*","why":w},{"chapter":"e2c5","seg":"*","kind":"mover|thing","who":"group #24|*target_character","why":w}]
open(p,'w',encoding='utf-8').write('[\n'+',\n'.join('  '+json.dumps(r,ensure_ascii=False) for r in L)+'\n]\n'); print(len(L),'rows')
