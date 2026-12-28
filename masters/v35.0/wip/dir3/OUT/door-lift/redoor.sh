#!/bin/bash
# redoor.sh <commit>: the door copy on a newer tip: HEADS2's piece (if it is not in the tip), the door's (and the lift's) lines, their faces; then mkdoor.sh
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; H=$D/../heads2/OUT; cd $D/door || exit 1; git reset -q; git checkout -q -f $1 || exit 1; git clean -fdq tools masters src docs; for k in ds53d2 ds53d3 zv53d3 zv53d4 ds53l2 ds53l3 ds53l4 ds53l5 zv53l3 zv53l4 zv53l5 zv53l6; do git ls-files --error-unmatch assets/audio/$k.mp3 > /dev/null 2>&1 || rm -f assets/audio/$k.mp3 assets/audio-opus/$k.ogg; done
if git apply --check --whitespace=nowarn $H/two.diff 2>/dev/null; then git apply --whitespace=nowarn $H/two.diff && echo "HEADS2's two.diff laid"; else git apply -R --check --whitespace=nowarn $H/two.diff 2>/dev/null && echo "two.diff is in the tip" || { echo "two.diff DOES NOT APPLY"; git apply --3way --check $H/two.diff 2>&1 | tail -4; exit 1; }; fi
[ "$(sha256sum < assets/p53desmondhf.glb)" = "$(sha256sum < $H/final/p53desmondhf.glb)" ] || { cp $H/final/p53desmondhf.glb assets/.p.glb && mv assets/.p.glb assets/p53desmondhf.glb && echo "his near head laid"; }
python3 -I tools/talkland.py v31.0 $D/../voice/OUT ${2:-door} 2>&1 | tail -3 | cut -c1-200; [ -f $H/door/faces-e5c3.json ] && cp $H/door/faces-e5c3.json assets/.f.json && mv assets/.f.json assets/faces-e5c3.json
mkdir -p $D/OUT/door-lift/parts0; rm -f $D/OUT/door-lift/parts0/*.js; cp masters/v31.0/parts/*.js $D/OUT/door-lift/parts0/
$D/OUT/door-lift/mkdoor.sh
