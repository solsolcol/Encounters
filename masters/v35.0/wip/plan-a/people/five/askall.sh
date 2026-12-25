#!/bin/bash
# askall.sh <name> <patch> <chapters...>: their motion checks on both screens, on GitHub's machines, the rows kept
cd /home/user/Encounters; N=$1; PT=$2; shift 2; L=("$@"); set --; for c in "${L[@]}"; do for s in phone desk; do F=""; [ $s = phone ] && F="FRAME=phone "; set -- "$@" "$N $c $s" "${F}PLAIN=1 CH=$c node tools/filmcheck/filmcheck.mjs; mkdir -p \$FARM_OUT; for f in tools/filmcheck/$c/last*.json; do cp \$f \$FARM_OUT/$c-$s-\$(basename \$f); done; true"; done; done
timeout 110 python3 -I tools/farm/farm.py ask "$@" --patch $PT --mins 30 --by PLAN-A --rank 2 --on github --no-wait 2>&1 | grep ASKED | cut -c1-120
