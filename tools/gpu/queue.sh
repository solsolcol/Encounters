#!/bin/bash
# queue.sh <lane> : ONE LANE OF THE RENTED MACHINE'S QUEUE (24 Dec 2026; R213 to R215, R225). Jobs lie in /root/jobs/<NN>-<name>.sh and are taken by name, the lowest first; each runs with the card and the tools (env.sh) without asking;
# its words in /root/done/<name>.log, its start and end in /root/runner.log. SIX LANES: the machine says it has 4 cores and really runs about 18 (HUNT-OLD measured it: 16 processes each at full speed), its memory is no limit, and the card itself stood at a third.
# PAGES are counted, not lanes (H-REVIEW, an hour later: six lanes with 2 to 12 pages each made 45 pages on 18 cores, and a page that opens in 14 s took 150): every lane but the first waits while 16 pages live.
# A RELEASE GOES FIRST: while all.sh builds and checks a build to be sent (/root/release.on, eight minutes at the most), no lane takes a new job.
# Jobs numbered 50 and over want the machine quieter (real taps on a clock, a picture judged against its own noise): lanes 1 and 3 alone take them, so never more than two at once.
#   for l in 1 2 3 4 5 6; do (nohup bash /root/enc/tools/gpu/queue.sh $l > /dev/null 2>&1 &); done
source /root/env.sh; export LANE=$1
while true; do if [ -e /root/release.on ] && [ -n "$(find /root/release.on -mmin -8 2>/dev/null)" ]; then sleep 2; continue; fi; if [ "$LANE" != 1 ] && [ "$(ps aux | grep -c "[t]ype=renderer")" -ge "${PAGES_MAX:-16}" ]; then sleep 2; continue; fi; n=$(flock /root/q.lock bash -c 'for j in $(ls /root/jobs/*.sh 2>/dev/null); do b=$(basename $j .sh); k=${b%%-*}; if [ "$LANE" != 1 ] && [ "$LANE" != 3 ] && [ "$k" -ge 50 ] 2>/dev/null; then continue; fi; mv $j /root/done/$b.sh; echo $b; break; done')
  if [ -n "$n" ]; then source /root/env.sh; echo "== $n lane $LANE $(date -u +%H:%M:%S)" >> /root/runner.log; bash /root/done/$n.sh > /root/done/$n.log 2>&1; echo "== $n ended $? $(date -u +%H:%M:%S)" >> /root/runner.log; else sleep 1; fi; done
