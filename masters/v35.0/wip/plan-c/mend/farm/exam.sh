#!/bin/bash
# exam.sh · the thirteen mended chapters played once by real taps, on a phone, on GitHub's machines (H-OWED's player, my diffs laid)
M=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/mend; cd /home/user/Encounters
p() { echo "for k in $1; do NODRAW=1 timeout 900 node tools/exam/exam.mjs \$k --screens phone --only play-phone-A --out \$FARM_OUT; done"; }
exec python3 -I tools/farm/farm.py ask "tap ch1 ch2" "$(p 'ch1 ch2')" "tap ch3 ch4" "$(p 'ch3 ch4')" "tap ch5 e2c1" "$(p 'ch5 e2c1')" "tap e2c2 e2c3" "$(p 'e2c2 e2c3')" "tap e2c4 e2c5" "$(p 'e2c4 e2c5')" "tap e3c1 e3c2" "$(p 'e3c1 e3c2')" "tap e3c5" "$(p 'e3c5')" --patch $M/farm/exam13.patch --mins 32 --rank 4 --by PLAN-C
