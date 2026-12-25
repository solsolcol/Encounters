#!/bin/sh
# get.sh <address number> : a tar of pictures home, into pic/
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city; mkdir -p $H/pic; for i in 1 2 3 4 5 6 7 8 9 10; do curl -sSf "$(sed -n ${1}p $H/links.txt)" -o $H/t$1.tar 2>/dev/null && break; sleep 2; done; tar xf $H/t$1.tar -C $H/pic && rm -f $H/t$1.tar; ls $H/pic | wc -l
