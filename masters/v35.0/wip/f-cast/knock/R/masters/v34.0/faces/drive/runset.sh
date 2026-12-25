#!/bin/sh
export OMP_NUM_THREADS=2; P="nice -n 15 python3 -I port/a2f3.py"
$P Claire out/v3n - ch55k3 ch55m8 ch55m3 ch55d5 ch55c3
$P James out/v3n - zv55m1 pg1eyes ck55o1 zv55l1
$P Claire out/v3e fear=0.6 ch55k3
$P Claire out/v3e fear=1.0 ch55m8
$P Claire out/v3e pain=0.8 ch55m3
$P Claire out/v3e grief=0.5,sadness=0.3 ch55c3
$P James out/v3e fear=0.3 pg1eyes
$P James out/v3e joy=0.35 ck55o1
echo ALLDONE
