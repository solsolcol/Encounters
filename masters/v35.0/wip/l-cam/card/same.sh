#!/bin/bash
# same.sh: every older chapter's films, the built engine and mine with nothing declared: the lens as drawn, the lens after, every joint
source /root/env.sh; cd /root/cam/run; mkdir -p /root/cam/same; echo '{}' > /dev/null
one() { c=$1; ENC_DIST=/root/dist199 ROWS=0 nice -n 12 node --max-old-space-size=3500 walk.mjs $c /root/cam/same/$c.a.json > /root/cam/same/$c.a.log 2>&1; ENC_DIST=/root/dist199 GAME=/root/cam/game.new.js ROWS=0 nice -n 12 node --max-old-space-size=3500 walk.mjs $c /root/cam/same/$c.b.json > /root/cam/same/$c.b.log 2>&1
  if diff <(sed 's/^[0-9.]*s //' /root/cam/same/$c.a.log) <(sed 's/^[0-9.]*s //' /root/cam/same/$c.b.log) > /root/cam/same/$c.diff; then echo "SAME $c $(grep -c lens /root/cam/same/$c.a.log) films, $(awk '/lens/{n+=$5} END{print n}' /root/cam/same/$c.a.log) frames"; else echo "DIFF $c $(wc -l < /root/cam/same/$c.diff)"; fi; }
export -f one; echo ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e4c1 e4c2 e4c3 e4c4 e4c5 e5c1 e5c2 e5c3 e5c4 | tr ' ' '\n' | xargs -P ${P:-9} -I{} bash -c 'one {}'; echo ALL_DONE $(date -u +%H:%M:%S)
