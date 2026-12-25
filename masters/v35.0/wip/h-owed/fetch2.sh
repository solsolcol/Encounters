#!/bin/bash
# fetch2.sh <h|n|f> [seconds]: waits for a result of the second round, unpacks it to res2/<letter>
K=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed; L=$(python3 -I -c "import json;print(json.load(open('$K/links2.json'))['$1'])"); T=$(date +%s)
while :; do C=$(curl -s -o /dev/null -w '%{http_code}' -r 0-0 "$L"); case $C in 200|206) break;; esac; [ $(( $(date +%s) - T )) -ge ${2:-300} ] && { echo "not there yet ($C) $(date -u +%H:%M:%S)"; exit 1; }; sleep 8; done
mkdir -p $K/res2/$1 && curl -sSf -o $K/res2/$1.tar "$L" && tar xf $K/res2/$1.tar -C $K/res2/$1 && date -u +%H:%M:%S && ls $K/res2/$1
