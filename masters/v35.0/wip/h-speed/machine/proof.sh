#!/bin/bash
# proof.sh <tree> : both screens side by side
cd /root/h-speed; export ENC_RANK=0.9 WALK=40; bash whole.sh $1 ph & DESK=1 bash whole.sh $1 dk & wait
for f in $1/kept/*.txt; do echo "$(basename $f): $(grep -v '^ *$' $f | tail -n 1 | cut -c1-400)"; done
