#!/bin/bash
# send.sh <u6..> : e5c4's lab files to the machine by one of my own addresses; prints the link
R=/tmp/claude-0/s/917798009212/scratchpad/ag/road; cd $R/lab; tar -czf ../up/dl.tgz lib/index.mjs lib/lifted.mjs c_castlight.js light_num.json light_lay.py after4.py lightlab.mjs labd.sh m34.js s36.js; U=$(head -1 ../up/$1); curl -sS -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w '%{http_code}\n' --data-binary @../up/dl.tgz "$U"; tail -1 ../up/$1; sha1sum lib/index.mjs | cut -c1-8
