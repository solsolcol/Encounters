#!/bin/bash
# cut.sh <name>: my piece and the others' under it as ONE diff over the tip, for the farm and the card: OUT/<name>.diff (mine alone: OUT/<name>-mine.diff)
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/dir/tree || exit 1; git add -N masters/v32.0/parts/z_shots.js masters/v32.0/parts/c_yhome.js 2>/dev/null
git diff --binary HEAD -- . ':(exclude)docs' > $S/ag/dir/OUT/$1.diff; git diff --binary HEAD -- docs/inventory >> $S/ag/dir/OUT/$1.diff; git diff --binary -- . ':(exclude)docs/V35.0-ALL-CHAPTERS-PLAN.md' > $S/ag/dir/OUT/$1-mine.diff; ls -la $S/ag/dir/OUT/$1*.diff | awk '{print $5, $9}'
