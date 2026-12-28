#!/bin/bash
export FARMDIR=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-farm/farm; cd /home/user/Encounters; A=$1; O=$2
timeout 3000 python3 -I tools/farm/farm.py wait $A > $O 2>&1; echo WAIT_EXIT $? >> $O
