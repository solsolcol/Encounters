#!/bin/bash
# level.sh <rounds> [first round's name, r3] · HIS OWN LEVEL AND COLOUR, ROUND AFTER ROUND, WITHOUT ME (31 Dec 2026, Chad's R360, R369): the game built on the rented machine, every shot of every film photographed, held against his own build of 26 December (true.py), each film's light and colour moved to his (hisfilm.py write), each chapter's strength of colour too (looks.json `keep`), built again.
#   Left behind: /root/fg-<round>.json, /root/looks-<round>.json, /root/true-<round>.txt, the pictures /root/sb-<round>.    python3 -I tools/gpu/pod.py run lv "bash /root/enc/tools/gpu/level.sh 3 r3"
. /root/env.sh; cd /root/enc; K=$1; M=${2:-r3}; n=${M#r}; T0=$(date +%s); say() { echo "$(( $(date +%s) - T0 ))s $*"; }
for i in $(seq 1 $K); do r=r$(( n + i - 1 )); npm run build > /root/build-$r.txt 2>&1; tail -n 1 /root/build-$r.txt | grep -q built || { say "NOT BUILT"; tail -n 5 /root/build-$r.txt | cut -c1-300; exit 1; }
  rm -rf /root/sb-$r; LANES=${LANES:-6} bash /root/sb.sh /root/sb-$r /root/enc/dist | tail -n 1; B=$(grep -l destroyed /root/sb-$r/*/log.txt | xargs -r -n1 dirname | xargs -r -n1 basename | tr '\n' ' '); [ -n "$B" ] && { say "again: $B"; LANES=2 bash /root/sb.sh /root/sb-$r /root/enc/dist "$B" | tail -n 1; }
  /root/mp/bin/python tools/place/true.py /root/so /root/sb-$r > /root/true-$r.txt; say "$r $(tail -n 1 /root/true-$r.txt)"
  /root/mp/bin/python tools/place/hisfilm.py /root/so /root/sb-$r write | tail -n 1
  /root/mp/bin/python - /root/true-$r.txt <<'PY'
import re,json,sys
p='/root/enc/src/place/looks.json'; J=json.load(open(p)); out=[]
for l in open(sys.argv[1]):
    m=re.match(r'(\w+)\s+(\d+) of\s+(\d+) hold .*colour x([\d.]+)',l)
    if not m or m[1] not in J or float(m[4])<=.05: continue
    k=J[m[1]].get('keep',1); q=max(.6,min(1,k/float(m[4])**.8)); J[m[1]]['keep']=round(q,3)
    for a in (J[m[1]].get('at') or {}).values(): a.pop('keep',None)
    out.append('%s %.2f'%(m[1],q))
json.dump(J,open(p,'w'),indent=1); print('keep:',', '.join(out))
PY
  cp src/place/filmgain.json /root/fg-$r.json; cp src/place/looks.json /root/looks-$r.json; done; say LEVEL_DONE
