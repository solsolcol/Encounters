# try.sh : both people from the files that are live, with the arms, the weight; printed and measured
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; A=/home/user/Encounters/assets; cd $H/tools
node carriage.mjs $A/p55zav.glb $H/b/z1.glb --cm 40 "Idle=weight=1,4.8,7,15,0.5,14,6.5" "Idle_3=on=Idle:0;tilt=-1.5;palm=12,20;arms=8,3,7,5" 2>&1 | grep -v "everything\|  read" | cut -c1-800 &
node carriage.mjs $A/p55cheryl.glb $H/b/c1.glb --cm 39 "Idle=weight=-1,6,5,15,-1,16,4.6" "Idle_Calm=on=Idle:0;tilt=2;palm=8,16;arms=5,3,9,1;hang=1,1" "Talk_Calm=on=Idle:0;tilt=2;palm=8,16;arms=5,3,9,5;hang=1,0.8" 2>&1 | grep -v "everything\|  read" | cut -c1-800; wait
node gapsee.mjs $H/b/c1.glb Idle_Calm=Idle@0 Talk_Calm=Idle@0 | grep -v "elbow.*XX" | cut -c1-260; cd $H/run; node armsee.mjs $H/b/z1.glb --cm 40 Idle_3=Idle@0 --at 1,5 2>&1 | grep -v thumb.in | cut -c1-420; node armsee.mjs $H/b/c1.glb Idle_Calm=Idle@0 Talk_Calm=Idle@0 --at 1,4 2>&1 | grep -v thumb.in | cut -c1-420
