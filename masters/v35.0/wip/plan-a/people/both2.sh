#!/bin/bash
# both.sh <chapter> <file as it is> <file with the word> : the motion check of the phone's screen over both, one after the other; the rows kept in loc/fc/rows/<chapter>-{old,new}.json
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people; mkdir -p $P/loc/fc/rows; cd $P/loc; D=${DIST:-$P/loc/dist}
for v in old new; do f=$2; [ $v = new ] && f=$3; FRAME=phone CH=$1 CHFILE=$f PLAIN=1 PAGES=2 ENC_DIST=$D nice -n 5 timeout 600 node tools/filmcheck/filmcheck.mjs > $P/loc/fc/$1-$v-phone.txt 2>&1; L=tools/filmcheck/$1/last-phone.json; [ $1 = e5c5 ] && L=tools/filmcheck/last-phone.json; cp $L $P/loc/fc/rows/$1-$v.json; echo "$1 $v $(tail -n 1 $P/loc/fc/$1-$v-phone.txt | cut -c1-90)"; done; echo DONE-$1
