#!/bin/bash
# pkp.sh : the opening's piece with Pim's face, whole over its commit, for the card
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/heads2/tp; T=../w/pkp; rm -rf $T; mkdir -p $T/assets; git add -N . ':!node_modules' 2>/dev/null; git diff --binary HEAD -- . ':!node_modules' ':!assets/*.glb' ':!dist' ':!dist.refused' ':!tools/net/*.json.gz' | xz -6 > $T/all.diff.xz; cp assets/p53pimhf.glb assets/p55zavn.glb $T/assets/; tar cf ../w/pkp.tar -C $T .; rm -rf $T; $S/heads2-private/put.sh $S/ag/heads2/w/pkp.tar; rm -f ../w/pkp.tar; git rev-parse HEAD
