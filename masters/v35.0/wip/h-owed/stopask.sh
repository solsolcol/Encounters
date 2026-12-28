#!/bin/bash
# stopask.sh <a piece of the ask's own patch path>: ends only my own waiting ask programs that name it
for p in $(ps -eo pid,args | grep "tools/farm/farm.py ask" | grep "$1" | grep -v grep | awk '{print $1}'); do ps -o args= -p $p | cut -c1-120; kill -TERM $p; done
