#!/bin/sh
# make.sh: everything after a change: performances, the file, every line through the engine
cd /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/h-act; nice -n 5 /home/user/mpenv/bin/python act3.py && node pack3.mjs out/acts.json out/rows3.json /home/user/Encounters/assets/faces-e5c5.json out/faces-act.json && node say.mjs out/faces-act.json raw/new
