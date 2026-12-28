#!/bin/bash
# twelve looks at the place, one screen, on whatever machine
O=${FARM_OUT:-/tmp}/board; mkdir -p $O; OUT=$O node tools/films/board.mjs e5c4 opening with=farm-with/looks2.js $1; ls $O/*/ | head -5
