#!/bin/sh
# fl.sh <out> <film> [film ...]: one film at a time, each result written as it comes
cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion; O=$1; shift; : > $O; for f in "$@"; do python3 m.py films $f | grep -v "^ms" >> $O; done; echo DONE >> $O
