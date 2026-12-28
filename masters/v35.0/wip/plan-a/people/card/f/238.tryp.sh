#!/bin/bash
# tryp.sh <tag> <TRY words or -> <chapter ...>: the standing check on older chapters as if they asked for the people, eight chapters at once -> out/tp-<tag>-<chapter>.{log,json}
. /root/pla/env.sh; T=$1; W=$2; shift 2; cd /root/pla/tip; export LEAN=/workspace/lp/lightpanda QUICK=1 PAGES=4 ENC_DIST=${D:-/root/pla/distt}; [ "$W" = - ] || export TRY=$W
printf '%s\n' "$@" | xargs -P ${AT:-7} -I{} bash -c 'CH={} OUT=/root/pla/out/tp-'$T'-{}.json timeout 500 node tools/filmcheck/filmcheck.mjs > /root/pla/out/tp-'$T'-{}.log 2>&1'; echo TRYP-DONE
