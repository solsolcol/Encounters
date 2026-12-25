#!/bin/bash
# mk.sh <last step> : my copy of the parts made again from the live ones by s1.py ... sN.py, one kept after each (out/parts.K); the last one assembled as out/e5c4.N.js
cd /home/user/Encounters; D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move; rm -rf $D/tree/parts; cp -r $D/base/parts $D/tree/parts
for k in $(seq 1 $1); do python3 -I $D/s$k.py || exit 1; rm -rf $D/out/parts.$k; cp -r $D/tree/parts $D/out/parts.$k; done
timeout 100 python3 -I tools/assemble.py --chapter e5c4 --parts $D/tree/parts --out $D/out/e5c4.$1.js 2>&1 | grep -v "^wrote" | cut -c1-600; ls -la $D/out/e5c4.$1.js | awk '{print $5,$8,$9}'
