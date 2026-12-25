#!/bin/sh
# getf.sh <address> : a tar of the final run into fin/
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city; for i in 1 2 3 4 5 6 7 8; do curl -sSf "$(sed -n ${1}p $H/links.txt)" -o $H/f$1.tar 2>/dev/null && break; sleep 3; done; tar xf $H/f$1.tar -C $H/fin && rm -f $H/f$1.tar; ls $H/fin | wc -l
