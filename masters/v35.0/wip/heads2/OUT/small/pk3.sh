#!/bin/bash
# pk3.sh : t270 whole over its commit (text as one diff, the glb files the commit lacks), and the lab's chapter file with DIR3's films beside it, for the card
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/heads2/t270; T=../w/pk; rm -rf ../w/pk; mkdir -p $T/assets; git add -N . ':!node_modules' 2>/dev/null
git diff --binary HEAD -- . ':!node_modules' ':!assets/*.glb' ':!dist' ':!dist.refused' ':!tools/net/*.json.gz' | xz -6 > $T/all.diff.xz
for f in $(git diff --name-only HEAD -- 'assets/*.glb'); do [ -f $f ] && cp $f $T/assets/; done; ls $T/assets | tr '\n' ' '; gzip -9 -c ../o270/src/chapters/e5/e5c3.js > $T/e5c3o.js.gz; tar cf ../w/pk.tar -C $T .; rm -rf ../w/pk; $S/heads2-private/put.sh $S/ag/heads2/w/pk.tar; rm -f ../w/pk.tar; git rev-parse HEAD
