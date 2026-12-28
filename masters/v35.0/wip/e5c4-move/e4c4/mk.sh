#!/bin/bash
# mk.sh <last step>: my copy of the parts made again from base by s1.py ... sN.py, one kept after each (out/parts.K); assembled as out/e4c4.N.js
E=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/e4c4; cd /home/user/Encounters; mkdir -p $E/tree; rm -rf $E/tree/parts; cp -r $E/base/parts $E/tree/parts
for k in $(seq 1 $1); do (cd $E && python3 -I $E/s$k.py) || exit 1; rm -rf $E/out/parts.$k; cp -r $E/tree/parts $E/out/parts.$k; done
timeout 100 python3 -I tools/assemble.py --chapter e4c4 --parts $E/tree/parts --out $E/out/e4c4.$1.js 2>&1 | grep -v "^wrote" | cut -c1-600; ls -la $E/out/e4c4.$1.js | awk '{print $5,$8,$9}'; sha1sum $E/out/e4c4.$1.js | cut -c1-12
