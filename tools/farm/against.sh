#!/bin/bash
# against.sh <commit> <chapter> [moments ..] · WHAT A CHANGE DOES TO A CHAPTER, ON ONE FREE MACHINE (2 Jan 2027; Chad's R405 and R410: nothing another than it was unless it was meant): the build asked for and another one (made here from its commit) photographed at the same moments of the same chapter, and told apart picture by picture
#   farm.py ask "against <ch>" 'bash tools/farm/against.sh <commit> <ch>' --want "build browser" --commit <the newer one> --mins 60 --by MAIN --no-wait      home: words (each moment's worst patch), files/<ch>.jpg (the worst moments: older | newer | what differs)
set -u; C=$1; K=$2; shift 2; HERE=$PWD; O=${FARM_OUT:-/tmp/against}; W=${RUNNER_TEMP:-/tmp}/other; P=${RUNNER_TEMP:-/tmp}/pairs/$K; mkdir -p "$O" "$P"
for i in 1 2 3; do git fetch -q --depth 1 origin "$C" && break; sleep 5; done; git worktree add -q --detach "$W" "$C" || git worktree add -q --detach "$W" FETCH_HEAD || { echo "NO SUCH COMMIT HERE"; exit 3; }
[ -e "$W/node_modules" ] || cp -rs "$HERE/node_modules" "$W/node_modules" 2> /dev/null || ln -s "$HERE/node_modules" "$W/node_modules"
(cd "$W" && ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > "$O/other.txt" 2>&1); [ -f "$W/dist/index.html" ] || { tail -n 20 "$O/other.txt"; echo "THE OTHER DOES NOT BUILD"; exit 4; }
python3 -c "import cv2, numpy" 2> /dev/null || pip install -q opencv-python-headless numpy 2>&1 | tail -n 1
M="$*"; [ -n "$M" ] || M="$(grep "^$K " tools/place/moments.txt | cut -d' ' -f2- | sed 's/ play=1//') phase:=0,1,2,3"
for s in "1 ${ENC_DIST:-$HERE/dist}" "2 $W/dist"; do set -- $s; for try in 1 2; do K9=$1; ENC_DIST=$2 timeout "${EACH:-1500}" node tools/place/see.mjs "$K" "$P/$K9" $M > "$O/$K.$K9.txt" 2>&1; grep -q "LET THIS PAGE" "$O/$K.$K9.txt" || break; done; done
for f in "$P"/1/*-1.jpg; do b=$(basename "$f" -1.jpg); [ -f "$P/2/$b-1.jpg" ] && cp "$f" "$P/$b-1.jpg" && cp "$P/2/$b-1.jpg" "$P/$b-2.jpg"; done; rm -r "$P/1" "$P/2"
python3 tools/place/leansame.py "$P" --sheet "$O/$K.jpg" --worst "${WORST:-8}"; echo "AGAINST_EXIT $? $K · pictures not taken: $(cat "$O/$K.1.txt" "$O/$K.2.txt" | grep -c 'LET THIS PAGE')"
