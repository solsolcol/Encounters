#!/bin/sh
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; V=$S/ag/bridge/vid; cd $S/ag/bridge/tree && CH=e5c5 CHFILE=$V/ch2.js FILM='opening film' BEDS=$V/beds.json WAV=$V/mix PROFILE=1 CHROMIUM_PATH=/opt/pw-browsers/chromium nice -n 5 taskset -c 0,1 timeout 250 node tools/probes/bridgemix.mjs 2>&1 | cut -c1-1600
