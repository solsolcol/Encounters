#!/bin/bash
# run.sh <name> [film ...] [--rebase]: the motion check on out/e4c4.<name>.js in plain Node; FRAME=phone for a phone; whole answer in out/<name>[-phone].log and .json
. /root/env.sh; E=/root/e44; cd $E/repo; n=$1; shift; t=$n${FRAME:+-$FRAME}; PLAIN=1 LIST=1 PAGES=7 CH=e4c4 ENC_DIST=/root/dist CHFILE=$E/out/e4c4.$n.js OUT=$E/out/$t.json node tools/filmcheck/filmcheck.mjs "$@" > $E/out/$t.log 2>&1; grep " NEW " $E/out/$t.log | cut -c1-200; tail -n 1 $E/out/$t.log
