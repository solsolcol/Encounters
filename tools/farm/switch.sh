#!/bin/bash
# switch.sh <switch, e.g. picTwins> <chapter> [moments ..] · ONE BUILD AGAINST ITSELF, A SAVING ON AND OFF (2 Jan 2027; Chad's R404 "not even in the slightest", R405): the same moments of a chapter photographed by two pages of one build, one with ?opt=<switch>:1, one with :0, and told apart picture by picture
#   farm.py ask "switch <ch>" 'bash tools/farm/switch.sh picTwins <ch>' --want "build browser" --commit <sha> --mins 90 --by MAIN --no-wait      home: words (each moment's worst patch), files/<ch>.jpg (the worst moments: on | off | what differs)
set -u; S=$1; K=$2; shift 2; O=${FARM_OUT:-/tmp/switch}; P=${RUNNER_TEMP:-/tmp}/pairs/$K; mkdir -p "$O" "$P"; python3 -c "import cv2, numpy" 2> /dev/null || pip install -q --break-system-packages opencv-python-headless numpy 2>&1 | tail -n 1
M="$*"; [ -n "$M" ] || M="$(grep "^$K " tools/place/moments.txt | cut -d' ' -f2- | sed 's/ play=1//') phase:=0,1,2,3"
for v in 1 0; do for try in 1 2; do OPTQ=$S:$v timeout "${EACH:-2400}" node tools/place/see.mjs "$K" "$P/$v" $M > "$O/$K.$v.txt" 2>&1; grep -q "LET THIS PAGE" "$O/$K.$v.txt" || break; done; done
for f in "$P"/1/*-1.jpg; do b=$(basename "$f" -1.jpg); [ -f "$P/0/$b-1.jpg" ] && cp "$f" "$P/$b-1.jpg" && cp "$P/0/$b-1.jpg" "$P/$b-2.jpg"; done
python3 tools/place/leansame.py "$P" --sheet "$O/$K.jpg" --worst "${WORST:-8}"; echo "SWITCH_EXIT $? $S $K · pictures not taken: $(cat "$O/$K.1.txt" "$O/$K.0.txt" | grep -c 'LET THIS PAGE')"
