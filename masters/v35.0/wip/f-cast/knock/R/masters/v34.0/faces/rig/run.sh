#!/bin/sh
# run.sh <who> [draw] · ONE COMMAND, ONE HEAD: the shared face laid on it, every movement carried over, the finished head written to out/<who>.npz, everything measured. `draw` also makes the pictures.
# (a new head: a row in common.py WHO: its file, its size in the game, its 478 landmarks and its eyes' lines from the face recipe, tools/face/newface.sh)
F=$(cd "$(dirname "$0")" && pwd); P="${PY:-/home/user/mpenv/bin/python}"; H="${HEAVY:-}"; w=$1; t=$(date +%s); say() { echo "$w: $1, $(( $(date +%s)-t )) s"; }
$P $F/fit.py $w > $F/log-$w.txt 2>&1 && say "the shared face laid on" && $P $F/transfer.py $w >> $F/log-$w.txt 2>&1 && say "53 movements and two more in its own proportions" && $H $P $F/export.py $w >> $F/log-$w.txt 2>&1 && say "carried to its own skin, lids, folds, the inner mouth, written" || { echo "$w: STOPPED, see log-$w.txt"; tail -3 $F/log-$w.txt; exit 1; }
tail -1 $F/log-$w.txt; $H $P $F/measure.py $w $3 > $F/m-$w.txt 2>&1; say "measured"
[ "$2" = draw ] && { $H $P $F/sheet.py $w; $H $P $F/expr.py $w all 0,40; say "drawn"; } >> $F/log-$w.txt 2>&1; say "done"
