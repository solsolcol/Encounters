#!/bin/bash
# frame.sh <film> <as> [<from> <to>]: every picture's framing measured at home, phone then desk: w/frame-<film>-<screen>.txt
S=/tmp/claude-0/s/917798009212/scratchpad/ag; cd $S/dir/land || exit 1; O=${3:+,\"only\":[$3,$4]}
for f in phone desk; do TRY="{\"film\":\"$1\",\"as\":\"$2\"$O}" CH=e5c4 CHFILE=../tree/src/chapters/e5/e5c4.js ENC_DIST=../homedist FRAME=$f timeout 500 node tools/filmcheck/ask.mjs $S/dir/w/frame.js > $S/dir/w/frame-$1-$f.txt 2>&1; done; echo DONE >> $S/dir/w/frame-$1-desk.txt
