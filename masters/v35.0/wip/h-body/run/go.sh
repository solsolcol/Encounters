#!/bin/sh
# go.sh <name> [film ...] : my chapter assembled, my engine, my faces' file, the films stepped in plain node, everything read
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; H=$S/ag/h-body; n=$1; shift
python3 -I $H/enc/masters/v33.0/assemble.py --out $H/out/ch-$n.js > $H/out/asm-$n.log 2>&1 || { tail -5 $H/out/asm-$n.log; exit 1; }
cd $H/run; ENC_DIST=/home/user/e55-hbody FACESJ=${FACESJ:-$H/out/faces2.json} CHFILE=$H/out/ch-$n.js ENG=$H/enc/src/faces/index.mjs nice -n 3 node --max-old-space-size=5000 films.mjs $H/out/$n.json "$@" 2>&1
