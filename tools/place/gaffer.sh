#!/bin/bash
# gaffer.sh "<chapter[:place.hour,..]> ..." [folder] · A SCENE'S LIGHTING DESIGN, FROM THE MOOD TO THE GAME'S SHEETS, ON THE CARD (Chad's R358; tools/place/gaffer.py says how): the lamps hung (PLAN=0: as they stand in tools/place/gaffer/<chapter>.json), each design's light worked out in Blender (LANES side by side), its chapters packed again, home.tar with what is new.
#   PACK=1: packed again only (a group's strength or colour, the shade, the mood's own numbers: nothing to work out)
. /root/env.sh; cd /root/enc; O=${2:-/root/film3}; T0=$(date +%s); export O F=$O BPY=${BPY:-/root/bpyenv/bin/python} SPP=${SPP:-160}
[ -z "$PACK" ] || for c in $1; do REMOOD=1 $BPY tools/place/gaffer.py ${c%%:*} 2>&1 | grep "rror"; done
if [ -z "$PACK" ]; then [ "$PLAN" = 0 ] || echo $1 | tr ' ' '\n' | xargs -P 8 -I{} bash -c 'IFS=: read c w <<< "{}"; $BPY tools/place/gaffer.py $c ${w//,/ } 2>&1 | grep -v "WARNING\|^$" | cut -c1-330'; echo "$(( $(date +%s) - T0 ))s the lamps hung"
one() { IFS='|' read c k <<< "$1"; GAFFER="tools/place/gaffer/$c.json|$k" $BPY tools/stage/filmroom.py "$O/$c" "${k%%[.+]*}" $SPP 1 2>&1 | grep "GAFFER\|rror" | cut -c1-420; }; export -f one
for q in $1; do IFS=: read c w <<< "$q"; python3 -c "
import json,sys; J=json.load(open('tools/place/gaffer/$c.json')); w='$w'.split(',') if '$w' else []
print('\n'.join('$c|'+k for k in J if not w or k in w))"; done | xargs -P ${LANES:-5} -d '\n' -I{} bash -c 'one "{}"'; echo "$(( $(date +%s) - T0 ))s worked out"; fi
NOBUILD=1 bash tools/place/filmtry.sh "$(echo $1 | tr ' ' '\n' | cut -d: -f1 | sort -u | tr '\n' ' ')" "$O" 2>&1 | grep "design\|rror\|DONE\|NOT WORKED"; echo "$(( $(date +%s) - T0 ))s GAFFER_DONE"
