#!/bin/sh
# get.sh <address number> : a tar of pictures home, into two/pic/
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city-e5c4; mkdir -p $W/pic; for i in 1 2 3 4 5 6 7 8 9 10; do curl -sSf "$(sed -n ${1}p $W/links.txt)" -o $W/t$1.tar 2>/dev/null && break; sleep 2; done; tar xf $W/t$1.tar -C $W/pic && rm -f $W/t$1.tar; ls $W/pic | wc -l; du -sh $W/pic | cut -f1
