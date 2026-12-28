#!/bin/bash
# lay.sh <folder of the bodies> <out folder>: each one's own walk laid (table.txt) and read beside today's
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; IN=$1; OUT=$2; mkdir -p $OUT; cd $S/kit
one() { n=$1; ref=$2; b=$3; shift 3; node manwalk.mjs ../cmu/bvh/$b.bvh $IN/p54$n.glb $OUT/p54$n.glb Walk_Own ref=$ref fps=30 strides=4 "$@" > $OUT/$n.txt 2>&1 || [ -s $OUT/p54$n.glb ] || { echo "$n FAILED: $(tail -1 $OUT/$n.txt | cut -c1-200)"; return; }; echo "$n $b | $(tail -1 $OUT/$n.txt | cut -c1-230)"; node walkread.mjs $OUT/p54$n.glb Walk_Own; }
export -f one; export S IN OUT; grep -v "^#" ../people/table.txt | while read -r l; do echo "$l"; done | xargs -P 4 -I{} bash -c 'one {}'
