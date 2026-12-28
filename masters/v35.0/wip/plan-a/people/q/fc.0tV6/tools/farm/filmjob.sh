#!/bin/bash
# filmjob.sh <chapter> <phone|desk> <seconds between stills, or 0 for the moving film at 15 pictures a second> <film>=<from>-<to>#<part> ... : what ONE of the farm's machines films, one film after the other in one page (film.py asks it; filmpart.mjs films). One page: two side by side gain a tenth, four nothing
K=$1 S=$2; export STILL=$3; shift 3; . farm-with/encoder.sh; O=$FARM_OUT/film; mkdir -p "$O"; export OUTW=0 BLIND=1 SHOT=3; [ "$STILL" = 0 ] && export EVERY=2; if [ "$S" = desk ]; then export DESK=1 DPR=1; else export DPR=2; fi
have() { local f=${1%%=*} n=${1##*#}; [ -f "$O/$K/$f-$S-p$n.json" ]; }
for go in 1 2 3; do L=(); for x in "$@"; do have "$x" || L+=("$K:$x"); done; [ ${#L[@]} = 0 ] && break; node farm-with/filmpart.mjs "$O" "${L[@]}" 2>&1 | grep -v "ALL DONE\|STANDS READY" | cut -c1-420; done      # (a page lost on the way: what is missing once more, in a new browser)
B=0; for x in "$@"; do have "$x" || { echo "NOT MADE: $x"; B=1; }; done; exit $B
