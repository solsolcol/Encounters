#!/bin/bash
# Continue's card on the finale with hand/28: every save on three screens (nothing drawn), four of them in pictures, and the second sitting on a desktop
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
i=1; for s in phone small desktop; do A+=("continue: $s" "mkdir -p \$FARM_OUT/e5c5; cp -r /root/farm/out/25030643-HOWEDfinale/0$i/e5c5/play-$s-* \$FARM_OUT/e5c5/; NODRAW=1 node tools/exam/exam.mjs e5c5 --screens $s --lanes 2 --only from- --out \$FARM_OUT | tail -n 30; grep -h 'the card goes' \$FARM_OUT/e5c5/from*/log.txt | cut -c10-300 | sort | uniq -c"); i=$((i+1)); done
A+=("continue in pictures" "for s in small desktop; do n=02; [ \$s = desktop ] && n=03; DPR=2 node tools/exam/card.mjs \$FARM_OUT/pic \$s /root/farm/out/25030643-HOWEDfinale/\$n/e5c5/play-\$s-A/result.json 'e5c5|room:n,b,c,l' 'e5c5|hers:s,w,H,P,1' 'e5c5|ask:H,P,1,3' 'e5c5|room:n'; done")
A+=("twice on a desktop" "NODRAW=1 node tools/exam/exam.mjs e5c5 --screens desktop --lanes 1 --only again- --out \$FARM_OUT | tail -n 12")
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/w7/all.patch --mins 40 --rank 0 --on card2 --by H-OWED-card
