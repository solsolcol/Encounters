#!/bin/bash
# films.sh <chapter.js|-> <out> [N] : stills spread over every film and ending of e5c4, a phone and a desktop, of the tip's build with that chapter in its place
. /root/env.sh; cd /root/road/enc; [ "$1" != - ] && export CHFILE=/root/road/$1; export ENC_DIST=/root/road/old N=${3:-12}; O=/root/road/$2; mkdir -p $O
for k in "opening fence turn" "A B" "C D"; do n=$(echo $k | tr ' ' '-'); (OUT=$O/p setsid nohup node tools/gpu/hsame.mjs e5c4 $k > $O/phone-$n.log 2>&1 &); (DESK=1 OUT=$O/d setsid nohup node tools/gpu/hsame.mjs e5c4 $k > $O/desk-$n.log 2>&1 &); done
