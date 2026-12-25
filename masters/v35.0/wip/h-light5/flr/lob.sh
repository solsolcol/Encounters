#!/bin/bash
# lob.sh <way home> [new only] : the tip built once (lob/), the lobby's moments as they are and with e5c5.new.js, both screens, pairs sent home
source /root/enc/tools/gpu/env.sh > /dev/null 2>&1; cd /root/h-light; w=$1
if [ ! -f lob/dist/index.html ]; then rm -rf lob; cp -al /root/enc lob; cd lob; rm -rf dist dist.refused .git/index.lock; git fetch -q --depth 1 origin claude/vigilant-maxwell-frsy11 && git checkout -q -f FETCH_HEAD; grep -n '^BUILD' build.py; (ENC_DISTLINK=1 ENC_NOZIP=1 timeout 500 npm run build > ../lob.log 2>&1; echo "BUILD $?" >> ../lob.log); cd ..; tail -n 1 lob.log; ls lob/dist/assets | grep "^game\.\|^e5c5\."; fi
export ROOT=/root/h-light/lob D=/root/h-light/lob/dist
for k in ${KS:-1 2 3 4 5}; do ([ -z "$2" ] && bash see.sh lw$k e5c5 /root/h-light/flr/lob_was$k.json) & (bash see.sh ln$k e5c5 /root/h-light/flr/lob_new$k.json /root/h-light/flr/e5c5.new.js) & done; wait
rm -rf see/lob; mkdir -p see/lob/pr; for k in ${KS:-1 2 3 4 5}; do /root/mp/bin/python pairs5.py ln$k new was lw$k > /dev/null; cp see/ln$k/pr/*.jpg see/lob/pr/; done; grep -h "PAGEERROR\|CONSOLE\|ERR\|DONE" see/l[wn]?/*.log | cut -c1-300 > see/lob/pr/log.txt
bash home.sh $w see/lob pr; touch see/lob/done
