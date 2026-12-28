#!/bin/bash
# mkdoor.sh: the door copy put together from the tip and my pieces, assembled, packed for the card (w/door.tgz)
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; cd $D/door || exit 1; [ -d $D/w/parts0 ] && { rm -f masters/v31.0/parts/*.js; cp $D/w/parts0/*.js masters/v31.0/parts/; } || exit 1; python3 -I $D/w/door1.py $D/door > $D/w/door1.log || { tail -3 $D/w/door1.log; exit 1; }; python3 -I $D/w/door2.py $D/door $D/w/door-list.js || exit 1; [ -n "$LIFT" ] && { python3 -I $D/w/lift1.py $D/door $D/w/lift-list.js || exit 1; }; for f in $D/w/door-more/*.py; do [ -f $f ] && { python3 -I $f $D/door || exit 1; }; done
python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -1 | cut -c1-200; node --check src/chapters/e5/e5c3.js || exit 1
(git diff --name-only HEAD; git ls-files --others --exclude-standard | grep -v node_modules) | sort -u > $D/w/door.files; tar czf $D/w/door.tgz -T $D/w/door.files; ls -la $D/w/door.tgz | awk '{print $5}'; wc -l < $D/w/door.files
