#!/bin/bash
# chk.sh <out> : the checks of my piece on the build q
. /root/env.sh; cd /root/heads/q; O=/root/heads/$1; rm -rf $O; mkdir -p $O; export ENC_DIST=/root/heads/q/dist; python3 ../in/inv.py; cp ../in/e5c4-3.json tools/net/allow/
( for f in desk phone; do CH=e5c4 FRAME=$([ $f = phone ] && echo phone) PLAIN=1 OUT=$O/motion-$f.json node tools/filmcheck/filmcheck.mjs > $O/motion-$f.txt 2>&1; echo "motion $f: exit $?" >> $O/done.txt; done ) &
( node tools/net/net.mjs check e5c4 --build $ENC_DIST --all > $O/net.txt 2>&1; echo "net: exit $?" >> $O/done.txt; node tools/inventory.mjs e5c4 --run --brief > $O/inventory.txt 2>&1; echo "inventory: exit $?" >> $O/done.txt; node chaptertest.mjs > $O/chaptertest.txt 2>&1; echo "chaptertest: exit $?" >> $O/done.txt ) &
wait; echo "ALL $(date)" >> $O/done.txt
