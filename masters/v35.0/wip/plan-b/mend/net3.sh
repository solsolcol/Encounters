#!/bin/bash
# net3.sh <chapter> [allow list ...] : the net on my file against the live build, read from the project (its real path: by a link the tool says nothing and passes)
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend; k=$1; shift; B=$(ls -d /home/user/e55-s2* | tail -1); D=$P/nb/$k; [ -d $D ] || bash $P/mkd.sh $k $P/final/$k.js $D > /dev/null; n=$(basename $(ls $D/assets/$k.*.js)); unlink $D/assets/$n; cp $P/final/$k.js $D/assets/$n
AL=$(IFS=,; echo "$*"); cd /home/user/Encounters; nice -n 4 timeout 1500 node tools/net/net.mjs against $k --build $D --from $B ${AL:+--allow $AL} --words 230 > $P/nb/$k.txt 2>&1; echo "EXIT $? $(date -u +%H:%M:%S)" >> $P/nb/$k.txt
