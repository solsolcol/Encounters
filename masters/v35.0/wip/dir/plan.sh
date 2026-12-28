#!/bin/bash
# plan.sh <film: intro|fence|turn|endA..> <the table's name: open|fence|turn|endA..>: the storyboard by numbers, phone and desktop (20 s, no card)
cd /tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree; CHFILE=src/chapters/e5/e5c4.js ENC_DIST=${D:-/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/dist} timeout 200 node tools/films/plan.mjs e5c4 $1 $2
