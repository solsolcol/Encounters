#!/bin/bash
# pair.sh <rounds> <chapter:from> ... : THE WAIT BEFORE A CHAPTER, the build as the project has it and the build with the patch, IN TURNS ON ONE QUIET MACHINE, the page's own work alone (nothing drawn: tools/farm/nodraw.mjs), a phone's page at a quarter speed, entered from the chapter before
[ "$GITHUB_ACTIONS" = true ] || { echo "only on a machine of its own"; exit 2; }; T=$(mktemp -d); mkdir -p "$FARM_OUT"      # (FARM_OUT named: the ask stays where it was asked)
N=$1; shift; mv dist $T/new; git checkout -q HEAD -- .; git clean -fdq src masters tools; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > $T/b.txt 2>&1 || tail -n 3 $T/b.txt; mv dist $T/old
echo "files that differ: $(comm -3 <(ls $T/old/assets | sort) <(ls $T/new/assets | sort) | wc -l)"
for w in "$@"; do c=${w%:*}; f=${w#*:}; for i in $(seq 1 $N); do for b in old new; do NODE_OPTIONS=$NODRAW CH=$c FROM=$f SLOW=4 LIMIT=900 ENC_DIST=$T/$b OUT=$T/o-$b node tools/probes/startwait.mjs > $T/o.txt 2>&1
  echo "$b $(grep "ON FROM" $T/o.txt | sed -E 's/.*the film ([0-9.]+) s after.*own work of it ([0-9.]+) s \(before.*after ([0-9 a-z]+) ms.*errors ([0-9]+).*/first picture \1 s · the page.s own work \2 s · stretches \3 · errors \4/' | cut -c1-300)"; grep -q "ON FROM" $T/o.txt || tail -n 4 $T/o.txt; done; done; done
