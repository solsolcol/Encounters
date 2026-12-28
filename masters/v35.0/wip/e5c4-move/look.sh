#!/bin/bash
# look.sh <chapter file> <film letter> <from> <step> <how many> <phone|desk> <out name> : a strip drawn here, no browser, in about a minute
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move; cd $D/node; F=desk; [ "$6" = phone ] && F=phone
SCENE="$2 $3 $4 $5 $D/pic/$7.bin" ENC_DIST=$D/build FRAME=$F EVAL=$D/node/scene.js timeout 170 node --max-old-space-size=4000 fc.mjs $1 look turn 2>&1 | grep "SCENE\|rror" | cut -c1-300; timeout 170 /home/user/mpenv/bin/python $D/pp/scene.py $D/pic/$7.bin $D/pic/$7.jpg $6; rm -f $D/pic/$7.bin
