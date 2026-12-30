#!/bin/bash
# fc53.sh <films...> : the motion check over films of e5c3 with mine laid (h3), in plain Node; FRAME=phone for the phone's
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/dir3/try; CH=e5c3 PLAIN=1 OUT=/tmp/fc-mine$FRAME.json CHFILE=$S/ag/move/wt/h3/src/chapters/e5/e5c3.js ENC_DIST=$S/ag/dir/tree/dist timeout 580 node tools/filmcheck/filmcheck.mjs "$@" > /tmp/fc-mine$FRAME.txt 2>&1; grep NEW /tmp/fc-mine$FRAME.txt | cut -c9-150 | sort | uniq; tail -1 /tmp/fc-mine$FRAME.txt | cut -c1-120
