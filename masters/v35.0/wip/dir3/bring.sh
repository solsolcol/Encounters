#!/bin/bash
# bring.sh <ask> <name of the job, e.g. "opening phone"> <folder>: the storyboard's pictures home into w/<folder>/<film>/, its sheets laid here
S=/tmp/claude-0/s/917798009212/scratchpad; cd /home/user/Encounters; J=$(echo "$2" | tr ' ' '_'); timeout 90 python3 -I tools/farm/farm.py files $1 "$2" > /dev/null 2>&1; F=/tmp/enc-farm/$1/files/$J; O=$S/ag/dir3/w/$3; mkdir -p $O
for d in $F/board/*/; do n=$(basename $d); w=${2##* }; mkdir -p $O/$n-$w; cp -r $d. $O/$n-$w/; (cd $S/ag/dir3/try && /home/user/mpenv/bin/python tools/films/sheets.py $O/$n-$w 2>&1 | tail -1); done
