#!/bin/bash
# heads.sh <chapter> <its file> <segment, as "ending D"> <from> <to> <phone|desk> [step] : where every head stands in the picture (across, up: -1 to 1), second by second
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend; k=$1; D=$P/hd-$k-$$; mkdir -p $D/assets; B=$(ls -d /home/user/e55-s2* | tail -1); for f in $B/*; do [ "$(basename $f)" != assets ] && ln -s $f $D/; done; for f in $B/assets/*; do ln -s $f $D/assets/; done; n=$(basename $(ls $D/assets/$k.*.js)); unlink $D/assets/$n; cp $2 $D/assets/$n
cd $P/netb/tools/net; PG=$P/netb/page.html; ENC_ROOT=/home/user/Encounters node -e "import('/home/user/Encounters/tools/net/net.mjs').then(m => console.log(m.shelf()))" > $P/netb/shelf.txt 2>/dev/null; ENC_ROOT=/home/user/Encounters ENC_DIST=$D NET_PAGE=$(tail -1 $P/netb/shelf.txt) NET_FRAME=$6 NET_SEEN=$P/netb/h-$k-$6.json timeout 110 node step.mjs $k --only "$3" --out $P/netb/o-$k-$6.gz 2>&1 | tail -3 | cut -c1-300
python3 -I - "$P/netb/h-$k-$6.json" "$3" $4 $5 ${7:-0.3} <<'EOP'
import json,sys
R=json.load(open(sys.argv[1])); s=next(k for k in R if k==sys.argv[2]); a,b,d=map(float,sys.argv[3:6]); last=-9
for r in R[s]['rows']:
    if a<=r['t']<=b and r['t']-last>=d-1e-6: last=r['t']; print(r['t'],'eye',r['eye'],'fov',r['fov'],' '.join(f"{n}:{v[0]},{v[1]}" for n,v in r.items() if isinstance(v,list) and n not in ('eye','cards')))
    for c in r.get('cards',[]): print('     ',c)
EOP
cd $P; find $D -type l -delete; unlink $D/assets/$n; rmdir $D/assets $D
