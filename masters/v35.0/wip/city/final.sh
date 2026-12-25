#!/bin/bash
# final.sh : the tip and the piece on it, each version on its own page and the same clock, both screens, one page at a time a screen
. /root/env.sh; cd /root/city; B=claude/vigilant-maxwell-frsy11; (cd enc && git fetch -q origin "+refs/heads/$B:refs/remotes/origin/$B" && git checkout -q -f refs/remotes/origin/$B && git log --oneline -1 | cut -c1-90; grep '^BUILD' build.py)
(cd enc && python3 -I masters/v33.0/assemble.py --out /root/city/cut/tipF.js | tail -1 | cut -c1-90); bash cut.sh pieceF | tail -1 | cut -c1-90; ls -d /root/dist /root/distlive; grep -o 'build [0-9]*' /root/dist/index.html | head -1
for v in old new; do for d in P D; do mkdir -p $v$d/in $v$d/out $v$d/pic; rm -f $v$d/in/* $v$d/out/*; done; python3 final.py $v; done
run() { d=$1; for v in old new; do f=tipF; [ $v = new ] && f=pieceF; if [ $d = D ]; then DESK=1 DPR=1.5 CHFILE=/root/city/cut/$f.js ENC_DIST=${DIST:-/root/distlive} node look.mjs /root/city/$v$d > $v$d.log 2>&1; else CHFILE=/root/city/cut/$f.js ENC_DIST=${DIST:-/root/distlive} node look.mjs /root/city/$v$d > $v$d.log 2>&1; fi; echo "$v$d done $?"; done; }
run P & run D & wait; echo ALLDONE
