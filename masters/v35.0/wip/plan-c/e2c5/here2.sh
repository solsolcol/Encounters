#!/bin/bash
# here2.sh · after here.sh: the net with its rows and the guard, on the same build
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; W=$S/ag/plan-c/e2c5; F=$S/ag/plan-c/final; until grep -q CHECKS_DONE $W/here.txt; do sleep 2; done
cd $F/t; mkdir -p tools/net/allow; cp $W/p/tools/net/allow/e2c5-mend.json tools/net/allow/; nice -n 5 timeout 900 node tools/net/net.mjs check e2c5 --all --jobs 2 --build $F/site > $W/net.txt 2>&1; echo "NET exit $?" >> $W/net.txt
nice -n 5 timeout 900 node tools/inventory.mjs e2c5 --run --dist $F/site > $W/guard.txt 2>&1; echo "GUARD exit $?" >> $W/guard.txt; echo ALL_DONE >> $W/here.txt
