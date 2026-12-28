#!/bin/bash
# quick.sh: everything joined, packed, pushed by the farm; says the commit and the ask, for take.sh on the machine
H=/tmp/claude-0/s/917798009212/scratchpad/ag/him; bash $H/w/whole7.sh 2>&1 | tail -n 1; bash $H/w/carry7.sh | grep -o "[0-9]*-HIM"; cd /home/user/Encounters; git log -30 --format='%H %s' | grep "by HIM (himall)" | head -1 | cut -c1-40; date -u +%H:%M:%S
