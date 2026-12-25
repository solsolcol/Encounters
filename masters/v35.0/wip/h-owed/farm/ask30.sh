#!/bin/bash
# MAIN's three questions of hand/28 on build 230: the card after the opening to the bit (before and after, a phone's page and a desktop's); Continue on the real clock (a late body, a slow phone, the bag open, a window up), before and after
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; OLD=/root/farm/w/build-230/dist
python3 -I tools/farm/farm.py ask \
 "the opening's card to the bit" "cp farm-with/opencard.mjs .; for s in phone desk; do d=; [ \$s = desk ] && d=desk; ENC_DIST=$OLD node opencard.mjs \$FARM_OUT/a-\$s e5c5 \$d; node opencard.mjs \$FARM_OUT/b-\$s e5c5 \$d; n=0; for f in \$FARM_OUT/a-\$s/*; do cmp -s \$f \$FARM_OUT/b-\$s/\$(basename \$f) || { n=\$((n+1)); [ \$n -lt 6 ] && echo \"not the same: \$s \$(basename \$f)\"; }; done; echo \"\$s: \$n of \$(ls \$FARM_OUT/a-\$s | wc -l) not the same\"; done" \
 "continue on the real clock, after" "cp farm-with/late.mjs .; node late.mjs \$FARM_OUT/late /root/farm/out/25030643-HOWEDfinale/02/e5c5/play-small-A/result.json" \
 "continue on the real clock, before" "cp farm-with/late.mjs .; ENC_DIST=$OLD node late.mjs \$FARM_OUT/late /root/farm/out/25030643-HOWEDfinale/02/e5c5/play-small-A/result.json" \
 --patch $K/w7/all.patch --with $K/w7/opencard.mjs,$K/w7/late.mjs --mins 40 --rank 0 --on card2 --by H-OWED-card2
