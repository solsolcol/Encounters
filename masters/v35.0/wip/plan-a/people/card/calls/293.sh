cd /root/pla; . env.sh; python3 - <<'E'
import os
p='/root/pla/tree/src/people/arms.mjs'; s=open(p).read()
a="(1 - smo(c01((bend - 0.75) / 0.55)))"; assert s.count(a)==1; s=s.replace(a,"(1 - smo(c01((bend - 0.75 - 0.5 * c01(X.how.walk)) / 0.55)))")
open(p,'w').write(s)
E
./mk.sh | tail -n 1; cp tree/src/people/*.mjs /workspace/pla-people/; cd run; DECL=e2c5.a.json ../bg.sh la2 "timeout 300 node lab.mjs e2c5 ../out/na2.json"; for i in $(seq 1 20); do grep -q DONE-BG ../out/la2.log 2>/dev/null && break; sleep 2; done; python3 hang.py ../out/na2.json encik; python3 - <<'E'
import json
J=json.load(open('/root/pla/out/na2.json'))
for F,a,b in (('endA',45.8,49),('endB',33.4,37),('endC',14.2,18),('endD',28.9,33)):
    R=[q for q in J['films'][F]['R'] if a<=q['t']<=b and 'encik' in q['laid']]; print(F,' '.join('%.1f:%.2f,%.2f'%(q['t'],q['laid']['encik']['hips'][0],q['laid']['encik']['hips'][2]) for q in R[::15]))
E
python3 stride.py ../out/na2.json | grep -v "0.00 m/s" | cut -c1-210; python3 jolt.py ../out/na2.json | grep laid | cut -c1-150