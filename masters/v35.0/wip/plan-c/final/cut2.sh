#!/bin/bash
# cut2.sh · the final diffs out of p/: each chapter's own, the guard's allowances (allow.diff), and all13.diff; tried on the project's tree
F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/final; cd $F/p; git add -A -N .; K="ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c5"; : > $F/all13.diff
for k in $K; do case $k in ch*) p=src/chapters/$k.js;; e2*) p=src/chapters/e2/$k.js;; e3*) p=src/chapters/e3/$k.js;; esac
  git diff -- $p masters/up/$k tools/net/allow/$k-mend.json tools/filmcheck/$k > $F/$k.diff; cat $F/$k.diff >> $F/all13.diff; echo "$k $(sha1sum $p | cut -c1-12) $(wc -c < $F/$k.diff) bytes $(grep -c '^+++ ' $F/$k.diff) files"; done
git diff -- docs/inventory/allow.json > $F/allow.diff; cat $F/allow.diff >> $F/all13.diff; cd /home/user/Encounters && git apply --check $F/all13.diff && echo "all13 lays on $(git log -1 --format=%h): $(wc -c < $F/all13.diff) bytes, $(grep -c '^+++ ' $F/all13.diff) files"
