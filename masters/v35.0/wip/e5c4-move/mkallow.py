import json,sys
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/'
A=json.load(open(D+sys.argv[1])); T=[r for r in A if r['kind']=='thing']; B=[r for r in A if r['kind']!='thing']
up="Auntie Lily and Auntie Rose stand upright over their feet (masters/v32.0/people/stand.sh), where they leaned back from the ankles"
if any(r["who"].startswith("Buffer") for r in T): B.append({"chapter":"e5c4","kind":"thing","sign":"changed","who":"Buffer 108 < *|Buffer 240 < *|Buffer 144 < *","most":max([r['most'] for r in T if r['who'].startswith('Buffer')]+[1]),"why":"the rubber slippers go with the feet they are on: "+up})
if any(r["who"].startswith("char1") for r in T): B.append({"chapter":"e5c4","kind":"thing","sign":"changed","who":"char1 30823 < Armature","most":max([r['most'] for r in T if r['who'].startswith('char1')]+[1]),"why":"Desmond's own body, 2 cm further over his feet: "+up})
open(D+'new/tools/net/allow/e5c4-1.json','w',encoding='utf-8').write('[\n'+',\n'.join(' '+json.dumps(r,ensure_ascii=False) for r in B)+'\n]\n'); print(len(A),'rows to',len(B)); print(json.dumps(B[-2])[:240])
