# whole.sh · all thirteen laid together: the chapters' data, the names, the clashes, each chapter the file its parts make, the guard on the three whose findings are allowed in allow.json
set -o pipefail; R=0; say(){ echo "$1: exit $2 · $3"; [ $2 = 0 ] || R=1; }
x=$(node chaptertest.mjs 2>&1 | tail -n 1); say chaptertest $? "$(echo $x | cut -c1-140)"
x=$(node tools/namescan.mjs 2>&1 | tail -n 1); say namescan $? "$(echo $x | cut -c1-140)"
x=$(node tools/clashscan.mjs 2>&1 | tail -n 1); say clashscan $? "$(echo $x | cut -c1-140)"
x=$(python3 -I tools/assemble.py --same --brief 2>&1 | tail -n 1); say assemble $? "$(echo $x | cut -c1-140)"
for k in ch4 ch5 e2c5 e3c1; do x=$(timeout 900 node tools/inventory.mjs $k --run 2>&1); say "guard $k" $? "$(echo "$x" | cut -c1-200 | tr '\n' ' ')"; done; exit $R
