#!/bin/bash
# go.sh <key> <"film film ..."> <new file> <after.py> : those films as they are (tip.js, kept once made) and with the camera, both screens, then after.py; from /root/da/cam/<key>
source /root/env.sh; export FPS=5 SHOT=999 MAX=${MAX:-240}; K=$1; X=""; for q in $2; do X="$X $K:$q"; done; w=$(echo $2 | wc -w); C=/root/da/cam/$K; O=$C/f; mkdir -p $O; cd /root/enc
f() { k=$1; shift; for n in 1 2 3 4; do [ $(ls $O/$k/$K/*.mp4 2>/dev/null | wc -l) -ge $w ] && break; env "$@" ENC_DIST=/root/dist node tools/gpu/recany.mjs $O/$k $X > $O/$k.txt 2>&1; sleep 2; done; echo FILMED >> $O/$k.txt; }
rm -rf $O/newp $O/newd; f newp OUTW=0 CHFILE=$C/$3 & f newd DESK=1 OUTW=0 CHFILE=$C/$3 & f oldp OUTW=0 CHFILE=$C/tip.js & f oldd DESK=1 OUTW=0 CHFILE=$C/tip.js & wait
/root/mp/bin/python $C/$4 && cd /root/da && tar cf out-$K.tar -C /root/da/out-$K . && bash send.sh out-$K.tar; echo ALL
