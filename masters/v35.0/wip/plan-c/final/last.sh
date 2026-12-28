# last.sh <chapter> · a chapter's last reading before it is handed over: the motion check on both frames (its known list written), the net with its rows, the guard, the parts and the file one
k=$1; O=${FARM_OUT:-/tmp/out}; mkdir -p $O
for f in desk phone; do [ $f = phone ] && export FRAME=phone; PLAIN=1 CH=$k timeout 1500 node tools/filmcheck/filmcheck.mjs --rebase > $O/$k-$f.txt 2>&1; echo "MOTION $k $f: exit $? · $(grep -h 'BASELINE WRITTEN\|NOTHING NEW\|NEW: ' $O/$k-$f.txt | tail -n 2 | cut -c1-150 | tr '\n' ' ')"; done; unset FRAME
cp tools/filmcheck/$k/baseline.json $O/$k-baseline.json; cp tools/filmcheck/$k/baseline-phone.json $O/$k-baseline-phone.json
timeout 1500 node tools/net/net.mjs check $k --all --jobs 2 > $O/$k-net.txt 2>&1; echo "NET $k: exit $? · $(grep -v INVENTORY $O/$k-net.txt | tail -n 1 | cut -c1-150)"
timeout 900 node tools/inventory.mjs $k --run > $O/$k-guard.txt 2>&1; echo "GUARD $k: exit $? · $(grep -h "$k:" $O/$k-guard.txt | tail -n 1 | cut -c1-150)"
python3 -I tools/assemble.py --same --brief 2>&1 | tail -n 1 | cut -c1-150
