#!/bin/bash
# board.sh <chapter> <film>[,<film>] [shots=..] · on the rented card, asked by farm.py: the storyboard (board.mjs), its sheets (sheets.py), and all of it sent home; the last line is the link (curl -sSf -o b.tar <link>; tar xf b.tar)
O=${FARM_OUT:-/tmp}/board; mkdir -p $O; OUT=$O node tools/films/board.mjs "$@"; R=$?; PY=/root/mp/bin/python; [ -x $PY ] || PY=python3
for d in $O/*/; do [ -f ${d}board.json ] && $PY tools/films/sheets.py ${d%/}; done; [ -x /root/home.sh ] && (cd $O && /root/home.sh .); exit $R
