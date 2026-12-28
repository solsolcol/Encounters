#!/bin/bash
# relane.sh · THE SIX LANES CHANGED FOR SIX NEW ONES, their present jobs left to finish by themselves (24 Dec 2026, HUNT-WORLD: a lane started before queue.sh or env.sh was changed goes on as the old one: six of them gave every job the old way of drawing for twenty minutes).
# Run it from a file, never pasted into a command (what it looks for would then be found in the command itself). A lane is the oldest `bash ... queue.sh N` or `runner2.sh N`; its job is a child of it and is not touched.
ps -eo pid,ppid,args | awk '$3 == "bash" && $4 ~ /(queue|runner2)[.]sh$/ && $5 ~ /^[1-6]$/ {print $1, $2}' | while read p pp; do ps -o args= -p "$pp" 2>/dev/null | grep -qE '(queue|runner2)[.]sh [1-6]$' || kill "$p"; done; sleep 1
for l in 1 2 3 4 5 6; do (setsid nohup bash /root/enc/tools/gpu/queue.sh $l > /dev/null 2>&1 &); done; sleep 1; echo "lanes now: $(ps -eo args | grep -cE '^bash /root/enc/tools/gpu/queue[.]sh [1-6]$')"
