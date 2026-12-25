#!/bin/sh
# make.sh <work folder> · EVERY PERFORMANCE OF THE FINALE MADE AGAIN (24 Dec 2026) from the choices kept beside this: which stretch of which person each line has (ch2, zv2, ck2.json), and each listener (listen.json).
# Everything it needs is laid in the folder first: the two small C libraries built, the choices, how each person's own face goes (person-*, talk95-*), the shipped heads measured, the lips from the words, and of BEAT's recordings (Liu and
# others 2022, Apache-2.0) the NUMBERS of those our lines use, fetched where they are not there (97 of them, 120 MB: never put in the project; the sound is read once for its loudness and pitch and thrown away). FACERIG_DATA: the folder with
# ict/ict.npz (../rig/README.md).
#   sh masters/v34.0/faces/act/make.sh <work folder>          a minute, once the recordings are there. The choices are made anew by match.py, choose2.py, listen.py, listen3.py, run in that folder with ACT_WORK set to it
# It ends by saying whether the performances are the ones the project keeps (../data/e5c5-acts.json.gz, e5c5-rows-held.json.gz) and, if not, how to keep them; ../e5c5.sh then lays them into the game's file.
set -e; A=$(cd "$(dirname "$0")" && pwd); F=$(cd "$A/.." && pwd); P=${PY:-/home/user/mpenv/bin/python}; mkdir -p "${1:?a work folder}/out/sh" "$1/marks"; W=$(cd "$1" && pwd); export ACT_WORK=$W
for c in dtw doll2; do gcc -O3 -march=native -ffast-math -shared -fPIC -o "$W/lib$c.so" "$A/$c.c" -lm; done
for f in "$A"/person-*.json "$A"/talk95-*.json; do [ -f "$W/${f##*/}" ] || cp "$f" "$W/"; done; for f in ch2 zv2 ck2 listen effort moods; do [ -f "$W/out/$f.json" ] || cp "$A/$f.json" "$W/out/"; done; [ -f "$W/out/clock.json" ] || cp "$A/clock-of-each-body.json" "$W/out/clock.json"
node "$A/heads.mjs" "$W/heads.json" > /dev/null; "$P" -c 'import json, os, shutil, sys      # (a line cut out of its own take is performed whole, and cut last: ../cutlines.py)
V, W = sys.argv[1:]; os.makedirs(W, exist_ok=True)
for k, c in json.load(open(V + "/cuts.json", encoding="utf-8")).items():
    if k != "about": shutil.copy("%s/raw/%s_%s.mp3" % (V, k, c["take"]), "%s/%s.mp3" % (W, k))' "$F/../../v33.0/voices" "$W/whole"
UNCUT=1 WHOLE=$W/whole MARKS=1 sh "$F/e5c5.sh" "$W/file" > "$W/file.log" 2>&1 || true; cp "$W/file/marks/"*.json "$W/marks/"; cp "$W/file/lips.json" "$W/rows-lips.json"
cd "$W"; "$P" "$A/get.py" used; "$P" "$A/shoulders.py" | tail -n 1; nice -n 5 "$P" "$A/act3.py"
for q in "acts acts" "rows3 rows-held"; do set -- $q; if gzip -dc "$F/data/e5c5-$2.json.gz" 2> /dev/null | cmp -s - "out/$1.json"; then echo "out/$1.json: THE SAME as the project keeps"; else echo "out/$1.json is new. To keep it: gzip -9nc $W/out/$1.json > $F/data/e5c5-$2.json.gz"; fi; done
