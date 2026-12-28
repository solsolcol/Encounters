#!/bin/bash
# one.sh <chapter> <file> <tag> : the phone's motion check of one file with the engine being tried (loc/dist2); rows kept as loc/fc/rows/<chapter>-<tag>.json
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people; cd $P/loc; T=$(mktemp -d $P/q/fc.XXXX); cp -al tools $T/tools; for x in *; do [ -e $T/$x ] || ln -s $P/loc/$x $T/$x; done; cd $T
FRAME=${SCR:-phone} CH=$1 CHFILE=$2 PLAIN=1 PAGES=2 ENC_DIST=$P/loc/dist2 nice -n 5 timeout 600 node tools/filmcheck/filmcheck.mjs > $P/loc/fc/$1-$3-${SCR:-phone}.txt 2>&1; L=tools/filmcheck/$1/last-phone.json; [ "${SCR:-phone}" = phone ] || L=tools/filmcheck/$1/last.json; cp $L $P/loc/fc/rows/$1-$3.json; echo "$1 $3 ${SCR:-phone} $(tail -n 1 $P/loc/fc/$1-$3-${SCR:-phone}.txt | cut -c1-90)"; rm -rf "$T"
