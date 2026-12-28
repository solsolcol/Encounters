export ENC_DIST=/home/user/e55-s205a CHROMIUM_PATH=/opt/pw-browsers/chromium; R=/home/user/Encounters; T=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/tree; W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/w
cd $R; nice -n 8 timeout 400 node tools/face/lates/times.mjs $W/times-old.json > $W/times-old.txt 2>&1; echo EXIT $? >> $W/times-old.txt
cd $T; nice -n 8 timeout 400 node tools/face/lates/times.mjs e5c5 $W/times-new.json > $W/times-new.txt 2>&1; echo EXIT $? >> $W/times-new.txt
cd $R; nice -n 8 timeout 400 node tools/twins.mjs > $W/twins-old.txt 2>&1; echo EXIT $? >> $W/twins-old.txt
cd $T; nice -n 8 timeout 400 node tools/twins.mjs > $W/twins-new.txt 2>&1; echo EXIT $? >> $W/twins-new.txt; cd $T; QUICK=1 AT=1 nice -n 8 timeout 1700 node tools/filmcheck/plant.mjs e5c5 > $W/plant5.txt 2>&1; echo EXIT $? >> $W/plant5.txt; echo DONE > $W/prove3.done
