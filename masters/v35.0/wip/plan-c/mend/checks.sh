#!/bin/sh
# checks.sh · my mended chapters laid in a throwaway copy of the source (hard links; the changed files are new files), and the build's own scans over it
R=/home/user/Encounters; T=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend/tree; rm -rf /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend/tree; mkdir -p $T; cp -al $R/src $R/shell.html $R/build.py $T/
for f in /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend/new/*.js; do k=$(basename $f .js); case $k in ch*) d=src/chapters;; e2*) d=src/chapters/e2;; e3*) d=src/chapters/e3;; esac; rm -f $T/$d/$k.js; cp $f $T/$d/$k.js; done
cd $R; NAMESCAN_ROOT=$T nice -n 5 node tools/namescan.mjs 2>&1 | tail -4 | cut -c1-240
for p in dupfuncs usebefore undefscan; do echo "== $p"; for f in /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend/new/*.js; do nice -n 5 node tools/probes/$p.mjs $f 2>&1 | grep -v "^ok\|^$" | head -4 | cut -c1-220; done; done
echo CHECKS DONE
