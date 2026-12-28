#!/bin/bash
# mc.sh <key> <name> [film ...] : the motion check of a chapter as it stands in my tree, both frames side by side, plain Node; words in out/<key>-<name>-<frame>.txt, findings in .json
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/move/tree; k=$1; n=$2; shift 2; f=$(find src/chapters -name $k.js); O=$S/ag/move/out/$k-$n
(OUT=$O-desk.json LIST=1 CH=$k PLAIN=1 PAGES=${PAGES:-2} CHFILE=$f ENC_DIST=/home/user/live257 node tools/filmcheck/filmcheck.mjs "$@" > $O-desk.txt 2>&1 & FRAME=phone OUT=$O-phone.json LIST=1 CH=$k PLAIN=1 PAGES=${PAGES:-2} CHFILE=$f ENC_DIST=/home/user/live257 node tools/filmcheck/filmcheck.mjs "$@" > $O-phone.txt 2>&1; wait)
for x in desk phone; do echo "== $x"; grep " NEW " $O-$x.txt | cut -c1-260; tail -n 2 $O-$x.txt | cut -c1-300; done
