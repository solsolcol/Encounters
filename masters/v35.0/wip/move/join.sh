#!/bin/bash
# join.sh: my parts of t2 joined with DIR's newest (three ways), laid into t3 with his lists and LENS' village; packed as send2.txz (text only)
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/move/m; P=masters/v32.0/parts; D=$S/ag/dir/tree; L=$S/ag/lens/tree; T=$S/ag/move/t3
for f in c_yfilm.js c_yhome.js c_cast.js; do cp $D/$P/$f theirs_$f; cp $S/ag/move/t2/$P/$f mine_$f; cp mine_$f out_$f; git merge-file --ours -L mine -L base -L theirs out_$f base/$P/$f theirs_$f; C=$(grep -c '^<<<<<<<' out_$f); [ "$C" = 0 ] || echo "CONFLICT $f $C"; cp out_$f $T/$P/$f; done
cp $S/ag/move/t2/$P/c_ygait.js $S/ag/move/t2/$P/c_ymorning.js $T/$P/; cp $S/ag/move/t2/masters/v32.0/people/moves.sh $T/masters/v32.0/people/; cp $S/ag/move/t2/tools/{groundsit,seatlay,manwalk}.mjs $T/tools/; for f in z_shots.js z_tail.js; do cp $D/$P/$f $T/$P/; done
F="$P/c_yfilm.js $P/c_yhome.js $P/c_cast.js $P/c_ygait.js $P/c_ymorning.js $P/z_shots.js $P/z_tail.js masters/v32.0/people/moves.sh tools/groundsit.mjs tools/seatlay.mjs tools/manwalk.mjs tools/filmcheck/page.js"
for f in b_worldv_village.js b_zvillage.js b_zzsky.js; do [ -f $L/$P/$f ] && cp $L/$P/$f $T/$P/ && F="$F $P/$f"; done
# (the table as DIR's fourth page has it, until LENS' file says so itself; the eyes' two mends, until HEADS has them)
sed -i 's#setAt(-1.6, 98.2, 0, #setAt(-1.6, 98.2, Math.PI / 2, #; s#solidBox(1.24, 1.2, 1.76, -1.6, 0.6, 98.2)#solidBox(1.76, 1.2, 1.24, -1.6, 0.6, 98.2)#' $T/$P/b_zvillage.js
cp $S/ag/move/wt/send/$P/c_zzface.js $T/$P/c_zzface.js; grep -q me54 $T/$P/c_zzface.js || python3 $S/ag/move/me54.py $T/$P/c_zzface.js
cd $T && python3 -I tools/assemble.py --chapter e5c4 2>&1 | grep "^wrote" | cut -c1-60; tar cJf ../send2.txz $F && ls -la ../send2.txz | awk '{print $5}'
