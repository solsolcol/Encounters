#!/bin/bash
# mini.sh: only the parts (mine joined with DIR's newest, his shots, LENS' three), as mini.tar
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/move && ./join.sh; T=$S/ag/move/t3; P=masters/v32.0/parts; cd $T && sed -i "s#// (hs: a stool's height to its top) const c#/* (hs: a stool's height to its top) */ const c#" $P/b_zvillage.js
python3 -I tools/assemble.py --chapter e5c4 2>&1 | tail -1 | cut -c1-90; node --check src/chapters/e5/e5c4.js && tar cf $S/ag/move/mini.tar $P/c_yfilm.js $P/c_yhome.js $P/c_cast.js $P/c_ygait.js $P/c_ymorning.js $P/z_shots.js $P/z_tail.js $P/b_worldv_village.js $P/b_zvillage.js $P/b_zzsky.js $P/c_zzface.js && ls -la $S/ag/move/mini.tar | awk '{print $5}'
