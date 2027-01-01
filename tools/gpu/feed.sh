#!/bin/bash
# feed.sh · THE CARD'S OWN STANDING LIST (1 Jan 2027, Chad's R418: "Are you making full parallel use of all free machines and the gpu? Fuck im tired of asking the same thing"). Runs on the rented machine: takes the files of /root/feed/ one after another by their names (each a small script), several at once while the chip or the processors have room
# (LANES at the most), writes every minute how busy chip and processors were (/root/feed/meter.txt), and says FEED_IDLE the moment the list is empty: that word is what wakes me. tools/gpu/feedput.sh <name> '<commands>' lays one in. It stops by itself after IDLE minutes with nothing to do (the machine is paid by the hour).
D=/root/feed; LANES=${LANES:-4}; IDLE=${IDLE:-25}; mkdir -p $D/run $D/done; n=0; empty=0; . /root/env.sh; cd /root/enc
( while [ -e $D/on ]; do g=$(nvidia-smi --query-gpu=utilization.gpu --format=csv,noheader,nounits | head -1); c=$(awk '{printf "%d", $1*100/64}' /proc/loadavg); echo "$(date +%H:%M:%S) chip $g processors $c list $(ls $D/*.sh 2>/dev/null | wc -l) running $(ls $D/run/*.sh 2>/dev/null | wc -l)" >> $D/meter.txt; sleep 20; done ) & touch $D/on
while :; do
  r=$(ls $D/run/*.sh 2>/dev/null | wc -l); f=$(ls $D/*.sh 2>/dev/null | head -1)
  if [ -n "$f" ] && [ "$r" -lt "$LANES" ]; then b=$(basename "$f" .sh); mv "$f" $D/run/; ( t=$(date +%s); timeout ${MOST:-1500} bash $D/run/$b.sh > $D/done/$b.log 2>&1; echo "END $? in $(( $(date +%s) - t )) s" >> $D/done/$b.log; mv $D/run/$b.sh $D/done/ ) & empty=0; sleep 1; continue; fi
  if [ -z "$f" ] && [ "$r" = 0 ]; then empty=$((empty+1)); [ $empty = 1 ] && echo "$(date +%H:%M:%S) FEED_IDLE" >> $D/meter.txt; [ $empty -ge $((IDLE*12)) ] && break; fi
  sleep 5; done
rm -f $D/on; echo FEED_OVER
