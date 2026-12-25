#!/bin/bash
# chapter 2 as it is today (no Continue mend): is "Look at him with your Spirit Vision" as hard to come to there?
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters
python3 -I tools/farm/farm.py ask "today: played e5c2" "export NODRAW=1; node tools/exam/exam.mjs e5c2 --screens phone --lanes 1 --only play-phone-A --out \$FARM_OUT | tail -n 14; node tools/exam/exam.mjs e5c2 --screens phone --lanes 2 --only from-phone-safe --out \$FARM_OUT | tail -n 40" --patch $K/exam/exam-tools.patch --mins 40 --rank 2 ${ON:+--on $ON} --by H-OWED-c2today
