#!/bin/bash
# lay2.sh: everything of mine out of tree/ over tree4/ (the newest tip), keys written, chapter assembled; then what differs
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; A=$S/ag/hotel/tree; T=$S/ag/hotel/tree4; cd $A
for f in masters/v31.0/parts/b_world.js masters/v31.0/parts/b_worldh_hall.js masters/v31.0/parts/b_worldl_light.js masters/v31.0/parts/b_worldr_rooms.js masters/v31.0/parts/b_worlds_street.js masters/v31.0/props/keys.json tools/net/allow/e5c3-hotel.json assets/w53bed.glb assets/w53signs.webp assets/w53petals.glb assets/w53alms.glb assets/w53lt.glb $(find masters/v31.0/light masters/v31.0/props/signs masters/v31.0/props/petals masters/v31.0/props/alms masters/v31.0/props/bedmend -type f | grep -v __pycache__); do mkdir -p $T/$(dirname $f); rm -f $T/$f; cp $A/$f $T/$f; done
cd $T; git checkout -q HEAD -- docs/inventory/allow.json src/chapters/e5/e5c3.js; python3 - <<'P'
import json,os
A=json.load(open('/tmp/claude-0/s/917798009212/scratchpad/ag/hotel/tree/docs/inventory/allow.json')); p='docs/inventory/allow.json'; t=open(p,encoding='utf-8').read(); J=json.loads(t); h={r['what'] for r in J.get('e5c3',[])}; add=[r for r in A['e5c3'] if r['what'] not in h]
if add:
    J.setdefault('e5c3',[]).extend(add); os.remove(p); open(p,'w',encoding='utf-8').write(json.dumps(J,ensure_ascii=False,indent=1)+('\n' if t.endswith('\n') else ''))
print('inventory rows added',len(add))
P
python3 -I masters/v31.0/keys.py --write | tail -4; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -2 | cut -c1-160; node --check src/chapters/e5/e5c3.js && echo SYNTAX OK; git status --short | grep -v node_modules
