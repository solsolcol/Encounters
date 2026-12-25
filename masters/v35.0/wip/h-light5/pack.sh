#!/bin/bash
# pack.sh <address index> [more files] : my kit, the light and what is asked, sent up as one
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-light5; cd $W; n=$1; shift; rm -rf up2; mkdir -p up2/up/src/light up2/up/tools/light; cp m2/* up2/; cp tree/src/light/*.mjs up2/up/src/light/; cp tree/tools/light/*.mjs up2/up/tools/light/; cp lay_engine.py lay_fixture.py up2/up/; for f in "$@"; do cp "$f" up2/; done; tar czf up2.tgz -C up2 .; rm -rf up2; I=($(cat ids.txt) $(cat ids2.txt)); python3 -I slot.py put ${I[$n]} up2.tgz; echo "${I[$n]} $(stat -c %s up2.tgz)"
