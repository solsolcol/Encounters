# small.sh <line> ... : these lines performed again in a small work folder (act/make.sh's steps, for them alone)
set -e; K=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock; F=$K/R/masters/v34.0/faces; A=$F/act; P=/home/user/mpenv/bin/python; W=$K/act; export ACT_WORK=$W; mkdir -p $W/out/sh $W/marks
for c in dtw doll2; do [ -f $W/lib$c.so ] || gcc -O3 -march=native -ffast-math -shared -fPIC -o $W/lib$c.so $A/$c.c -lm; done
for f in $A/person-*.json $A/talk95-*.json; do cp $f $W/; done; cp $A/effort.json $A/moods.json $W/out/; cp $A/clock-of-each-body.json $W/out/clock.json
$P - "$A" "$W" "$@" <<'Y'
import json, sys
A, W, L = sys.argv[1], sys.argv[2], sys.argv[3:]
for f in ('ch2', 'zv2', 'ck2', 'listen'): d = json.load(open(f'{A}/{f}.json')); json.dump({k: v for k, v in d.items() if k in L and f != 'listen'}, open(f'{W}/out/{f}.json', 'w'))
Y
[ -f $W/heads.json ] || node $A/heads.mjs $W/heads.json > /dev/null
[ -f $W/rows-lips.json ] || { MARKS=1 sh $F/chapter.sh e5c5 $W/file > $W/file.log 2>&1 || true; cp $W/file/marks/*.json $W/marks/; cp $W/file/lips.json $W/rows-lips.json; }
cd $W; $P $A/get.py used; $P $A/shoulders.py | tail -n 1; $P $A/act3.py; ls -la out/acts.json out/rows3.json | awk '{print $5,$9}'
