#!/bin/bash
# watch.sh [branch] : A PUSH IS A BUILD (R228, 24 Dec 2026: "how else can it be improved further for even better efficiency and speed?"). One of these runs on the rented machine beside the queue (up.sh starts it): every 3 seconds it asks where the branch stands; a push that
# brings a NEW BUILD NUMBER (build.py's BUILD) is built, checked, sent home to the next free address in /root/u (r2, r3 ...: laid by tools/gpu/slots.py), then filmed (tools/gpu/films.txt), and the films sent to the address after it. tools/conveyor.py waits at home and puts it live.
# A build its check refused is made again at the next push, with the same number. Its words: /root/watch.log; a build's own: /root/done/build-<N>.log
B=${1:-claude/vigilant-maxwell-frsy11}; RAW=https://raw.githubusercontent.com/solsolcol/encounters; LAST=""; [ -f /root/watch.pid ] && [ "$(cat /root/watch.pid)" != $$ ] && kill -0 "$(cat /root/watch.pid)" 2>/dev/null && exit 0; echo $$ > /root/watch.pid; touch /root/built.txt; say() { echo "$(date -u +%H:%M:%S) $*" >> /root/watch.log; }
slot() { local u=$(ls /root/u/r* 2>/dev/null | sort -V | head -1); [ -n "$u" ] && cat "$u" && mv "$u" /root/u/used-$(basename "$u"); }
while true; do sleep 3; H=$(git ls-remote https://github.com/solsolcol/encounters "refs/heads/$B" 2>/dev/null | cut -f1); [ -z "$H" ] || [ "$H" = "$LAST" ] && continue
  N=$(curl -sSf "$RAW/$H/build.py" 2>/dev/null | sed -n 's/^BUILD = "\([0-9]*\)".*/\1/p'); [ -z "$N" ] && continue; LAST=$H; grep -qx "$N" /root/built.txt && continue
  while [ "$(ls /root/u/r* 2>/dev/null | wc -l)" -lt 2 ]; do say "build $N waits: fewer than two addresses left (tools/gpu/slots.py)"; sleep 10; done
  U1=$(slot); U2=$(slot); say "build $N ($H) begins"; mapfile -t F < <(curl -sSf "$RAW/$H/tools/gpu/films.txt" | grep -v '^#' | grep .)
  rm -f /root/res/filmcheck.txt /root/res/build.txt      # (the last build's answers: build 201 was said to have passed on 200's, and had never begun: 24 Dec 2026)
  bash /root/enc/tools/gpu/all.sh "$U1" "$U2" "${F[@]}" > /root/done/build-$N.log 2>&1
  if grep -q PASSED /root/res/filmcheck.txt 2>/dev/null && ! grep -q "NOT PASSED" /root/res/filmcheck.txt && grep -q "BUILD_EXIT 0" /root/res/build.txt && grep -q "on its way home" /root/done/build-$N.log; then echo "$N" >> /root/built.txt; say "build $N passed and is home"; else say "build $N REFUSED OR NEVER MADE ($(tail -n 1 /root/done/build-$N.log | cut -c1-120)): made again at the next push"; fi; done
