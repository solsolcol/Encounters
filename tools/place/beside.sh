#!/bin/bash
# beside.sh <dist folder on the card> <chapter> [<chapter> ..] : every shot he made in those chapters, photographed in that build on the rented card, beside his own game and the live one, with the light of each measured (tools/place/beside.py). Run it BEHIND.
# the pictures come home as /tmp/beside-<chapter>.jpg, the numbers are printed. ROUND=1: every phase of play four ways round as well. RUN=<word>: a new folder on the card (one is made from the clock if it is left out)
cd "$(dirname "$0")/../.." || exit 1; D=$1; shift; RUN=${RUN:-$(date +%H%M%S)}; P="timeout 60 python3 -I tools/gpu/pod.py"; J=/tmp/beside-$RUN.sh
cat > $J <<E2
cd /root/enc; . /root/env.sh; export CHROMIUM_PATH=\${CHROMIUM_PATH:-\$(ls -d /root/.cache/ms-playwright/chromium*/chrome-linux*/chrome 2>/dev/null | head -1)}; mkdir -p /root/bs$RUN
for c in $@; do ( M=\$(grep "^\$c " /root/moments.txt | cut -d' ' -f2-); [ -n "$ROUND" ] && M="\$M \$(grep "^\$c " /root/round.txt | cut -d' ' -f2-)"; mkdir -p /root/bs$RUN/\$c; ENC_DIST=$D timeout 1500 node tools/place/see.mjs \$c /root/bs$RUN/\$c \$M > /root/bs$RUN/\$c.log 2>&1; echo "\$c EXIT \$? \$(ls /root/bs$RUN/\$c | grep -c jpg) pictures"; /root/bpyenv/bin/python /root/beside.py \$c /root/bs$RUN/\$c /root/beside-\$c.jpg > /root/bs$RUN/\$c.txt 2>&1 ) & done; wait
for c in $@; do echo "== \$c"; cat /root/bs$RUN/\$c.txt; done; echo BESIDE_JOB_DONE
E2
for f in "$J /root/beside-$RUN.sh" "tools/place/beside.py /root/beside.py" "tools/place/moments.txt /root/moments.txt" "tools/place/round.txt /root/round.txt"; do $P put $f > /dev/null; done
$P run bs$RUN "bash /root/beside-$RUN.sh" > /dev/null; for i in $(seq 1 200); do R=$(TAIL=400 $P wait bs$RUN 25); echo "$R" | grep -q "^END" && break; read -t 6 < /dev/zero; done; echo "$R" | cut -c1-200
for c in "$@"; do $P get /root/beside-$c.jpg /tmp/beside-$c.jpg | tail -1 | cut -c1-60; done; echo BESIDE_DONE
