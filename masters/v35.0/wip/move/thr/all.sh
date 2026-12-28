#!/bin/bash
# all.sh : the whole of it, from the acts' recipe to the chapter: throws.mjs -> t.glb -> acts.txt -> c_zzbthrow.js -> the test copy h3, checked -> throws/ (what DIR3 takes)
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; H=$S/wt/h3
[ "$1" = nolay ] || bash $S/thr/lay.sh || exit 1
cd $S/kit; node actnum.mjs $S/thr/t.glb 0:1.8:30,1.8:4:5,4:5:12,5:20:6 Thrown_Back=ThrownBack Thrown_Out=ThrownOut Thrown_Down=ThrownDown 2>$S/thr/n.log > $S/thr/acts.new && mv $S/thr/acts.new $S/thr/acts.txt || { cat $S/thr/n.log; exit 1; }
tail -3 $S/thr/n.log | cut -c1-160; python3 $S/thr/mkhands.py | sed "s,.*/,,"; python3 $S/thr/mkthrow.py | sed 's#.*/##'; node trythrow.mjs $S/thr/c_zzbthrow.js /home/user/Encounters/assets/p55zavh.glb $S/thr/t.glb 2>&1 | tail -3 | cut -c1-200
python3 $S/thr/throw53.py $H/masters/v31.0/parts | cut -c1-60; cd $H && python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -1 | cut -c1-60; node --check src/chapters/e5/e5c3.js && cp $S/thr/c_zzbthrow.js $S/thr/throw53.py $S/thr/c_zzbhands.js $S/thr/hands53.py $S/throws/ && echo "laid, checked, handed on: $(sha1sum $S/throws/c_zzbthrow.js | cut -c1-12) $(date -u +%H:%M:%S)"
