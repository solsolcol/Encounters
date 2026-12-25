#!/bin/bash
# here.sh · e2c5 with the walkers mended, on this machine and politely: its lists new on both frames, the check three times on each, the net, the guard, and the two men's turn photographed
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; W=$S/ag/plan-c/e2c5; F=$S/ag/plan-c/final; export ENC_DIST=$F/site PAGES=2 PLAIN=1 CH=e2c5; cd $F/t; mkdir -p tools/filmcheck/e2c5; rm -f tools/filmcheck/e2c5/*.json; : > $W/here.txt
for f in desk phone; do if [ $f = phone ]; then export FRAME=phone; else unset FRAME; fi; nice -n 5 timeout 400 node tools/filmcheck/filmcheck.mjs --rebase > $W/h-$f.txt 2>&1; echo "LIST $f: exit $? · $(grep -h 'BASELINE WRITTEN' $W/h-$f.txt | cut -c1-120)" >> $W/here.txt; done
for n in 1 2 3; do for f in desk phone; do if [ $f = phone ]; then export FRAME=phone; else unset FRAME; fi; nice -n 5 timeout 400 node tools/filmcheck/filmcheck.mjs > $W/h$n-$f.txt 2>&1; echo "CHECK $f $n: exit $? · $(grep -hE 'PASSED|NOTHING NEW|rror' $W/h$n-$f.txt | tail -n 1 | cut -c1-150)" >> $W/here.txt; grep -h " NEW " $W/h$n-$f.txt | cut -c1-200 | head -8 >> $W/here.txt; done; done; unset FRAME PLAIN
echo CHECKS_DONE >> $W/here.txt
