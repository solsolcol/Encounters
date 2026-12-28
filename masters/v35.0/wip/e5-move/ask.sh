#!/bin/bash
# ask.sh <chapter> <assembled file> <question.js> ... (FRAME=phone): answers from inside the chapter
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; K=$1; F=$2; shift 2; cd $W/tree; Q=(); for q in "$@"; do Q+=($(realpath $q)); done
CH=$K CHFILE=$F ENC_DIST=${ENC_DIST:-/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/dist-base} CHROMIUM_PATH=/opt/pw-browsers/chromium sh tools/bslot.sh timeout 300 node tools/filmcheck/qask.mjs "${Q[@]}"
