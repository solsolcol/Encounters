#!/bin/bash
# all.sh <src dir> <arms dir> <out dir>: the cloth of every body: near bodies from the arms' files, full bodies from assets
cd /tmp/claude-0/s/917798009212/scratchpad/ag/body/tree; for k in "$@"; do s=assets/$k.glb; [ -f ../arms/$k.glb ] && s=../arms/$k.glb; ${PY:-/home/user/mpenv/bin/python} tools/cloth.py $s ../cloth/$k.glb --pre ../w/io/$k > ../cloth/$k.txt 2>&1; tail -n 3 ../cloth/$k.txt | head -n 2 | cut -c1-200; done
