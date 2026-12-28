#!/bin/bash
# plans.sh [film:table ...]: the storyboards by numbers, one after another, each written to plan/<film>.txt
S=/tmp/claude-0/s/917798009212/scratchpad; for f in ${@:-intro:open fence:fence turn:turn endA:endA endB:endB endC:endC endD:endD}; do bash $S/ag/dir/plan.sh ${f%%:*} ${f##*:} > $S/ag/dir/plan/${f%%:*}.tmp 2>&1; mv $S/ag/dir/plan/${f%%:*}.tmp $S/ag/dir/plan/${f%%:*}.txt; done; echo ALL $(date -u +%H:%M:%S)
