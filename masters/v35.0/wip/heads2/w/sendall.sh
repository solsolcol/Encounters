#!/bin/bash
# sendall.sh : every change of my copy (text) as one packed diff over its commit, through my next address; prints the link
S=/tmp/claude-0/s/917798009212/scratchpad; M=$S/ag/heads2; cd $M/${T:-t270}; git add -N . ':!node_modules' ':!dist' ':!dist.refused' 2>/dev/null; git diff --binary HEAD -- . ':!node_modules' ':!assets/*.glb' ':!dist' ':!dist.refused' ':!tools/net/*.json.gz' | xz -9 > $M/w/all.diff.xz; $S/heads2-private/put.sh $M/w/all.diff.xz
