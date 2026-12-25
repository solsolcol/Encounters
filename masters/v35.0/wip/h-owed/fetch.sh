#!/bin/bash
# fetch.sh <letter> : waits until the card's machine has sent that job's results home, then unpacks them here
K=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed; J=$1; U=$(python3 -I -c "import json;print(json.load(open('$K/links.json'))['$J'])"); mkdir -p $K/res
for i in $(seq 1 340); do C=$(curl -s -o /dev/null -w '%{http_code}' -r 0-0 "$U"); case $C in 200|206) break;; esac; sleep 20; done
case $C in 200|206) ;; *) echo "$J did not come ($C)"; exit 1;; esac
curl -sSf --retry 5 -o $K/res/$J.tar "$U" && tar xf $K/res/$J.tar -C $K/res && rm $K/res/$J.tar; date -u +%H:%M:%S; ls $K/res/$J | tr '\n' ' '; echo; cat $K/res/$J/summary.txt | cut -c1-260
