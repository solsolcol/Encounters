#!/bin/bash
# ask.sh <name> : the farm's four checks of steps/<name>.diff; asked again if another's git holds the lock
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a; cd /home/user/Encounters
for i in 1 2 3 4 5 6; do timeout 1700 python3 -I tools/farm/farm.py check --patch $D/steps/$1.diff --keep --on github --by DESK-A > $D/steps/$1.check.txt 2>&1; r=$?; grep -q "index.lock\|not pushed" $D/steps/$1.check.txt || break; sleep 9; done; echo CHECK_EXIT $r >> $D/steps/$1.check.txt
