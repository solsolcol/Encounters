#!/bin/bash
# pull.sh : DESMOND PULLS HIM UP BY THE ARM (e5c3, the corridor): two recorded men, one off the floor (140_09), one who bends and lifts (26_10), stood to one another by kit/pull.mjs. Out: Pull_Up in bodies/p53desmond.glb, Pulled_Up in bodies/p55zav-takes.glb (and by zavnum.sh as numbers)
set -e; S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; T=/tmp/pull-$$; mkdir -p $T; cd $S/kit
node talklay.mjs $S/takes/bodies/p55zav-takes.glb $T/z.glb bvh=$S/cmu/bvh "Pulled_Up=140_09:2.0-4.9,own=0,home=2,seat=1,free=1,face=4.8" | cut -c1-140
node talklay.mjs $S/takes/bodies/p53desmond.glb $T/d.glb bvh=$S/cmu/bvh "Pull_Up=26_10:0.3-4.1,skip=1.55x2.85,own=0" | cut -c1-140
node pull.mjs $T/z.glb Pulled_Up Left $T/d.glb Pull_Up $T/z2.glb $T/d2.glb t0=1.35 t1=2.25 then=Hurt_Stand:2.45:1.6 thenb=Listen_3:2.05:1.3
mv $T/z2.glb $S/takes/bodies/p55zav-takes.glb; mv $T/d2.glb $S/takes/bodies/p53desmond.glb; rm -rf "/tmp/pull-$$"
