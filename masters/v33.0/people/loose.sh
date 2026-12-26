#!/bin/sh
# masters/v33.0/people/loose.sh : SINGLE LOOSE HAIRS for Cheryl's head (build 255, 26 Dec 2026), after woman.sh: grown from her own hair, packed on the bones of the body that is always there. (Zavier's hair reflects nothing at Chad's word and has none of these; the clerk's were never asked for: --who him and --who clerk still grow theirs)
# PY: a python with numpy, scipy and OpenCV. W: a working folder (about 40 MB)
set -e; cd "$(dirname "$0")/../../.."; W=${W:-/tmp/loose}; PY=${PY:-python3}; mkdir -p "$W"
node tools/posedump.mjs assets/p55cherylh.glb BIND 0 "$W/p55cherylh" > /dev/null; $PY tools/face/loose.py "$W/p55cherylh" "$W/her.json" --who her
node tools/face/loosepack.mjs assets/p55hairs.glb "p55cheryl=$W/her.json:assets/p55cherylh.glb:assets/p55cheryl.glb"
