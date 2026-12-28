#!/bin/bash
# chk5.sh <out> : the finale with my engine's changes: its motion check on both frames, its net
. /root/env.sh; cd /root/heads/q; O=/root/heads/$1; rm -rf $O; mkdir -p $O; export ENC_DIST=/root/heads/q/dist
( for f in desk phone; do FRAME=$([ $f = phone ] && echo phone) QUICK=1 PAGES=6 OUT=$O/motion-$f.json node tools/filmcheck/filmcheck.mjs > $O/motion-$f.txt 2>&1; echo "motion e5c5 $f: exit $?" >> $O/done.txt; done ) &
( node tools/net/net.mjs check e5c5 --build $ENC_DIST --all > $O/net.txt 2>&1; echo "net e5c5: exit $?" >> $O/done.txt ) &
wait; echo "ALL $(date)" >> $O/done.txt
