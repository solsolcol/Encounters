cd /home/user/Encounters; P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend
for k in e4c1 e5c2 e5c3 e4c3 e4c4 e4c5 e5c1; do timeout 400 node tools/inventory.mjs $k --run --dist $P/dist8 > $P/inv8-$k.txt 2>&1; echo "$k EXIT $?" >> $P/inv8-$k.txt; done; echo done > $P/inv8.done
