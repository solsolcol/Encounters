#!/bin/bash
# old.sh <base> <new> <chapters...> : an older chapter's pictures, the base twice, the new, and the new with the near drawn before the far
source /root/enc/tools/gpu/env.sh; B=$1; M=$2; shift 2; Q="${MOM:-open=4,12,22,34 play=0,1.6,3.1,4.7}"
for c in "$@"; do O=/root/h-speed/same/old-$c; rm -rf $O; mkdir -p $O
  one() { cd /root/h-speed/$1/enc; cp /root/h-speed/g/hsame.mjs tools/gpu/hsame.x$2$c.mjs; CH=$c FIRST=$3 ENC_DIST=/root/h-speed/$1/enc/dist OUT=$O/$2 timeout 1200 node tools/gpu/hsame.x$2$c.mjs $Q > $O/$2.txt 2>&1; rm -f tools/gpu/hsame.x$2$c.mjs; }
  one $B a & one $B a2 & one $M b & one $M f /root/h-speed/g/front.js & wait; cd /root/h-speed/g
  for x in "a a2 itself" "a b mine" "b f near-first"; do set -- $x; echo "$c $3: $(/root/mp/bin/python hsame.py $O/$1 $O/$2 | python3 -c "
import sys,re
R=[]
for l in sys.stdin:
    m=re.match(r'(\S+) +pixels that differ +(\d+) of (\d+) \(most (\d+), over 2: (\d+)\)',l)
    if m and int(m[2]): R.append(f'{m[1]} {m[2]}/{m[5]}/{m[4]}')
print(len(R),'differ' if R else 'the same everywhere',' '.join(R))")" | cut -c1-420; done
  grep -h "FAILED\|PAGEERROR" $O/*.txt | cut -c1-160 | sort | uniq -c | head -3; done
