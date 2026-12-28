#!/bin/bash
# THE FINALE'S LAST EXAM, at MAIN's word only: bash last-exam.sh <the commit of the last build> [<build number>]. All on GitHub's free machines, ten jobs at once, nothing drawn but the pictures by every way in.
#   1 to 3  the chapter whole on three screens: from the title by real taps to each of its four endings; a Continue from every save its play writes; the same sitting twice
#   4       come in from the chapter before (episode 5 chapter 4 played to its end, then on)
#   5       each ending seen after another one, beside itself seen alone
#   6, 7    by every way in, by numbers (each way, every ending, every save's card, phone and desktop); and drawn
#   8 to 10 the HUD's whole net in four parts (its stillness only on a card: `hud motion`), the windows on their pages
# The build's own suite (66 harnesses) runs with the build by itself: its words are `farm.py builds`.
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; C=${1:?which commit?}; A=()
P=$K/w8/last.patch; cat $K/exam/exam-tools.patch > $P; git show $C:waystest.mjs | grep -q "const SAVES" || cat $K/hand/24-ways-endings.diff >> $P
for s in phone small desktop; do A+=("last: finale whole, $s" "NODRAW=1 node tools/exam/exam.mjs e5c5 --screens $s --lanes 3 --out \$FARM_OUT | tail -n 60"); done
A+=("last: in from the chapter before" "export NODRAW=1; node tools/exam/exam.mjs e5c4 --screens phone --lanes 1 --only play-phone-A --out \$FARM_OUT | tail -n 6; node tools/exam/exam.mjs e5c5 --screens phone --lanes 1 --only in-phone --out \$FARM_OUT | tail -n 12")
A+=("last: an ending after another" "NODRAW=1 node tools/exam/exam.mjs e5c5 --screens phone --lanes 2 --only again --pairs BA,CB,DC,AD --out \$FARM_OUT | tail -n 40")
A+=("last: every way in, by numbers" "export NODRAW=1; a=0; node waystest.mjs e5c5 --out \$FARM_OUT/w1 || a=1; node waystest.mjs e5c5 --endings --out \$FARM_OUT/w2 || a=1; node waystest.mjs e5c5 --card --out \$FARM_OUT/w3 || a=1; node waystest.mjs e5c5 --card --desk --out \$FARM_OUT/w4 || a=1; exit \$a")
A+=("last: every way in, drawn" "node waystest.mjs e5c5 --out \$FARM_OUT/w")
for h in "planted,rewrite,bars" "states" "phone,windows,realpage"; do A+=("last: the HUD's net, $h" "HUD_ONLY=$h node runtests.mjs hud"); done
echo "${#A[@]} words, $((${#A[@]}/2)) jobs on $C"; [ "$DRY" = 1 ] && { printf '%s\n' "${A[@]}" | cut -c1-170; exit 0; }
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $P --commit $C --mins 58 --rank 0 --on github --by H-OWED-last
