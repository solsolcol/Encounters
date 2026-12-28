#!/bin/bash
# vread.sh <tag>: what vall found
cd /root/pla/out; for i in $(seq 1 ${W:-20}); do [ -f fc-$1.done ] && break; sleep 2; done; [ -f fc-$1.done ] && echo ALL DONE || echo "still at it: $(ls fc-$1-*.log | wc -l)"; grep -E " frames, |DID NOT|ERRORS" fc-$1-*.log | sed 's/^fc-[a-z0-9]*-//' | awk '{print $1,$3,$7,$8,$9,$10}' | cut -c1-90; grep -E "^ +(NEW|known) " fc-$1-*.log | sed 's/^fc-[a-z0-9]*-//' | cut -c1-150 | head -${L:-40}
