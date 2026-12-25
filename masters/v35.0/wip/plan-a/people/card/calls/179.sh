cd /root/pla/run; . ../env.sh; python3 - <<'E'
s=open('hands.py').read(); s=s.replace("print(st,' | '.join(o),'| hips %.1f head %.1f'%tuple(100*(max(v)-min(v)) for v in ([P(q[st][n]['hips'],ax) for q in R],[P(q[st][n]['head'],ax) for q in R])))","print(st,' | '.join(o),'| hips %.1f head %.1f, forward hips %.1f head %.1f'%tuple(100*(max(v)-min(v)) for v in ([P(q[st][n]['hips'],ax) for q in R],[P(q[st][n]['head'],ax) for q in R],[P(q[st][n]['hips'],fx) for q in R],[P(q[st][n]['head'],fx) for q in R])))"); open('hands.py','w').write(s)
E
python3 hands.py ../out/n53.json lift desmond 1 12; DECL=e2c5.s.json; python3 - <<'E'
import json
J=json.load(open('/root/pla/run/e2c5.s.json')); a,b=J[0]; import re
b2=b.replace("not: ['play'], seed: 31, leg: 0.5 }","not: ['play'], rock: true }"); assert b2!=b; json.dump([[a,b2]],open('/root/pla/run/e2c5.rock.json','w'))
E
DECL=e2c5.rock.json ../bg.sh le2 "timeout 300 node lab.mjs e2c5 ../out/ne2.json"; for i in $(seq 1 14); do grep -q DONE-BG ../out/le2.log 2>/dev/null && break; sleep 2; done; tail -n 2 ../out/le2.log | cut -c1-120; timeout 30 python3 sway.py ../out/ne2.json | sed 's/ of the picture//g; s/crosses/x/g; s/a minute//g' | cut -c1-200 | head -24; timeout 15 python3 jolt.py ../out/ne2.json | grep laid | cut -c1-120; for f in "intro 5 15" "endA 20 30"; do set -- $f; python3 hands.py ../out/ne2.json $1 encik $2 $3 | cut -c1-260; done