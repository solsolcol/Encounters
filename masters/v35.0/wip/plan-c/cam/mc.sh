#!/bin/bash
# mc.sh <chapter> ... · the motion check of my chapters with the camera laid, on both frames, on this machine
C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam; cd /home/user/Encounters; mkdir -p $C/mc
for k in $*; do case $k in ch*) f=$C/p/src/chapters/$k.js;; *) f=$C/p/src/chapters/e2/$k.js;; esac
 for s in desk phone; do [ $s = phone ] && export FRAME=phone || unset FRAME; CHFILE=$f ENC_DIST=$C/../final/site PLAIN=1 PAGES=2 CH=$k nice -n 10 timeout 600 node tools/filmcheck/filmcheck.mjs > $C/mc/$k-$s.txt 2>&1; echo "$k $s exit $? · $(grep -hE 'NOTHING NEW|NEW FAULT|rror' $C/mc/$k-$s.txt | tail -n 1 | cut -c1-140)" >> $C/mc/all.txt; done; done; echo DONE >> $C/mc/all.txt
