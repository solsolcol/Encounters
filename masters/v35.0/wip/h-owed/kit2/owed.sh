#!/bin/bash
# owed.sh · THE CHECKS THAT WERE STILL OWED, ON THE RENTED CARD'S MACHINE, as five jobs of its queue, each ten minutes or less and each filling its four cores (24 Dec 2026; the queue: one job after another out of /root/jobs, the smaller number first, its words in
# /root/done). They play the build that has PASSED its motion check (/root/dist, kept as a copy of its own under /root/owed/dist, so the next build cannot take it away in the middle), and each sends its own results home.
#   owed.sh put   lays the five jobs in the queue (this folder at /root/owed/kit, the addresses at /root/owed/u/a to e)
# (the machine has six lanes since 17:46 UTC and two of them take these: a, d and e go in at once, a hands over to b and b to c)
#   a  the finale's whole night by real presses to endings C, D and B, side by side in real time on a phone's page, as far as the question; beside them episode 5 chapter 4's road every 20 m four ways, phone and desktop, then Darren's hands, every chapter walked
#   b  the same three nights, never closed, from the question to their cards
#   c  the engine's test (fixturetest.mjs), nothing beside it
#   d  the HUD's test (hudtest.mjs), its eight checks in four lanes
#   e  the bag on every page size, every item tapped and every item's bigger view, without and with a phone's own bars, in four lanes
O=/root/owed; K=$O/kit; P=$O/enc; D=$O/dist; N=$O/night; J="$1"; R=$O/res/$J; T0=$(date +%s); say() { echo "$(( $(date +%s) - T0 ))s $*"; }; past() { [ $(( $(date +%s) - T0 )) -ge "$1" ]; }
export PATH=/workspace/node/bin:$PATH CHROMIUM_PATH=$(cat /workspace/chrome.path) ENC_DIST=$D REAL_GPU=1 GPU_ARGS="--headless=new --use-gl=angle --use-angle=gl-egl --ignore-gpu-blocklist --enable-gpu"
later() { echo "bash $K/owed.sh $1" > /root/jobs/.$2 && mv /root/jobs/.$2 /root/jobs/$2; }          # (into the queue again, for a job that must wait: the queue goes on meanwhile)
run() { local s=$1 l=$2; shift 2; local t=$(date +%s); timeout -k 5 $s "$@" > $R/$l.txt 2>&1; local x=$?; echo "$l: exit $x$([ $x = 124 ] && echo ' (OUT OF TIME)') in $(( $(date +%s) - t )) s | $(tail -n 1 $R/$l.txt | cut -c1-150)" >> $R/summary.txt; }
pair() { # <folder> <across h|v> <quality>: pictures two to a sheet at their own full size, in the order of their names (the sheets are what goes home)
  mkdir -p $1/sheets; ls $1/*.png 2>/dev/null | sort | paste -d ' ' - - | while read a b; do if [ -n "$b" ]; then echo "ffmpeg -loglevel error -y -i $a -i $b -filter_complex ${2}stack=inputs=2 -q:v $3 $1/sheets/$(basename $a .png)__$(basename $b .png).jpg"; else echo "ffmpeg -loglevel error -y -i $a -q:v $3 $1/sheets/$(basename $a .png).jpg"; fi; done | xargs -P 4 -I{} sh -c '{}'; find $1 -maxdepth 1 -name '*.png' -delete; }
home() { find $O/res/$J -name '*.png' -delete; tar cf $O/$J.tar -C $O/res $J; say "results $(du -m $O/$J.tar | cut -f1) MB$(curl -sS -X PUT -H 'Content-Type: application/octet-stream' -H 'If-None-Match: *' -w ' sent %{http_code}' --upload-file $O/$J.tar "$(cat $O/u/$J)" 2>&1 | tail -c 60)"; cat $R/summary.txt; case $J in a) later b 53-owed-b.sh;; b) later c 54-owed-c.sh;; esac; say OWED_$J DONE; }
passed() { # the build in /root/dist is one whose films passed the motion check (its chapter's own sha1 in the pass), or is the one that is live
  local c h; c=$(ls /root/dist/assets/e5c5.*.js 2>/dev/null | head -1); [ -n "$c" ] && [ -f /root/dist/hud.html ] || return 1; h=$(sha1sum $c | cut -c1-40); cat /root/res/pass.json /root/enc/tools/filmcheck/pass.json 2>/dev/null | grep -q $h && return 0
  [ "$(curl -s -o /dev/null -w '%{http_code}' https://masterz-encounters-game.netlify.app/assets/$(basename $c))" = 200 ]; }
begin() { touch $O/began-$J; ready && return 0; rm -f $O/began-$J; return 1; }                                        # (a job that has begun is never laid a second time)
ready() { ( flock 8; ready0 ) 8> $O/ready.lock; }
ready0() { # the build that passed, kept; the project's tests beside it, with the one package they want that the project does not carry
  [ -f $O/ready ] && return 0
  if ! passed; then (nohup bash $K/owed.sh watch > $O/watch.txt 2>&1 &); say "no passed build yet: out of the queue until there is one"; return 1; fi
  rm -rf $D $P; cp -al /root/dist $D; mkdir -p $P $O/node_modules; tar cf - -C /root/enc --exclude=./.git --exclude=./node_modules --exclude=./assets --exclude=./dist --exclude=./masters . | tar xf - -C $P; ln -sfn /root/enc/node_modules $P/node_modules; mkdir -p $P/tools/gpu; cp $K/*.mjs $P/tools/gpu/
  (cd $O && npm i --no-save --no-audit --no-fund --ignore-scripts --prefix $O sharp@0.35.5 > $O/npm.txt 2>&1); [ -d $O/node_modules/sharp ] || say "SHARP DID NOT COME: $(tail -n 2 $O/npm.txt | cut -c1-200)"
  (cd $P && node tools/gpu/owedpatch.mjs night tools/probes/e5c5whole.mjs tools/probes/e5c5whole-owed.mjs && node tools/gpu/owedpatch.mjs hud hudtest.mjs hudtest-owed.mjs) || return 1
  (cd $D && ls assets/e5c*.js index.html | xargs sha1sum) > $O/build.txt; grep -o 'v[0-9.]* · build [0-9]*' $D/index.html | head -1 >> $O/build.txt || true; touch $O/ready; say "the build: $(tail -n 1 $O/build.txt) $(grep e5c5 $O/build.txt)"; }
night() { # <folder> <ending> <first choice> <second> <glimpses>
  mkdir -p $N/$1; (cd $P; END=$2 CH1=$3 CH2=$4 G=$5 PHONE=1 DPR=2 OUT=$N/$1 HOLD=$N/hold timeout -k 5 3000 node tools/probes/e5c5whole-owed.mjs > $N/$1.txt 2>&1; echo "NIGHT_EXIT $?" >> $N/$1.txt) & }
VW=""; for s in 23 43 63 83 103 123 143 163 183 203 223 243 263 283; do for d in f:0 l:-90 b:180 r:90; do VW="$VW,s$(printf %03d $s)$(case ${d%%:*} in f) echo 1ahead;; b) echo 2back;; l) echo 3left;; r) echo 4right;; esac):$s:0:${d##*:}:2"; done; done; VW=${VW#,}
W1=ch3,e2c1,e2c2,e2c3,e2c4,e2c5,e3c1,e3c2,e3c3,e3c4,e3c5; W2=e4c1,e4c2,e4c3,e4c4,e4c5,e5c1,e5c2,e5c3,e5c4,e5c5
case $J in
watch) exec 9> $O/watch.lock; flock -n 9 || exit 0; rm -f /root/jobs/5?-owed-?.sh; echo "waiting $(date -u +%H:%M:%S)"; until passed; do sleep 10; done; echo "a build has passed $(date -u +%H:%M:%S)"; bash $K/owed.sh put;;   # (outside the queue, so that nothing waits behind a wait)
put) mkdir -p /root/jobs; for q in a:50 d:51 e:52; do [ -f $O/began-${q%:*} ] || later ${q%:*} ${q#*:}-owed-${q%:*}.sh; done; ls /root/jobs;;
a) begin || exit 0; rm -rf $R $N; mkdir -p $R $N; cp $O/build.txt $R/; touch $N/hold; night c C 1 0 1; night d D 1 1 ""; night b B 0 1 1; cd $P
   if [ -f $O/again ]; then until [ $(ls $N/*/at 2>/dev/null | wc -l) = 3 ] || past 540 || ! pgrep -f e5c5whole-owed > /dev/null; do sleep 2; done; later b 53-owed-b.sh; say "the nights once more, at the question"; exit 0; fi
   mkdir -p $R/road-phone $R/road-desk $R/hands; (OUT=$R/road-phone HIDE=1 VIEWS=$VW run 420 road-phone node tools/probes/e5c4road.mjs) & A1=$!; (OUT=$R/road-desk DESK=1 HIDE=1 VIEWS=$VW run 420 road-desk node tools/probes/e5c4road.mjs) & A2=$!
   (OUT=$R/hands run 150 hands-pictures node tools/gpu/owedhands.mjs; CH=e5c2 PHASES=safe WHO=darren N=6 NAMES=1 OUT=$R/hands/joints.json run 150 hands-joints node tools/probes/jointscan.mjs; HANDS=1 PHASES=safe N=6 run 200 hands-skin node tools/probes/e5c2bench.mjs) & A3=$!
   (WALK_ONLY=$W1 run 500 walk-1 node walktest.mjs) & A4=$!; (WALK_ONLY=$W2 run 500 walk-2 node walktest.mjs) & A5=$!; wait $A1 $A2 $A3 $A4 $A5; say "the road, the hands and the walks are done"
   until [ $(ls $N/*/at 2>/dev/null | wc -l) = 3 ] || past 540 || ! pgrep -f e5c5whole-owed > /dev/null; do sleep 2; done; for n in c d b; do echo "night $n: $([ -f $N/$n/at ] && echo 'at the question' || tail -n 1 $N/$n.txt | cut -c1-120)" >> $R/summary.txt; done
   pair $R/road-phone h 3; pair $R/road-desk v 3; for f in $R/hands/*.png; do ffmpeg -loglevel error -y -i $f -q:v 2 ${f%.png}.jpg; done; home;;
b) [ -f $O/ready ] || { say "nothing to go on with"; exit 0; }; mkdir -p $R; rm -f $N/hold; cd $P; 
   until ! pgrep -f e5c5whole-owed > /dev/null || past 560; do sleep 2; done; if pgrep -f e5c5whole-owed > /dev/null; then later b 53-owed-b.sh; say "the nights are still playing: again in a moment"; exit 0; fi
   # (a night cut off from outside, by a build begun again on the machine, is played once more, the three of them alone)
   if [ ! -f $O/again ] && grep -L '^ERRORS' $N/c.txt $N/d.txt $N/b.txt | grep -q .; then touch $O/again; mkdir -p $O/cut; cp $N/*.txt $O/cut/; later a 50-owed-a.sh; say "cut off: $(grep -L '^ERRORS' $N/*.txt | tr '\n' ' '), played once more"; exit 0; fi
   [ -d $O/cut ] && cp -r $O/cut $R/; for n in c d b; do cp $N/$n.txt $R/night-$n.txt; echo "night $n: $(grep NIGHT_EXIT $N/$n.txt || echo 'CUT OFF FROM OUTSIDE') | $(grep -h 'REAL PRESSES NOT TAKEN\|^ERRORS\|ORDERS GIVEN\|SOUNDS ASKED\|ASKED FOR AND NOT\|ANSWERS NOT DRAWN' $N/$n.txt | cut -c1-90 | tr '\n' ' ')" >> $R/summary.txt; rm -rf $R/night-$n; mkdir -p $R/night-$n; ls -tr $N/$n/*.png 2>/dev/null | awk '{printf "%s %03d\n", $0, NR}' | while read f i; do mv $f $R/night-$n/$i-$(basename $f); done; pair $R/night-$n h 3; done; home;;
c) pgrep -f e5c5whole-owed > /dev/null && { sleep 5; later c 54-owed-c.sh; exit 0; }; ready || exit 0; mkdir -p $R; cd $P; echo "pages of other jobs open as it began: $(ps aux | grep -c '[t]ype=renderer')" >> $R/summary.txt; run $([ -f $O/fixlong ] && echo 1500 || echo 590) fixture node fixturetest.mjs; if grep -q "OUT OF TIME" $R/summary.txt && [ ! -f $O/fixlong ]; then touch $O/fixlong; mv $R/summary.txt $R/first-try.txt; later c 59-owed-c.sh; say "ten minutes were not enough: again later, with more"; exit 0; fi; home;;
d) begin || exit 0; mkdir -p $R; cd $P; LANE=4 run 580 hud-4-motion node hudtest-owed.mjs & LANE=1,2,3p run 580 hud-1-2-3phone node hudtest-owed.mjs & LANE=3d,7 run 580 hud-3desk-7 node hudtest-owed.mjs & LANE=5,6,8 run 580 hud-5-6-8 node hudtest-owed.mjs & wait; home;;
e) begin || exit 0; mkdir -p $R/bag; cd $P; W="node tools/hud/winsweep.mjs"; export SHOTS=1 DPR=2
   (OUT=$R/bag/up1 CTX=phone ONLY=inv SIZES=320x553,360x650,384x650 run 560 bag-upright-1 $W) & (OUT=$R/bag/up2 CTX=phone ONLY=inv SIZES=375x553,384x704,360x780 run 560 bag-upright-2 $W) & (OUT=$R/bag/up3 CTX=phone ONLY=inv SIZES=390x844,412x785,430x932 run 560 bag-upright-3 $W) & (OUT=$R/bag/side CTX=phone ONLY=inv SIZES=568x320,740x340,852x393 run 270 bag-sideways $W; for x in 104:384x650 81:390x664 56:740x304,780x304,852x337,568x264; do OUT=$R/bag/bars${x%%:*} BARS=${x%%:*} CTX=phone ONLY=inv,invZoom SIZES=${x#*:} run 270 bag-bars-${x%%:*} $W; done) &
   (OUT=$R/bag/zoom CTX=phone ONLY=invZoom run 560 bag-bigger $W) & (OUT=$R/bag/desk CTX=desk ONLY=inv,invZoom run 560 bag-desktop $W) & wait
   for f in $R/bag/*/*.jsonl; do echo "== $f"; python3 -I tools/hud/winreport.py $f --sizes; done > $R/report.txt 2>&1; find $R/bag -name '*.png' | xargs -P 4 -I{} sh -c 'ffmpeg -loglevel error -y -i "{}" -q:v 3 "{}.jpg"'; home;;
esac
