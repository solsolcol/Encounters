#!/bin/bash
# fetch.sh <n> <folder>: what the card put at place n (a tar), opened there
cd "$(dirname "$0")"; mkdir -p "$2"; for i in 1 2 3 4 5; do curl -sSf "$(sed -n ${1}p get.txt)" -o p.tar && break; sleep 2; done; tar -xf p.tar -C "$2" && tar -tvf p.tar | awk '{print $3,$6}'; rm -f p.tar
