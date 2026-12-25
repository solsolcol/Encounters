# arms2.sh <out folder> : THE SECOND CUT, from parcel 4's files (BASE): the elbow folds inward and is bent, the forearm brings the palm; he stands nearly even, she on her leg; her talk rocks a third as far
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; A=${BASE:-$H/stand/a4}; O=$1; mkdir -p $O; set -e; cd $H/tools
( node carriage.mjs $A/p55cheryl.glb $O/p55cheryl.glb --cm 39 "Idle=weight=-1,5,3,18.5,13,8,20,-4" "Idle_Calm=on=Idle:0;tilt=2.5,0.5;fold=${HF:-8,10};elbow=${HE:-15,19};palm=10,16;arms=${HA:-4,-3,5,-1};hang=0.3,0.3" "Talk_Calm=on=Idle:0;tilt=2.5,0;sway=5.1;fold=${HF:-8,10};elbow=${HE:-15,19};palm=10,16;arms=${HA:-4,-3,5,-1};hang=0.3,0.3" "Quick_Walk=palm=12,17;arms=7,-7,7.5,-7"
node carriage.mjs $O/p55cheryl.glb $O/p55cheryl.glb --cm 39 "Shaken=legs=Idle:0;trunk=3;tilt=3,0;fold=${HF:-8,10};elbow=22,26;palm=12,18;arms=7,-4,7,-5" ) > $O/her.txt 2>&1 &
( node carriage.mjs $A/p55zav.glb $O/p55zav.glb --cm 40 "Idle=weight=${ZW:-1,4.5,5.5,21,10,8,14,-1}" "Idle_3=on=Idle:0;tilt=-1,-1.5;turn=${ZT:--6};fold=${ZF:-18,20};elbow=${ZE:-16,12};palm=27,24;arms=8,1,7,1" "Walk_Even=palm=20,24;arms=-3.2,3,-1,2" "Walk_Hurry=palm=20,24;arms=-3.2,3,-1,2" ) > $O/him.txt 2>&1 &
wait
grep -v "everything\|hinge" $O/her.txt $O/him.txt | sed 's/^.*txt://' | cut -c1-1100
