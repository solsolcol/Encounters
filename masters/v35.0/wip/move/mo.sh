# mo.sh <key> <desk|phone> <cut>: the motion check as it stands, then its known list written again and kept in /root/move/lists/<cut>
K=$1; F=$2; C=$3; [ "$F" = phone ] && export FRAME=phone; export CH=$K PLAIN=1; mkdir -p /root/move/lists/$C
node tools/filmcheck/filmcheck.mjs 2>&1 | grep " NEW \|NOTHING NEW\|NOT PASSED\|gone\|GONE" | cut -c1-260
node tools/filmcheck/filmcheck.mjs --rebase > /tmp/mo-$K-$F.log 2>&1; tail -n 2 /tmp/mo-$K-$F.log | cut -c1-200
B=baseline.json; [ "$F" = phone ] && B=baseline-phone.json; cp tools/filmcheck/$K/$B /root/move/lists/$C/$K-$B; python3 -c "
import json; d=json.load(open('tools/filmcheck/$K/$B')); print('$B', len(d.get('faults',d.get('rows',[]))), d.get('sha1'), d.get('at'))"
