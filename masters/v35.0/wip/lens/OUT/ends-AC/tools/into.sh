#!/bin/bash
# the lens becomes his eyes: the tree chapter's opening, DIR's whole copy on this machine (HIM's body in it), mine laid over a copy of it
W=$PWD/farm-with; D=/root/dir/enc; T=/root/lens/d; mkdir -p /root/lens; rm -rf /root/lens/d; cp -al $D $T; cd $T || exit 1; for f in src/main.js src/films/shots.mjs src/films/over.mjs tools/films/board.mjs; do cp $f $f.cp && mv $f.cp $f; done
cp $W/shots.mjs src/films/shots.mjs; cp $W/over.mjs src/films/over.mjs; cp $W/board.mjs tools/films/board.mjs; grep -c "listsParsed" src/main.js; for m in main.diff main6.diff; do git apply -C1 --check $W/$m 2>/dev/null && git apply -C1 $W/$m && echo "laid $m" && break; done; grep -c "sightPass\|listsParsed" src/main.js; node --check src/main.js && echo SYNTAX OK || exit 1
rm -rf dist; ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > /root/lens/d.log 2>&1; tail -n 1 /root/lens/d.log | cut -c1-160; [ -f dist/index.html ] || { grep -n "REFUSED\|Error" /root/lens/d.log | head -8 | cut -c1-300; exit 1; }
O=${FARM_OUT:-/tmp}/into; mkdir -p $O; ENC_DIST=dist OUT=$O node tools/films/board.mjs e5c4 opening with=$W/into54.js $1 2>&1 | grep -v " none " | tail -n 40 | cut -c1-260
find $O -name "*.jpg" | wc -l; find $O -name "*eyes*" -delete; [ -x /root/home.sh ] && (cd $O && /root/home.sh .)
