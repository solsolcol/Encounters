#!/bin/bash
K=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed; cd /home/user/Encounters
p() { echo "for k in $1; do NODRAW=1 timeout 900 node tools/exam/exam.mjs \$k --screens phone --only play-phone-A --out \$FARM_OUT; done"; }
exec python3 -I tools/farm/farm.py ask "older e2c3 e4c1" "$(p 'e2c3 e4c1')" "older e3c5 e3c3" "$(p 'e3c5 e3c3')" "older e4c5" "$(p 'e4c5')" "older ch1 ch4" "$(p 'ch1 ch4')" --patch $K/exam/exam-tools.patch --mins 30 --rank 3 --by H-OWED
