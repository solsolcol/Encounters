#!/bin/bash
# send.sh <u2|u3|u4..> : my files for the hotel's lab, to the machine by one of my own addresses; prints the link
R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; cd $R/lab3; tar -czf ../up/dh.tgz lib/index.mjs lib/lifted.mjs c_castlight3.js light_num3.json lay3.py lightlab.mjs labh3.sh go3.sh *.js uh/r* 2>/dev/null; U=$(head -1 ../up/$1); curl -sS -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w '%{http_code}\n' --data-binary @../up/dh.tgz "$U"; tail -1 ../up/$1; sha1sum lib/index.mjs c_castlight3.js | cut -c1-8 | tr '\n' ' '
