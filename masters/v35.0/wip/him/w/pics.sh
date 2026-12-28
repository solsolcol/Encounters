#!/bin/bash
# pics.sh <tag> <first.js> <moments...> · on the card: the same moments, a phone and a desktop at once
. /root/env.sh; cd /root/him/enc; T=$1; F=$2; shift 2; export ENC_DIST=/root/him/enc/dist FIRST=/root/him/in/$F; mkdir -p /root/him/$T/phone /root/him/$T/desk
(OUT=/root/him/$T/phone timeout 600 node tools/gpu/hsame.mjs e5c4 "$@" > /root/him/$T/phone.log 2>&1; echo EXIT $? >> /root/him/$T/phone.log) &
(DESK=1 OUT=/root/him/$T/desk timeout 600 node tools/gpu/hsame.mjs e5c4 "$@" > /root/him/$T/desk.log 2>&1; echo EXIT $? >> /root/him/$T/desk.log) &
wait; echo DONE $(date -u +%H:%M:%S) >> /root/him/$T/done
