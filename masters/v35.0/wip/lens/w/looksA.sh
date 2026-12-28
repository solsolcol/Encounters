#!/bin/bash
O=${FARM_OUT:-/tmp}/board; mkdir -p $O; [ -f farm-with/w54fl.b64 ] && echo files; OUT=$O node tools/films/board.mjs e5c4 A with=farm-with/looksA.js $1 2>&1 | tail -n 30 | cut -c1-200; find $O -name "*-1.jpg" -delete; find $O -name "*-3.jpg" -delete; find $O -name "*.jpg" | wc -l
