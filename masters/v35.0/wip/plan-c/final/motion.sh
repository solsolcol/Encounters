#!/bin/bash
# motion.sh · every one of the thirteen, both frames, asked in plain Node on the live build with my files: writes tools/filmcheck/<key>/baseline*.json in the working copy t/
F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/final; cd $F/t; mkdir -p $F/log
one() { k=${1%:*}; s=${1#*:}; [ $s = phone ] && export FRAME=phone; ENC_DIST=$F/site PLAIN=1 CH=$k timeout 1500 node tools/filmcheck/filmcheck.mjs --rebase > $F/log/$k-$s.txt 2>&1; echo "EXIT $?" >> $F/log/$k-$s.txt; }
export -f one; export F
for k in e3c1 ch3 ch5 ch2 ch1 ch4 e2c1 e2c2 e2c3 e2c5 e3c2 e3c5; do echo $k:desk; echo $k:phone; done | xargs -P 5 -I{} bash -c 'one {}'; FRAME=phone; one e2c4:phone; echo ALL_DONE > $F/log/done
