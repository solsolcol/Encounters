#!/bin/bash
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; cd $S/kit; node actlay.mjs $S/thr/throws.mjs $S/thr/z.glb $S/thr/t.glb bvh=$S/cmu/bvh $SAY > $S/thr/t.log 2>&1 || { tail -5 $S/thr/t.log | cut -c1-400; exit 1; }; grep -v "^  " $S/thr/t.log
