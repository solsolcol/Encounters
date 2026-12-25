#!/bin/bash
# examold.sh · the same exam on today's own files (nothing of mine laid): what is red there is not mine
F=$(dirname "$(readlink -f "$0")"); cd /home/user/Encounters
p() { echo "for k in $1; do NODRAW=1 timeout 900 node tools/exam/exam.mjs \$k --screens phone --only play-phone-A --out \$FARM_OUT; done"; }
exec python3 -I tools/farm/farm.py ask "as is e2c1 e2c3" "$(p 'e2c1 e2c3')" "as is e2c5 e3c1" "$(p 'e2c5 e3c1')" --patch $F/exam-tools.patch --mins 32 --rank 4 --by PLAN-C
