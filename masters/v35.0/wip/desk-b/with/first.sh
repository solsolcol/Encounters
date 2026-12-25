#!/bin/bash
# first.sh <chapter> ... : THE FIRST PICTURES OF A CHAPTER, the build as the project has it and the build with the patch, drawn on one machine by one driver, held against each other byte for byte (tools/gpu/hsame.mjs: the picture as a PNG, and every bone)
[ "$GITHUB_ACTIONS" = true ] || { echo "only on a machine of its own"; exit 2; }; T=$(mktemp -d); mkdir -p "$FARM_OUT"      # (FARM_OUT named: the ask stays where it was asked)
mv dist $T/new; git checkout -q HEAD -- .; git clean -fdq src masters tools; ENC_DISTLINK=1 ENC_NOZIP=1 npm run build > $T/b.txt 2>&1 || tail -n 3 $T/b.txt; mv dist $T/old; bad=0
for c in "$@"; do for b in old new; do for s in phone desk; do [ $s = desk ] && export DESK=1 || unset DESK; W="opening=0.05,1,3,6 play=0.5,2"; [ $s = desk ] && W="opening=0.05,3 play=1"
  ENC_DIST=$T/$b OUT=$T/h-$b/$c-$s LEAD=3 timeout 1500 node tools/gpu/hsame.mjs $c $W > $T/h.txt 2>&1 || { echo "$c $b $s: exit $?"; tail -n 3 $T/h.txt; }; done; done
  A=$(cd $T/h-old && find ./$c-* -type f | sort | xargs sha1sum); B=$(cd $T/h-new && find ./$c-* -type f | sort | xargs sha1sum); n=$(echo "$A" | grep -c "png"); if [ "$A" = "$B" ] && [ "$n" -gt 0 ]; then echo "$c: $n pictures and $(echo "$A" | grep -vc png) lists of bones, THE SAME TO THE BYTE"; else bad=1; echo "$c: NOT THE SAME ($n pictures)"; diff <(echo "$A") <(echo "$B") | head -12; fi; done; exit $bad
