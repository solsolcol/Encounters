# three.sh · e2c5 whole: its lists written new on both frames, then the check a build has THREE TIMES on each against them; the net with its rows; the guard; the parts and the file one
k=e2c5; O=${FARM_OUT:-/tmp/out}; mkdir -p $O; T=$(echo 'console.log(require("fs").readdirSync(process.env.ENC_DIST+"/assets").filter(f=>/^e2c5\./.test(f)).join())' | node); echo "file $T"
for f in desk phone; do if [ $f = phone ]; then export FRAME=phone; else unset FRAME; fi; PLAIN=1 CH=$k timeout 1500 node tools/filmcheck/filmcheck.mjs --rebase > $O/$k-$f.txt 2>&1; echo "LIST $f: exit $? · $(grep -h 'BASELINE WRITTEN' $O/$k-$f.txt | cut -c1-120)"; done; unset FRAME
cp tools/filmcheck/$k/baseline.json $O/; cp tools/filmcheck/$k/baseline-phone.json $O/
for n in 1 2 3; do for f in desk phone; do if [ $f = phone ]; then export FRAME=phone; else unset FRAME; fi; t=$O/gate$n-$f.txt; CH=$k QUICK=1 PAGES=4 timeout 600 node tools/filmcheck/filmcheck.mjs > $t 2>&1; echo "GATE $f $n: exit $? · $(grep -hE 'PASSED|NOTHING NEW|refused|rror' $t | tail -n 1 | cut -c1-110)"; grep -h " NEW " $t | cut -c1-200 | head -12; done; done; unset FRAME
python3 -I - <<'E'
import json,collections
for f in ('baseline.json','baseline-phone.json'):
    d=json.load(open('tools/filmcheck/e2c5/'+f)); C=collections.Counter(q.get('who') for q in d['faults']); print(f,len(d['faults']),dict(C))
E
timeout 1500 node tools/net/net.mjs check $k --all --jobs 2 > $O/net.txt 2>&1; echo "NET: exit $?"; grep -v INVENTORY $O/net.txt | cut -c1-260 | tail -n 40
timeout 900 node tools/inventory.mjs $k --run 2>&1 | cut -c1-260; python3 -I tools/assemble.py --same --brief 2>&1 | tail -n 1 | cut -c1-120
