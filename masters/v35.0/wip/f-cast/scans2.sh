#!/bin/sh
F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast; cd $F/run
for c in "$@"; do [ -f out/$c.json ] && continue; timeout 900 node --max-old-space-size=2600 scanch.mjs $c > out/$c.log 2>&1; echo "$c exit $?" >> all.log; done
