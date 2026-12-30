#!/bin/bash
# the hotel's two dark endings, his own eyes' pictures, with the edges of his sight as they are and as they are now: DIR3's whole copy on this machine, mine laid over a copy of it; the PAGE is photographed (the old layers are the page's, not the picture's)
W=$PWD/farm-with; D=/root/dir3/enc; T=/root/lens/h; mkdir -p /root/lens; rm -rf /root/lens/h; cp -al $D $T; cd $T || exit 1; for f in src/main.js src/films/shots.mjs src/films/over.mjs tools/films/board.mjs; do cp $f $f.cp && mv $f.cp $f; done
cp $W/shots.mjs src/films/shots.mjs; cp $W/over.mjs src/films/over.mjs; git apply -C1 $W/main.diff 2>&1 | tail -n 5; grep -c "sightPass\|listsParsed" src/main.js; node --check src/main.js && echo SYNTAX OK || exit 1
sed "s#fs.writeFileSync(path.join(D, f), Buffer.from(q.pic, 'base64'));#await p.screenshot({ path: path.join(D, f), type: 'jpeg', quality: 93 });#" $W/board.mjs > tools/films/zz-page.mjs; grep -c "p.screenshot" tools/films/zz-page.mjs
rm -rf dist; ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > /root/lens/h.log 2>&1; tail -n 1 /root/lens/h.log | cut -c1-160; [ -f dist/index.html ] || { grep -n "REFUSED\|Error" /root/lens/h.log | head -8 | cut -c1-300; exit 1; }
O=${FARM_OUT:-/tmp}/sight; mkdir -p $O/was $O/now; for w in was now; do E=dist; [ $w = was ] && E=/root/dir3/disth; ENC_DIST=$E OUT=$O/$w node tools/films/zz-page.mjs e5c3 C,D with=$W/eyes53.js $1 2>&1 | grep -v " wide \| none " | tail -n 24 | cut -c1-200; done
find $O -name "*.jpg" | wc -l; [ -x /root/home.sh ] && (cd $O && /root/home.sh .)
