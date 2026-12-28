#!/bin/bash
# go3.sh <name> <moments> <sets> : the lab built, the moments on both screens, sent home
bash /root/road/dh/labh3.sh h$1 > /root/road/labh$1.out 2>&1; tail -4 /root/road/labh$1.out | cut -c1-300
. /root/env.sh; O=/root/road/z$1; J=/root/road/z$1.jobs; rm -rf $O $J; mkdir -p $O $J; touch $J/quit; cd /root/road/enc3; cp /root/road/dh/lightlab.mjs lab/; export CH=e5c3 ENC_DIST=/root/road/h$1 OUT=$O OWNSHOTS=1
node lab/lightlab.mjs /root/road/dh/$2 /root/road/dh/$3 $J > $O/p.log 2>&1 & DESK=1 node lab/lightlab.mjs /root/road/dh/$2 /root/road/dh/$3 $J > $O/d.log 2>&1 & wait
tail -2 $O/p.log | cut -c1-200; tail -2 $O/d.log | cut -c1-200; ls $O/*.jpg | wc -l; /root/road/home.sh $O 2>/dev/null | tail -1
