#!/bin/bash
# carryloop.sh: carry7.sh until it went out (another's git may hold the lock for a moment), four times at the most
W=/tmp/claude-0/s/917798009212/scratchpad/ag/him/w; for i in 1 2 3 4; do bash $W/carrylab7.sh > $W/carrylab.log 2>&1; grep -q "ASKED" $W/carrylab.log && break; sleep 8; done; date -u +%H:%M:%S >> $W/carrylab.log
