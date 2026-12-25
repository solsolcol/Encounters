#!/bin/bash
# cut.sh · every chapter's own final diff out of the private repository p/ (the chapter's file, its parts, its row for the net, its motion lists): final/<key>.diff, each laid alone on the project's tree and tried
F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/final; cd $F/p; git add -A -N .
for k in ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c5; do case $k in ch*) p=src/chapters/$k.js;; e2*) p=src/chapters/e2/$k.js;; e3*) p=src/chapters/e3/$k.js;; esac
  git diff -- $p masters/up/$k tools/net/allow/$k-mend.json tools/filmcheck/$k > $F/$k.diff
  (cd /home/user/Encounters && git apply --check $F/$k.diff 2>&1 | head -1); echo "$k $(git show HEAD:$p | sha1sum | cut -c1-12) $(sha1sum $p | cut -c1-12) $(wc -c < $F/$k.diff) bytes $(grep -c '^+++ ' $F/$k.diff) files"; done
