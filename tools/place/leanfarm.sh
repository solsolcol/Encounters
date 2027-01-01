#!/bin/bash
# leanfarm.sh <chapter> · on a free machine: the chapter's moments drawn twice at one instant, by the lean paints and by the old words, and how far apart they are (leansame.py); the worst four come home as one sheet
P=$RUNNER_TEMP/lean-$1; mkdir -p "$P"; pip3 install -q opencv-python-headless numpy > /dev/null 2>&1
K=1,2,3 SAME=1 timeout 2700 node tools/place/see.mjs "$1" "$P" opening=4,11,18,26,34,43,52 A=5,14 B=8 C=5 D=10 phase:=0,1,2,3 > "$FARM_OUT/see.txt" 2>&1
python3 tools/place/leansame.py "$P" --sheet "$FARM_OUT/worst.jpg" --worst 4; grep -i "broken\|error\|did not begin" "$FARM_OUT/see.txt" | cut -c1-200 | head -6; tail -1 "$FARM_OUT/see.txt" | cut -c1-120
