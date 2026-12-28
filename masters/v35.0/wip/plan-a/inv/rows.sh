#!/bin/bash
# rows.sh: the twenty-two others, three at a time (mine alone)
cd "$(dirname "$0")"; export ENC_ROOT=/home/user/Encounters INV_PAGE=$PWD/run/page.mjs; I=$PWD/docs/inventory; rm -f log/r?.txt
row() { n=$1; shift; nice -n 4 node tools/inventory.mjs "$@" --write --run --dist $PWD/d201 --build 199 --into $I > log/r$n.txt 2>&1; echo EXIT >> log/r$n.txt; }
row 1 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 & row 2 e3c3 e3c4 e3c5 e4c4 & row 3 e4c2 e5c2 e5c3 e5c1 & row 4 e5c4 e4c5 & row 5 e4c3 & wait; date -u +%H:%M:%S > log/rows.done
