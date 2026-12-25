#!/bin/bash
# run.sh <chapter> <file> <dist> <tag> <who,who> <hash 0|1> <films...>: where those people's joints are, picture by picture, as they are drawn, with that engine
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people; C=$1; F=$2; D=$3; T=$4; W=$5; H=$6; shift 6; cd $P/loc; w="['${W//,/\',\'}']"
case $C in e5*) n=$(printf "'%s'," "$@"); (echo "const HASH = !!$H, WHO = $w, NAMES = [$n];"; cat $P/net/head.js $P/net/film.js) > $P/net/$C-$T.js; CH=$C CHFILE=$F ENC_DIST=$D FRAME=phone timeout 900 node tools/filmcheck/ask.mjs $P/net/$C-$T.js > $P/net/$C-$T.json 2>$P/net/$C-$T.err;;
*) for f in "$@"; do (echo "const HASH = !!$H, WHO = $w;"; cat $P/net/head.js; sed "s/FILMNAME/$f/g" $P/net/play.js) > $P/net/$C-$T-$f.js; CH=$C CHFILE=$F ENC_DIST=$D FRAME=phone timeout 900 node tools/filmcheck/ask.mjs $P/net/$C-$T-$f.js > $P/net/$C-$T-$f.json 2>$P/net/$C-$T-$f.err; done;; esac; echo "$C $T done $(ls -la $P/net/$C-$T*.json | awk '{s+=$5} END {print s}')"
