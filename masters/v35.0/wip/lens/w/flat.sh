#!/bin/bash
# his flat by day in DIR's own shots: DIR's whole copy on this machine, my parts laid over a copy of it. flat.sh <film> <shots> [phone|desk]
W=$PWD/farm-with; D=/root/dir/enc; T=/root/lens/f; P=masters/v32.0/parts; mkdir -p /root/lens; rm -rf $T; cp -al $D $T; cd $T || exit 1
for f in $P/c_ymorning.js $P/b_world.js $P/c_castlight.js $P/c_cast.js $P/a_head.js src/chapters/e5/e5c4.js build.py tools/films/board.mjs; do cp $f $f.cp && mv $f.cp $f; done
rm -f hellnote.html wrapped.html bundle.js $P/c_ymornroom.js $P/c_ymornsun.js; cp $W/c_ymornroom.js $P/; [ -f $W/c_ymornsun.js ] && cp $W/c_ymornsun.js $P/; for q in w54fl.glb w54flm.webp; do [ -f $W/$q.b64 ] && base64 -d $W/$q.b64 > assets/$q.new && mv assets/$q.new assets/$q; done; python3 $W/flatedit.py $P || exit 1; [ -f $W/flatbuild.py ] && python3 $W/flatbuild.py $T
python3 -I tools/assemble.py --chapter e5c4 2>&1 | tail -n 2 | cut -c1-160
rm -rf dist; ENC_NOZIP=1 ENC_DISTLINK=1 npm run build > /root/lens/f.log 2>&1; tail -n 1 /root/lens/f.log | cut -c1-160; [ -f dist/index.html ] || { grep -n "REFUSED\|Error\|FOUND" /root/lens/f.log | head -8 | cut -c1-300; exit 1; }
O=${FARM_OUT:-/tmp}/flat; rm -rf $O; mkdir -p $O; ENC_DIST=dist OUT=$O node tools/films/board.mjs e5c4 $1 shots=$2 ${3:+one=$3} 2>&1 | grep -v " none " | tail -n 60 | cut -c1-200
find $O -name "*-1.jpg" -delete; find $O -name "*.jpg" | wc -l; [ -x /root/home.sh ] && (cd $O && /root/home.sh .)
