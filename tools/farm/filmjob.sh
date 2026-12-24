#!/bin/bash
# filmjob.sh <chapter> <screen>:<film>:<from>:<to>:<part> [...] : the pieces one of the farm's machines films, each in a page of its own, side by side (film.py asks; filmpart.mjs records). At half the card's size, every second picture: what a judge of a picture needs; how a thing MOVES is judged from the card's
K=$1; shift; O=$FARM_OUT/film; mkdir -p "$O"; export OUTW=0 BLIND=1 SHOT=3 EVERY=${EVERY:-2}
for x in "$@"; do IFS=: read -r s f a b n <<< "$x"; ( [ "$s" = desk ] && export DESK=1 DPR=${DDPR:-0.5} || export DPR=${PDPR:-1.0052}; for go in 1 2; do FROM=$a TO=$b PART=$n node farm-with/filmpart.mjs "$O" "$K:$f" 2>&1 | cut -c1-700; [ -f "$O/$K/$f-$s-p$n.json" ] && break; rm -f "$O/$K/$f-$s-p$n".*; done ) & done; wait
B=0; for x in "$@"; do IFS=: read -r s f a b n <<< "$x"; [ -f "$O/$K/$f-$s-p$n.json" ] || { echo "NOT MADE: $x"; B=1; }; done; exit $B
