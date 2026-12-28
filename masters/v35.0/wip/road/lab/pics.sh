#!/bin/bash
# pics.sh <name> : (a farm job on the second machine) this ask's own build, every moment of moments.js on a phone and a desktop, home by one link
O=/root/road/$1; rm -rf $O; mkdir -p $O lab; cp farm-with/lightlab.mjs lab/; for d in "" 1; do (ENC_DIST=$PWD/dist OUT=$O DESK=$d node lab/lightlab.mjs farm-with/moments.js farm-with/sets_n.js > $O/n${d:-0}.log 2>&1) & done; wait; tail -n 1 $O/n0.log; tail -n 1 $O/n1.log; ls $O | wc -l; /root/home.sh $O 2>/dev/null | tail -1
