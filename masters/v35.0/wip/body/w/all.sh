#!/bin/bash
# all.sh <key>[:<full>] ... : the cloth of each body into ag/body/cloth2 (near ones from arms2)
cd /tmp/claude-0/s/917798009212/scratchpad/ag/body/tree
mkdir -p ../cloth2
for q in "$@"; do
  k=${q%%:*}; f=${q##*:}; s=assets/$k.glb; l=
  if [ "$f" != "$k" ]; then s=../arms2/$k.glb; l="--like assets/$f.glb"; fi
  ${PY:-/home/user/mpenv/bin/python} tools/cloth.py $s ../cloth2/$k.glb $l --pre ../w/io/$k > ../cloth2/$k.txt 2>&1 || echo "$k FAILED"
  grep "changed\|rror\|NOT A" ../cloth2/$k.txt | cut -c1-160
done
