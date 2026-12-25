#!/bin/bash
# pair.sh <rounds> <chapter:from> ... : THE WAIT BEFORE A CHAPTER, the build as the project has it and the build with the patch, IN TURNS ON ONE QUIET MACHINE, the page's own work alone (nothing drawn: tools/farm/nodraw.mjs), a phone's page at a quarter speed, entered from the chapter before
N=$1; shift; mv dist /tmp/new; git checkout -q HEAD -- .; git clean -fdq src masters tools; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > /tmp/b.txt 2>&1 || tail -n 3 /tmp/b.txt; mv dist /tmp/old
echo "files that differ: $(comm -3 <(ls /tmp/old/assets | sort) <(ls /tmp/new/assets | sort) | wc -l)"
for w in "$@"; do c=${w%:*}; f=${w#*:}; for i in $(seq 1 $N); do for b in old new; do NODE_OPTIONS=$NODRAW CH=$c FROM=$f SLOW=4 LIMIT=900 ENC_DIST=/tmp/$b OUT=/tmp/o-$b node tools/probes/startwait.mjs > /tmp/o.txt 2>&1
  echo "$b $(grep "ON FROM" /tmp/o.txt | sed -E 's/.*the film ([0-9.]+) s after.*own work of it ([0-9.]+) s \(before.*after ([0-9 a-z]+) ms.*errors ([0-9]+).*/first picture \1 s · the page.s own work \2 s · stretches \3 · errors \4/' | cut -c1-300)"; grep -q "ON FROM" /tmp/o.txt || tail -n 4 /tmp/o.txt; done; done; done
