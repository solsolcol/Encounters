#!/bin/bash
# lay.sh <folder with the nine> <out>: Arm_Phone on eight of them (Pong's telephone, episode 4, laid on each in world space; the right arm alone, held about the moment named)
K=/tmp/claude-0/s/917798009212/scratchpad/ag/move/kit; IN=$1; OUT=$2; mkdir -p $OUT; W=$(mktemp -d)
while read -r n way; do [ -n "$n" ] || continue; node $K/retarget.mjs $IN/e4pong.glb $IN/p54$n.glb $W/a.glb Phone_Call_Gesture meshy --align > /dev/null 2>&1; node $K/armtake.mjs $W/a.glb $OUT/p54$n.glb Phone_Call_Gesture Arm_Phone way=$way drop=Phone_Call_Gesture < /dev/null; done <<'Q'
jason 0:1.66,1.9:1.70,4.1:1.62,6.3:1.68,8:1.66
meiling 0:1.60,2.4:1.63,5.2:1.575,7.4:1.60
desmond 0:1.54,1.3:1.56,3.1:1.52,4.6:1.57,6:1.54
benny 0:1.60,2.7:1.64,5.0:1.57,7.2:1.60
rose 0:1.57,1.6:1.60,3.5:1.55,5.6:1.57
lily 0:1.56,2.2:1.59,4.4:1.54,6.6:1.56
ravi 0:1.64,2.6:1.68,5.4:1.61,7.8:1.64
mala 0:1.62,2.0:1.65,4.0:1.59,6.0:1.62
Q
rm -rf "${W:?}"; ls -l $OUT/p54*.glb | awk '{print $5,$9}'
