#!/bin/bash
# the net on the tip (build 243) with the gaze's one line, for the two chapters whose last changes came after my last net
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b; export FARMDIR=$P/farm; cd /home/user/Encounters
exec python3 -I tools/farm/farm.py ask "net e4c5 gaze" "node tools/net/net.mjs check e4c5" "net e5c1" "node tools/net/net.mjs check e5c1" --patch $P/final/extra-e4c5-gaze.diff --mins 40 --by PLAN-B-net --rank 2 --on card2 --keep
