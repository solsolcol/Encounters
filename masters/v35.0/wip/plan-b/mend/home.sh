#!/bin/bash
# home.sh <ask> <st folder> : whatever of an ask has ended is brought home, its pictures laid flat in st/<folder>
P=$(cd "$(dirname "$0")" && pwd); cd /home/user/Encounters; mkdir -p $P/st/$2
FARMDIR=$P/farm timeout 110 python3 -I tools/farm/farm.py files $1 ${3:+"$3"} 2>&1 | grep -v "^ *$" | cut -c1-160 | tail -n 14
find $P/farm/$1 -name "*.jpg" -path "*shots*" -exec ln -f {} $P/st/$2/ \; ; ls $P/st/$2 | wc -l
