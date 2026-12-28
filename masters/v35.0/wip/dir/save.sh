#!/bin/bash
# save.sh: my own changes kept apart (save/parts.diff, save/own/): run before every refresh and whenever something stands
S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir; cd $D/tree || exit 1; mkdir -p $D/save/own/masters/v32.0/parts $D/save/own/docs
cp masters/v32.0/parts/z_shots.js masters/v32.0/parts/c_yhome.js $D/save/own/masters/v32.0/parts/; cp docs/V35.0-E5C4.md $D/save/own/docs/
git diff --binary -- masters/v32.0/parts/c_yfilm.js masters/v32.0/parts/c_cast.js masters/v32.0/parts/z_tail.js > $D/save/parts.diff; ls -la $D/save/parts.diff | awk '{print $5}'
