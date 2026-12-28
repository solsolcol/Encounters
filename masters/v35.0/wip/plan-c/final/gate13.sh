# gate13.sh <chapter> [plain] · the check a build has before it goes live, on this chapter, both frames, against its new known list (gate.sh's own words), TWICE: a fault of chance shows itself as NEW in one of the two
k=$1; O=${FARM_OUT:-/tmp/out}; mkdir -p $O; [ -n "$2" ] && export PLAIN=1
for n in 1 2; do for f in desk phone; do t=$O/$k-gate$n-$f.txt; if [ $f = phone ]; then export FRAME=phone; else unset FRAME; fi
  CH=$k QUICK=1 PAGES=4 timeout 600 node tools/filmcheck/filmcheck.mjs > $t 2>&1; echo "GATE $k $f $n: exit $? · $(grep -hE 'PASSED|NOTHING NEW|refused|rror' $t | tail -n 1 | cut -c1-150)"; grep -h " NEW " $t | cut -c1-200 | head -6; done; done
