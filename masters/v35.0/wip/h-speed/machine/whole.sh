#!/bin/bash
# whole.sh <tree> <name> : the rule's proof over the whole finale, five pages at a time (DESK=1 for the desktop); results in <tree>/kept/
cd /root/h-speed; for B in "opening play hers knock mirror" "A B C D knockB" "mirrorB glimpse1 glimpse2 glimpse3 lobby" "lift9 c9 front room ask"; do WALK=${WALK:-40} bash prove.sh $1 $2 $B; for w in $B; do mkdir -p $1/kept; mv $1/$2-${w}.txt $1/kept/$2-$w.txt 2>/dev/null; mv $1/$2-shots-$w $1/kept/ 2>/dev/null; done; done
