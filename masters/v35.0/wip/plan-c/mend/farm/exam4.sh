#!/bin/bash
# exam3.sh · the seven chapters changed since (or failed by an older examiner), once more by real taps, on the files that go in
F=$(dirname "$(readlink -f "$0")"); cd /home/user/Encounters
p() { echo "for k in $1; do NODRAW=1 timeout 900 node tools/exam/exam.mjs \$k --screens phone --only play-phone-A --out \$FARM_OUT; done"; }
exec python3 -I tools/farm/farm.py ask "final e3c1" "$(p 'e3c1')" --patch $F/exam13c.patch --mins 32 --rank 4 --on card2 --by PLAN-C
