#!/bin/bash
# playround.sh <dist folder on the card> [<chapter> ..] · EVERY PLACE HE CAN STAND IN, FOUR WAYS ROUND, BESIDE HIS OWN GAME (2 Jan 2027, Chad's R457, "Why zavier's room in ep 1 has surfaces that are totally black? Why is his room so dark?", and R426, "Why did you only realize after i pointed it out?").
# The checks of light looked at his films, shot by shot; what one sees while walking about was looked at nowhere, and there chapter 1's night lawn had turned grey and a bedroom stood at twice his brightness. Run it BEHIND, before the gates of every build: each phase of play of every chapter (round.txt), turned four ways,
# in <dist> and in his own game of 26 December (/root/dist257: taken once and kept in /root/blkhis). Said: what is blacker than his, what is off in brightness by more than a fifth, what has lost his colour. The pairs to look at come home as /tmp/playround.jpg
cd "$(dirname "$0")/../.." || exit 1; D=$1; shift; CH=${*:-ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e4c1 e4c2 e4c3 e4c4 e4c5 e5c1 e5c2 e5c3 e5c4}; RUN=$(date +%H%M%S); P="timeout 60 python3 -I tools/gpu/pod.py"; J=/tmp/playround-$RUN.sh
cat > $J <<E2
cd /root/enc; . /root/env.sh; export CHROMIUM_PATH=\${CHROMIUM_PATH:-\$(ls -d /root/.cache/ms-playwright/chromium*/chrome-linux*/chrome 2>/dev/null | head -1)}; O=/root/pr$RUN; mkdir -p \$O /root/blkhis
one() { c=\$1; M=\$(grep "^\$c " tools/place/round.txt | cut -d' ' -f2-); [ -z "\$M" ] && return; [ "\$(ls /root/blkhis/\$c 2>/dev/null | grep -c jpg)" -ge 4 ] || { mkdir -p /root/blkhis/\$c; ENC_DIST=/root/dist257 timeout 900 node tools/place/see.mjs \$c /root/blkhis/\$c \$M > /root/blkhis/\$c.log 2>&1; }
  mkdir -p \$O/\$c; ENC_DIST=$D timeout 900 node tools/place/see.mjs \$c \$O/\$c \$M > \$O/\$c.log 2>&1; echo "\$c EXIT \$? \$(ls \$O/\$c | grep -c jpg)"; }
lane() { while read c; do one \$c; done; }
N=0; for c in $CH; do echo \$c >> \$O/l\$((N % 3)); N=\$((N + 1)); done; for k in 0 1 2; do [ -f \$O/l\$k ] && lane < \$O/l\$k & done; wait
/root/bpyenv/bin/python /root/playround.py \$O; echo PLAYROUND_JOB_DONE
E2
$P put $J /root/playround-$RUN.sh > /dev/null; $P put tools/place/playround.py /root/playround.py > /dev/null; $P put tools/place/round.txt /root/enc/tools/place/round.txt > /dev/null
$P run pr$RUN "bash /root/playround-$RUN.sh" > /dev/null; for i in $(seq 1 240); do R=$(TAIL=160 $P wait pr$RUN 25); echo "$R" | grep -q "^END" && break; read -t 6 < /dev/zero; done; echo "$R" | cut -c1-170; $P get /root/playround.jpg /tmp/playround.jpg | tail -1 | cut -c1-60; echo PLAYROUND_DONE
