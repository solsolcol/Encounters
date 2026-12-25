#!/bin/bash
# watch.sh [branch] : A PUSH IS A BUILD (R228, 24 Dec 2026: "how else can it be improved further for even better efficiency and speed?"). One of these runs on the rented machine beside the queue (up.sh starts it): every 3 seconds it asks where the branch stands; a push that
# brings a NEW BUILD NUMBER (build.py's BUILD) is built, checked and sent home to the next free address in /root/u (r2, r3 ...: laid by tools/gpu/slots.py); its films (tools/gpu/films.txt) are a job of the queue from then on (tools/gpu/films.sh), sent to the address after it, and this looks up again at once. tools/conveyor.py waits at home and puts it live.
# A build its check refused is made again at the next push, with the same number. Its words: /root/watch.log; a build's own: /root/done/build-<N>.log
B=${1:-claude/vigilant-maxwell-frsy11}; RAW=https://raw.githubusercontent.com/solsolcol/encounters; LAST=""; [ -f /root/watch.pid ] && [ "$(cat /root/watch.pid)" != $$ ] && kill -0 "$(cat /root/watch.pid)" 2>/dev/null && exit 0; echo $$ > /root/watch.pid; touch /root/built.txt; say() { echo "$(date -u +%H:%M:%S) $*" >> /root/watch.log; }
slot() { local u=$(ls /root/u/r* 2>/dev/null | sort -V | head -1); [ -n "$u" ] && cat "$u" && mv "$u" /root/u/used-$(basename "$u"); }
while true; do sleep 3; H=$(git ls-remote https://github.com/solsolcol/encounters "refs/heads/$B" 2>/dev/null | cut -f1); [ -z "$H" ] || [ "$H" = "$LAST" ] && continue
  N=$(curl -sSf "$RAW/$H/build.py" 2>/dev/null | sed -n 's/^BUILD = "\([0-9]*\)".*/\1/p'); [ -z "$N" ] && continue; LAST=$H; V=$(curl -sSf "$RAW/$H/tools/live.json" 2>/dev/null | sed -n 's/.*"build": *"\([0-9]*\)".*/\1/p'); [ -n "$V" ] && echo "$V" > /root/live.txt; grep -qx "$N" /root/built.txt && continue
  while [ "$(ls /root/u/r* 2>/dev/null | wc -l)" -lt 2 ]; do say "build $N waits: fewer than two addresses left (tools/gpu/slots.py)"; sleep 10; done
  U1=$(slot); U2=$(slot); say "build $N ($H) begins"; mapfile -t F < <(curl -sSf "$RAW/$H/tools/gpu/films.txt" | grep -v '^#' | grep .)
  rm -f /root/res/*.txt /root/over.txt      # (the last build's answers: build 201 was said to have passed on 200's, and had never begun: 24 Dec 2026)
  bash /root/enc/tools/gpu/all.sh "$U1" "$U2" "${F[@]}" > /root/done/build-$N.log 2>&1
  # (EVERYTHING the gate asked, not the motion check alone: verdict.py. Build 243's twenty-four inventories had all said no, and this wrote "passed and is home": the number would never have been made again. 25 Dec 2026)
  if W=$(python3 -I /root/enc/tools/gpu/verdict.py /root/res /root/over.txt "/root/done/build-$N.log" 2>&1); then echo "$N" >> /root/built.txt; say "build $N passed and is home"; else say "build $N REFUSED OR NEVER MADE ($(echo "$W" | tail -n 1 | cut -c1-300)): made again at the next push"; fi; done
