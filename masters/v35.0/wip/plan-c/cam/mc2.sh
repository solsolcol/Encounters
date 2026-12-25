#!/bin/bash
# mc2.sh <chapter> ... · what the motion check says of my chapter that it does not say of today's own file, on both frames
C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam; cd /home/user/Encounters; mkdir -p $C/mc
for k in $*; do case $k in ch*) r=src/chapters/$k.js;; *) r=src/chapters/e2/$k.js;; esac
 for s in desk phone; do [ $s = phone ] && export FRAME=phone || unset FRAME; for w in old new; do [ $w = old ] && f=/home/user/Encounters/$r || f=$C/p/$r; CHFILE=$f ENC_DIST=$C/../final/site PLAIN=1 PAGES=2 CH=$k nice -n 10 timeout 600 node tools/filmcheck/filmcheck.mjs > $C/mc/$k-$s-$w.txt 2>&1; done
 for w in old new; do grep " NEW " $C/mc/$k-$s-$w.txt | sed 's/  */ /g' | sort > $C/mc/$w.n; done; echo "$k $s · new to it: today $(wc -l < $C/mc/old.n), mine $(wc -l < $C/mc/new.n)" >> $C/mc/all2.txt; comm -13 $C/mc/old.n $C/mc/new.n | cut -c1-150 | sed "s/^/   only mine: /" >> $C/mc/all2.txt; done; done; echo DONE >> $C/mc/all2.txt
