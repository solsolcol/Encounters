#!/bin/bash
# censusfarm.sh <chapter> · WHERE IS EVERYTHING HE HAD? (1 Jan 2027, Chad's R397) one chapter of it on one of the free machines: his own game of 26 December (build 257) is built beside today's, then every thing he had is looked for in today's, at every moment of census.txt
#   tools/farm/farm.py ask 'census ch1' 'bash tools/place/censusfarm.sh ch1' --want 'build browser' ..      what is left: $FARM_OUT/<film>-<second>.json
c=$1; R=$(pwd); O=${FARM_OUT:-/tmp/census/$c}; mkdir -p "$O"; HIS=${HIS:-9d3607a9112f23a77d96352f8f81d75dd8232481}; W=${W257:-/tmp/w257}
if [ ! -d $W/dist.his/assets ]; then
  git fetch -q --depth 1 origin $HIS && git worktree add -q --no-checkout $W $HIS 2>&1 | tail -1
  (cd $W && git sparse-checkout set --cone src assets tools masters/v33.0 masters/v34.0 2>&1 | tail -1; git checkout -q $HIS 2>&1 | tail -2; ln -sfn $R/node_modules node_modules; ENC_NOZIP=1 npm run build > /tmp/b257.log 2>&1; [ -d dist ] && mv dist dist.his || mv dist.refused dist.his)      # (the checks of that day's build read files of today's machine: it is his game all the same, 897 files)
fi
[ -d $W/dist.his/assets ] || { echo 'HIS GAME WAS NOT MADE HERE:'; tail -n 12 /tmp/b257.log | cut -c1-240; exit 1; }
ls $W/dist.his/assets | wc -l; a=$(grep "^$c " tools/place/census.txt | cut -d' ' -f2-); eval "set -- $a"
CENSUS=his ENC_DIST=$W/dist.his timeout 900 node tools/place/see.mjs $c /tmp/his-$c "$@" > /tmp/his-$c.log 2>&1; grep -c census /tmp/his-$c.log; grep -h "PAGEERROR\|Error:" /tmp/his-$c.log | head -2 | cut -c1-200
CENSUS=/tmp/his-$c ENC_DIST=${ENC_DIST:-dist} timeout 1500 node tools/place/see.mjs $c "$O" "$@" 2>&1 | grep "census\|rror\|DONE" | cut -c1-200
n=$(ls "$O"/$c-*.json 2>/dev/null | wc -l); echo "$n moments counted"; [ $n -gt 0 ] || { echo 'NOTHING WAS COUNTED'; exit 1; }      # (1 Jan 2027: the first round counted nothing in any chapter and every one of them said ok)
