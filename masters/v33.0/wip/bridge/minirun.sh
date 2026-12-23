#!/bin/sh
# minirun.sh <name> [W= H= DPR=]: the small page, in one of the machine's three lab turns (it holds about 400 MB where a lab of the game holds 2,600)
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; B=$S/ag/bridge; L=$B/$1; shift; mkdir -p $L/in $L/out $L/pic; rm -f $L/in/* $L/out/* $L/log.txt
cat > $L/run.sh <<EOR
#!/bin/sh
while :; do for k in 1 2 3; do exec 9>"/tmp/encounters-lab-slot-\$k.lock"; if flock -n 9; then m=\$(awk '/MemAvailable/{print int(\$2/1024)}' /proc/meminfo); if [ "\$m" -gt 1300 ]; then "\$@" > $L/log.txt 2>&1; echo EXIT \$? >> $L/log.txt; exit; fi; fi; done; sleep 2; done
EOR
(env "$@" LAB=$L BR=$B CHROMIUM_PATH=/opt/pw-browsers/chromium nohup sh $L/run.sh node $B/mini.mjs > /dev/null 2>&1 &)
