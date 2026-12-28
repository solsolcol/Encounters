#!/bin/bash
# askpics.sh <old|new> [patch] : the five chapters' moments as stills, a job a chapter, on GitHub's machines
cd /home/user/Encounters; P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people; V=$1; set --; while read -r c L; do W=""; for m in $L; do W="$W \"$m\""; done; set -- "$@" "pics $V $c" "STILL=0.2 BLIND=1 OUTW=0 SHOT=3 DPR=2 node farm-with/filmpart.mjs \$FARM_OUT/$V $W"; done < ${M:-$P/five/moments.txt}
[ -n "$PATCH" ] && set -- "$@" --patch $PATCH; timeout 110 python3 -I tools/farm/farm.py ask "$@" --with $P/shoot/farm-with/filmpart.mjs --mins 45 --by PLAN-A-$V --rank 2 --on github --no-wait 2>&1 | grep ASKED | cut -c1-120
