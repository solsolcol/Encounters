#!/bin/sh
# send.sh <n> [question.js ...] : my patch on base.txt's commit (and questions as files under tools/gpu/da/), checked on the free machines and so carried to the card's machine; says the address the machine takes it from
cd "$(dirname "$0")"; D=$PWD; N=$1; shift; sh mkdiff.sh $D/out/$N.diff masters/v33.0/parts/b_worldz_people.js masters/v33.0/parts/c_yfilm.js masters/v33.0/parts/c_zface.js src/faces/skin.mjs src/faces/lids.mjs src/faces/mix.mjs tools/face/lidatlas.py > /dev/null; cp out/$N.diff out/$N.send.diff
for q in "$@"; do rm -rf dd; mkdir -p dd/a dd/b/tools/gpu/da; cp $q dd/b/tools/gpu/da/; (cd dd; git diff --no-index a b | sed 's#b/b/#b/#g; s#a/b/#a/#g; s#a/a/#a/#g') >> out/$N.send.diff; rm -rf dd; done
(cd /home/user/Encounters && git apply --check $D/out/$N.send.diff && echo "lies") || exit 1
cd /home/user/Encounters; nohup python3 -I tools/farm/farm.py check --patch $D/out/$N.send.diff --by DESK-A > $D/farm-$N.log 2>&1 &
for i in $(seq 1 45); do grep -q "ASKED" $D/farm-$N.log 2>/dev/null && break; sleep 2; done; cat $D/farm-$N.log | cut -c1-160; cd /home/user/Encounters; A=$(ls -t tools/farm/ask/*DESKA.patch | head -1); C=$(git log -1 --format=%H -- $A); echo "bp.sh $(cat $D/base.txt) $C/$A"
