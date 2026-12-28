#!/bin/bash
# parts.sh · only what I change (my parts, my places for him), as text for the farm's carry: w/dir3parts.txt
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/dir3/w; ./pack.sh > /dev/null || exit 1; rm -f p.tgz; tar czf p.tgz -C mm mix.py masters/v31.0/parts/z_shots.js masters/v31.0/parts/z_tail.js masters/v31.0/parts/c_yfilm.js; base64 -w 200 p.tgz > dir3parts.txt; ls -la dir3parts.txt | awk '{print $5}'
