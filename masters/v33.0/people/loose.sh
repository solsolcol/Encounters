#!/bin/sh
# masters/v33.0/people/loose.sh : SINGLE LOOSE HAIRS for the finale's three heads (build 255, 26 Dec 2026), after man.sh, woman.sh and the clerk's own: grown from each head's own hair, packed on the bones of the body that is always there.
# PY: a python with numpy, scipy and OpenCV. W: a working folder (about 40 MB)
set -e; cd "$(dirname "$0")/../../.."; W=${W:-/tmp/loose}; PY=${PY:-python3}; mkdir -p "$W"
for x in p55cherylh:her p55zavh:him p55clerk:clerk; do b=${x%%:*}; w=${x##*:}; node tools/posedump.mjs assets/$b.glb BIND 0 "$W/$b" > /dev/null; $PY tools/face/loose.py "$W/$b" "$W/$w.json" --who $w; done
node tools/face/loosepack.mjs assets/p55hairs.glb "p55cheryl=$W/her.json:assets/p55cherylh.glb:assets/p55cheryl.glb" "p55zav=$W/him.json:assets/p55zavh.glb:assets/p55zav.glb" "p55clerk=$W/clerk.json:assets/p55clerk.glb:assets/p55clerk.glb"
