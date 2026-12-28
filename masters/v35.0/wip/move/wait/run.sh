#!/bin/bash
# run.sh <who> <stand> <file> : all six ways on one body, whole (for looking)
S=/tmp/claude-0/s/917798009212/scratchpad/ag/move; cd $S/kit; node armset.mjs $S/t2/assets/$3.glb $S/wait/$1.glb whole=1 base=$2 walk=Walk_Own Wait_Fold=fold Wait_Elbow=elbow Wait_Front=front Wait_Phone=phone Wait_Hip=hip Wait_Back=back 2>&1 | grep -v "^->" | sed "s/^/$1 /" | cut -c1-300; $S/wait/draw.sh $1 > /dev/null
