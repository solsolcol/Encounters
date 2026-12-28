cd /home/user/Encounters; W=/tmp/claude-0/s/917798009212/scratchpad/ag/lens; P=$W/OUT/lens-engine.diff
(node tools/net/net.mjs farm --by LENS --patch $P > $W/f-net.log 2>&1; echo END $? >> $W/f-net.log) &
sleep 25; (python3 -I tools/farm/farm.py check --patch $P --by LENS > $W/f-check.log 2>&1; echo END $? >> $W/f-check.log) &
sleep 25; (python3 -I tools/farm/farm.py harness all --patch $P --by LENS > $W/f-harness.log 2>&1; echo END $? >> $W/f-harness.log) &
wait
