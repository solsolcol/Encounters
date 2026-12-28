#!/bin/bash
# a way tried here for a while, one after another: try.sh <seconds> <screen> <way>...
cd /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/run; T=$1; SC=$2; shift 2
for w in "$@"; do ENC_DIST=${D:-/home/user/e55-s242a} CHROMIUM_PATH=/opt/pw-browsers/chromium NODRAW=1 timeout $T node tools/exam/broken.mjs e5c5 --what $w --screens $SC --lanes 1 --out out > $w-$SC.txt 2>&1; echo EXIT $? >> $w-$SC.txt; done
