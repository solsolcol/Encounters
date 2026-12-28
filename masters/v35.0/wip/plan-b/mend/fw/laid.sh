#!/bin/bash
# laid.sh <chapter> : its whole difference laid on this tree, once (several jobs of one ask may share a tree)
k=$1; e=src/chapters/${k:0:2}/$k.js; want=$(grep "^$k " farm-with/sums.txt | cut -d' ' -f2); have() { sha1sum $e | cut -c1-12; }
for i in 1 2 3 4 5 6; do [ "$(have)" = "$want" ] && { echo "mended: $want"; exit 0; }; mkdir /tmp/laying-$k-$(basename $PWD) 2>/dev/null && { git apply farm-with/$k.diff 2>/dev/null; rmdir /tmp/laying-$k-$(basename $PWD); }; sleep 3; done; [ "$(have)" = "$want" ] && { echo "mended: $want"; exit 0; }; echo "NOT LAID: $(have), not $want"; exit 1
