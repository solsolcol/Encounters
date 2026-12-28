#!/bin/bash
# whole2.sh <chapter> : the same mended chapter: the net against the build as it is, who and what is seen less than half as long, and that nothing is gone
k=$1; O=${FARM_OUT:-/tmp}; e=src/chapters/${k:0:2}/$k.js; bash farm-with/laid.sh $k || exit 1; mkdir -p $O/b/assets; for f in $ENC_DIST/*; do [ "$(basename $f)" = assets ] || cp -r $f $O/b/; done; for f in $ENC_DIST/assets/*; do ln -s $f $O/b/assets/$(basename $f); done; n=$(basename $ENC_DIST/assets/$k.*.js); rm -f $O/b/assets/$n; cp $e $O/b/assets/$n
[ -f farm-with/$k-lists.diff ] && git apply farm-with/$k-lists.diff; AL=farm-with/allow9.json; [ -f tools/net/allow/$k-1.json ] && AL=$AL,tools/net/allow/$k-1.json
timeout 1500 node tools/net/net.mjs against $k --build $O/b --from $ENC_DIST --allow $AL --words 170 > $O/net.txt 2>&1; a=$?; grep -v "allows nothing any more" $O/net.txt | tail -n 60 | cut -c1-300; echo "NET EXIT $a"
timeout 1200 node tools/net/seen.mjs $k --new $e --build $ENC_DIST > $O/seen.txt 2>&1; b=$?; tail -n 16 $O/seen.txt | cut -c1-190; echo "COUNT EXIT $b"
timeout 900 node tools/inventory.mjs $k --run --brief > $O/inv.txt 2>&1; c=$?; tail -n 8 $O/inv.txt | cut -c1-260; echo "INVENTORY EXIT $c"; rm -rf "$O/b"
