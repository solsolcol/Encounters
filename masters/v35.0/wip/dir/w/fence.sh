#!/bin/bash
# fence.sh: the fence laid again in tree/ from the copies kept before it (w/<part>.before-fence.js), by fence1, 2 and 3
S=/tmp/claude-0/s/917798009212/scratchpad/ag/dir; cd $S/tree || exit 1
for f in $S/w/*.js.before-fence.js; do b=$(basename $f .before-fence.js); rm -f masters/v32.0/parts/$b; cp $f masters/v32.0/parts/$b; done
python3 $S/w/fence1.py && python3 $S/w/fence2.py && python3 $S/w/fence3.py || exit 1; for x in $S/w/fence9.py; do [ -f $x ] && { python3 $x || exit 1; }; done
python3 -I tools/assemble.py --chapter e5c4 --over 2>&1 | tail -1 | cut -c1-200
