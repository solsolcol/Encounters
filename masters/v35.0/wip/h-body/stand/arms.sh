# arms.sh <out folder> : HOW THEIR ARMS HANG, AND THE LEG THAT CARRIES THEM (25 Dec 2026), from the live files (or BASE=<folder>); every number is what it is to BE, so a second run changes nothing
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; A=${BASE:-/home/user/Encounters/assets}; O=$1; T=/home/user/Encounters/tools; mkdir -p $O; set -e
# HER
( node $T/shoulders.mjs $A/p55cheryl.glb $O/p55cheryl.glb --cm 24 "Idle_Calm=16,-5.6,-1" "Talk_Calm=16,-5.6,-1" "Quick_Walk=16,-5.6,-1"
cd $H/tools; node carriage.mjs $O/p55cheryl.glb $O/p55cheryl.glb --cm 39 "Idle=weight=-1,5,3,18.5,13,8,20" "Idle_Calm=on=Idle:0;tilt=2.5,0.5;palm=10,16;arms=3,1,4,3;hang=-0.4,-0.4" "Talk_Calm=on=Idle:0;tilt=2.5,0.5;palm=10,16;arms=3,1,4,3;hang=-0.4,-0.4" "Quick_Walk=palm=12,17;arms=7,-7,7.5,-7"
node carriage.mjs $O/p55cheryl.glb $O/p55cheryl.glb --cm 39 "Shaken=legs=Idle:0;trunk=3;tilt=3,0.5;palm=12,18;arms=7,-4,7,-5" ) > $O/her.txt 2>&1 &
# HIM
( cd $H/tools; node carriage.mjs $A/p55zav.glb $O/p55zav.glb --cm 40 "Idle=weight=1,7,6.4,26.5,15,10,20" "Idle_3=on=Idle:0;tilt=-1.5,-2;palm=12,20;arms=8,3,7,5" "Walk_Even=palm=20,24;arms=-3.2,3,-1,2" "Walk_Hurry=palm=20,24;arms=-3.2,3,-1,2" ) > $O/him.txt 2>&1 &
# THE CLERK (his arms alone: his legs are behind his counter, and his own take stands on them)
( cd $H/tools; node carriage.mjs $A/p55clerk.glb $O/p55clerk.glb --cm 40 "Idle_3=palm=14,21;arms=6,3,7,5" ) > $O/clerk.txt 2>&1 &
wait
grep -v "  read\|everything" $O/her.txt $O/him.txt $O/clerk.txt | sed 's/^.*txt://' | cut -c1-900
