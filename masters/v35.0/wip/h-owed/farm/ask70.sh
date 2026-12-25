#!/bin/bash
# CHAPTER 1'S LAMP IN THE OLDER 23: three moments a chapter, a phone and a desktop, with it and without: a job a chapter
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; K=$S/ag/h-owed; export FARMDIR=$S/ag/h-farm/farm; cd /home/user/Encounters; A=()
for c in ${KEYS:-ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e4c1 e4c2 e4c3 e4c4 e4c5 e5c1 e5c2 e5c3 e5c4}; do A+=("lamp three: $c" "DPR=2 node waystest.mjs $c --lamp --three --out \$FARM_OUT/$c; DPR=1.5 node waystest.mjs $c --lamp --three --desk --out \$FARM_OUT/$c"); done
python3 -I $K/w9/mklamp.py; python3 -I tools/farm/farm.py ask "${A[@]}" --patch $K/exam/lamp-tool.patch --mins 75 --rank ${RANK:-3} ${ON:+--on $ON} --by H-OWED-lamp3
