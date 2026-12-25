#!/bin/bash
# ask.sh <label> <spec:screen> ...   each a machine of its own
cd /home/user/Encounters; F=$(dirname "$(readlink -f "$0")"); L=$1; shift; A=(); W="$F/see.mjs,$F/mk.py,$F/finds.py"
for q in "$@"; do s=${q%%:*}; v=${q##*:}; A+=("$L $s $v" "python3 -I farm-with/mk.py | tail -1 && node farm-with/see.mjs farm-with/s_$s.json $v"); case ",$W," in *",$F/s_$s.json,"*) ;; *) W="$W,$F/s_$s.json";; esac; done
FARMDIR=$F/../../farm python3 -I tools/farm/farm.py ask "${A[@]}" --with "$W" --by PLAN-C --mins 25 --on github
