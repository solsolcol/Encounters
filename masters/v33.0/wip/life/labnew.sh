#!/bin/sh
# prints the NEW= for my lab: keys.json's rows plus my own
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd /home/user/Encounters
A=$(python3 $S/newkeys.py /home/user/e55-s167a); X=""; for k in p55sta p55stb p55stc p55std p55ste p55stf p55stg w55shrine w55boxdog; do [ -f assets/$k.glb ] && X="$X;$k=assets/$k.glb"; done; echo "$A$X"
