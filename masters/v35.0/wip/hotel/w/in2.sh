#!/bin/bash
# in2.sh <link> [fresh]: (card) my parcel laid over a copy of the project: fresh = made anew from /root/enc with DIR3's trial patch; assembled; built into dist
cd /root/hotel; mkdir -p in; cd in; rm -rf x; mkdir x; cd x; curl -sSf -o ../m.tgz "$1" && tar xzf ../m.tgz || { echo NO PARCEL; exit 1; }
if [ "$2" = fresh ]; then cd /root/hotel; rm -rf enc; cp -al /root/enc enc; cd enc; rm -f .git/index.lock; git checkout -q -f HEAD; git apply --whitespace=nowarn --reject /root/hotel/in/x/try.diff 2>&1 | grep -v "^Checking\|cleanly" | head -20; fi
cd /root/hotel/enc; (cd /root/hotel/in/x && find . -type f ! -name try.diff) | while read f; do mkdir -p "$(dirname "$f")"; rm -f "$f"; cp "/root/hotel/in/x/$f" "$f"; done
rm -f masters/v31.0/parts/a_twins.js.new; for f in build.py masters/v31.0/parts/a_head.js masters/v31.0/parts/a_twins.js src/chapters/e5/e5c3.js; do [ -f $f ] && cp $f $f.cp && mv $f.cp $f; done
python3 -I masters/v31.0/keys.py --write | tail -2; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -3 | cut -c1-300; node --check src/chapters/e5/e5c3.js && echo SYNTAX OK
