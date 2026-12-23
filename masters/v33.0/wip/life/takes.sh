#!/bin/sh
# the street crowd's takes laid on each body from takes the game already has (R16/R17: reuse, never buy)
cd /home/user/Encounters; W=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/life/w; T=$W/tk
lay() { node tools/retarget.mjs $1 $2 $3 $4 $5 --align --hips > $T/log-$(basename $3 .glb)-$4.txt 2>&1 || echo "FAIL $3 $4"; }
for b in a b c d e f g; do
  case $b in c|d|g) WS=assets/e4ton.glb; CS=assets/e4ton.glb;; *) WS=assets/p53pim.glb; CS=assets/p53pim.glb;; esac
  lay $WS assets/e4dev$b.glb $T/$b-1.glb Walking same
  lay $CS $T/$b-1.glb $T/$b-2.glb Stand_and_Chat same
  lay assets/p55drv.glb $T/$b-2.glb $T/$b-3.glb Chair_Sit_Idle_M same
  lay assets/p55drv.glb $T/$b-3.glb $T/$b-4.glb Sitting_Answering_Questions same
  lay assets/p4ravi.glb $T/$b-4.glb $T/$b-5.glb Listening_Gesture same
  lay assets/e4noi.glb $T/$b-5.glb $T/$b-6.glb Checkout_Gesture meshy
  rm -f $T/$b-1.glb $T/$b-2.glb $T/$b-3.glb $T/$b-4.glb; ls -la $T/$b-6.glb | awk '{print $5,$9}'
done; echo TAKES_DONE
