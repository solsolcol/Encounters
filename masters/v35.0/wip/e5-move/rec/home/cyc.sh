#!/bin/bash
# cyc.sh <chapter> <name> <recipe.py> ... : any of my chapters: its source from the base with the recipes laid in order, assembled into <name>.js, the motion check of every film on both frames, and why.js of the films named in WHY.  FILMS="..." only these.
. /root/env.sh; C=$1; N=$2; shift 2; case $C in e4c5) V="masters/v28.0";; e4c3) V="masters/v26.0";; e4c2) V="masters/v25.0";; e4c1) V="masters/up/e4c1";; esac
cd /root/e5n/tree; git checkout -q base -- $V src/chapters/e4/$C.js; rm -f ../run/$N.*; for r in "$@"; do python3 ../$r >> ../run/$N.log 2>&1 || { echo "RECIPE $r FAILED" >> ../run/$N.log; exit 1; }; done
python3 -I tools/assemble.py --chapter $C 2>&1 | tail -1 | cut -c1-260 >> ../run/$N.log; cp src/chapters/e4/$C.js ../$N.js
node --check ../$N.js >> ../run/$N.log 2>&1 || { echo "DOES NOT READ" >> ../run/$N.log; exit 1; }; echo "sum $(sha1sum ../$N.js | cut -c1-12)" >> ../run/$N.log; cd ..
for f in $WHY; do (CH=$C ./ask.sh /root/e5n/q/why.js /root/e5n/$N.js "$f" > run/$N.why-$f 2>&1) & done
CH=$C FILE=/root/e5n/$N.js ./go.sh $N $FILMS > /dev/null 2>&1; wait; echo CYCLE_DONE >> run/$N.log
