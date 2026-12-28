# seenlist.py <chapter> [folder with baseline*.json] : what still stands on the known lists and is SEEN, worst first (MAIN's ask, 25 Dec 07:58)
import json, sys, os
C=sys.argv[1]; D=sys.argv[2] if len(sys.argv)>2 else '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/t3/tools/filmcheck/'+C
for f in ('baseline.json','baseline-phone.json'):
    J=json.load(open(os.path.join(D,f))); F=J['faults']; print('==',f,len(F),'keys:',sorted(F[0].keys()) if F else '')
    K={}
    for x in F: K.setdefault(x['kind'],[]).append(x)
    print({k:len(v) for k,v in K.items()})
    L=[x for x in F if (x.get('seen') or 0)>0 and x['kind']!='still']; L.sort(key=lambda x:-(x.get('seen') or 0))
    for x in L[:40]: print('  ',x['film'],x['kind'],x.get('who'),x.get('note'),x['t0'],x['t1'],'worst',x.get('worst'),'seen',x.get('seen'))
