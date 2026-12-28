#!/bin/bash
# askm.sh '<[["endB","zavier",25.9,26.15,0.0333],...]>' [phone|desk]: where somebody's hips are, frame by frame, in plain Node
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; cd $D/try || exit 1; python3 - "$1" <<'Y'
import sys
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; s=open(D+'w/askm.js').read().replace('__W__',sys.argv[1]); open(D+'w/askm_.js','w').write(s)
Y
sed "s/p55zavn/p55zavh/g" $D/try/src/chapters/e5/e5c3.js > $D/w/ask_ch.js; HIM=1 CH=e5c3 FRAME=${2:-desk} ENC_DIST=${SNAP:-/home/user/e55-s268a} CHFILE=$D/w/ask_ch.js timeout 110 node tools/filmcheck/ask.mjs $D/w/askm_.js 2>&1
