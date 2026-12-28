#!/bin/bash
# b.sh : assemble e5c3, build here quietly, the two big single files let go
S=/tmp/claude-0/s/917798009212/scratchpad; M=$S/ag/heads2; cd $M/${T:-t270}; python3 -I tools/assemble.py --chapter ${1:-e5c3} 2>&1 | tail -1 | cut -c1-200; rm -rf dist.refused; ENC_NOZIP=1 ENC_DISTLINK=1 nice npm run build > $M/w/build.log 2>&1; grep -n "REFUSED\|Error:" $M/w/build.log | cut -c1-300; tail -1 $M/w/build.log | cut -c1-200; rm -f hellnote.html wrapped.html
