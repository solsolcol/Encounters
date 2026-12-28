#!/bin/bash
# prove.sh : a file taken out of a copy of the build: the check must say what it lacked, pass nothing and lay no list
O=${FARM_OUT:-/tmp/out}; mkdir -p $O; W=${ENC_DIST:-dist}; bad=0
one() { local k=$1 pat=$2 how=$3 n; rm -rf d2; cp -al $W d2 2>/dev/null || cp -a $W d2; n=$(ls d2/assets | grep -E "^$pat\.[0-9a-f]+\.glb$" | head -1); [ -n "$n" ] || { echo "$k: no such file $pat"; bad=1; return; }; rm -f d2/assets/$n
  local L=tools/filmcheck/$k; [ $k = e5c5 ] && L=tools/filmcheck; cp $L/baseline.json $O/$k.was.json; rm -f $L/pass.json
  env $how ENC_DIST=d2 LANDMS=15000 CH=$k OUT=$O/$k-$pat.json timeout 900 node tools/filmcheck/filmcheck.mjs > $O/$k-$pat.txt 2>&1; local x=$? m=$(grep -c "NOT READ" $O/$k-$pat.txt); [ $x != 0 ] && [ $m -gt 0 ] && [ ! -f $L/pass.json ] || bad=1
  echo "$k without $n ($how): exit $x, $m films not read: $(grep -m1 "NOT READ" $O/$k-$pat.txt | cut -c1-170) | $(tail -n 1 $O/$k-$pat.txt | cut -c1-90) | pass written: $([ -f $L/pass.json ] && echo YES || echo no)"; }
relist() { local k=$1; local L=tools/filmcheck/$k; [ $k = e5c5 ] && L=tools/filmcheck; ENC_DIST=d2 LANDMS=15000 PLAIN=1 CH=$k timeout 900 node tools/filmcheck/filmcheck.mjs --rebase > $O/$k-rebase.txt 2>&1; echo "$k: $(grep -m1 "LIST IS LAID\|BASELINE" $O/$k-rebase.txt | cut -c1-120)"; cmp -s $L/baseline.json $O/$k.was.json && echo "$k: its list as it was" || { echo "$k: ITS LIST WAS WRITTEN"; bad=1; }; }
case $1 in finale) one e5c5 p55zavh "QUICK=1 PAGES=3"; one e5c5 "$2" "QUICK=1 PAGES=3";; *) one $1 "$2" "QUICK=1 PAGES=4"; relist $1;; esac
rm -rf d2; echo "$([ $bad = 0 ] && echo PROVED || echo NOT PROVED)"; exit $bad
