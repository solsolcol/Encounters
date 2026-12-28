#!/bin/bash
# prove.sh <tree> <name> [<what> ...]: the rule's proof, each thing asked in a page of its own, all at once; its pictures in <name>-shots
source /root/enc/tools/gpu/env.sh; T=$1; N=$2; shift 2; cd /root/h-speed/$T/enc; export ENC_DIST=$PWD/dist; rm -rf ../$N-*; for w in "$@"; do (SHOTS=/root/h-speed/$T/$N-shots-${w//[^a-zA-Z0-9]/_} PROVE=${PROVE:-2} WALK=${WALK:-60} timeout ${LONG:-900} node tools/gpu/unseen.mjs e5c5 "$w" > ../$N-${w//[^a-zA-Z0-9]/_}.txt 2>&1) & done; wait; grep -h "instants\|PAGEERROR\|BROKE\|DID NOT" ../$N-*.txt | cut -c1-260
