#!/bin/sh
# mk.sh: my copy of the parts laid again from the shared base, my changes on it, the chapter assembled, both scans, and the patch
F=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames; S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd /home/user/Encounters; rm -rf $F/parts; cp -r $S/ag/base $F/parts
python3 $F/fix.py $F/parts > $F/mk.log 2>&1 && python3 $F/fix2.py $F/parts >> $F/mk.log 2>&1 || { tail -4 $F/mk.log; exit 1; }
[ -f $F/fix3.py ] && { python3 $F/fix3.py $F/parts >> $F/mk.log 2>&1 || { tail -4 $F/mk.log; exit 1; }; }
rm -f $F/e5c5.js; ENC_PARTS=$F/parts python3 -I masters/v33.0/assemble.py --out $F/e5c5.js 2>&1 | cut -c1-300 | head -8; [ -f $F/e5c5.js ] || exit 1
node --check $F/e5c5.js && echo "syntax whole"; node tools/clashscan.mjs $F/e5c5.js 2>&1 | tail -1 | cut -c1-200; node tools/swallowscan.mjs $F/e5c5.js 2>&1 | tail -1 | cut -c1-200
(cd $S/ag && diff -ru base frames/parts > $F/patch.diff); grep -c "^[-+][^-+]" $F/patch.diff
