#!/bin/bash
# hd.sh <chapter> <file> <out name> <films...> : the newest motion check (this project's own, with the reading of a head thrown round), desktop, only these films
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; cd /home/user/Encounters; C=$1; F=$2; O=$3; shift 3
PLAIN=1 CH=$C FRAME=$FR QUICK=1 PAGES=${PAGES:-2} ENC_DIST=$(ls -d /home/user/e55-s2*a | tail -1) CHFILE=$F OUT=$W/run/$O.json timeout 900 node tools/filmcheck/filmcheck.mjs "$@" > $W/run/$O.txt 2>&1; echo "DONE" >> $W/run/$O.txt
