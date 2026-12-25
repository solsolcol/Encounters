#!/bin/bash
# five.sh <chapter> : the chapter stepped five times on both frames, the curtain 0, 97 and 300 pictures longer in two of them: the same rows, or what differs
k=$1; O=${FARM_OUT:-/tmp/out}; mkdir -p $O; H=$(cd "$(dirname "$0")" && pwd); bad=0
for f in desk phone; do unset FRAME; [ $f = phone ] && export FRAME=phone; L=""
  for i in 1 2 3 4 5; do unset EARLY; [ $i = 3 ] && export EARLY=97; [ $i = 4 ] && export EARLY=300; j=$O/$k-$f-$i.json; t0=$(date +%s); OUT=$j PLAIN=1 CH=$k timeout 900 node tools/filmcheck/filmcheck.mjs > $O/$k-$f-$i.txt 2>&1; [ -s $j ] && L="$L $j"; [ $i = 1 ] && echo "$k $f: $(tail -n 1 $O/$k-$f-1.txt | cut -c1-150) · $(( $(date +%s) - t0 )) s"; done
  python3 -I $H/same.py $L > $O/$k-$f-same.txt 2>&1 || bad=1; echo "FIVE $k $f: $(tail -n 1 $O/$k-$f-same.txt | cut -c1-150)"; grep "NOT THE SAME" -A 4 $O/$k-$f-same.txt | head -14 | cut -c1-200
  echo "LOOKED $k $f $(node -e "const o=JSON.parse(require('fs').readFileSync('$O/$k-$f-1.json','utf8'));console.log(JSON.stringify(o.looked||{}), o.asset, o.errors, o.dnf, JSON.stringify(Object.fromEntries(Object.entries(o.films).map(([f,q])=>[f,(q.absent||[]).length]).filter(e=>e[1]))))")"; done; exit $bad
