#!/bin/bash
# chrome.sh : three chapters read in a real browser and in plain Node on this machine: the same rows
cd /home/user/Encounters; export CHROMIUM_PATH=/opt/pw-browsers/chromium ENC_DIST=/home/user/e55-s245a
for c in "e3c2 phone" "ch1 desk" "e2c5 desk"; do set -- $c; unset FRAME; [ $2 = phone ] && export FRAME=phone
  OUT=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex2/$1-$2-node.json PLAIN=1 PAGES=2 CH=$1 timeout 600 node tools/filmcheck/filmcheck.mjs > /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex2/$1-$2-node.txt 2>&1; OUT=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex2/$1-$2-chrome.json QUICK=1 BROWSER=1 PAGES=2 CH=$1 timeout 900 node tools/filmcheck/filmcheck.mjs > /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex2/$1-$2-chrome.txt 2>&1
  echo "$c: $(tail -n 1 /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex2/$1-$2-chrome.txt | cut -c1-90) | Node against Chrome: $(python3 -I /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex/same.py /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex2/$1-$2-node.json /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/ex2/$1-$2-chrome.json | tail -n 3 | tr '\n' ' ' | cut -c1-300)"; done
echo CHROME DONE
