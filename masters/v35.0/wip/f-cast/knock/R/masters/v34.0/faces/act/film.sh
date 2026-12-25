#!/bin/sh
# (a helper of the day the engine was patched, 24 Dec 2026: the folders in it were that session's and are gone. The films are stepped by tools/filmcheck, and seen by tools/gpu/rec.mjs)
# film.sh <out.json> [film ...]: the finale's films whole, outside a browser, with the patched engine and my file
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; cd /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R; O=$S/ag/h-act/$1; shift
ENC_DIST=/home/user/e55-s178c NODEPAGE=$S/ag/f-cast/run/page.mjs FXB=1 ENG=$S/ag/h-act/eng/index.mjs FACESFILE=$S/ag/h-act/out/faces-act.json CHFILE=src/chapters/e5/e5c5.js nice -n 5 node --max-old-space-size=5000 /home/user/deps/act-node.mjs $O "$@" > $O.log 2>&1; echo EXIT $? >> $O.log
