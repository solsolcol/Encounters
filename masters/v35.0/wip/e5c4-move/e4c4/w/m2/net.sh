#!/bin/bash
# net.sh <name>: the net on a cut, in a build made of links with that chapter laid in; what is told: out/net<name>.txt (2 minutes)
. /root/env.sh; cd /root/e44; n=$1; rm -rf /root/e44/distn; cp -al /root/dist /root/e44/distn; f=$(ls distn/assets/e4c4.*.js); rm $f; cp out/e4c4.$n.js $f; cp out/e4c4.$n.js repo/src/chapters/e4/e4c4.js; cd repo; timeout 800 node tools/net/net.mjs check e4c4 --build /root/e44/distn --moments --words 600 > /root/e44/out/net$n.txt 2>&1; echo EXIT $? >> /root/e44/out/net$n.txt
