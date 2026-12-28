#!/bin/bash
# run.sh <chapter> <mine|base> <films or -> : both pages, behind, logs in w/
L=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam; F=$3; [ "$F" = - ] && F=; for p in phone desk; do rm -f $L/ch/$1/w/$2-$p.log; (BONES=0 setsid nohup bash $L/ch/walk2.sh $1 $2 $p $F > /dev/null 2>&1 &); done
