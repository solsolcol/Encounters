#!/bin/bash
# twice.sh: every chapter proved, and run a second time against what was written (mine alone)
cd "$(dirname "$0")"; export ENC_ROOT=/home/user/Encounters; I=$PWD/docs/inventory; rm -f log/t?.txt log/prove.txt log/twice.done
row() { n=$1; shift; nice -n 6 node tools/inventory.mjs "$@" --run --dist $PWD/d201 --into $I > log/t$n.txt 2>&1; echo EXIT >> log/t$n.txt; }
(nice -n 6 node tools/inventory.mjs --prove all --into $I --dist $PWD/d201 > log/prove.txt 2>&1; echo EXIT >> log/prove.txt) &
row 1 ch2 ch3 ch5 e2c2 e2c3 e2c4 e2c5 e3c2 & row 2 e3c3 e3c4 e3c5 e4c1 e4c4 & row 3 e5c2 e5c3 e5c1 e4c5 & row 4 e5c4 e4c3 & wait; date -u +%H:%M:%S > log/twice.done
