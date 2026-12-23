#!/bin/sh
# aglab.sh <agent> <lab> [PHONE=1 W=390 H=844 MINS=120 OPEN=... FILM=... PHASE=... SAVE=...]   (R159) an agent's own lab: ITS copy of the parts ($S/ag/<agent>/parts) assembled to $S/ag/<agent>/e5c5.js and served
# over build 167's snapshot, new asset files beside it. At most three labs at once on this machine, and only with 3 GB of memory free: it waits its turn. Prints "open" when ready, or what stopped it. Close it when done: sh aglab.sh stop <lab>
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; export LABHOME=$S
if [ "$1" = stop ]; then touch $S/lab/$2/in/stop; for i in $(seq 1 20); do grep -q "^EXIT" $S/lab/$2/log.txt 2>/dev/null && break; sleep 1; done; echo "lab $2 closed"; exit 0; fi
A=$1; n=$2; shift 2; L=$S/lab/$n; mkdir -p $L/in $L/out $L/pic; rm -f $L/in/* $L/out/* $L/log.txt; cd /home/user/Encounters
ENC_PARTS=$S/ag/$A/parts python3 -I /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/life/w/asm.py --out $S/ag/$A/e5c5.js 2>&1 | tail -1 | cut -c1-160 || exit 1
node --check $S/ag/$A/e5c5.js || exit 1
ENC_CHSRC=$S/ag/$A/e5c5.js python3 $S/labhook.py $L/ch.js || exit 1
[ -n "$LIGHT" ] && python3 -I $S/ag/life/w/light.py $L/ch.js
D=${ENC_DIST:-/home/user/e55-s167a}; NEWK="$(sh /tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/life/w/labnew.sh)"
cat > $L/run.sh <<EOR
#!/bin/sh
# (LIFE fork, 23 Dec 14:42 UTC: the shell's memory limit is 14.3 GB, not the machine's 16; four windows starting together were killed for memory six times in four minutes. ONE WINDOW STARTS AT A TIME, two stand open, and
# none starts with under 5 GB free)
while :; do for k in 1 2; do exec 9>"/tmp/encounters-lab-${LIGHT:+light-}slot-\$k.lock"; if flock -n 9; then exec 8>/tmp/encounters-lab-${LIGHT:+light-}boot.lock; flock 8; m=\$(awk '/MemAvailable/{print int(\$2/1024)}' /proc/meminfo)
  if [ "\$m" -gt ${LIGHTMEM:-5000} ]; then ( "\$@" > $L/log.txt 2>&1; echo EXIT \$? >> $L/log.txt ) 8>&- & c=\$!; for i in \$(seq 1 200); do grep -q "^open\|^EXIT" $L/log.txt 2>/dev/null && break; sleep 2; done; flock -u 8; exec 8>&-; wait \$c; exit; fi; flock -u 8; exec 8>&-; fi; done; sleep 3; done
EOR
(env NEW="$NEWK" "$@" CHROMIUM_PATH=/opt/pw-browsers/chromium ENC_DIST=$D CHFILE=$L/ch.js LAB=$L nohup sh $L/run.sh node tools/probes/lab.mjs) > /dev/null 2>&1 &
for i in $(seq 1 180); do grep -q "^open" $L/log.txt 2>/dev/null && break; grep -q "^EXIT" $L/log.txt 2>/dev/null && break; sleep 3; done
grep "^open\|^EXIT\|PAGEERROR" $L/log.txt | head -4 | cut -c1-300; [ -f $L/log.txt ] || echo "still waiting for a free lab"
