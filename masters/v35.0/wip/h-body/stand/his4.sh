# his4.sh <out folder> : HIS WALK, MADE FROM THE ONE WHOSE KNEES ARE PEOPLE'S (Quick_Walk, Meshy's action 115, already in the game on Cheryl), and the trunk over his feet as he stands. From build 233's two files
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; O=$1; mkdir -p $O; cd $H/tools; set -e; Z=${Z:-$H/stand/c2/p55zav.glb}; C=${C:-$H/stand/a4/p55cheryl.glb}; W=$O/w; rm -rf $W; mkdir -p $W
node retarget.mjs $C $Z $W/1.glb Quick_Walk same --align --hips > $O/him.txt 2>&1
node evenwalk.mjs $W/1.glb Quick_Walk $W/2.glb Walk_Even period=1 reach=${R1:-0.88} sway=0.8 >> $O/him.txt 2>&1
node evenwalk.mjs $W/2.glb Quick_Walk $W/3.glb Walk_Hurry period=1 reach=${R2:-1.03} sway=0.8 drop=Quick_Walk >> $O/him.txt 2>&1
node shoulders.mjs $W/3.glb $W/4.glb --cm 24.1 "Walk_Even=17.6,-7.0,-1.8" "Walk_Hurry=17.6,-7.0,-1.8" >> $O/him.txt 2>&1
AR="fold=${F:-16,16};palm=${P:-22,24};arms=${A1:-1,-5,1,-5}"
node carriage.mjs $W/4.glb $O/p55zav.glb --cm 40 "Walk_Even=trunk=1;twist=${TW:-9};$AR" "Walk_Hurry=trunk=3;twist=${TW:-9};$AR" "Idle_3=on=Idle:0;trunk=${T3:-1};tilt=-1,-1.5;turn=-6;fold=18,20;elbow=16,12;palm=27,24;arms=8,1,7,1" >> $O/him.txt 2>&1
rm -rf $W; grep -v "hinge\|everything\|no source\|keys from\|aside of" $O/him.txt | cut -c1-560; sha1sum $O/p55zav.glb | cut -c1-12
