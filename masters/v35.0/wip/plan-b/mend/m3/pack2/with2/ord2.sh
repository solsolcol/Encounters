#!/bin/bash
# ord2.sh <chapter> <jobs.json> <phone|desk> <order> [...] : the same pictures of the build as it is, its files made to land in one order and then in another, by a lab whose clock always begins at the same moment (lab3.mjs)
k=$1; j=$2; x=$3; shift 3; export BLIND=1 OUTW=0; [ "$x" = desk ] && export DESK=1; O=$FARM_OUT/shots; mkdir -p "$O"
for o in "$@"; do TAG=o$o ORDER=$o LAB=farm-with/$j node farm-with/lab3.mjs "$O" "$k:-" 2>&1 | cut -c1-900; done; ls "$O/$k" | wc -l
