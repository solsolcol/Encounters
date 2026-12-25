#!/bin/bash
# the net of e4c5 once more with its row, over the tip (build 244 is live)
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; cd /home/user/Encounters
exec python3 -I tools/farm/farm.py ask "net e4c5 its row" "node tools/net/net.mjs check e4c5" --patch $P/final/e4c5-net-row.diff --mins 40 --by PLAN-B-net --rank 2 --on github --build 244 --keep
