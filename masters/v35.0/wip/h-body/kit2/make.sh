#!/bin/bash
# make.sh <name> : both bodies from the live ones, with the words of the environment: v/<name>/{p55cheryl,p55zav}.glb
source /root/env.sh; cd /root/h-body/kit; O=/root/h-body/v/$1; mkdir -p $O; A=/root/h-body/t222/enc/assets
node tools/shoulders.mjs $A/p55cheryl.glb $O/p55cheryl.glb --cm 24 "Idle_Calm=16,${SH:--5.6},-1" "Talk_Calm=16,${SH:--5.6},-1" > $O/log.txt 2>&1
node tools/carriage.mjs $O/p55cheryl.glb $O/p55cheryl.glb --cm 39 "Idle=weight=$WT" "Idle_Calm=on=Idle:0;tilt=$TL;palm=${PL:-10,16};arms=$AR;hang=$HG" "Talk_Calm=on=Idle:0;tilt=$TL;palm=${PL:-10,16};arms=$AR;hang=$HG" >> $O/log.txt 2>&1
node tools/carriage.mjs $A/p55zav.glb $O/p55zav.glb --cm 40 "Idle=weight=${ZW:-1,7,6.4,26.5,15,10,20}" "Idle_3=on=Idle:0;tilt=${ZT:--1.5,-2};palm=12,20;arms=${ZA:-8,3,7,5}" >> $O/log.txt 2>&1; tail -n 2 $O/log.txt | cut -c1-160; ls $O
