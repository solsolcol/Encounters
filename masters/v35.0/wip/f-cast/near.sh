#!/bin/sh
F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast; cd $F/run
for c in "$@"; do [ -f out/near-$c.json ] && continue; timeout 420 node --max-old-space-size=2600 playnear.mjs $c > out/near-$c.log 2>&1; echo "near-$c exit $?" >> all.log; done
