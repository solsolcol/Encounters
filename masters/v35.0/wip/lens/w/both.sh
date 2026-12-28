#!/bin/bash
# the opening as the director has it, and the thirteen looks, in one parcel
O=${FARM_OUT:-/tmp}/board; mkdir -p $O; [ -n "$NOFILM" ] || OUT=$O node tools/films/board.mjs e5c4 opening; OUT=$O node tools/films/board.mjs e5c4 opening with=farm-with/looks.js; R=$?
for d in $O/*/; do [ -f ${d}board.json ] && /root/mp/bin/python tools/films/sheets.py ${d%/}; done; (cd $O && /root/home.sh .); exit $R
